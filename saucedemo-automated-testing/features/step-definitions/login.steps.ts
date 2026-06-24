import { Given, Then, When } from '@cucumber/cucumber';
import { Ensure, equals } from '@serenity-js/assertions';
import {
    actorCalled,
    actorInTheSpotlight,
} from '@serenity-js/core';
import { Navigate } from '@serenity-js/web';

import { InventoryTitle } from '../../src/questions/InventoryTitle';
import { Login } from '../../src/tasks/Login';
import { testData } from '../../src/utils/DataReader';
import { MessageLoginIncorrect } from '../../src/questions/MessageLoginIncorrect';

Given(
    'que {string} se encuentra en la página de inicio de sesión de SauceDemo',
    async function (actorName: string) {
        await actorCalled(actorName).attemptsTo(
            Navigate.to('https://www.saucedemo.com/'),
        );
    },
);

When(
    'inicia sesión con credenciales válidas',
    async function () {
        const user = testData.users.standard;

        await actorInTheSpotlight().attemptsTo(
            Login.withCredentials(
                user.username,
                user.password,
            ),
        );
    },
);

When(
    'inicia sesión con el usuario bloqueado',
    async function () {
        const lockedUser = testData.users.locked;

        await actorInTheSpotlight().attemptsTo(
            Login.withCredentials(
                lockedUser.username,
                lockedUser.password,
            ),
        );
    },
);

Then(
    'debe visualizar el título de productos',
    async function () {
        await actorInTheSpotlight().attemptsTo(
            Ensure.that(
                InventoryTitle.displayed(),
                equals(testData.expectedMessages.inventoryTitle),
            ),
        );
    },
);

Then(
    'debe visualizar el mensaje de usuario bloqueado',
    async function () {
        await actorInTheSpotlight().attemptsTo(
            Ensure.that(
                MessageLoginIncorrect.displayed(),
                equals(testData.expectedMessages.lockedUser),
            ),
        );
    },
);