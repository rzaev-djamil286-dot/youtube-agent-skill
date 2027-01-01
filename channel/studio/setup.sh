#!/bin/bash
# bash channel/studio/setup.sh <рабочая папка> <папка выпуска>
# Собирает студию в одной папке и скачивает голос, распознавание, шрифт и three.js (около 400 МБ).
set -e
H=$(cd "$(dirname "$0")" && pwd); E=$(cd "$2" && pwd); mkdir -p "$1"; cd "$1"
cp "$H"/{kit.js,stage.js,film.html,cap.js,say.py,voice.py,asr.sh,make.sh} .; cp "$E"/{film.js,lines.txt,tl.json,mix.py} .
get(){ [ -s "$1" ] || { curl -fsSL -o "$1.part" "$2" && mv "$1.part" "$1"; }; }
V=https://github.com/Gandalf-Rus/reader-voices/releases/download/voices-ru-v1
G=https://github.com/k2-fsa/sherpa-onnx/releases/download
get model.onnx $V/model.onnx; get manifest.json $V/manifest.json
get Oswald.ttf 'https://raw.githubusercontent.com/google/fonts/main/ofl/oswald/Oswald%5Bwght%5D.ttf'
get s.tar.bz2 $G/v1.12.10/sherpa-onnx-v1.12.10-linux-x64-shared.tar.bz2
get m.tar.bz2 $G/asr-models/sherpa-onnx-nemo-ctc-giga-am-v2-russian-2025-04-19.tar.bz2
[ -d sherpa-onnx-v1.12.10-linux-x64-shared ] || tar xf s.tar.bz2
[ -d sherpa-onnx-nemo-ctc-giga-am-v2-russian-2025-04-19 ] || tar xf m.tar.bz2
[ -e three ] || git clone -q --depth 1 -b r188 https://github.com/mrdoob/three.js three
echo "готово: $PWD"
