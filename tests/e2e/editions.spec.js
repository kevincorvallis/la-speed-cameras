// Browser tests for the curated California editions, art canvas, hover spotlight, and accessibility.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { open, press, option } from './helpers.js';

const desktopOnly = () => test.skip(!!test.info().project.use.hasTouch, 'hover spotlight is for pointer screens');

test.describe('studio editions', () => {
  test('switches between Atlas, Sunset and Noir, persists across reload, and keeps CSP clean', async ({ page }) => {
    await page.addInitScript(() => {
      window.__blocked = [];
      addEventListener('securitypolicyviolation', (e) => window.__blocked.push(`${e.violatedDirective} ${e.blockedURI}`));
    });
    const { errors } = await open(page);
    await expect(page.locator('html')).toHaveAttribute('data-edition', 'atlas');
    await expect(page.locator('.art-canvas')).toHaveCount(1);

    for (const id of ['sunset', 'noir', 'atlas']) {
      await press(page.locator(`#studio [data-edition="${id}"]`));
      await expect(page.locator('html')).toHaveAttribute('data-edition', id);
      await expect(page.locator(`#studio [data-edition="${id}"]`)).toHaveAttribute('aria-pressed', 'true');
    }

    await press(page.locator('#studio [data-edition="noir"]'));
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-edition', 'noir');
    await expect(page.locator('#studio [data-edition="noir"]')).toHaveAttribute('aria-pressed', 'true');

    // Switching editions never sends analytics events or triggers CSP violations.
    const events = await page.evaluate(() => [...(window.vaq || [])].filter(([kind]) => kind === 'event'));
    expect(events).toEqual([]);
    expect(await page.evaluate(() => window.__blocked)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('passes WCAG 2.2 AA contrast and semantics in Sunset and Noir editions', async ({ page }) => {
    await open(page);
    const scan = () => new AxeBuilder({ page })
      .include('#dock')
      .include('#studio')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const serious = (r) => r.violations.filter((v) => ['serious', 'critical'].includes(v.impact))
      .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')}`);

    for (const edition of ['sunset', 'noir']) {
      await press(page.locator(`#studio [data-edition="${edition}"]`));
      expect(serious(await scan()), `${edition} overview`).toEqual([]);
    }

    await page.locator('#q').fill('6300 mel');
    await press(option(page, '6300 Melrose Ave'));
    await expect(page.locator('.count__n')).toBeVisible();
    expect(serious(await scan()), 'noir results').toEqual([]);

    await press(page.locator('#view .cams .row').first());
    await expect(page.locator('.gauge')).toBeVisible();
    expect(serious(await scan()), 'noir detail').toEqual([]);
  });

  test('hovering a camera row highlights its marker on the map', async ({ page }) => {
    desktopOnly();
    await open(page);
    await page.locator('#q').fill('6300 mel');
    await press(option(page, '6300 Melrose Ave'));
    const firstRow = page.locator('#view .cams .row').first();
    await firstRow.hover();
    await expect(page.locator('.cam.is-hovered')).toHaveCount(1);
    await page.locator('#search').hover();
    await expect(page.locator('.cam.is-hovered')).toHaveCount(0);
  });

  test('the spotlight button tours random cameras without leaking analytics events', async ({ page }) => {
    const { errors } = await open(page);
    await press(page.locator('#tour'));
    await expect(page.locator('.detail')).toBeVisible();
    await expect(page.locator('.gauge')).toBeVisible();
    const first = await page.locator('#view h1').textContent();
    await press(page.locator('#tour'));
    await expect(page.locator('.detail')).toBeVisible();
    const second = await page.locator('#view h1').textContent();
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    const events = await page.evaluate(() => [...(window.vaq || [])].filter(([kind]) => kind === 'event'));
    expect(events).toEqual([]);
    expect(errors).toEqual([]);
  });

  test('preview drive animates along a mapped route and toggles cleanly', async ({ page }) => {
    const { errors } = await open(page);
    await press(page.locator('#open-trip'));
    await page.locator('#from').fill('200 n');
    await press(option(page, '200 North Spring'));
    await page.locator('#to').fill('1685 main');
    await press(option(page, '1685 Main'));
    await expect(page.locator('.count__n')).toBeVisible();
    const previewBtn = page.locator('[data-preview]');
    await expect(previewBtn).toHaveText('Preview drive');
    await press(previewBtn);
    await expect(previewBtn).toHaveText('Stop preview');
    await expect(previewBtn).toHaveAttribute('aria-pressed', 'true');
    await press(previewBtn);
    await expect(previewBtn).toHaveText('Preview drive');
    await expect(previewBtn).toHaveAttribute('aria-pressed', 'false');
    expect(errors).toEqual([]);
  });
});
