# 4つに分けて、始まりから結末まで。使い方: seg.sh 言語 幅 高さ 名前
export L=$1; r(){ timeout 70 xvfb-run -a node h.cjs play.cjs $W $H > out/$N-$1.log 2>&1; }
W=$2;H=$3;N=$4; export SPD=${SPD:-14}
(export SEG=0; r 0)& (export FROM=win,box,bell SEG=A; r A)& (export FROM=win,box,bell,key,oil SEG=B; r B)&
(export FROM=win,box,bell,key,oil,tree SEG=C7; r C7)& (export FROM=win,box,bell,key,oil,tree,num SEG=C8 ESC=57; r C8)& wait
for f in 0 A B C7 C8; do echo "$N $f $(grep -c '^ ok ' out/$N-$f.log) $(grep -E 'FAIL|^ERR|rror' out/$N-$f.log | head -6 | cut -c1-300)"; done
