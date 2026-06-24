import { Task } from '@serenity-js/core';
import { Click, Enter } from '@serenity-js/web';

import { LoginPage } from '../ui/LoginPage';

export const Login = {

    withCredentials: (username: string, password: string) =>
        Task.where(
            `#actor inicia sesión con el usuario ${ username }`,

            Enter.theValue(username)
                .into(LoginPage.usernameField),

            Enter.theValue(password)
                .into(LoginPage.passwordField),

            Click.on(LoginPage.loginButton),
        ),
};