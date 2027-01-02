# 絵と声の作り方

人・服・髪・手は MakeHuman の素材（CC0）、部屋と箱は自作。Blender（pip の `bpy` 5.3.1）で光の計算をして、静止画にしてから使う。人物写真や実在の人は使っていない。

1. 素材：Ubuntu の `makehuman-data_1.1.1-1_all.deb` を `/tmp/dl/mh` に、npm の `ara3d-data@1.4.0`（CC0）を `/tmp/dl/npm/ara3d-data-1.4.0` に広げる。
2. `e/` を `/tmp/t` に写し、`sprites.py`（人）、`hand.py`（手）、`lab.py` と `bg.py`（箱と部屋）、`chin.py`（あごの高さ）を動かす。使い方は `pack.py` が読む名前（near / front / bg / hand .png）に合わせる。
   - 手：`hand.py -- 300 32 hand.png 4`
   - 人：`sprites.py -- 0,1,2 1 <出力>`
   - 笑顔と半目とバンザイ：`sprites.py -- 0,1,2 1 <出力> ok`、最初のティッシュ：`tis.py -- 24`（tissue.png）、みかん：`mikan.py -- 40`（mikan.png）
   - 部屋：`bg.py -- all 330 24 bg.png`、近くの帯：`bg.py -- all 620 30 near.png -.72,.2`、手前のふち：`bg.py -- front 700 6 front.png`
3. `pack.py <人の絵> <ほかの絵> <ものの絵>` で `img/` と `dims.js` を作る。
4. 声：`voice.py`（VOICEVOX）。むずかしさは `bot.cjs`、通しの画面は `play.cjs <出力> <幅> <高さ>`、指の動きと音は `real.cjs <フォルダ>` で確かめる。

## 変なものとレア演出

- 人ではないもの：`objs.py -- all 24 <ものの絵>`、うしろ姿：`back.py -- 1 24 <人の絵>`、手・札・小さい箱・窓の外の絵：`extra.py`
- 種類と確率は `../odd.js`、出しかたは `../main.js` の `deck()`。
- 1つずつ出して確かめる：`node odd.cjs <出力> 360 640 '{"odd":["tofu"]}' '{"ev":"yoru","at":[3]}'`

公開用のアイコン、シェア画像、動画は `rel.cjs`（先頭の説明のとおり）。韓国語と英語は `../lang.js` に直接書く（セリフを足したら、そこにも足す）。
