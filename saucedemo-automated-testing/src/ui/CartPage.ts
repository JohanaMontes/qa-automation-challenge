import { By, PageElement, PageElements } from '@serenity-js/web';

export const CartPage = {

    checkoutButton: PageElement
        .located(By.css('#checkout'))
        .describedAs('botón para iniciar el proceso de compra'),

    productNames: PageElements
         .located(By.css('.inventory_item_name'))
         .describedAs('nombres de los productos del carrito'),
};