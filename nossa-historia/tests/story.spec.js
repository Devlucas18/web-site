import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { album, memories } from '../src/content/album';

test('fotos, navegação, reprodução e acessibilidade do álbum', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');

  const heading = page.getByRole('heading');
  await expect(heading).toHaveText(album.title);
  await page.getByRole('button', { name: 'Rever nossa história' }).click();
  await expect(page.locator('audio')).toHaveJSProperty('paused', false);
  await page.getByRole('button', { name: 'Pausar história' }).click();

  const previous = page.getByRole('button', { name: 'Lembrança anterior' });
  const next = page.getByRole('button', { name: 'Próxima lembrança' });
  await expect(previous).toBeDisabled();

  for (const [index, memory] of memories.entries()) {
    await expect(heading).toHaveText(memory.label);
    const photo = page.getByRole('img', { name: memory.alt || memory.label });
    await expect.poll(() => photo.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
    await expect(photo).toHaveAttribute('src', `/fotos/${memory.photo}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    if (index < memories.length - 1) await next.click();
  }

  const total = String(memories.length).padStart(2, '0');
  await expect(page.locator('.album-counter')).toHaveText(`${total} / ${total}`);
  await expect(next).toBeDisabled();

  await page.getByRole('button', { name: 'Desligar música' }).click();
  await expect(page.locator('audio')).toHaveJSProperty('paused', true);

  if (memories.length > 1) {
    await previous.press('ArrowLeft');
    await expect(heading).toHaveText(memories.at(-2).label);
  }

  await page.getByRole('button', { name: 'Continuar história' }).click();
  if (memories.length > 1) {
    await page.clock.fastForward(album.slideDurationMs);
    await expect(heading).toHaveText(memories.at(-1).label);
  }
  await page.clock.fastForward(album.slideDurationMs);
  await page.getByRole('button', { name: 'Rever história', exact: true }).click();
  await expect(heading).toHaveText(memories[0].label);
  await expect(page.locator('audio')).toHaveJSProperty('paused', true);

  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(result.violations).toEqual([]);
});
