import { By, PageElement } from '@serenity-js/web';

export const LoginPage = {

    usernameField: PageElement
        .located(By.css('#user-name'))
        .describedAs('campo de nombre de usuario'),

    passwordField: PageElement
        .located(By.css('#password'))
        .describedAs('campo de contraseña'),

    loginButton: PageElement
        .located(By.css('#login-button'))
        .describedAs('botón para iniciar sesión'),

    errorMessage: PageElement
        .located(By.css('[data-test="error"]'))
        .describedAs('mensaje de error al ingresar usuario incorrecto'),
};