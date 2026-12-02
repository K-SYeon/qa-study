const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    // 상품을 Cart에 추가
    const product = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    // 기존에 상품이 담겨 있다면 먼저 삭제
    const removeButton = product.getByRole('button', {name: 'Remove'});

    if(await removeButton.count() > 0) {
        await removeButton.click();
    }

    await product.getByRole('button', { name: 'Add to cart' }).click();

    // Cart 화면 이동
    await page.locator('.shopping_cart_link').click();

    // Checkout 시작
    await page.getByRole('button', { name: 'Checkout' }).click();
});

test('TC-022 올바른 주문자 정보 입력 후 Checkout: Overview 화면으로 이동하는지 확인', async ({ page }) => {
    // 주문자 정보 입력
    await page.locator('#first-name').fill('Soyeon');
    await page.locator('#last-name').fill('Kim');
    await page.locator('#postal-code').fill('1234');
    
    // continue 버튼 클릭
    await page.locator('#continue').click();

    // checkout: Overview 화면으로 이동했는지 확인
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_14_Checkout-Overview.png',
    //     fullPage: true
    // });
});

test('TC-023 First Name을 입력하지 않았을 때 오류 메시지가 표시되는지 확인', async ({ page }) => {
    // 주문자 정보 입력
    await page.locator('#last-name').fill('Kim');
    await page.locator('#postal-code').fill('1234');

    // continue 버튼 클릭
    await page.locator('#continue').click();

    // 오류 메시지 확인
    await expect(page.locator('.error-message-container')).toHaveText('Error: First Name is required');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_16_Checkout-First-Name-Error.png',
    //     fullPage: true
    // });
});

test('TC-024 Last Name을 입력하지 않았을 때 오류 메시지가 표시되는지 확인', async ({ page }) => {
    // 주문자 정보 입력
    await page.locator('#first-name').fill('Soyeon');
    await page.locator('#postal-code').fill('1234');

    // continue 버튼 클릭
    await page.locator('#continue').click();

    // 오류 메시지 확인
    await expect(page.locator('.error-message-container')).toHaveText('Error: Last Name is required');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_18_Checkout-Last-Name-Error.png',
    //     fullPage: true
    // });
});

test('TC-025 Zip/Postal Code를 입력하지 않았을 때 오류 메시지가 표시되는지 확인', async ({ page }) => {
    // 주문자 정보 입력
    await page.locator('#last-name').fill('Kim');
    await page.locator('#first-name').fill('Soyeon');

    // continue 버튼 클릭
    await page.locator('#continue').click();

    // 오류 메시지 확인
    await expect(page.locator('.error-message-container')).toHaveText('Error: Postal Code is required');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_20_Checkout-Postal-Code-Error.png',
    //     fullPage: true
    // });
});

test('TC-026 Checkout: Overview 화면의 주문 정보가 정확하게 표시되는지 확인', async ({ page }) => {
    // 주문자 정보 입력
    await page.locator('#first-name').fill('Soyeon');
    await page.locator('#last-name').fill('Kim');
    await page.locator('#postal-code').fill('1234');

    // continue 버튼 클릭
    await page.locator('#continue').click();

    // checkout: Overview 화면으로 이동했는지 확인
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // 주문 상품 정보 확인
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');

    // 결제 및 배송 정보 확인
    await expect(page.locator('.summary_value_label[data-test="payment-info-value"]')).toHaveText('SauceCard #31337');
    await expect(page.locator('.summary_value_label[data-test="shipping-info-value"]')).toHaveText('Free Pony Express Delivery!');
    
    // Price Total 확인
    await expect(page.locator('.summary_subtotal_label')).toHaveText('Item total: $29.99');
    await expect(page.locator('.summary_tax_label')).toHaveText('Tax: $2.40');
    await expect(page.locator('.summary_total_label')).toHaveText('Total: $32.39');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_22_Checkout-Overview-Details.png',
    //     fullPage: true
    // });
});

