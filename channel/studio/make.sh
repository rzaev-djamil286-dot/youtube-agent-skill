#!/bin/bash
# В рабочей папке: bash make.sh voice | sheet [0,5,12] | render | mix | join
set -e; cd "$(dirname "$(readlink -f "$0")")"
case $1 in
voice) python3 voice.py;;
sheet) for i in 0 1 2; do node cap.js sheet $i 3 $2 & done; wait
  ffmpeg -v error -y -pattern_type glob -i 'sheet/*.jpg' -vf scale=230:-1,tile=8x11 -frames:v 1 sheet.jpg;;
render) for i in 0 1 2; do node cap.js render $i 3 30 & done; wait;;   # продолжает с места остановки; после правок сначала убери старую папку fr
mix) python3 mix.py;;
join) ffmpeg -v error -y -framerate 30 -i fr/%05d.jpg -i v/mix.wav -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p \
  -c:v libx264 -preset fast -b:v 8M -maxrate 12M -bufsize 20M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 256k -shortest -movflags +faststart film.mp4;;
*) echo "voice | sheet | render | mix | join"; exit 1;;
esac
