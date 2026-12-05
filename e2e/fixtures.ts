import { test as base, expect } from '@playwright/test';

/**
 * Keeps tests fast and offline: requests to other hosts (Google Fonts, the
 * live project sites) are aborted, and any console error or uncaught
 * exception from the page fails the test.
 */
export const test = base.extend<{ pageErrors: string[] }>({
  pageErrors: [
    async ({ page, baseURL }, use) => {
      const errors: string[] = [];
      const origin = new URL(baseURL!).origin;

      await page.route(
        (url) => url.origin !== origin,
        (route) => route.abort()
      );
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() !== 'error') return;
        // Aborted third-party requests show up as console errors.
        if (
          message.location().url &&
          !message.location().url.startsWith(origin)
        )
          return;
        if (message.text().includes('net::ERR_FAILED')) return;
        errors.push(message.text());
      });

      await use(errors);
      expect(errors, 'console errors on the page').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
