# コンテンツ管理

## 1. コンテンツの階層

物語は次の3階層で管理します。

```text
シリーズ（series）
  └── 編（arcs）
        └── 物語（stories）
```

各階層のMarkdownファイルは、それぞれ専用のディレクトリに置きます。

```text
src/content/
├── series/
├── arcs/
└── stories/
```

ファイル名（拡張子 `.md` を除いたもの）は、Content CollectionsのIDや参照に使われます。ファイル名を変更すると参照関係やURLに影響する場合があるため、変更時は関連ファイルも確認してください。

## 2. シリーズの登録

`src/content/series/` にMarkdownファイルを作成します。

```yaml
---
title: 鈴ちゃんシリーズ
description: 鈴ちゃんがさまざまな世界を冒険する物語。
order: 1
published: true
---
```

主な項目：

| 項目 | 意味 |
|---|---|
| `title` | シリーズ名 |
| `description` | シリーズの説明 |
| `order` | シリーズ一覧での表示順 |
| `published` | 公開するかどうか |

## 3. 編の登録

`src/content/arcs/` にMarkdownファイルを作成します。

```yaml
---
title: 動物島編
description: 不思議な動物たちの暮らす島を冒険する物語。
series: suzuchan
order: 1
published: true
---
```

`series` には、紐付けるシリーズMarkdownファイルのID（通常は拡張子を除いたファイル名）を指定します。

## 4. 物語の登録

`src/content/stories/` にMarkdownファイルを作成します。

```yaml
---
title: 動物島のふしぎな一日
description: 鈴ちゃんが動物島で出会った不思議な出来事。
author: 作者名
pubDate: 2026-12-27
arc: animal-island
episode: 1
label: 第1話
published: true
---

ここに物語本文を書きます。
```

主な項目：

| 項目 | 意味 |
|---|---|
| `title` | 物語のタイトル |
| `description` | 物語の紹介文 |
| `author` | 作者 |
| `pubDate` | 公開日 |
| `arc` | 紐付ける編のID |
| `episode` | 編の中での並び順 |
| `label` | 一覧に表示する話数などの表示名 |
| `published` | 公開するかどうか |

`arc` が任意項目として定義されている場合は、省略できる可能性があります。編に属さない物語を登録する場合の表示・公開ルールは、実装側も確認してください。

## 5. 公開・非公開

`published` は公開状態を表す項目です。

```yaml
published: true
```

公開する場合は `true`、非公開にする場合は `false` にします。

スキーマで次のように定義されていれば、項目を省略したときは `true` として扱われます。

```typescript
published: z.boolean().default(true)
```

### 親コンテンツの公開状態

このサイトでは、シリーズ・編・物語の階層を考慮して公開対象を決めます。

- シリーズが非公開なら、そのシリーズ配下の編・物語も公開対象から除外する。
- 編が非公開なら、その編配下の物語も公開対象から除外する。
- 物語自身が非公開なら、その物語を公開対象から除外する。

このルールを実現するには、一覧ページの絞り込みだけでなく、物語の個別ページを生成する処理（`getStaticPaths()` など）にも同じ公開条件を適用する必要があります。

**注意：** `published: false` は静的サイト上での非表示・ページ生成制御です。GitHubリポジトリがPublicなら、Markdownファイルそのものはリポジトリ上で読める可能性があります。秘密の原稿を保管する機能ではありません。

## 6. 表示順

- シリーズ：`order` の昇順
- 編：`order` の昇順
- 物語：`episode` の昇順

同じ番号を設定した場合の表示順は、実装やデータ取得順に依存する可能性があります。意図した順番にしたい場合は番号を重複させないでください。

## 7. コンテンツ追加時の確認

1. 対応するディレクトリにMarkdownファイルを作成する。
2. frontmatterの項目名・型・参照先IDを確認する。
3. `published` の値を確認する。
4. `npm run dev` で表示を確認する。
5. `npm run build` が成功することを確認する。
6. 必要に応じてリンクチェックを実行する。
7. Gitにコミットしてpushする。
