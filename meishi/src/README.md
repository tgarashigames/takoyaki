# 名刺は、下から失礼します（試作）

- 決まりは `sim.js`、中身（人・せりふ・層・途中で起きること）は `data.js`、進み方は `game.js`、絵は `src/gl.js`（→ `gl.js`）、音は `snd.js`。
- **途中で起きることを増やす：** `data.js` の `EVENTS` に1行足す。`type` は pass（通りすがり）、peek（上からのぞく）、opp（相手が何かする）、title（肩書きがのびる）、chime（全員とまる）、lift（上りのエレベーター）。新しい動きは `game.js` の `RUN` に足す。`rare: 100` と書くと、100分の1のくじ引きになる（レア演出用。まだ1つもない）。
- **せりふを増やす：** `data.js` の `PEOPLE` に足して、`src/voice.py make` → `src/voice.py pack`。字幕に読点を残したいときは `voice.py` の `SUB` に書く。
- **景色：** `src/haikei.py`（道具）と `src/sou.py`（層ごとの中身）を Blender（bpy 5.1）で描き、`src/webp.py` で webp にする。人の元は `../jidoudoor/a/*.glb` を meshopt なしに書き直したもの。恐竜は `src/kyoryu.py`。
- **むずかしさ：** `node src/bot.cjs 300`。
- 声：VOICEVOX（青山龍星・四国めたん・春日部つむぎ・雨晴はう・もち子さん・小夜/SAYO）。人：Microsoft Rocketbox（MIT、`a/LICENSE-rocketbox.txt`）。
- まだ付けていないもの：3か国語、シェア、ランキング、トップに戻るボタン、「次はこれ」、遊び方のページ。
