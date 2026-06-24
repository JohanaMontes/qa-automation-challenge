import {
    AfterAll,
    BeforeAll,
    setDefaultTimeout,
} from '@cucumber/cucumber';

import {
    ArtifactArchiver,
    Cast,
    configure,
} from '@serenity-js/core';

import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { SerenityBDDReporter } from '@serenity-js/serenity-bdd';
import { Browser, chromium } from 'playwright';

setDefaultTimeout(30_000);

let browser: Browser;

BeforeAll(async () => {
    console.log('Configurando Serenity/JS y Serenity Reports...');

    browser = await chromium.launch({
        headless: false,
        slowMo: 1000,
        args: ['--start-maximized'],
    });

    configure({
        actors: Cast.where(actor =>
            actor.whoCan(
                BrowseTheWebWithPlaywright.using(browser, {
                    baseURL: 'https://www.saucedemo.com',
                    viewport: null,
                }),
            ),
        ),

        crew: [
            ArtifactArchiver.storingArtifactsAt(
                './target/site/serenity',
            ),

            SerenityBDDReporter.fromJSON({
                specDirectory: './features',
            }),
        ],
    });
});

AfterAll(async () => {
    await browser?.close();
});