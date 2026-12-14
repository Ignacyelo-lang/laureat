#!/usr/bin/env bash
# Buduje Laureat.ipa (bez podpisu Apple) na Linuksie — bez Maca i bez Xcode.
# Wymaga: clang + lld (ld64.lld) i iOS SDK (np. iPhoneOS16.5.sdk z github.com/theos/sdks).
# Użycie: ios/build-linux.sh <ścieżka-SDK> <katalog-www> <wyjście.ipa> [wersja] [numer-buildu]
set -euo pipefail

SDK="$1"; WWW="$2"; OUT="$3"; VERSION="${4:-1.0}"; BUILD="${5:-1}"
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="$HERE/Laureat"
WORK="$(mktemp -d)"
APP="$WORK/Payload/Laureat.app"
mkdir -p "$APP"

CLANG="${CLANG:-clang}"
echo "→ kompilacja (arm64-apple-ios15.0)…"
"$CLANG" -target arm64-apple-ios15.0 -isysroot "$SDK" \
  -fobjc-arc -fmodules -O2 -Wall -Werror=objc-method-access \
  -fuse-ld=lld -Wl,-adhoc_codesign -Wl,-dead_strip \
  "$SRC/main.m" -framework UIKit -framework WebKit -framework Foundation \
  -o "$APP/Laureat"

echo "→ zasoby…"
sed -e "s/__VERSION__/$VERSION/" -e "s/__BUILD__/$BUILD/" "$SRC/Info.plist" > "$APP/Info.plist"
printf 'APPL????' > "$APP/PkgInfo"
cp "$SRC"/Icons/*.png "$APP/"
cp -R "$WWW" "$APP/www"
# pliki niepotrzebne w aplikacji natywnej (service worker i manifest PWA)
rm -f "$APP/www/sw.js"

echo "→ pakowanie…"
mkdir -p "$(dirname "$OUT")"
OUT_ABS="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"
rm -f "$OUT_ABS"
(cd "$WORK" && zip -qry "$OUT_ABS" Payload)
rm -rf "$WORK"
ls -la "$OUT_ABS"
