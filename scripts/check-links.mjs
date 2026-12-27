
import fs from "node:fs";
import path from "node:path";

const DIST_DIR = path.resolve("dist");
const BASE_PATH = "/novels/";

let errorCount = 0;

// dist内のHTMLファイルを再帰的に取得
function getHtmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return getHtmlFiles(fullPath);
    }

    return entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

// リンク先が存在するか確認
function checkLink(sourceFile, lineNumber, href) {
  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("javascript:") ||
    href.startsWith("data:")
  ) {
    return;
  }

  const cleanHref = decodeURIComponent(href.split(/[?#]/)[0]);

  // サイト内リンク以外は対象外
  if (!cleanHref.startsWith(BASE_PATH)) {
    console.error(
      `NG: ${sourceFile}:${lineNumber} -> ${href} (BASE_PATH不一致)`
    );
    errorCount++;
    return;
  }

  const relativePath = cleanHref.slice(BASE_PATH.length);
  let targetPath = path.resolve(DIST_DIR, relativePath);

  // ディレクトリへのリンク
  if (cleanHref.endsWith("/")) {
    targetPath = path.join(targetPath, "index.html");
  }

  // 拡張子なしのパスがディレクトリの場合
  if (
    fs.existsSync(targetPath) &&
    fs.statSync(targetPath).isDirectory()
  ) {
    targetPath = path.join(targetPath, "index.html");
  }

  if (!fs.existsSync(targetPath)) {
    console.error(`NG: ${sourceFile}:${lineNumber} -> ${href}`);
    errorCount++;
  }
}

// メイン処理
if (!fs.existsSync(DIST_DIR)) {
  console.error("distフォルダがありません。先にビルドしてください。");
  process.exit(1);
}

const htmlFiles = getHtmlFiles(DIST_DIR);

console.log(`${htmlFiles.length}個のHTMLファイルを検査します。`);

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf-8");

  const links = [...html.matchAll(/href=["']([^"']*)["']/g)];

  for (const link of links) {
    const lineNumber =
      html.slice(0, link.index).split("\n").length;

    checkLink(
      path.relative(DIST_DIR, file),
      lineNumber,
      link[1]
    );
  }
}

if (errorCount > 0) {
  console.error(`\n${errorCount}件のリンク切れが見つかりました。`);
  process.exit(1);
}

console.log("\nリンクチェック成功！リンク切れはありません。");
