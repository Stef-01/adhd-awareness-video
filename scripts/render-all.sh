#!/bin/bash
# Renders the whole library, resumably and without flattening the machine.
#
# publish.mjs skips anything already on disk, so re-running it resumes. This
# wrapper loops until a pass reports nothing left, and caps Chrome workers —
# the uncapped version exhausted the process table twice during this build and
# every shell command on the machine started failing to fork.
#
#   scripts/render-all.sh            resume — render whatever is missing
#   scripts/render-all.sh --all      force a full re-render
#   RENDER_CONCURRENCY=8 scripts/render-all.sh
set -u
cd "$(dirname "$0")/.." || exit 1

export RENDER_CONCURRENCY="${RENDER_CONCURRENCY:-4}"
# Falls back to a project-local directory when the Desktop is not writable —
# macOS revokes Desktop access without warning and Remotion's failure mode for
# that is an opaque EPERM. Set ADHDME_OUT yourself to override either way.
if [ -z "${ADHDME_OUT:-}" ] && ! ls "$HOME/Desktop" >/dev/null 2>&1; then
  export ADHDME_OUT="out/library"
  echo "render-all: Desktop is not accessible — writing to out/library instead"
fi
MODE="${1:-}"

# --all only makes sense on the first pass; after that we want resume semantics,
# or the loop would re-render everything forever.
first="$MODE"

echo "render-all: concurrency=$RENDER_CONCURRENCY ${MODE:+mode=$MODE}"

# Do not spend an hour rendering a library with a known collision in it. Skip
# with SKIP_VERIFY=1 if you are deliberately rendering something mid-fix.
if [ "${SKIP_VERIFY:-0}" != "1" ]; then
  echo "render-all: verifying first (SKIP_VERIFY=1 to bypass)"
  if ! npm run --silent verify; then
    echo "render-all: verify failed — fix that before rendering 90-odd reels"
    exit 1
  fi
fi

for i in $(seq 1 40); do
  echo "=== pass $i ==="
  out=$(node scripts/publish.mjs $first 2>&1)
  rc=$?
  first=""
  echo "$out" | tail -3
  if echo "$out" | grep -q "nothing to do"; then
    echo "render-all: complete after $i pass(es)"
    exit 0
  fi
  # A crash used to vanish behind the tail above, and the loop would just try
  # again forever. Surface it and stop.
  if [ $rc -ne 0 ]; then
    echo "render-all: pass $i exited $rc. Full output:"
    echo "$out" | tail -40
    exit 1
  fi
  # Let file handles and any lingering workers clear before the next pass.
  sleep 5
done

echo "render-all: gave up after 40 passes — check the output above"
exit 1
