#!/bin/bash
# render.sh — кадры в fr/, продолжает с места остановки
for i in 0 1 2; do node cap.js render $i 3 30 > r$i.log 2>&1 & done; wait; echo "$(ls fr | wc -l) кадров"
