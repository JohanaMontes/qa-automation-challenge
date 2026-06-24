# language: es

Característica: Compra de productos en SauceDemo

  Como cliente de SauceDemo
  Quiero comprar dos productos
  Para completar exitosamente una orden

  Escenario: Compra exitosa de dos productos
    Dado que "Cliente" se encuentra en la página de inicio de sesión de SauceDemo
    Cuando inicia sesión con credenciales válidas
    Y agrega dos productos al carrito
    Entonces debe visualizar 2 productos agregados al carrito
    Cuando visualiza el carrito de compras
    Entonces debe visualizar los productos seleccionados
    Cuando completa la información de compra
    Y finaliza la compra
    Entonces debe visualizar el mensaje de confirmación de compra