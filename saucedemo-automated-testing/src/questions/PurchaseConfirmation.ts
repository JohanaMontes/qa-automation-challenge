import { Text } from '@serenity-js/web';

import { CheckoutCompletePage } from '../ui/CheckoutCompletePage';

export const PurchaseConfirmation = {

    message: () =>
        Text.of(
            CheckoutCompletePage.confirmationMessage,
        ),
};