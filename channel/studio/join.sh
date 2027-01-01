#!/bin/bash
# join.sh NN имя — сводит звук, собирает и проверяет ролик
cd "$(dirname "$0")/$1"; python3 mix.py
want=$(python3 -c "import json;print(round(json.load(open('tl.json'))['dur']*30))"); echo "кадров $(ls fr|wc -l) из ~$want"
ffmpeg -v error -y -framerate 30 -i fr/%05d.jpg -i v/mix.wav -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -preset fast -b:v 8M -maxrate 12M -bufsize 20M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 256k -shortest -movflags +faststart ../out/$2.mp4
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames -of csv=p=0 ../out/$2.mp4
ffmpeg -hide_banner -i ../out/$2.mp4 -vf "blackdetect=d=0.1:pix_th=0.03,freezedetect=n=0.0005:d=1" -af ebur128=peak=true -f null - 2>&1 | grep -E "black_start|freeze_start|^ +I:|Peak:"
ffmpeg -v error -y -i ../out/$2.mp4 -vf "fps=1/2,scale=200:-1,tile=14x2" -frames:v 1 ../out/$2-sheet.jpg
