import { test as base } from '@playwright/test';
import { wrapPage } from '@private/playwright-utils';

export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    const wrappedPage = wrapPage(page, testInfo);
    await use(wrappedPage);
  },
});

export { expect } from '@playwright/test';