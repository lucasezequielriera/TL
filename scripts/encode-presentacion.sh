#!/usr/bin/env bash
# Regenera public/presentacion-web.mp4 desde public/presentacion.mp4 (si existe).
# Requiere ffmpeg instalado.

set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/public/presentacion.mp4"
DST="$ROOT/public/presentacion-hd.mp4"

if [[ ! -f "$SRC" ]]; then
  echo "No está $SRC — colocá ahí el video maestro y volvé a ejecutar."
  exit 1
fi

ffmpeg -y -i "$SRC" \
  -vf "scale=1080:-2:flags=lanczos,unsharp=3:3:0.4" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 17 -preset medium \
  -movflags +faststart \
  -c:a aac -b:a 160k -ac 2 \
  "$DST"

ls -lh "$DST"
