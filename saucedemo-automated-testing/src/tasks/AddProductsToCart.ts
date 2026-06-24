import { Task } from '@serenity-js/core';
import { Click } from '@serenity-js/web';

import { ProductsPage } from '../ui/ProductsPage';

export const AddProductsToCart = {

    named: (firstProduct: string, secondProduct: string) =>
        Task.where(
            `#actor agrega los productos ${ firstProduct } y ${ secondProduct } al carrito`,

            Click.on(
                ProductsPage.addProductButton(firstProduct),
            ),

            Click.on(
                ProductsPage.addProductButton(secondProduct),
            ),
        ),
};

