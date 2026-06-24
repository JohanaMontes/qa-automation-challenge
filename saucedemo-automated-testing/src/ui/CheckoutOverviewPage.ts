import { By, PageElement } from '@serenity-js/web';

export const CheckoutOverviewPage = {

    finishButton: PageElement
        .located(By.css('#finish'))
        .describedAs('botón para finalizar la compra'),
};