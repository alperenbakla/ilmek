#!/bin/sh
# Yayın klasörünü hazırlar: oyun + iPhone/Android ana ekran bilgileri
set -e
mkdir -p "$1"
cp web/*.png web/manifest.webmanifest web/cevrimdisi.js "$1/"
sed '/<title>/r web/bas.html' index.html > "$1/index.html"
grep -q ILMEK_YAYIN=1 "$1/index.html"
