#!/bin/bash
# sheet.sh [номера кадров] — из папки выпуска
mkdir -p old; [ -d sheet ] && mv sheet old/s$(date +%s%N); for i in 0 1 2; do timeout 560 node cap.js sheet $i 3 $1 & done; wait
ffmpeg -v error -y -pattern_type glob -i 'sheet/*.jpg' -vf scale=${2:-230}:-1,tile=${3:-10x8} -frames:v 1 sheet.jpg
