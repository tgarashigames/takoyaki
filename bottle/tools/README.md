# 「瓶の中の、この部屋」の作り方

`game.js` は `src/a.js` から `src/f.js` を順につなげたものです。直すときは `src/` を直してから `build.sh` を動かします。
`room.bin` と `tex/*.webp` は、下の Python が作ります（Blender の Python モジュール `bpy` 5.x、numpy、Pillow が必要。作業場所は `/tmp/w` と書いてあります）。

1. `mh.py`, `char.py` 体。MakeHuman のデータを読み、服と骨組みをつける
2. `room.py` 船室の形
3. `tex.py`, `shade.py` 木、真鍮、革、布などの表面
4. `bake.py lamp 64`, `bake.py candle 64` 光の回り込みの焼き込み（それぞれ約15分）
5. `pano.py` 映り込み用の全周の絵
6. `export.py`, `finalize.py` `room.bin` と `tex/` への書き出し（この順）

確認は `play.cjs 幅 高さ 名前`。Playwright で最初から結末まで解きます。

## 使っているデータ

- 体、肌、髪、服、靴: MakeHuman の標準アセット（CC0）
- 部屋、家具、表面の模様: このゲームのために作ったもの
