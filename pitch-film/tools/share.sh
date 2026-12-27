#!/usr/bin/env bash
# A lighter copy for sending around: two-pass 6 Mbps from the CRF 16 master.
# The grain is re-randomised 24 times a second, so the CRF 20 delivery runs ~24 Mbps.
#   tools/share.sh space      (or pov)
set -euo pipefail
cd "$(dirname "$0")/../${1:-space}/out"
film=${1:-space}
x=(-c:v libx264 -preset medium -b:v 6M -maxrate 9M -bufsize 12M -pix_fmt yuv420p
   -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv)
ffmpeg -hide_banner -loglevel error -y -i "adhdme-$film-master.mp4" "${x[@]}" -pass 1 -passlogfile "share-$film" -an -f mp4 /dev/null
# audio straight from the WAV master: AAC re-encoded from AAC overshoots the -2.2 dBTP ceiling
ffmpeg -hide_banner -loglevel error -y -i "adhdme-$film-master.mp4" -i ../build/soundtrack.wav -map 0:v -map 1:a "${x[@]}" -pass 2 -passlogfile "share-$film" -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "adhdme-$film-share.mp4"
rm -f "share-$film"*.log*
ls -la "adhdme-$film-share.mp4"
