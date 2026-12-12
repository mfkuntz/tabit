#!/bin/sh
# Writes /config.js for the static (nginx) apps from the container environment,
# so one prebuilt image works for any domain. Runs from /docker-entrypoint.d.
#
# RUNTIME_CONFIG_KEYS (set in each Dockerfile) is the allowlist: everything
# written here is public, so never add a secret to it. Unset or empty variables
# are left out and the app falls back to the value baked in at build time.
set -eu

OUT_DIR=/tmp/runtime-config
mkdir -p "$OUT_DIR"

# Values end up inside a double-quoted JS string.
js_escape() {
  printf '%s' "$1" | tr -d '\000-\037' | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g'
}

{
  printf 'self.__TAB_ENV__ = {'
  sep=''
  for key in $RUNTIME_CONFIG_KEYS; do
    value="$(printenv "$key" || true)"
    [ -n "$value" ] || continue
    printf '%s"%s":"%s"' "$sep" "$key" "$(js_escape "$value")"
    sep=','
  done
  printf '};\n'
} > "$OUT_DIR/config.js.tmp"
mv "$OUT_DIR/config.js.tmp" "$OUT_DIR/config.js"
