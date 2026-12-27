#!/usr/bin/env bash
# Frames + soundtrack -> master (CRF 16) and delivery (CRF 20), BT.709, 30 fps.
#   tools/encode.sh space      (or pov)
set -euo pipefail
cd "$(dirname "$0")/.."
film=${1:-space}
cd "$film"

n=$(ls out/frames | grep -cE '^f[0-9]{5}\.png$')
echo "encoding $n frames of $film"
common=(-framerate 30 -i out/frames/f%05d.png -i build/soundtrack.wav
  -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"
  -c:v libx264 -preset slow -pix_fmt yuv420p
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv
  -c:a aac -b:a 320k -ar 48000 -movflags +faststart -shortest)

ffmpeg -hide_banner -loglevel error -y "${common[@]}" -crf 16 "out/adhdme-$film-master.mp4"
ffmpeg -hide_banner -loglevel error -y "${common[@]}" -crf 20 "out/adhdme-$film.mp4"
ls -la out/*.mp4
