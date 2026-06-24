import { Text } from '@serenity-js/web';

import { LoginPage } from '../ui/LoginPage';

export const MessageLoginIncorrect = {

    displayed: () =>
        Text.of(LoginPage.errorMessage),
};