import { By, PageElement } from '@serenity-js/web';

export const CheckoutCompletePage = {

    confirmationMessage: PageElement
        .located(By.css('.complete-header'))
        .describedAs('mensaje de confirmación de la compra'),
};