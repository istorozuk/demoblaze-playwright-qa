import { Given, Then, When } from "../../fixtures/fixtures.ts";

Given('The user selects the category {string}', async({homePage}, category:string) =>{
    await homePage.clickCategory(category);
});

Given('The user selects the product {string}', async({homePage, productDetailPage}, product:string) =>{
    await homePage.selectProduct(product);
    await productDetailPage.validateProductDetailPage(product);
});

When('The user adds the product to the cart', async({productDetailPage}) =>{
    await productDetailPage.addToCart();
});

Then('The user goes to the cart', async({homePage}) =>{
    await homePage.clickCartButton();
});

Then('The user verifies that the product {string} is in the cart', async({cartPage}, product:string) =>{
    await cartPage.verifyProductInCart(product);
});

When('The user proceeds to place the order', async({cartPage}) =>{
    await cartPage.clickPlaceOrderButton();    
});

Then('The user enters the name {string}', async({cartPage}, name:string) =>{
    await cartPage.fillName(name);
});

Then('The user enters the country {string}', async({cartPage}, country:string) =>{
    await cartPage.fillCountry(country);
});

Then('The user enters the city {string}', async({cartPage}, city:string) =>{
    await cartPage.fillCity(city);
});

Then('The user enters the credit card {string}', async({cartPage}, creditCard:string) =>{
    await cartPage.fillCreditCard(creditCard);
});

Then('The user enters the month {string} and year {string}', async({cartPage}, month:string, year:string) =>{
    await cartPage.fillMonthAndYear(month, year);
});

Then('The user confirms the purchase', async({cartPage}) =>{
    await cartPage.confirmPurchase();
});

Then('The user verifies that the purchase was successful', async({cartPage}) =>{
    await cartPage.verifyPurchaseSuccess();
});