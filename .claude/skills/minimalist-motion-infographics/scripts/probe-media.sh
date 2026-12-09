#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <media-file>"
  exit 2
fi

FILE="$1"
if ! command -v ffprobe >/dev/null 2>&1; then
  echo "ffprobe is not installed or not on PATH." >&2
  exit 127
fi
if [[ ! -f "$FILE" ]]; then
  echo "File not found: $FILE" >&2
  exit 1
fi

ffprobe -v error \
  -show_entries format=filename,duration,size,bit_rate \
  -show_entries stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels \
  -of json "$FILE"
