import { expect, test } from '@playwright/test';

// The game content is encrypted, so CI only checks the public shell:
// it shows a neutral lock screen, spoils nothing and rejects a wrong code.
test.describe('birthday mission page', () => {
  test('shows a neutral lock screen', async ({ page }) => {
    await page.goto('/magda');
    await expect(
      page.getByRole('heading', { name: 'Misja 29 + 1' })
    ).toBeVisible();
    await expect(page).toHaveTitle('Misja 29 + 1');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    await expect(page.locator('body')).not.toContainText(/LECIMY|10 km/);
  });

  test('rejects a wrong check-in code', async ({ page }) => {
    await page.goto('/magda');
    await page.getByLabel('Kod odprawy').fill('to-nie-ten-kod');
    await page.getByRole('button', { name: 'Rozpocznij odprawę' }).click();
    await expect(page.getByText('Ten kod nie pasuje')).toBeVisible();
  });

  test('a wrong code in the link shows the error too', async ({ page }) => {
    await page.goto('/magda#k=zly-kod');
    await expect(page.getByText('Ten kod nie pasuje')).toBeVisible();
    expect(page.url()).not.toContain('#k=');
  });

  test('the language button switches the lock screen to English', async ({
    page,
  }) => {
    await page.goto('/magda');
    await page.getByRole('button', { name: 'Switch to English' }).click();
    await expect(page.getByLabel('Check-in code')).toBeVisible();
    await page.reload();
    await expect(page.getByLabel('Check-in code')).toBeVisible();
  });
});
