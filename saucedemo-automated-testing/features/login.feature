# language: es

Característica: Inicio de sesión en SauceDemo

  Como cliente de SauceDemo
  Quiero iniciar sesión con credenciales válidas
  Para acceder al catálogo de productos

  Escenario: Inicio de sesión exitoso
    Dado que "Cliente" se encuentra en la página de inicio de sesión de SauceDemo
    Cuando inicia sesión con credenciales válidas
    Entonces debe visualizar el título de productos
  
 Escenario: Inicio de sesión con usuario bloqueado
    Dado que "Cliente" se encuentra en la página de inicio de sesión de SauceDemo
    Cuando inicia sesión con el usuario bloqueado
    Entonces debe visualizar el mensaje de usuario bloqueado
   