import { expect, type Page } from "@playwright/test";

// ノートの画面を動かすテストで、いくつもの spec が使うもの

/** 広い PC（幅 xl 以上）の画面 */
export const PC = { width: 1440, height: 900 };

/** 本文の見本のノート */
export const GIT_NOTE = "/notes/実践/開発/Git ブランチの運用メモ";

/** 本文の Mermaid の図。ブラウザで描くので、撮る前にこれで描き終わるのを待つ（描き終わるまでは元のコードが出ている） */
export async function waitForDiagram(page: Page): Promise<void> {
  await expect(page.locator(".kinari-body .mermaid-figure svg")).toBeVisible();
  await expect(page.locator(".kinari-body pre[data-mermaid]")).toHaveCount(0);
}

/** ページを読み込み直すと消える印を置く。あとで残っていれば（notReloaded）、読み込み直していない */
export async function markPage(page: Page): Promise<void> {
  await page.evaluate(() => {
    (window as unknown as { __notReloaded?: boolean }).__notReloaded = true;
  });
}

export function notReloaded(page: Page): Promise<boolean> {
  return page.evaluate(
    () => (window as unknown as { __notReloaded?: boolean }).__notReloaded === true,
  );
}
