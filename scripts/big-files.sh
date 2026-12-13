#!/usr/bin/env bash
# Bestanden die te groot zijn voor Cloudflare Workers (grens 25 MiB per bestand, 13 december 2026).
# Nu is dat alleen /you/are/awesome/druid.pdf (36 MiB, het Druid Compendium van 29 oktober).
#
#   big-files.sh media    In de build-job, vóór push-media.sh: kopieert elk te groot bestand uit dist
#                         naar MEDIA_OUT en zet het in manifest.txt, zodat het ook op
#                         media.wowforever.be staat. dist zelf blijft ongemoeid (GitHub Pages serveert
#                         het bestand gewoon zoals vroeger).
#   big-files.sh workers  In de Workers-job, op de uitgepakte dist: schrijft .assetsignore (het bestand
#                         gaat niet mee naar Workers) en _redirects (301 naar media.wowforever.be),
#                         zodat het oude adres blijft werken.
set -euo pipefail
MODE=${1:?media of workers}
DIST=${DIST:-dist}
OUT=${MEDIA_OUT:-media-out}
MEDIA=${MEDIA_URL:-https://media.wowforever.be}
LIMIT=$((24 * 1024 * 1024)) # wat marge onder 25 MiB
cd "$DIST"
big=$(find . -type f -size +${LIMIT}c ! -name '.*' | sed 's|^\./||' | sort)
if [ -z "$big" ]; then echo "big-files: geen te grote bestanden"; exit 0; fi
case "$MODE" in
  media)
    mkdir -p "../$OUT"; touch "../$OUT/manifest.txt"
    while read -r p; do
      mkdir -p "../$OUT/$(dirname "$p")"
      cp "$p" "../$OUT/$p"
      sha=$( (sha1sum "$p" 2>/dev/null || shasum -a 1 "$p") | cut -d' ' -f1)
      grep -v "^$p " "../$OUT/manifest.txt" > "../$OUT/manifest.tmp" || true
      echo "$p $sha" >> "../$OUT/manifest.tmp"
      sort "../$OUT/manifest.tmp" > "../$OUT/manifest.txt"; rm "../$OUT/manifest.tmp"
      echo "big-files: $p naar $OUT"
    done <<< "$big"
    ;;
  workers)
    while read -r p; do
      echo "$p" >> .assetsignore
      echo "/$p $MEDIA/$p 301" >> _redirects
      echo "big-files: $p niet naar Workers, 301 naar $MEDIA/$p"
    done <<< "$big"
    ;;
  *) echo "onbekende modus $MODE"; exit 1 ;;
esac
