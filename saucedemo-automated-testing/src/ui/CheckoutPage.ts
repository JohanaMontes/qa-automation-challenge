import { By, PageElement } from '@serenity-js/web';

export const CheckoutPage = {

    firstNameField: PageElement
        .located(By.css('#first-name'))
        .describedAs('campo de nombre'),

    lastNameField: PageElement
        .located(By.css('#last-name'))
        .describedAs('campo de apellido'),

    postalCodeField: PageElement
        .located(By.css('#postal-code'))
        .describedAs('campo de código postal'),

    continueButton: PageElement
        .located(By.css('#continue'))
        .describedAs('botón para continuar con la compra'),
};