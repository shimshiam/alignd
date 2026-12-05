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
if [ "${1:-}" = "--push" ]; then
  git commit -m "Refresh showcase $(date +%Y-%m-%d)" && git push origin main
else
  echo "Staged, not pushed. Review, then: scripts/refresh-showcase.sh --push"
fi
