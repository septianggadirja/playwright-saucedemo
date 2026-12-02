import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { FinishCheckoutPage } from '../pages/FinishCheckoutPage'
import { ProductDetailPage } from '../pages/ProductDetailPage'
import { ProductList2Page } from '../pages/ProductList2Page'
import { ProductListPage } from '../pages/ProductListPage'

type MyPages = {
    loginPage: LoginPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    checkoutOverviewPage: CheckoutOverviewPage;
    finishCheckoutPage: FinishCheckoutPage;
    productDetailPage: ProductDetailPage;
    productList2Page: ProductList2Page;
    productListPage: ProductListPage;
}

export const test = base.extend<MyPages>({
  // Add your fixtures here
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },
    checkoutOverviewPage: async ({ page }, use) => {
        await use(new CheckoutOverviewPage(page));
    },
    finishCheckoutPage: async ({ page }, use) => {
        await use(new FinishCheckoutPage(page));
    },
    productDetailPage: async ({ page }, use) => {
        await use(new ProductDetailPage(page));
    },
    productList2Page: async ({ page }, use) => {
        await use(new ProductList2Page(page));
    },
    productListPage: async ({ page }, use) => {
        await use(new ProductListPage(page));
    },
});