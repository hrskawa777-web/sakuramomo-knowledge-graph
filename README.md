# サクラとモモの知識グラフ（SakuraMomo Knowledge Graph）

YouTube チャンネル「サクラとモモの数学・物理教室」の講義動画を、知識のつながり（前提・応用・発展・関連）からたどれる学習サイトです。

**サイト：https://hrskawa777-web.github.io/sakuramomo-knowledge-graph/**

- 知識ノードを選ぶと、説明・代表的な式・講義動画・前提知識・この先に学ぶ内容が表示されます。
- 「局所グラフ」で選んだノードの周りだけを表示できます。左の「分野」「難易度」で絞り込めます。
- ディープリンク：`?node=<ノードID>`（例 `?node=taylor_theorem`）、`?video=<動画ID>`（例 `?video=calculus_01a_1`）。
- 載せている講義動画は、一般公開を確認したものだけです。動画は YouTube（youtube-nocookie.com）の埋め込みで再生します。

## このリポジトリについて

このリポジトリは公開用で、ビルド不要の静的ファイル（HTML / CSS / JavaScript / JSON / 画像）だけを置いています。GitHub Pages（main ブランチのルート）から配信しています。
内容の更新は、管理用の別リポジトリでデータを検査したうえでここへ反映しています（このリポジトリを直接編集しないでください）。

```text
index.html  css/  js/       画面（素の HTML・CSS・ES Modules）
data/                       知識ノード・関係・講義動画・講座・分類（JSON）
assets/                     アイコンとキャラクター画像（サクラ・モモ）
vendor/                     同梱ライブラリ（Cytoscape.js・KaTeX、各フォルダーに LICENSE）
```

ローカルで見るとき：このフォルダーで `python -m http.server 8000 --bind 127.0.0.1` を実行し、http://localhost:8000/ を開いてください。

## ライセンス

[LICENSE.md](LICENSE.md) を見てください。
