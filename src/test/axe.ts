import axe from 'axe-core'

/**
 * Quét accessibility bằng axe-core trên DOM của test.
 * Tắt kiểm tra độ tương phản vì jsdom không tính được màu; phần đó được kiểm tra trong Playwright.
 */
export async function findA11yViolations(container: Element) {
  const result = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  })
  return result.violations.map(({ id, help, nodes }) => ({
    id,
    help,
    targets: nodes.map((node) => node.target.join(' ')),
  }))
}