test('TC-027 Checkout: Your Information 화면에서 Cancel 버튼을 클릭하면 Cart로 이동하는지 확인', async ({ page }) => {
    // Cancel 버튼 클릭
    await page.getByRole('button', {name: 'Cancel'}).click();

    // Cart 화면으로 이동했는지 확인
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.title')).toHaveText('Your Cart');

    // 테스트 증거 스크린샷 저장
    await page.screenshot({
        path: '../Evidence/07_Playwright/Playwright_24_Checkout-Cancel-Information.png',
        fullPage: true
    });
});

test('TC-028 Checkout: Overview 화면에서 Cancel 버튼을 클릭하면 Products로 이동하는지 확인', async ({ page }) => {
    // 주문자 정보 입력
    await page.locator('#first-name').fill('Soyeon');
    await page.locator('#last-name').fill('Kim');
    await page.locator('#postal-code').fill('1234');

    // continue 버튼 클릭
    await page.locator('#continue').click();

    // checkout: Overview 화면으로 이동했는지 확인
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // Cancel 버튼 클릭
    await page.getByRole('button', {name: 'Cancel'}).click();

    // Cart 화면으로 이동했는지 확인
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_26_Checkout-Cancel-Overview.png',
    //     fullPage: true
    // });
});

test('TC-029 Checkout: Overview 화면에서 Finish 버튼을 클릭하면 Checkout: Complete로 이동하는지 확인', async ({ page }) => {
    // 주문자 정보 입력
    await page.locator('#first-name').fill('Soyeon');
    await page.locator('#last-name').fill('Kim');
    await page.locator('#postal-code').fill('1234');

    // continue 버튼 클릭
    await page.locator('#continue').click();

    // checkout: Overview 화면으로 이동했는지 확인
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // Finish 버튼 클릭
    await page.getByRole('button', {name: 'Finish'}).click();

    // checkout: Complete 화면으로 이동했는지 확인
    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Complete!');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_28_Checkout-Complete.png',
    //     fullPage: true
    // });
});

test('TC-030 Checkout: Complete 화면에서 Back Home 버튼을 클릭하면 Products로 이동하는지 확인', async ({ page }) => {
    // 주문자 정보 입력
    await page.locator('#first-name').fill('Soyeon');
    await page.locator('#last-name').fill('Kim');
    await page.locator('#postal-code').fill('1234');

    // continue 버튼 클릭
    await page.locator('#continue').click();

    // checkout: Overview 화면으로 이동했는지 확인
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // Finish 버튼 클릭
    await page.getByRole('button', {name: 'Finish'}).click();

    // checkout: Complete 화면으로 이동했는지 확인
    await expect(page.locator('.title')).toHaveText('Checkout: Complete!');

    // Back Home 버튼 클릭
    await page.getByRole('button', {name: 'Back Home'}).click();

    // Products 화면으로 이동했는지 확인
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
    
    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_30_Checkout-Back-Home.png',
    //     fullPage: true
    // });
});

test('TC-031 Checkout: Complete 화면에서 PDF 주문서를 다운로드할 수 있는지 확인', async({ page }) => {
    // 주문자 정보 입력
    await page.locator('#first-name').fill('Soyeon');
    await page.locator('#last-name').fill('Kim');
    await page.locator('#postal-code').fill('1234');

    // checkout: Overview 화면으로 이동
    await page.locator('#continue').click();

    // 주문 완료 화면으로 이동
    await page.getByRole('button', {name: 'Finish'}).click();

    // PDF 다운로드 버튼 확인
    const pdfButton = page.getByRole('button', {name: 'Generate PDF order'});
    await expect(pdfButton).toBeVisible();

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_32_Checkout-PDF-Order.png',
    //     fullPage: true
    // });

    // PDF 다운로드 확인
    const downloadPromise = page.waitForEvent('download');
    await pdfButton.click();

    const download = await downloadPromise;

    // 다운로드 파일이 PDF인지 확인
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);

    await download.saveAs('../Evidence/07_Playwright/Playwright_32_Checkout-PDF-Order.pdf');
});

