# おはなしの森

親子で楽しむ物語を掲載する静的Webサイトです。Astroで構築し、GitHub Pagesで公開しています。

## 技術構成

- **Astro**：Webサイトの生成
- **Markdown**：シリーズ・編・物語の本文とメタデータの管理
- **GitHub**：ソースコードの管理
- **GitHub Pages**：サイトのホスティング
- **GitHub Actions**：更新時のビルドとデプロイ

## ローカルでの起動

Node.jsとnpmを利用できる環境で、プロジェクトのルートディレクトリから実行します。

```powershell
npm install
npm run dev
```

表示されたローカルURL（通常は `http://localhost:4321/`）をブラウザで開きます。

## ビルド

```powershell
npm run build
```

生成物は `dist/` に出力されます。

## 公開

`main` ブランチへの push を契機に GitHub Actions がビルド・デプロイします。

```powershell
git add .
git commit -m "変更内容を記述"
git push
```

## ディレクトリ構成

```text
.
├── docs/                 # 設計・運用ドキュメント
├── public/               # そのまま配信する静的ファイル
├── scripts/              # 補助スクリプト（リンクチェックなど）
├── src/
│   ├── components/       # Headerなど再利用する部品
│   ├── content/
│   │   ├── series/       # シリーズ情報
│   │   ├── arcs/         # 編の情報
│   │   └── stories/      # 個々の物語
│   ├── layouts/          # 共通レイアウト
│   ├── pages/            # URLに対応するページ
│   └── styles/           # 共通CSS
├── astro.config.mjs
└── package.json
```

実際のファイル構成と異なる場合は、実装に合わせてこの一覧を更新してください。

## ドキュメント

- [システム構成](docs/architecture.md)
- [コンテンツ管理](docs/content-management.md)
- [ビルド・デプロイ](docs/deployment.md)
- [開発メモ・変更履歴](docs/development-notes.md)

## 重要な注意

公開・非公開の設定は、Webサイトにページを生成するかどうかを制御するものです。GitHubリポジトリがPublicの場合、非公開にしたMarkdownファイルの内容はリポジトリ上で閲覧できる可能性があります。未公開原稿を秘匿したい場合は、リポジトリをPrivateにするか、公開リポジトリに原稿を置かない運用にしてください。
