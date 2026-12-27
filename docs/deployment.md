# ビルド・デプロイ

## 1. 公開先

GitHub Pagesを利用して静的サイトを公開します。

現在の公開URL：

https://kurakado.github.io/novels/

## 2. Astroの設定

`astro.config.mjs` は、GitHub PagesのサイトURLとリポジトリ名に対応するベースパスを設定します。

```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kurakado.github.io',
  base: '/novels',
});
```

リポジトリ名や公開先を変更した場合は、この設定も見直します。

ページ内リンクでは、原則として `import.meta.env.BASE_URL` を利用します。

```astro
<a href={`${import.meta.env.BASE_URL}series/`}>シリーズ一覧</a>
```

`BASE_URL` の末尾に `/` が含まれるため、上記のように続けてパスを記述します。

## 3. ローカルビルド

```powershell
npm run build
```

ビルド結果は `dist/` に生成されます。ビルドエラーが出た場合は、エラー箇所を修正してから再実行します。

## 4. GitHub Actions

`.github/workflows/deploy.yml` のワークフローが、`main` ブランチへのpushを契機に実行されます。

概ね次の順序で処理します。

1. リポジトリをチェックアウトする。
2. Node.jsをセットアップする。
3. `npm ci` で依存パッケージをインストールする。
4. `npm run build` で静的ファイルを生成する。
5. `dist/` をデプロイ用成果物としてアップロードする。
6. GitHub Pagesへデプロイする。

## 5. デプロイ手順

```powershell
git add .
git commit -m "更新内容"
git push
```

push後、GitHubリポジトリのActionsタブでワークフローの成功・失敗を確認します。成功後、公開サイトに反映されます。

## 6. GitHub Pagesの設定

GitHubリポジトリの Settings → Pages で、公開元が **GitHub Actions** になっていることを確認します。

## 7. トラブル時の確認

- Actionsのログで、失敗したステップとエラーメッセージを確認する。
- ローカルで `npm run build` を実行し、同じエラーが再現するか確認する。
- リンク切れが疑われる場合は、生成された `dist/` とリンクチェック用スクリプトを確認する。
- URLの先頭に `/novels/` が含まれているか確認する。
