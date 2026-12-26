# とうがらしGAMES

https://tgarashigames.com/ のサイト一式。スマホやパソコンのブラウザで、登録なし・無料で遊べるミニゲーム集。

ビルドはなく、置いてあるファイルがそのまま GitHub Pages で公開される。**`main` に入れると、すぐ本番に出る。**

## どこに何があるか

| 場所 | 中身 |
| --- | --- |
| `index.html` | トップページ。並べるゲームは `games.js` から読む |
| `games.js` | ゲームの登録簿。書き方の決まりは、ファイルの頭のコメントにある |
| `<id>/` | ゲーム1本ごとのフォルダ。https://tgarashigames.com/<id>/ になる |
| `matsuri/` `yuenchi/` `dasshutsu/` | ゲーム集のページ（祭りばやし、ゆうやけ遊園地、真夜中の非常口） |
| `guide.html` `guide-<id>.html` | 遊び方と攻略 |
| `about.html` `privacy.html` `contact.html` `updates.html` | 運営者情報、プライバシーポリシー、お問い合わせ、更新履歴 |
| `lib/` | どのゲームも使う部品（下の表） |
| `img/` | アイコン `icon-<id>.webp`、シェア用の絵 `og/<id>.jpg`、遊んでいる映像 `play/<id>.mp4` と `.webp` |
| `firebase/firestore.rules` | ランキングと対戦のデータベースのルール |
| `.github/x/` | X の自動投稿。決まりは [`playbook.md`](.github/x/playbook.md) |
| `.github/pages/` | 全ページの確認 |

`.github` の中はサイトには出ない。ただしリポジトリは公開なので、鍵やパスワードはどこにも書かない。

### 共通の部品

くわしい使い方は、それぞれのファイルの頭に書いてある。

| ファイル | 役目 |
| --- | --- |
| `lib/tg-record.js` | 自己ベスト、遊んだ回数、ランキング、シェア。新しいゲームはこれを使う |
| `lib/tg-board.js` | ランキングの上位20人の読み書き |
| `lib/tg-room.js` | 2台のスマホをつなぐ部屋と、レート戦 |
| `lib/tg-ga.js` | アクセス解析。本番のドメインでだけ動く |
| `lib/matsuri-feel.js` `lib/matsuri-share.js` | 祭りばやしの屋台の手ざわりと、結果の絵札 |

## 手元で見る

このフォルダで、どちらかを動かして http://localhost:8000/ をひらく。

```
python -m http.server 8000
npx http-server -p 8000
```

`localhost` でも、ランキングと対戦は**本番のデータベース**につながる。試しに出した点数は本番のランキングに載り、ゲームの側からは消せない。

## 新しいゲームを出すとき

1. `<id>/index.html` を作る。id は英小文字と数字で20文字まで。`<title>`、`description`、`og:image` を入れる。作っている間は `noindex` を入れておく
2. `img/icon-<id>.webp`（400×400）と `img/og/<id>.jpg`（1200×630）を作る
3. `games.js` に1つ足して `live:true` にする。**`noindex` を外す**
4. `sitemap.xml` にページを足す。`guide-<id>.html` を作ったら、それも足す
5. `updates.html` に書く
6. ランキングや対戦に名前を送るなら、`privacy.html` のゲームの一覧に足す
7. 点数が1000万をこえるゲームや、速すぎるタイムを断りたいゲームは、`firebase/firestore.rules` の `scoreOk` に1行足す

3 と 4 の入れ忘れは、下の確認で見つかる。5 から 7 は見つからないので、自分で見る。

## 自動で動くもの

| 名前 | いつ | すること |
| --- | --- | --- |
| 全ページを確認 | プルリクエスト | 全ページをブラウザでひらき、エラー、切れたリンク、入れ忘れを探す |
| Firestoreのルールを反映 | `firebase/firestore.rules` が `main` に入ったとき | 本番のルールを入れかえる |
| Xの投稿ストックを確認 | X の投稿を変えるプルリクエスト | 投稿の決まりを守っているか見る |
| Xの自動運用 | 1日4回と、日曜の朝 | 投稿の予約を足す、数字を集める |

ファイルの確認だけなら、手元でもすぐできる（Node.js 22）。

```
node .github/pages/check.mjs
```

## 直すときに気をつけること

- `bottle/game.js` は `bottle/tools/src/` をつなげて作ったもの。直すのは `src/` のほう（[作り方](bottle/tools/README.md)）
- `jinja/game.js` はまとめて縮めたあとのファイルで、元のソースはこのリポジトリにない
- 連戦じゃんけんの遊び方や通信を変えたら、`janken/index.html` の `VER` と、読みこむ `?v=` を上げる。古い画面の人と当たらないようにするため
- 祭りばやしの4つの屋台は、Firebase の設定、使えない名前の一覧、広告の処理をそれぞれのファイルに持っている。直すときは4つとも直す
