"""Replay real releases against disposable local repositories. No registry writes."""
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import release
from release import git


class ReleaseTest(unittest.TestCase):
    def setUp(self):
        root = Path.cwd()
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.addCleanup(os.chdir, root)
        os.chdir(temp.name)
        git("init", "-q")
        git("config", "user.name", "CI")
        git("config", "user.email", "ci@example.invalid")
        git("init", "--bare", "-q", "remote.git")
        git("remote", "add", "origin", str(Path.cwd() / "remote.git"))
        # Fetch the two real release ranges without importing the candidate tags.
        git("fetch", "--quiet", "--no-tags", str(root),
            "refs/tags/v1.12.0:refs/heads/candidate", "refs/tags/v1.10.1:refs/heads/patch",
            "refs/tags/v1.10.0:refs/tags/v1.10.0", "refs/tags/v1.11.0:refs/tags/v1.11.0")
        self.network = patch.object(release, "get", side_effect=self.response)
        self.requests = self.network.start()
        self.addCleanup(self.network.stop)

    def response(self, url, optional=False):
        if "/pulls" in url:
            return [self.pr]

        if optional:
            return None
        self.fail(f"Unexpected request to {url}")

    def replay(self, version, base, candidate, target):
        head = git("rev-parse", candidate)
        self.parent = git("rev-parse", base)
        self.merge = git("commit-tree", head + "^{tree}", "-p", self.parent, "-p", head, "-m", "Merge")
        self.pr = {
            "head": {"sha": head, "ref": f"release/v{version}-{head}", "repo": {"full_name": release.REPO}},
            "base": {"ref": target, "sha": self.parent}, "user": {"login": "pr0pz"},
            "merged_at": "merged", "merge_commit_sha": self.merge,
        }
        Path("event").write_text(json.dumps({"before": self.parent, "created": False, "deleted": False}))
        with patch.dict(os.environ, GITHUB_EVENT_PATH="event", GITHUB_OUTPUT="out",
                        GITHUB_EVENT_NAME="push", GITHUB_REPOSITORY=release.REPO,
                        GITHUB_SHA=self.merge, GITHUB_REF_NAME=target):
            release.inspect_event()
            self.assertEqual(Path("out").read_text(), f"version={version}\n")
            self.pr["head"]["ref"] = "feature/ordinary"
            self.assertRaisesRegex(SystemExit, "Release PR not found", release.inspect_event)
            self.pr["head"]["ref"] = f"release/v{version}-{head}"

    def test_main_and_retry(self):
        self.replay("1.12.0", "v1.11.0", "candidate", "main")
        release.refs("1.12.0", self.merge, create=True)
        release.refs("1.12.0", self.merge, create=True)
        git("fetch", "--quiet", "--tags", "origin")
        self.assertEqual(release.validate(self.pr, "main", self.parent, self.merge), "1.12.0")
        self.assertRaises(SystemExit, release.refs, "1.12.0", self.parent, True)
        self.pr["head"]["ref"] += "-changed"
        self.assertRaisesRegex(SystemExit, "approval", release.validate, self.pr, "main", self.parent)

    def test_maintenance(self):
        self.replay("1.10.1", "v1.10.0", "patch", "maint/1.10.x")
        self.pr["base"]["ref"] = "maint/1.11.x"
        self.assertRaises(SystemExit, release.validate, self.pr, "maint/1.11.x", self.parent)

    def test_prerelease(self):
        # Adapt the previous release inside the disposable checkout only.
        git("checkout", "-q", "candidate")
        version = "1.12.0-rc.1"
        for name in git("ls-files", "package.json", "Release*.js", "index.d.ts", "CHANGELOG.md").splitlines():
            path = Path(name)
            path.write_text(path.read_text().replace("1.12.0", version))
        message = git("show", "-s", "--format=%B", "HEAD").replace("1.12.0", version)
        git("commit", "-qam", message)
        self.replay(version, "v1.11.0", "candidate", "main")
        git("tag", "v" + version)
        self.assertEqual(release.baseline("main", "HEAD"), "v1.11.0")
        self.assertLess(release.number(version), release.number("1.12.0"))
        self.assertLess(release.number("1.12.0-beta.10"), release.number(version))
        self.assertRaises(SystemExit, release.number, "1.12.0-rc.01")

    def test_ordinary_pr(self):
        Path("event").write_text(json.dumps({"pull_request": {"head": {"ref": "fix/ordinary"}}}))
        with patch.dict(os.environ, GITHUB_EVENT_PATH="event", GITHUB_EVENT_NAME="pull_request",
                        GITHUB_REPOSITORY=release.REPO):
            release.inspect_event()
            self.requests.assert_not_called()

    def test_npm_channels(self):
        self.assertEqual(release.channel_for("2.0.0-rc.1", "1.12.0"), "next")
        self.assertEqual(release.channel_for("1.10.1", "2.0.0"), "legacy-1-10")
        self.assertEqual(release.channel_for("1.12.1", "1.12.0"), "latest")
        self.assertEqual(release.channel_for("1.10.1", "1.10.0"), "legacy-1-10")


if __name__ == "__main__":
    unittest.main()
