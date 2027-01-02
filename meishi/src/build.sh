#!/bin/sh
# src/gl.js と three.js（0.170.0）を1つにまとめて ../gl.js を作る。 npm i three@0.170.0 esbuild を済ませた場所を B に入れて動かす
cd "$(dirname "$0")" && NODE_PATH="$B/node_modules" "$B/node_modules/.bin/esbuild" gl.js --bundle --minify --format=iife --global-name=GL --target=es2020 --loader:.hdr=binary --outfile=../gl.js
