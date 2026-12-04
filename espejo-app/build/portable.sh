#!/bin/bash
# Crea dist/EspejoNavideno-portable.tar.gz: carpeta que se ejecuta sin instalar nada.
set -e
cd "$(dirname "$0")/.."
[ -d dist/linux-unpacked ] || npx electron-builder --linux dir --publish never
OUT=dist/EspejoNavideno
rm -rf "$OUT" && mkdir -p "$OUT"
cp -a dist/linux-unpacked "$OUT/datos"
gcc -O2 -static -s -o "$OUT/Espejo-Navideno" build/launcher/launcher.c
cp build/icon.png "$OUT/datos/icono.png"
cp build/LEEME.txt "$OUT/LEEME.txt"
tar -C dist -czf dist/EspejoNavideno-portable.tar.gz EspejoNavideno
ls -la dist/EspejoNavideno-portable.tar.gz
