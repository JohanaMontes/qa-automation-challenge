import { Task } from '@serenity-js/core';
import { Click, Enter } from '@serenity-js/web';

import { CartPage } from '../ui/CartPage';
import { CheckoutPage } from '../ui/CheckoutPage';

export const CompleteCheckoutForm = {

    withData: (
        firstName: string,
        lastName: string,
        postalCode: string,
    ) =>
        Task.where(
            '#actor completa la información de compra',

            Click.on(CartPage.checkoutButton),

            Enter.theValue(firstName)
                .into(CheckoutPage.firstNameField),

            Enter.theValue(lastName)
                .into(CheckoutPage.lastNameField),

            Enter.theValue(postalCode)
                .into(CheckoutPage.postalCodeField),

            Click.on(CheckoutPage.continueButton),
        ),
};