import { test, expect } from '@playwright/test';

const invalidData = {
  orderId: 'ZZZ999INVALID',
  email: 'notarealuser@nowhere.test',
};

const expectedErrorBody =
  "We couldn't find an order with the provided email and order ID. Please check your information and try again.";

test.describe('Track Order - negative scenarios', () => {
  test('shows "Order Not Found" error for invalid order ID + email and dismiss clears it', async ({ page }) => {
    await page.goto('https://valentinos-magic-beans.click/contact');
    await expect(page.getByRole('heading', { name: 'Track Your Order', exact: true })).toBeVisible();

    await page.locator('[data-test-id="contact-order-id-input"]').fill(invalidData.orderId);
    await page.locator('[data-test-id="contact-email-input"]').fill(invalidData.email);
    await page.locator('[data-test-id="contact-track-order-button"]').click();

    const errorHeading = page.getByRole('heading', { name: 'Order Not Found' });
    await expect(errorHeading).toBeVisible({ timeout: 30000 });
    await expect(page.getByText(expectedErrorBody)).toBeVisible();
    await expect(page.getByText('Need help?')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact our support team' })).toBeVisible();

    const dismissButton = page.getByRole('button', { name: 'Dismiss' });
    await expect(dismissButton).toBeVisible();
    await expect(dismissButton).toBeEnabled();

    await dismissButton.click();
    await expect(errorHeading).toBeHidden();
    await expect(page.getByText(expectedErrorBody)).toBeHidden();
    await expect(dismissButton).toBeHidden();
  });
});
