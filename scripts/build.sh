#!/usr/bin/env bash
# Build the public site from the same LaTeX source used for local previews.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

if ! command -v tectonic >/dev/null; then
  if [[ $(uname -sm) != "Linux x86_64" ]]; then
    echo "Install Tectonic to build on this platform." >&2
    exit 1
  fi
  url=https://github.com/tectonic-typesetting/tectonic/releases/download/tectonic%400.17.0/tectonic-0.17.0-x86_64-unknown-linux-musl.tar.gz
  sha=8533d07f9ccbd7a65824b9e0459041bca34af1eb33daba48f59215593753a3b7
  curl --fail --silent --show-error --location --retry 3 "$url" -o "$work/tectonic.tar.gz"
  echo "$sha  $work/tectonic.tar.gz" | sha256sum --check
  tar -xzf "$work/tectonic.tar.gz" -C "$work" tectonic
  export PATH="$work:$PATH"
fi

tectonic --untrusted --keep-logs --outdir "$work" resume/main.tex
# Fail the deployment before replacing the last successful one-page download.
if ! grep -Fq 'Output written on main.xdv (1 page,' "$work/main.log" ||
    grep -Eq 'Overfull|Missing character:' "$work/main.log"; then
  echo "Check the résumé for extra pages, overflow or missing characters." >&2
  exit 1
fi

mkdir -p dist
cp index.html favicon.svg 404.html dist/
cp -R assets previews dist/
cp "$work/main.pdf" dist/Saumya-Kale.pdf
