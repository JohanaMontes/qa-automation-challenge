import { Text } from '@serenity-js/web';

import { CartPage } from '../ui/CartPage';

export const CartProductNames = {

    displayed: () =>
        Text.ofAll(CartPage.productNames),
};