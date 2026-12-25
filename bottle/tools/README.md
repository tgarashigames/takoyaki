# 「瓶の中の、この部屋」の作り方

`game.js` は `src/` の a, b, c, d, g, e, f を順につなげたものです。直すときは `src/` を直してから `build.sh` を動かします。
`room.bin` と `tex/*.webp` は、下の Python が作ります（Blender の Python モジュール `bpy` 5.x、numpy、Pillow が必要。作業場所は `/tmp/w` と書いてあります）。

1. `mh.py`, `char.py` 体。MakeHuman のデータを読み、服と骨組みをつける
2. `room.py` 船室の形
3. `tex.py`, `shade.py` 木、真鍮、革、布などの表面
4. `bake.py lamp 64`, `bake.py candle 64` 光の回り込みの焼き込み（それぞれ約15分）
5. `pano.py` 映り込み用の全周の絵
6. `export.py`, `finalize.py` `room.bin` と `tex/` への書き出し（この順）
7. `lod.mjs room.bin` 瓶の中の部屋や影に使う、粗い形を `room.bin` に足す（npm の `meshoptimizer` が必要。`finalize.py` のあとに毎回）
8. `light.py` 焼いた光に残る粒（暗い所で赤や青の点に見える）を取り、絵を小さくする（`finalize.py` のあとに毎回）

確認は `play.cjs 幅 高さ 名前 [a|b]`。Playwright で最初から結末まで解きます（a は前半、b は後半だけ）。

鍵の形、床のレール、扉の光、日誌の接写は `src/g.js`。右手の握り方と腕の動きは `src/d.js` の `HANDS`, `RH`, `posture`。右手の動かし方と持ちなおしは `src/e.js` の `handTick`, `pullCork`。
結末は、満ちた瓶を傾けて（`prT` → `S.pr`、`finale`）、小さな自分を手のひらへ出す場面です。上の画面のループ（`drawLoop`）は、部屋26倍・部屋・瓶の中の部屋の3つを重ね、カメラを固定点から26倍離しながら半周させています。1周の始めと終わりは同じ絵になるので、つなぎ目は出ません。カメラと瓶の間に来た体は、シェーダの `dist` で点々に消しています。

穴から見える大きな手も別の動きではなく、手元の手をそのまま26倍にして描いています（`big`）。鍵は、先が瓶の口に入った瞬間に穴から落ちてきます（`letFall`）。日誌の文章は `index.html` と `g.js` の `WORDS` の両方にあります。

## 使っているデータ

- 体、肌、髪、服、靴: MakeHuman の標準アセット（CC0）
- 部屋、家具、表面の模様: このゲームのために作ったもの
