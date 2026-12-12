#!/usr/bin/env bash
#
# Generate test apps from this seed and verify they are lint-clean out of the box.
#
# For each requested framework this generates three apps — the defaults app (no
# routes), a "full" app driven by .genx/tests/fixtures/routes-full.json
# (every tile type: entity-manager with permissions/custom events/eventing/FDC3,
# grid-pro with listener/reqrep, chart, smart-form), and an "fdc3" app with
# FDC3 channels enabled, plus for React an "ai" app driven by .genx/tests/fixtures/ai-config.json
# (the AI chat panel, whose configuration carries a prompt full of Handlebars) — then runs the ox lint
# pipeline with zero tolerance:
#
#   oxlint . --deny-warnings   # zero errors, zero warnings
#   oxfmt --check .            # formatting is already canonical
#   npm run lint               # genx lint -l ox (Oxlint -> Oxfmt -> Stylelint)
#
# Before installing, the default and fdc3 apps also go through check-fdc3-emission.mjs: every app
# ships the FDC3 helper, its export and package, only the channels app starts listeners, and the two
# apps' helper, utils/index.ts and package.json are the same (GENC-1812).
#
# Usage:
#   .genx/scripts/generate-test-apps.sh [framework...]
#
#   framework: react | webcomponents | angular (default: all three)
#
# Env:
#   WORK_DIR   scratch dir for generated apps (default: a fresh mktemp dir).
#              A caller-supplied WORK_DIR is never deleted by this script.
#   KEEP=1     keep each generated app (and the scratch dir) for inspection.
#              By default an app is deleted as soon as it passes, so a run only
#              ever holds one app's node_modules at a time. Failing apps are
#              always kept.
#   BUILD=1    additionally run `npx tsc --noEmit` and `npm run build` per app, and for the React
#              ai app check that the assistant is built into a chunk of its own, and that the seed's
#              .genx/ai-consumer.json is within what the installed assistant reads (C-15A.6 S-6)
#
# Installs use the app's own bootstrap semantics (plain `npm install`) — NOT
# --legacy-peer-deps, which would skip the ag-grid peer deps and break builds.

set -uo pipefail

SEED_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
FIXTURE="$SEED_DIR/.genx/tests/fixtures/routes-full.json"
AI_FIXTURE="$SEED_DIR/.genx/tests/fixtures/ai-config.json"
# The enum display map the "full" app's grids and charts read (labels and tones), with a label that
# carries an apostrophe and Handlebars, and a tone the helpers do not know.
DISPLAY_FIXTURE="$SEED_DIR/.genx/tests/fixtures/ui-display.json"
FDC3_UI='{"fdc3":{"channels":[{"name":"positions","type":"position"},{"name":"instrumentChannel","type":"fdc3.instrument"}]}}'

if [ $# -gt 0 ]; then
  FRAMEWORKS=("$@")
else
  FRAMEWORKS=(react webcomponents angular)
fi

# `mktemp -d -t <name>` is BSD-only; spell the template out so this works on GNU
# coreutils too. Bail out rather than carry on with an empty WORK_DIR, which would
# turn the `rm -rf` calls below into absolute paths.
OWNS_WORK_DIR=0
if [ -z "${WORK_DIR:-}" ]; then
  WORK_DIR="$(mktemp -d "${TMPDIR:-/tmp}/blank-app-seed-lint.XXXXXXXX")" || exit 1
  OWNS_WORK_DIR=1
fi
if [ -z "$WORK_DIR" ] || [ ! -d "$WORK_DIR" ]; then
  echo "Could not create or resolve WORK_DIR ('${WORK_DIR}')" >&2
  exit 1
fi

FAILURES=()

# The assistant loads in a chunk of its own once the layout mounts. The code behind the assistant's
# registration and the bubble ('pulse-ring' is the bubble's own markup) must be in that chunk and in no
# other: the entry chunk and the PBC chunk both load at startup. Both names survive minification.
check_assistant_chunk() {
  local entry chunk marker other
  entry="dist/$(grep -oE 'assets/index-[^"]+\.js' dist/index.html | head -1)"
  chunk="$(ls dist/assets/assistant-*.js 2>/dev/null | head -1)"
  [ -n "$chunk" ] || { echo "no assistant-*.js chunk in dist/assets"; return 1; }
  [ -f "$entry" ] || { echo "no entry chunk named in dist/index.html"; return 1; }
  for marker in registerGenesisAssistant pulse-ring; do
    grep -q "$marker" "$chunk" || { echo "$marker is not in $chunk"; return 1; }
    other="$(grep -l "$marker" dist/assets/*.js | grep -vxF "$chunk")"
    [ -z "$other" ] || { echo "$marker is also in $other"; return 1; }
  done
  ! grep -q foundation-ai-chat-bubble "$entry" || { echo "the entry chunk $entry names the chat bubble"; return 1; }
}

