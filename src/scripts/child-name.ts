
const STORAGE_KEY = "novels-child-name";
const DEFAULT_NAME = "○○ちゃん";

/**
 * 保存されている呼び名を取得する
 */
export function getChildName(): string {
  return localStorage.getItem(STORAGE_KEY) || DEFAULT_NAME;
}

/**
 * 呼び名を保存する
 */
export function saveChildName(name: string): void {
  const trimmedName = name.trim();

  if (!trimmedName) return;

  localStorage.setItem(STORAGE_KEY, trimmedName);
}

/**
 * 物語本文の {{childName}} を置換する
 */

export function applyChildName(): void {
  const childName = getChildName();

  // 本文と、data-child-name が付いた要素を置換対象にする
  const targets = document.querySelectorAll(
    ".story-content, [data-child-name]"
  );

  targets.forEach((target) => {
    const walker = document.createTreeWalker(
      target,
      NodeFilter.SHOW_TEXT
    );

    const nodes: Text[] = [];
    let node;

    while ((node = walker.nextNode())) {
      nodes.push(node as Text);
    }

    nodes.forEach((textNode) => {
      if (textNode.textContent?.includes("{{childName}}")) {
        textNode.textContent = textNode.textContent.replaceAll(
          "{{childName}}",
          childName
        );
      }
    });
  });
}
