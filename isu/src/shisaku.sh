#!/bin/sh
# 試作をひとつのフォルダにまとめる。sh src/shisaku.sh 出力フォルダ
cd "$(dirname "$0")/.." && O=$1 && mkdir -p $O/lib $O/img
cp data.js lang.js game.js $O/ && cp img/*.webp ../img/icon-*.webp $O/img/ && cp ../lib/tg-record.js ../lib/tg-lang.js ../lib/tg-next.js $O/lib/
sed -i "s#a.href = base + g\[0\]#a.href = 'https://tgarashigames.com/' + g[0]#" $O/lib/tg-next.js
sed -e '/tg-ga.js/d' -e 's#\.\./lib/#lib/#g' -e 's#data-home="tl"#data-home="tl" data-home-url="https://tgarashigames.com/"#' -e 's#<title>椅子の上の服#<title>椅子の上の服（試作）#' -e 's#<script src="game.js">#<script>window.ISU_TRY=1</script><script src="game.js">#' index.html > $O/index.html
