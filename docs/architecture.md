# システム構成

## 1. 全体像

このサイトはAstroで構築した静的サイトです。ブラウザからのアクセス時にサーバー側でデータベース検索を行う構成ではなく、ビルド時にHTMLなどの静的ファイルを生成して配信します。

```text
Markdownコンテンツ
       │
       ▼
Astro Content Collections
       │
       ▼
src/pages のAstroページ
       │
       ▼
npm run build
       │
       ▼
dist/（静的ファイル）
       │
       ▼
GitHub Pages
```

## 2. 主要ディレクトリ

### `src/content/`

サイトに掲載するコンテンツをMarkdownで管理します。

- `series/`：シリーズの説明や表示順
- `arcs/`：シリーズ内の編の説明や表示順
- `stories/`：個々の物語本文と公開情報

### `src/content.config.ts`

Content Collectionsの定義場所です。各コレクションのデータ項目や型、参照関係を定義します。

現在の設計では、編からシリーズを、物語から編を参照します。参照先は文字列を直接入力するのではなく、Astroの `reference()` を利用します。

### `src/pages/`

URLに対応するページを配置します。たとえば `src/pages/index.astro` はトップページ、`src/pages/series/index.astro` はシリーズ一覧ページに対応します。

物語の個別ページは、プロジェクト内の動的ルートファイル（例：`src/pages/stories/[id].astro`）で生成する構成を想定しています。実際のファイル名・実装を確認してから変更してください。

### `src/layouts/`

複数ページで共通利用する外枠を定義します。`BaseLayout.astro` では共通ヘッダー、フッター、ページタイトル、本文の差し込み位置などを管理します。

### `src/components/`

ヘッダーなど、複数のページで再利用するUI部品を配置します。

### `src/styles/`

サイト全体に適用するCSSを配置します。ページ固有のスタイルは各Astroファイル内に記述することもできます。

## 3. ページとURL

Astroでは基本的に `src/pages/` 内のファイル構造がURLに対応します。

例：

| ファイル | URLの例 |
|---|---|
| `src/pages/index.astro` | `/` |
| `src/pages/about.astro` | `/about/` |
| `src/pages/series/index.astro` | `/series/` |

GitHub Pagesではリポジトリ名を含むベースパス（現在の設定例：`/novels/`）が必要です。リンクを作る際は `import.meta.env.BASE_URL` を利用し、パスを二重に付けないようにします。

## 4. コンテンツの関連

```text
シリーズ（series）
  └── 編（arcs）
        └── 物語（stories）
```

- 1つのシリーズに複数の編を紐付けられます。
- 1つの編に複数の物語を紐付けられます。
- 表示順は各データの `order` または `episode` で制御します。
- 物語の `arc` が任意項目の場合、編に属さない物語も存在し得ます。実際の一覧・公開判定ロジックでその扱いを確認してください。
