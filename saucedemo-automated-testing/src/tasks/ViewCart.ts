import { Task } from '@serenity-js/core';
import { Click } from '@serenity-js/web';

import { ProductsPage } from '../ui/ProductsPage';

export const ViewCart = {

    now: () =>
        Task.where(
            '#actor visualiza el carrito de compras',

            Click.on(
                ProductsPage.shoppingCartLink,
            ),
        ),
};