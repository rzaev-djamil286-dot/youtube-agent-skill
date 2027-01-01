#!/bin/bash
D=$(dirname $(readlink -f $0)); M=$D/sherpa-onnx-nemo-ctc-giga-am-v2-russian-2025-04-19
$D/sherpa-onnx-v1.12.10-linux-x64-shared/bin/sherpa-onnx-offline --num-threads=4 --tokens=$M/tokens.txt --nemo-ctc-model=$M/model.int8.onnx "$@" 2>&1 | grep '^{'
