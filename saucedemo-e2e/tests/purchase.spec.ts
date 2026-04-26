import { test, expect } from '@playwright/test';
import { qase } from 'playwright-qase-reporter';

test.describe('Flujo de compra - Saucedemo', () => {

    test(qase(1, 'El usuario puede agregar un producto al carrito y completar la compra'),
        async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');
        await page.fill('#user-name', 'standard_user');
        await page.fill('#password', 'secret_sauce');
        await page.click('#login-button');

        await expect(page).toHaveURL(/inventory/);
        await expect(page.locator('.btn_inventory').first()).toBeVisible();

        await page.locator('.btn_inventory').first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

        await page.click('.shopping_cart_link');
        await expect(page).toHaveURL(/cart/);
        await expect(page.locator('.cart_item')).toHaveCount(1);

        await page.click('#checkout');
        await expect(page).toHaveURL(/checkout-step-one/);

        await page.fill('#first-name', 'Juan');
        await page.fill('#last-name', 'Pérez');
        await page.fill('#postal-code', '76000');
        await page.click('#continue');

        await expect(page).toHaveURL(/checkout-step-two/);
        await page.click('#finish');

        await expect(page).toHaveURL(/checkout-complete/);
        await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
        }
    );

});