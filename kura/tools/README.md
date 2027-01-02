# 蔵からの脱出：作り方のメモ

- `main.js` 進行・操作・カメラ・ヒント、`world.js` 1階、`world2.js` 2階と木と木箱、`papers.js` かぎ・図面・絵日記、`out.js` 結末の外、`audio.js` 音、`lang.js` 韓国語と英語。
- `snd/se.bin` と `snd/se2.bin` は効果音のまとめ。先頭の4バイトが見出しの長さ、次が `{名前:[始まり, 長さ]}` のJSON、そのあとに mp3 が続く。`se.bin` は始める前に読む。
- 効果音は効果音ラボと小森平の素材。素材として配り直すことはできないので、1本ずつのファイルでは置かない。
- 韓国語と英語は、日本語の文をそのままキーにして `lang.js` に書く。蔵の中の札や瓶の字も同じ。

## 確かめ方

`h.cjs` は jsdom と headless-gl で動かす試験の台。three と同じフォルダーに `jsdom gl esbuild @napi-rs/canvas` を入れ、`font/` に Shippori Mincho と Kiwi Maru を置く。

    SITE=<kura のフォルダー> L=en FROM=win,box,bell SEG=A SPD=14 xvfb-run -a node h.cjs play.cjs 360 640

`seg.sh 言語 幅 高さ 名前` で、始まりから結末までを5つに分けて同時に通す。
