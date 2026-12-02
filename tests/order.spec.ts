import { test } from "../fixtures/base.fixture";
import { generateRandomData } from "../utils/common";

const APP_USERNAME = process.env.APP_USERNAME!;
const APP_PASSWORD = process.env.APP_PASSWORD!;

test.beforeEach(async ({ loginPage, productListPage }) => {
  await loginPage.loginWithValidCredentials(APP_USERNAME, APP_PASSWORD);
  await productListPage.userIsOnProductListPage();
});

test.afterEach(async ({ productListPage }) => {
  await productListPage.page.goto("/inventory.html");
  await productListPage.userLogout();
});

type CheckoutData = {
  productname: string;
};

const checkoutData: CheckoutData[] = [
  { productname: "Backpack" },
  { productname: "random" },
];
for (const orderData of checkoutData) {
  test(
    "User successfully place order with product : " + orderData.productname,
    {
      tag: "@regression",
    },
    async ({ productListPage, cartPage, checkoutPage, checkoutOverviewPage, finishCheckoutPage }) => {
      const data = generateRandomData();

      await test.step("GIVEN User is on product list page", async () => {
        await productListPage.userIsOnProductListPage();
      });
      await test.step("WHEN User add product to cart", async () => {
        await productListPage.addProductToCart(orderData.productname);
        await productListPage.productSuccessAddToCart();
        await productListPage.userGoToCartPage();
        await cartPage.userIsOnCartPage();
        await cartPage.verifyProductInCart(
          productListPage.ProductName,
          productListPage.ProductPrice,
        );
      });
      await test.step("AND User click checkout button", async () => {
        await cartPage.userClickCheckoutButton();
        await checkoutPage.userIsOnCheckoutPage();
      });
      await test.step("AND User input checkout information", async () => {
        await checkoutPage.userInputCheckoutInformation(
          data.firstName,
          data.lastName,
          data.postalCode,
        );
      });
      await test.step("AND User click continue button", async () => {
        await checkoutPage.userClickContinueButton();
      });
      await test.step("AND User verify checkout overview", async () => {
        await checkoutOverviewPage.userIsOnCheckoutOverviewPage();
        await checkoutOverviewPage.verifyProductInCheckoutOverview(
          productListPage.ProductName,
        );
      });
      await test.step("AND User finish checkout", async () => {
        await checkoutOverviewPage.userFinishCheckout();
      });
      await test.step("AND User is on finish checkout page", async () => {
        await finishCheckoutPage.userIsOnFinishCheckoutPage();
      });
    },
  );
}

for (const orderData of checkoutData) {
  test(
    "User add product from product detail page : " +
      orderData.productname +
      " @test",
    async ({ productList2Page, productDetailPage, checkoutPage, checkoutOverviewPage, finishCheckoutPage, cartPage }) => {
      const data = generateRandomData();
      await test.step("GIVEN User is on product list page", async () => {
        await productList2Page.userIsOnProductList2Page();
      });
      await test.step("WHEN User add product to cart", async () => {
        await productList2Page.goToProductDetailPage(orderData.productname);
        await productDetailPage.userIsOnProductDetailPage(productList2Page.ProductName);
        await productDetailPage.addProductToCart();
        await productDetailPage.goToCartPage();
        await cartPage.userIsOnCartPage();
        await cartPage.verifyProductInCart(
          productDetailPage.ProductName,
          productDetailPage.ProductPrice,
        );
        await test.step("AND User click checkout button", async () => {
          await cartPage.userClickCheckoutButton();
          await checkoutPage.userIsOnCheckoutPage();
        });
        await test.step("AND User input checkout information", async () => {
          await checkoutPage.userInputCheckoutInformation(
            data.firstName,
            data.lastName,
            data.postalCode,
          );
        });
        await test.step("AND User click continue button", async () => {
          await checkoutPage.userClickContinueButton();
        });
        await test.step("AND User verify checkout overview", async () => {
          await checkoutOverviewPage.userIsOnCheckoutOverviewPage();
          await checkoutOverviewPage.verifyProductInCheckoutOverview(
            productDetailPage.ProductName,
          );
        });
        await test.step("AND User finish checkout", async () => {
          await checkoutOverviewPage.userFinishCheckout();
        });
        await test.step("AND User is on finish checkout page", async () => {
          await finishCheckoutPage.userIsOnFinishCheckoutPage();
        });
      });
    },
  );
}
