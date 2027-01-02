"""Validate the exact release commit, then publish only its verified merge."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request

REPO = "pr0pz/scene-release-parser"
API = f"https://api.github.com/repos/{REPO}"
NUMBER = r"(?:0|[1-9][0-9]*)"
STABLE = re.compile(rf"{NUMBER}\.{NUMBER}\.{NUMBER}")
VERSION = re.compile(rf"({STABLE.pattern})(?:-(alpha|beta|rc)\.([1-9][0-9]*))?")


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def git(*args):
    return subprocess.check_output(["git", *args], text=True).strip()


def get(url, optional=False):
    headers = {"User-Agent": REPO, "Cache-Control": "no-cache"}
    if url.startswith(API + "/") and os.getenv("GH_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        if optional and error.code == 404:
            return None
        raise


def number(version):
    match = VERSION.fullmatch(version)
    require(match, f"Invalid release version: {version}")
    core, stage, sequence = match.groups()
    rank = ("alpha", "beta", "rc", None).index(stage)
    return (*map(int, core.split(".")), rank, int(sequence or 0))


def tags(*args, include_previews=False):
    pattern = VERSION if include_previews else STABLE
    result = {}
    for tag in git("tag", "--list", *args).splitlines():
        if tag.startswith("v") and pattern.fullmatch(tag[1:]):
            result[number(tag[1:])] = tag
    return result


def line_for(target):
    if target == "main":
        return ()
    match = re.fullmatch(rf"maint/({NUMBER})\.({NUMBER})\.x", target)
    require(match, f"Invalid release target: {target}")
    return tuple(map(int, match.groups()))


def baseline(target, commit):
    line = line_for(target)
    reachable = tags("--merged", commit)
    candidates = [v for v in reachable if v[:len(line)] == line]
    require(candidates, f"No stable base on {target}")
    return reachable[max(candidates)]


def notes(base, version, commit):
    # Reuse the skill's index-based checks without changing the checkout.
    with tempfile.TemporaryDirectory() as tmp:
        env = dict(os.environ, GIT_INDEX_FILE=f"{tmp}/index")
        subprocess.run(["git", "read-tree", commit], env=env, check=True)
        return subprocess.check_output([
            "node", Path(__file__).resolve().parents[2] / ".agents/skills/publish/scripts/release-notes.js", base, version
        ], env=env)


def validate(pr, target, parent, merge=None):
    head = pr["head"]["sha"]
    branch = pr["head"]["ref"]
    require(pr["head"]["repo"]["full_name"] == REPO and pr["user"]["login"] == "pr0pz",
            "Only owner release branches from this repository are allowed")
    require(pr["base"]["ref"] == target, "Wrong target")
    require(re.fullmatch(r"[a-f0-9]{40}", head), "Invalid head SHA")
    message = subprocess.check_output(["git", "cat-file", "commit", head]).split(b"\n\n", 1)[1]
    subject = message.split(b"\n", 1)[0].decode()
    version = subject.removeprefix("v")
    value = number(version)
    require(subject == f"v{version}" and branch == f"release/{subject}-{head}",
            "Release head or version changed since approval")
    require(git("merge-base", head, parent) == parent, "Release must include the current target")
    if merge:
        require(git("show", "-s", "--format=%P", merge) == f"{parent} {head}",
                "Release requires a two-parent merge commit")
        require(git("rev-parse", merge + "^{tree}") == git("rev-parse", head + "^{tree}"),
                "Merged tree differs from the approved release")
    base = baseline(target, parent)
    line = line_for(target)
    if line:
        require(STABLE.fullmatch(version) and value[:2] == line and value[2] == number(base[1:])[2] + 1,
                f"Expected the next patch on {target}")
    approved = subject.encode() + b"\n\n" + notes(base, version, head)
    require(message == approved, "Commit body does not match the reviewed changelog")
    subprocess.run(["git", "diff", "--check", f"refs/tags/{base}", head], check=True)

    # A retry may find its own tag, archive or GitHub release. Never replace one.
    known = tags(include_previews="-" in version)
    for ref, url in [(f"refs/tags/{subject}", f"tags/{subject}"),
                     (f"refs/remotes/origin/versions/{version}", f"heads/versions/{version}")]:
        if ref in git("for-each-ref", "--format=%(refname)", ref).splitlines():
            require(merge and git("rev-parse", ref + "^{commit}") == merge, f"Conflict at {url}")
    if value not in known:
        require(not any(v > value and v[:len(line)] == line for v in known),
                "A newer version already exists for this target")
    existing = get(f"{API}/releases/tags/{subject}", optional=True)
    require(not existing or (merge and value in known), "GitHub release already exists")
    if existing:
        check_release(existing, version, approved.split(b"\n\n", 1)[1].decode())
    registry_preflight(version, merge, value in known)
    return version


def inspect_event():
    event = json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text())
    require(os.environ["GITHUB_REPOSITORY"] == REPO, "Unexpected repository")
    if os.environ["GITHUB_EVENT_NAME"] == "pull_request":
        pr = event["pull_request"]
        if pr["head"]["ref"].startswith("release/"):
            validate(pr, pr["base"]["ref"], pr["base"]["sha"])
        return

    if event["created"] or event["deleted"]:
        return
    merge = os.environ["GITHUB_SHA"]
    target = os.environ["GITHUB_REF_NAME"]
    parents = git("show", "-s", "--format=%P", merge).split()
    if len(parents) != 2:
        return
    # Match the PR by merge SHA, including on non-default maintenance branches.
    prs = get(f"{API}/commits/{merge}/pulls")
    releases = [p for p in prs if p["merged_at"] and p["merge_commit_sha"] == merge
                and p["base"]["ref"] == target and p["head"]["ref"].startswith("release/")]
    if not releases:
        subject = git("show", "-s", "--format=%s", parents[1])
        require(not re.fullmatch(rf"v{VERSION.pattern}", subject), "Release PR not found for merge")
        return
    require(len(releases) == 1, "Ambiguous release PR")
    version = validate(releases[0], target, event["before"], merge)
    with open(os.environ["GITHUB_OUTPUT"], "a") as output:
        print(f"version={version}", file=output)


def refs(version, sha, create=False):
    expected = [f"refs/tags/v{version}", f"refs/heads/versions/{version}"]
    remote = {ref: oid for oid, ref in
              (row.split() for row in git("ls-remote", "--refs", "origin", *expected).splitlines())}
    missing = []
    for ref in expected:
        if ref not in remote and create:
            missing.append(f"{sha}:{ref}")
        else:
            require(remote.get(ref) == sha, f"Missing or conflicting ref: {ref}")
    if missing:
        subprocess.run(["git", "push", "--atomic", "origin", *missing], check=True)
        refs(version, sha)


def check_release(release, version, body):
    require(release["name"] == release["tag_name"] == f"v{version}"
            and release["body"].replace("\r\n", "\n").rstrip() == body.rstrip()
            and not release["draft"] and release["prerelease"] == ("-" in version),
            "Existing GitHub release differs from approved content")
    print(release["html_url"])


def finish(version, sha):
    refs(version, sha)
    tag = f"v{version}"
    message = git("show", "-s", "--format=%B", sha + "^2")
    title, body = message.split("\n\n", 1)
    require(title == tag, "Unexpected release title")
    url = f"{API}/releases/tags/{tag}"
    release = get(url, optional=True)
    if not release:
        latest = get(f"{API}/releases/latest", optional=True)
        preview = "-" in version
        promote = not preview and number(version) >= max(tags()) and (
            not latest or number(version) >= number(latest["tag_name"].removeprefix("v")))
        subprocess.run(["gh", "release", "create", tag, "--repo", REPO, "--verify-tag",
                        "--title", tag, "--notes-file", "-", f"--latest={str(promote).lower()}",
                        f"--prerelease={str(preview).lower()}"],
                       input=body + "\n", text=True, check=True)
        release = get(url)
    check_release(release, version, body)


NPM = "https://registry.npmjs.org/release-parser"


def registry_preflight(version, merge, tagged):
    require(not get(f"{NPM}/{version}", optional=True) or (tagged and merge),
            "npm version already exists")


def channel_for(version, latest):
    if "-" in version:
        return "next"
    value = number(version)
    prefix = ".".join(version.split(".")[:2])
    return "latest" if value >= max(max(tags()), number(latest)) \
        else "legacy-" + prefix.replace(".", "-")


def package(version, sha):
    import base64
    import hashlib
    import time

    archive = Path(os.environ["ARCHIVE"])
    integrity = "sha512-" + base64.b64encode(hashlib.sha512(archive.read_bytes()).digest()).decode()
    require(integrity == os.environ["INTEGRITY"], "The tested tarball changed")
    data = get(NPM)
    value = number(version)
    current = data["versions"].get(version)
    channel = channel_for(version, data["dist-tags"]["latest"])
    previous = data["dist-tags"].get(channel)
    if current:
        require(current["dist"]["integrity"] == integrity, "npm version conflict")
        if previous and number(previous) > value:
            return  # A newer release has already advanced this channel.
        if channel.startswith("legacy-") and not previous:
            return  # This version may have been latest before a newer major.
    else:
        require(not previous or number(previous) < value, "Would rewind an npm dist-tag")
        subprocess.run(["npm", "publish", str(archive), "--ignore-scripts", "--tag", channel,
                        "--registry=https://registry.npmjs.org/"], check=True)
    for attempt in range(10):
        if attempt:
            time.sleep(6)
        data = get(NPM)
        current = data["versions"].get(version)
        if current:
            require(current["dist"]["integrity"] == integrity, "Published integrity mismatch")
            if data["dist-tags"].get(channel) == version:
                print(f"https://www.npmjs.com/package/release-parser/v/{version} ({channel})")
                return
    raise SystemExit("Could not verify the npm release and dist-tag. Inspect before retrying.")


if __name__ == "__main__":
    action = sys.argv[1]
    if action == "base":
        print(baseline(sys.argv[2], sys.argv[3]))
    elif action == "inspect":
        inspect_event()
    else:
        version = os.environ["VERSION"]
        number(version)
        sha = os.environ["GITHUB_SHA"]
        require(git("rev-parse", "HEAD") == sha and os.environ["GITHUB_REPOSITORY"] == REPO,
                "Unexpected publication checkout")
        if action == "refs":
            refs(version, sha, create=True)
        elif action == "package":
            refs(version, sha)
            package(version, sha)
        elif action == "finish":
            finish(version, sha)
        else:
            raise SystemExit("Unknown action")
