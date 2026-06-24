import { Then, When } from '@cucumber/cucumber';
import { actorInTheSpotlight } from '@serenity-js/core';

import { AddProductsToCart } from '../../src/tasks/AddProductsToCart';
import { ViewCart } from '../../src/tasks/ViewCart';
import { CompleteCheckoutForm } from '../../src/tasks/CompleteCheckoutForm';
import { FinishPurchase } from '../../src/tasks/FinishPurchase';
import { contain, Ensure, equals } from '@serenity-js/assertions';

import { PurchaseConfirmation } from '../../src/questions/PurchaseConfirmation';
import { CartProductCount } from '../../src/questions/CartProductCount';
;

import { CartProductNames } from '../../src/questions/CartProductNames';
import { testData } from '../../src/utils/DataReader';

When(
    'agrega dos productos al carrito',
    async function () {
        await actorInTheSpotlight().attemptsTo(
            AddProductsToCart.named(
                testData.products.firstProduct,
                testData.products.secondProduct,
            ),
        );
    },
);
Then(
    'debe visualizar {int} productos agregados al carrito',
    async function (expectedQuantity: number) {
        await actorInTheSpotlight().attemptsTo(
            Ensure.that(
                CartProductCount.displayed(),
                equals(expectedQuantity.toString()),
            ),
        );
    },
);
When(
    'visualiza el carrito de compras',
    async function () {
        await actorInTheSpotlight().attemptsTo(
            ViewCart.now(),
        );
    },
);

Then(
    'debe visualizar los productos seleccionados',
    async function () {
        await actorInTheSpotlight().attemptsTo(
            Ensure.that(
                CartProductNames.displayed(),
                contain(testData.products.firstProduct),
            ),

            Ensure.that(
                CartProductNames.displayed(),
                contain(testData.products.secondProduct),
            ),
        );
    },
);

When(
    'completa la información de compra',
    async function () {
        const buyer = testData.buyers.buyerOne;

        await actorInTheSpotlight().attemptsTo(
            CompleteCheckoutForm.withData(
                buyer.firstName,
                buyer.lastName,
                buyer.postalCode,
            ),
        );
    },
);

When(
    'finaliza la compra',
    async function () {
        await actorInTheSpotlight().attemptsTo(
            FinishPurchase.now(),
        );
    },
);
Then(
    'debe visualizar el mensaje de confirmación de compra',
    async function () {
        await actorInTheSpotlight().attemptsTo(
            Ensure.that(
                PurchaseConfirmation.message(),
                equals(
                    testData.expectedMessages.purchaseConfirmation,
                ),
            ),
        );
    },
);