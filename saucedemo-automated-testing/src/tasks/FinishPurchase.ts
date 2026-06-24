import { Task } from '@serenity-js/core';
import { Click } from '@serenity-js/web';

import { CheckoutOverviewPage } from '../ui/CheckoutOverviewPage';

export const FinishPurchase = {

    now: () =>
        Task.where(
            '#actor finaliza la compra',

            Click.on(
                CheckoutOverviewPage.finishButton,
            ),
        ),
};