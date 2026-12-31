#!/bin/zsh
# Double-click after editing main.tex. Only a one-page build replaces the download.
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/override:$PATH"
export LC_ALL=C
build=$(mktemp -d "${TMPDIR:-/tmp}/saumya-resume.XXXXXXXX")
tectonic --untrusted --only-cached --keep-logs --outdir "$build" main.tex
pages=$(pdfinfo "$build/main.pdf" | awk '/^Pages:/ {print $2}')
if [[ "$pages" != 1 ]] || grep -Eq 'Overfull|Missing character:' "$build/main.log"; then
  echo "The new PDF has $pages pages or a layout error. Portfolio PDF unchanged. Review $build/main.log."
  exit 1
fi
cp "$build/main.pdf" ../Saumya-Kale.pdf
echo "Updated the one-page download in Portfolio/Saumya-Kale.pdf"
