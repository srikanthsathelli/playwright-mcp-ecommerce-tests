import { test, expect } from '@playwright/test';

const randomData = {
  firstName: 'Alice',
  lastName: 'Morrison',
  email: 'alice.morrison@testmail.com',
  address: '742 Evergreen Terrace',
  city: 'Springfield',
  zipCode: '62701',
  country: 'United States',
  cardName: 'Alice Morrison',
  cardNumber: '4532015112830366',
  cardExpiry: '08/28',
  cardCvc: '357',
};

test.describe('E2E Checkout Flow as guest user', () => {
  test('add to cart, checkout, and track order', async ({ page }) => {
    // Navigate to products page
    await page.goto('https://valentinos-magic-beans.click/products');
    await page.waitForLoadState('domcontentloaded');

    // Capture first product name via role-based heading inside the first product card
    const firstCard = page.locator('[data-test-id^="product-card-"]').first();
    await expect(firstCard).toBeVisible();
    const productName = (await firstCard.getByRole('heading').textContent())!.trim();

    // Add first product to cart
    await firstCard.getByRole('button', { name: 'Add to Cart' }).click();

    // Click cart icon and wait for cart page
    await page.locator('[data-test-id="header-cart-button"]').click();
    await page.waitForURL('**/cart');

    // Assert product is displayed in cart
    await expect(page.locator('[data-test-id="cart-item"]').getByRole('heading', { name: productName })).toBeVisible();

    // Click Proceed to Checkout and wait for checkout page
    await page.locator('[data-test-id="proceed-to-checkout"]').click();
    await page.waitForURL('**/checkout');
    await expect(page.getByRole('heading', { name: 'Contact Information' })).toBeVisible();

    // Fill contact information
    await page.locator('[data-test-id="checkout-firstname-input"]').fill(randomData.firstName);
    await page.locator('[data-test-id="checkout-lastname-input"]').fill(randomData.lastName);
    await page.locator('[data-test-id="checkout-email-input"]').fill(randomData.email);

    // Fill shipping address
    await page.locator('[data-test-id="checkout-address-input"]').fill(randomData.address);
    await page.locator('[data-test-id="checkout-city-input"]').fill(randomData.city);
    await page.locator('[data-test-id="checkout-zipcode-input"]').fill(randomData.zipCode);
    await page.locator('[data-test-id="checkout-country-input"]').fill(randomData.country);

    // Fill payment information
    await page.locator('[data-test-id="checkout-cardname-input"]').fill(randomData.cardName);
    // Card number field auto-formats with spaces — pressSequentially triggers the formatter
    await page.locator('[data-test-id="checkout-cardnumber-input"]').click();
    await page.locator('[data-test-id="checkout-cardnumber-input"]').pressSequentially(randomData.cardNumber);
    await page.locator('[data-test-id="checkout-cardexpiry-input"]').click();
    await page.locator('[data-test-id="checkout-cardexpiry-input"]').pressSequentially(randomData.cardExpiry);
    await page.locator('[data-test-id="checkout-cardcvc-input"]').fill(randomData.cardCvc);

    // Place order and wait for confirmation page
    await page.locator('[data-test-id="place-order-button"]').click();
    await page.waitForURL('**/order-confirmation');
    await expect(page.getByRole('heading', { name: 'Order Confirmed!' })).toBeVisible();

    // Capture order ID from its sibling element (no regex on body text)
    const orderIdWrapper = await page.getByText('Your Order ID is:').locator('..')
    const orderId = await orderIdWrapper.locator('.tracking-wider').textContent()

    // Click Track Your Order and wait for contact page
    await page.getByRole('button', { name: 'Track Your Order' }).click();
    await page.waitForURL('**/contact');
    await expect(page.getByRole('heading', { name: 'Track Your Order', exact: true })).toBeVisible();

    // Fill tracking form using label-based locators
    await page.getByLabel('Order ID').fill(orderId!);
    await page.getByLabel('Email Address').fill(randomData.email);
    await page.getByRole('button', { name: 'Track Order' }).click();
    await page.waitForURL(`**/order/${orderId}`);

    // Assert product name is displayed on the tracking results page
    await expect(page.getByRole('heading', { name: 'Order Details' })).toBeVisible();
    await expect(page.getByText(productName, { exact: true })).toBeVisible();
  });
});
