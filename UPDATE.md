# Keeping the showcase fresh

> **Maintainer notes.** The build tooling these steps use lives with the private source; it isn't part of this repo.

The app's source is private, so the screenshots, walkthroughs and demo in this repo are **generated** from it by build tooling that lives next to that private source.

## One command
```bash
scripts/refresh-showcase.sh            # rebuild everything, check it, and stage the changes (no push)
scripts/refresh-showcase.sh --push     # same, then commit and push (after review)
```

What it does, in order:
1. **Export** the private repo's latest commit into a scratch copy. The working tree is never touched.
2. **Swap in sample identities.** Every person, project and bio becomes invented (Alex, Sam, Beacon, Studio, Agency).
3. **Record.** It starts a throwaway copy of the real server on a random local port with an in-memory database, clicks through every screen of the real UI, and replays each action against a fresh copy so it can record what changes. Nothing is ever sent to a live server.
4. **Build** the static demo (`demo/`) as one minified bundle with no comments, no server code and no keys.
5. **Test.** It loads every screen, then runs the key flows (keep a promise, add a task, log hours, add an event, ask the coach, bump a key result, reload, reset) over http **and** from `file://` for the offline zip. It fails on any page error or outside network request.
6. **Shoot** screenshots (desktop and phone, Daylight and Midnight), the tracker close-ups, the hero image and the three walkthroughs.
7. **Privacy scan** with a denylist that is kept outside this repo (real names, hosts, emails, key formats). Any hit stops the run.
8. **Package** `release/Alignd-Demo.zip` for the GitHub Release.

## After it runs
- Add a dated entry to [CHANGELOG.md](CHANGELOG.md) in plain words: what changed for the person using the app.
- Update the fun-facts numbers in the README (the script prints test count, tables and schema version).
- Publish: push `main`, then publish `demo/` as the root of the `gh-pages` branch (`scripts/refresh-showcase.sh --push` does both). GitHub Pages serves that branch at https://shimshiam.github.io/alignd/. Attach `release/Alignd-Demo.zip` to a new release `vX.Y.Z`. The README's download link always points at the latest release.
- This GitHub repo is SHA-256 (that is how GitHub created it). A SHA-1 clone cannot push to it; `--push` rebuilds a SHA-256 copy when needed.

## Rules
- Only invented sample data. Never use real accounts, the database, emails, host names or env files.
- Every image gets checked before it's committed.
