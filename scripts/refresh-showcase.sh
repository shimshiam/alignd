#!/usr/bin/env bash
# Rebuild the Align'd showcase (demo, screenshots, walkthroughs, zip) from the private app source.
# Needs the private build tooling: ALIGND_TOOLS (defaults to ../alignd-showcase-build next to this repo).
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
TOOLS="${ALIGND_TOOLS:-$(cd "$REPO/.." && pwd)/alignd-showcase-build}"
[ -x "$TOOLS/refresh.sh" ] || { echo "Private build tooling not found at $TOOLS (set ALIGND_TOOLS)." >&2; exit 1; }
"$TOOLS/refresh.sh" "$REPO"
cd "$REPO"
git add -A
git status --short

# Push demo/ as the root of gh-pages (branch-based GitHub Pages).
# The GitHub repo is SHA-256, so this always builds a SHA-256 worktree.
publish_gh_pages() {
  local tmp remote
  remote="$(git -C "$REPO" remote get-url origin)"
  tmp="$(mktemp -d)"
  git init --object-format=sha256 -b gh-pages "$tmp" >/dev/null
  cp -a "$REPO/demo/." "$tmp/"
  git -C "$tmp" add -A
  if git -C "$tmp" diff --cached --quiet; then
    echo "gh-pages: no demo changes"
  else
    git -C "$tmp" -c user.name="$(git -C "$REPO" log -1 --format=%an)" -c user.email="$(git -C "$REPO" log -1 --format=%ae)" commit -m "Publish demo $(date +%Y-%m-%d)"
  fi
  git -C "$tmp" remote add origin "$remote"
  git -C "$tmp" push -f origin gh-pages
  rm -rf "$tmp"
}

if [ "${1:-}" = "--push" ]; then
  git commit -m "Refresh showcase $(date +%Y-%m-%d)" || true
  # If this clone is SHA-1, push from a SHA-256 copy of HEAD.
  if [ "$(git rev-parse --show-object-format)" = sha1 ]; then
    tmp="$(mktemp -d)"
    git init --object-format=sha256 -b main "$tmp" >/dev/null
    git archive HEAD | tar -x -C "$tmp"
    git -C "$tmp" add -A
    git -C "$tmp" -c user.name="$(git log -1 --format=%an)" -c user.email="$(git log -1 --format=%ae)" commit -m "$(git log -1 --format=%B)"
    git -C "$tmp" remote add origin "$(git remote get-url origin)"
    git -C "$tmp" push origin main
    rm -rf "$tmp"
  else
    git push origin main
  fi
  publish_gh_pages
else
  echo "Staged, not pushed. Review, then: scripts/refresh-showcase.sh --push"
fi
