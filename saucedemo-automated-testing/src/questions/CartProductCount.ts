import { Text } from '@serenity-js/web';

import { ProductsPage } from '../ui/ProductsPage';

export const CartProductCount = {

    displayed: () =>
        Text.of(ProductsPage.shoppingCartBadge),
};