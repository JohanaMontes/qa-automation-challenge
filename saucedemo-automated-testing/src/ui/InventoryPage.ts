import { By, PageElement } from '@serenity-js/web';

export const InventoryPage = {

    title: PageElement
        .located(By.css('.title'))
        .describedAs('título de la página de productos'),
};