run_lint_checks() {
  local app_dir="$1" label="$2"
  (
    cd "$app_dir/client" || exit 1
    echo "--- [$label] npm install"
    npm install --no-fund --no-audit || exit 1
    echo "--- [$label] oxlint . --deny-warnings"
    ./node_modules/.bin/oxlint . --deny-warnings || exit 1
    echo "--- [$label] oxfmt --check ."
    ./node_modules/.bin/oxfmt --check . || exit 1
    echo "--- [$label] npm run lint"
    npm run lint || exit 1
    if [ "${BUILD:-0}" = "1" ]; then
      echo "--- [$label] tsc --noEmit"
      npx tsc --noEmit || exit 1
      echo "--- [$label] npm run build"
      npm run build || exit 1
      if [ "$label" = "react-ai" ]; then
        echo "--- [$label] the assistant is built into a chunk of its own"
        check_assistant_chunk || exit 1
        echo "--- [$label] the seed's AI declaration is within what the installed assistant reads"
        node "$SEED_DIR/.genx/scripts/check-ai-declaration.mjs" "$SEED_DIR/.genx/ai-consumer.json" . || exit 1
      fi
    fi
  )
}

for fw in "${FRAMEWORKS[@]}"; do
  # Where the default app leaves its FDC3 files for the fdc3 app to be compared with.
  fdc3_stash="$WORK_DIR/fdc3-$fw-default"
  rm -rf "$fdc3_stash"
  variants=(default full fdc3)
  # The chat panel is React only, like the AI gate in configure.js.
  [ "$fw" = "react" ] && variants+=(ai)
  for variant in "${variants[@]}"; do
    label="$fw-$variant"
    app_dir="$WORK_DIR/$label"
    rm -rf "$app_dir"
    echo "=== Generating $label into $app_dir"
    extra_args=()
    if [ "$variant" = "full" ]; then
      extra_args=(--routes "$(cat "$FIXTURE")")
      [ "$fw" = "react" ] && extra_args+=(--ui "$(cat "$DISPLAY_FIXTURE")")
    fi
    if [ "$variant" = "ai" ]; then
      extra_args=(--ui "$(cat "$AI_FIXTURE")")
    fi
    if [ "$variant" = "fdc3" ]; then
      extra_args=(--ui "$FDC3_UI")
    fi
    (
      cd "$WORK_DIR" || exit 1
      # `"${extra_args[@]}"` alone is an unbound-variable error on an empty array
      # under `set -u` in bash 3.2 (the macOS system bash).
      npx -y @genesislcap/genx@latest init "$label" -s "$SEED_DIR" -x --no-shell \
        --framework "$fw" --apiHost 'wss://localhost/gwf/' \
        ${extra_args[@]+"${extra_args[@]}"}
    ) || { FAILURES+=("$label: generation failed"); continue; }
    if [ "$variant" = "default" ] || [ "$variant" = "fdc3" ]; then
      fdc3_ui=()
      [ "$variant" = "fdc3" ] && fdc3_ui=("$FDC3_UI")
      echo "--- [$label] what FDC3 emits"
      node "$SEED_DIR/.genx/scripts/check-fdc3-emission.mjs" "$fw" "$app_dir/client" "$fdc3_stash" \
        ${fdc3_ui[@]+"${fdc3_ui[@]}"} || { FAILURES+=("$label: FDC3 emission checks failed"); continue; }
    fi
    if run_lint_checks "$app_dir" "$label"; then
      # Reclaim the app's node_modules straight away — CI runners are disk-tight and
      # each generated app installs well over a gigabyte.
      [ "${KEEP:-0}" = "1" ] || rm -rf "$app_dir"
    else
      FAILURES+=("$label: lint checks failed")
    fi
  done
done

echo
if [ ${#FAILURES[@]} -gt 0 ]; then
  echo "FAILED:"
  printf ' - %s\n' "${FAILURES[@]}"
  echo "Generated apps kept in $WORK_DIR for inspection"
  exit 1
fi

echo "All generated apps are lint-clean: ${FRAMEWORKS[*]} (default + full + fdc3, and ai for React)"
if [ "${KEEP:-0}" = "1" ]; then
  echo "Generated apps kept in $WORK_DIR"
elif [ "$OWNS_WORK_DIR" = "1" ]; then
  # Only ever remove a scratch dir this script created.
  rm -rf "$WORK_DIR"
fi
