#!/usr/bin/env bash
set -euo pipefail

# Render the approved AHMEDKO mark into Android legacy and adaptive launcher assets.
command -v rsvg-convert >/dev/null 2>&1 || {
  echo "::error::librsvg (rsvg-convert) is required to render the AHMEDKO icon."
  exit 1
}
test -s icon.svg
test -s icon-foreground.svg
RES="android/app/src/main/res"
mkdir -p "$RES/values" "$RES/mipmap-anydpi-v26"

cat > "$RES/values/ic_launcher_background.xml" <<'XML'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#071A35</color>
</resources>
XML

for entry in "mdpi:48" "hdpi:72" "xhdpi:96" "xxhdpi:144" "xxxhdpi:192"; do
  density="${entry%%:*}"
  pixels="${entry##*:}"
  dir="$RES/mipmap-$density"
  mkdir -p "$dir"
  rsvg-convert -w "$pixels" -h "$pixels" icon.svg -o "$dir/ic_launcher.png"
  cp "$dir/ic_launcher.png" "$dir/ic_launcher_round.png"
  # Android adaptive foreground is transparent and stays within the central safe area.
  rsvg-convert -w "$((pixels * 9 / 4))" -h "$((pixels * 9 / 4))" icon-foreground.svg -o "$dir/ic_launcher_foreground.png"
done

for name in ic_launcher ic_launcher_round; do
  cat > "$RES/mipmap-anydpi-v26/$name.xml" <<XML
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
XML
done

echo "AHMEDKO launcher icons generated from the approved brand artwork."
