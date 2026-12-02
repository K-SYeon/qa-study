const { test, expect } = require('@playwright/test');

// 각 테스트 실행 전 로그인
test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();
});

test('TC-017 상품을 Cart에 추가할 수 있는지 확인', async ({ page }) => {
    // Sauce Labs Backpack 상품 영역 찾기
    const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack'});

    // Add to cart 버튼 클릭
    await product.getByRole('button', {name: 'Add to cart'}).click();

    // 장바구니 아이콘의 상품 수량 확인
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Cart 화면으로 이동
    await page.locator('.shopping_cart_link').click();

    // Cart에 상품이 추가되었는지 확인
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Backpack');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_04_Cart-Add.png',
    //     fullPage: true
    // });
});

test('TC-018 상품을 Cart에서 삭제할 수 있는지 확인', async ({ page }) => {
    // Sauce Labs Backpack 상품 영역 찾기
    const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack'});

    // 기존에 상품이 담겨 있다면 먼저 삭제
    const removeButton = product.getByRole('button', {name: 'Remove'});

    if(await removeButton.count() > 0) {
        await removeButton.click();
    }

    // Add to cart 버튼 클릭
    await product.getByRole('button', {name: 'Add to cart'}).click();

    // 장바구니 아이콘의 상품 수량 확인
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Remove 버튼 클릭
    await product.getByRole('button', {name: 'Remove'}).click();

    // 장바구니 아이콘의 상품 수량 확인
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

    // Cart 화면으로 이동
    await page.locator('.shopping_cart_link').click();

    // Cart에서 상품이 삭제되었는지 확인
    await expect(page.locator('.cart_item')).toHaveCount(0);

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_06_Cart-Remove.png',
    //     fullPage: true
    // });
});

test('TC-019 Cart에서 상품을 삭제할 수 있는지 확인', async ({ page }) => {
    // Sauce Labs Backpack 상품 영역 찾기
    const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack'});

    // 상품을 Cart에 추가
    await product.getByRole('button', {name: 'Add to cart'}).click();
    
    // Cart 화면으로 이동
    await page.locator('.shopping_cart_link').click();
    
    // Cart에 상품이 추가되었는지 확인
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Cart에 담긴 상품의 Remove 버튼 클릭
    await page.getByRole('button', {name: 'Remove'}).click();

    // Cart에서 상품이 삭제되었는지 확인
    await expect(page.locator('.cart_item')).toHaveCount(0);

    // 장바구니 아이콘의 상품 수량 확인
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_08_Cart-Remove.png',
    //     fullPage: true
    // });
});

test('TC-020 상품 상세 페이지에서 Cart에 상품을 추가할 수 있는지 확인', async ({ page }) => {
    // Sauce Labs Backpack 상품 영역 찾기
    const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack'});

    await product.locator('.inventory_item_img a').click();

    // 상세 페이지로 정상 이동했는지 확인
    await expect(page).toHaveURL(/inventory-item.html/);

    // 상품 상세 영역이 표시될 때까지 대기
    const detail = page.locator('div.inventory_details');
    await expect(detail).toBeVisible();

    // 선택한 상품명이 표시되는지 확인
    await expect(detail.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');

    // 상세 페이지의 Add to cart 버튼 클릭
    await detail.getByRole('button', {name: 'Add to cart'}).click();

    // 장바구니 아이콘의 상품 수량 확인
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Cart 화면으로 이동
    await page.locator('.shopping_cart_link').click();

    // Cart에 상품이 추가되었는지 확인
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Backpack');

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_10_Cart-Add-Detail.png',
    //     fullPage: true
    // });
});

test('TC-021 상품 상세 페이지에서 Cart에 담긴 상품을 삭제할 수 있는지 확인', async ({ page }) => {
    // Sauce Labs Backpack 상품 영역 찾기
    const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack'});

    await product.locator('.inventory_item_img a').click();

    // 기존에 상품이 담겨 있다면 먼저 삭제
    const removeButton = page.getByRole('button', {name: 'Remove'});

    if(await removeButton.count() > 0) {
        await removeButton.click();
    }

    // Add to cart 버튼 클릭
    const detail = page.locator('div.inventory_details');
    await detail.getByRole('button', {name: 'Add to cart'}).click();

    // 장바구니 아이콘의 상품 수량 확인
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Remove 버튼 클릭
    await page.getByRole('button', {name: 'Remove'}).click();

    // 장바구니 아이콘의 상품 수량 확인
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

    // Cart 화면으로 이동
    await page.locator('.shopping_cart_link').click();

    // Cart에서 상품이 삭제되었는지 확인
    await expect(page.locator('.cart_item')).toHaveCount(0);

    // 테스트 증거 스크린샷 저장
    // await page.screenshot({
    //     path: '../Evidence/07_Playwright/Playwright_12_Cart-Remove-Detail.png',
    //     fullPage: true
    // });
});