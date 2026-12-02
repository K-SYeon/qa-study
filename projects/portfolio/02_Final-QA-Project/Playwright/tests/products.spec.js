const { test, expect } = require('@playwright/test');

// 각 테스트 실행 전 Products 화면으로 이동
test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();
});

test('TC-007 각 상품의 이미지가 정상적으로 표시되는지 확인', async ({ page }) => {
    const products = await page.locator('.inventory_item');

    // 상품이 6개 표시되는지 확인
    await expect(products).toHaveCount(6);

    // 각 상품의 이미지 확인
    for(let i = 0; i < 6; i++) {
        const product = products.nth(i);

        const productName = await product
        .locator('.inventory_item_name')
        .innerText();

        const image = product.locator('.inventory_item_img img');

        // 이미지가 화면에 표시되는지 확인
        await expect(image).toBeVisible();

        // 이미지의 대체 텍스트가 상품명과 일치하는지 확인
        await expect(image).toHaveAttribute('alt', productName);

        // 이미지가 정상적으로 로드되었는지 확인
        await expect.poll(
            // poll(): 지정한 조건이 충족될 때까지 반복해서 확인
            () => image.evaluate(img => img.naturalWidth)
            // evaluate(): 브라우저에서 해당 요소에 접근하여 JS 실행
            // naturalWidth: 이미지의 실제 원본 너비 반환
        ).toBeGreaterThan(0);
        // toBeGreaterThan(0): 실제 이미지 너비가 0보다 큰지 검증
    }

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_02_Products-Images.png',
    //     fullPage: true
    //     // fullPage: true -> 웹페이지 전체 영역 캡쳐
    //     // fullPage: false -> 현재 화면에 보이는 영역만 캡쳐
    // });
});