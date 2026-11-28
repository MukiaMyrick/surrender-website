#!/usr/bin/env python3
"""Release approved devotional pages after 7:00 AM America/New_York.

GitHub Actions runs this against the public site's main branch. Git blob IDs
below refer to approved earlier versions. NOTE: On a public GitHub repository,
historical blobs remain accessible; this is a website publication gate, not
cryptographic access control.
"""
import base64
import datetime as dt
import json
import os
from pathlib import Path
import urllib.request
from zoneinfo import ZoneInfo

RELEASES = {
    1: ("2027-01-01", "4fb28d3942f687c8f6bec613d41e45abeb6b040b"),
    2: ("2027-01-02", "a7955bbfee34cfca6561e014a648dde2f2a4719e"),
    3: ("2027-01-03", "921f810514e284888d7673912fe96ef99098feae"),
    4: ("2027-01-04", "9be84f0e936ca0aaf5c4731b30bbdd0b5b19ffaa"),
}

def get_blob(repo, sha, token):
    req = urllib.request.Request(
        f"https://api.github.com/repos/{repo}/git/blobs/{sha}",
        headers={"Authorization": f"Bearer {token}",
                 "Accept": "application/vnd.github+json",
                 "X-GitHub-Api-Version": "2022-11-28"},
    )
    with urllib.request.urlopen(req, timeout=30) as response:
        result = json.load(response)
    if result["encoding"] != "base64":
        raise ValueError("Expected base64 content from GitHub API")
    content = base64.b64decode(result["content"]).decode("utf-8")
    if "<html" not in content.lower() or "SURRENDER" not in content:
        raise ValueError("Unexpected devotional file content")
    return content

def main():
    now = dt.datetime.now(ZoneInfo("America/New_York"))
    print("SURRENDER release check (Eastern):", now.isoformat())
    if now.hour < 7:
        print("Before 7 AM Eastern; not releasing.")
        return
    repo = os.environ["GITHUB_REPOSITORY"]
    token = os.environ["GITHUB_TOKEN"]
    updated = []
    for number, (release_date, sha) in RELEASES.items():
        if now.date() < dt.date.fromisoformat(release_date):
            continue
        path = Path(f"devotional-{number}.html")
        if not path.exists():
            continue
        current = path.read_text(encoding="utf-8")
        if '<meta name="surrender-release-status" content="scheduled">' not in current:
            continue
        print(f"Publishing devotional day {number}")
        full = get_blob(repo, sha, token)
        full = full.replace('src="site.js"', 'src="site.js?v=journal-worship-20261128"')
        path.write_text(full, encoding="utf-8")
        updated.append(str(path))
    Path("/tmp/surrender-released-files").write_text("\n".join(updated), encoding="utf-8")
    print("Files published:", updated)

if __name__ == "__main__":
    main()
