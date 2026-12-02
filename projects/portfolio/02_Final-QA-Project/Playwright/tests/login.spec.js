const { test, expect } = require('@playwright/test');

// 각 테스트 실행 전에 로그인 페이지로 이동
test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test('TC-001 정상 계정 로그인 성공', async ({ page }) => {
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
});

test('TC-006 잠긴 계정 로그인 실패', async({ page }) => {
    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page.locator('.error-message-container')).toContainText('Sorry, this user has been locked out.');
});
