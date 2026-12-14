#!/bin/bash
# ---------------------------------------------------------------
# Ekstrak SEMUA aset eksternal ke folder ini, supaya situs mandiri:
#   1. Gambar dari CDN Framer   -> assets/img/
#   2. Font Switzer (Fontshare) -> assets/fonts/ + assets/css/fonts.css
#   3. Lenis (smooth scroll)    -> assets/vendor/lenis.min.js
# lalu semua referensi di data/site.js & file HTML diubah ke file lokal.
# Mac: klik dua kali file ini. Terminal: bash download-images.command
# ---------------------------------------------------------------
cd "$(dirname "$0")" || exit 1
mkdir -p assets/img assets/fonts assets/vendor
fail=0

echo "== 1/3  Gambar =="
[ -f data/site.backup.js ] || cp data/site.js data/site.backup.js
urls=$(grep -oE 'https://framerusercontent\.com/images/[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)' data/site.js | sort -u)
total=$(printf "%s\n" "$urls" | grep -c .)
n=0
for u in $urls; do
  n=$((n+1))
  f="assets/img/$(basename "$u")"
  if [ ! -s "$f" ]; then
    printf "  [%s/%s] %s\n" "$n" "$total" "$f"
    if ! curl -fsSL "${u}?scale-down-to=1600" -o "$f"; then
      echo "     gagal: $u"; rm -f "$f"; fail=$((fail+1)); continue
    fi
  fi
  perl -pi -e "s#\Q$u\E#$f#g" data/site.js
done
echo "  $((total)) gambar diproses."

echo "== 2/3  Font Switzer =="
if grep -q 'api.fontshare.com' index.html; then
  css=$(curl -fsSL 'https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap')
  if [ -n "$css" ]; then
    for f in $(printf "%s" "$css" | grep -oE '//cdn\.fontshare\.com/wf/[A-Za-z0-9/_.-]+' | sort -u); do
      out="assets/fonts/$(basename "$f")"
      [ -s "$out" ] || curl -fsSL "https:$f" -o "$out" || { echo "     gagal: $f"; fail=$((fail+1)); }
    done
    printf "%s\n" "$css" | perl -pe 's#(?:https:)?//cdn\.fontshare\.com/wf/(?:[A-Za-z0-9_.-]+/)*([A-Za-z0-9_.-]+)#../fonts/$1#g' > assets/css/fonts.css
    for h in *.html; do
      perl -ni -e 'print unless /rel="preconnect" href="https:\/\/api\.fontshare\.com"/' "$h"
      perl -pi -e 's#<link rel="stylesheet" href="https://api\.fontshare\.com[^"]*">#<link rel="stylesheet" href="assets/css/fonts.css">#' "$h"
    done
    echo "  Font tersimpan di assets/fonts/"
  else
    echo "  gagal mengambil CSS font dari Fontshare"; fail=$((fail+1))
  fi
else
  echo "  sudah lokal."
fi

echo "== 3/3  Lenis (smooth scroll) =="
if grep -q 'cdn.jsdelivr.net/npm/lenis' project.html; then
  if curl -fsSL 'https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js' -o assets/vendor/lenis.min.js; then
    perl -pi -e 's#https://cdn\.jsdelivr\.net/npm/lenis@[^"]*#assets/vendor/lenis.min.js#' project.html
    echo "  Lenis tersimpan di assets/vendor/"
  else
    echo "  gagal mengunduh Lenis"; fail=$((fail+1))
  fi
else
  echo "  sudah lokal."
fi

echo ""
if [ "$fail" -eq 0 ]; then echo "Selesai: semua aset sudah lokal."; else echo "Selesai dengan $fail kegagalan (jalankan ulang untuk mencoba lagi)."; fi
exit "$fail"
