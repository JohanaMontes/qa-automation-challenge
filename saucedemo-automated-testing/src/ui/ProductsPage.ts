import { By, PageElement } from '@serenity-js/web';
export const ProductsPage = {

    addProductButton: (productName: string) =>
        PageElement
            .located(
                By.css(
                    `#add-to-cart-${ productName
                        .toLowerCase()
                        .replace(/\s+/g, '-') }`,
                ),
            )
            .describedAs(
                `botón para agregar el producto ${ productName } al carrito`,
            ),

    shoppingCartBadge: PageElement
        .located(By.css('.shopping_cart_badge'))
        .describedAs('contador de productos del carrito'),

    shoppingCartLink: PageElement
        .located(By.css('.shopping_cart_link'))
        .describedAs('enlace del carrito de compras'),
};