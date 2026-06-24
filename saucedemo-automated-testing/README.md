# SauceDemo Automated Testing

Proyecto de automatización de pruebas funcionales E2E para la aplicación [SauceDemo](https://www.saucedemo.com/), desarrollado con Serenity/JS, Screenplay, Cucumber, TypeScript y Playwright.

## Prueba funcional automatizada E2E

Automatización del flujo de compra en SauceDemo, que incluye:

* Inicio de sesión exitoso.
* Selección y adición de dos productos al carrito.
* Visualización del carrito de compras.
* Diligenciamiento de la información del comprador.
* Finalización de la compra.
* Validación del mensaje de confirmación: `Thank you for your order!`.

## Escenario adicional de validación

* Inicio de sesión con usuario bloqueado.
* Validación del mensaje de error mostrado por la aplicación.

## Tecnologías utilizadas

* TypeScript
* Cucumber
* Serenity/JS
* Screenplay Pattern
* Playwright
* Serenity BDD Reports
* Chromium

## Estructura del proyecto

```text
saucedemo-automated-testing/
├── features/
│   ├── login.feature
│   ├── purchase.feature
│   ├── step-definitions/
│   └── support/
│
├── src/
│   ├── data/
│   ├── models/
│   ├── questions/
│   ├── tasks/
│   ├── ui/
│   └── utils/
│
├── target/
│   └── site/
│       └── serenity/
│
├── cucumber.js
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── .gitignore
```

## Patrón de diseño

El proyecto utiliza el patrón Screenplay para separar las responsabilidades de la automatización.

```text
Feature
   ↓
Step Definition
   ↓
Task
   ↓
UI / PageElement
   ↓
Playwright
   ↓
Navegador
```

Para las validaciones:

```text
Feature
   ↓
Step Definition
   ↓
Question
   ↓
Ensure
   ↓
Resultado
```

## Prerrequisitos

Antes de ejecutar el proyecto, se debe contar con:

* Node.js 24 LTS.
* npm.
* Java 17 o superior.

Validar las versiones:

```bash
node -v
npm -v
java -version
```

## Instalación

Instalar las dependencias del proyecto:

```bash
npm install
```

Instalar Chromium:

```bash
npx playwright install chromium
```

También puede utilizarse:

```bash
npm ci
```

Este comando instala las versiones exactas registradas en `package-lock.json`.

## Datos de prueba

Los datos de entrada se encuentran en:

```text
src/data/test-data.json
```

El archivo contiene:

* Usuarios válidos e inválidos.
* Información del comprador.
* Productos seleccionados.
* Mensajes esperados.

## Ejecución de pruebas

Ejecutar todos los escenarios:

```bash
npm test
```

También puede ejecutarse directamente:

```bash
npx cucumber-js
```

El resultado esperado es:

```text
3 scenarios (3 passed)
```

## Validación de TypeScript

Para verificar errores de tipado sin generar archivos compilados:

```bash
npx tsc --noEmit
```

## Generación del reporte Serenity

Eliminar resultados anteriores:

```bash
rm -rf target
```

Ejecutar las pruebas:

```bash
npx cucumber-js
```

Generar el reporte HTML:

```bash
npx serenity-bdd run
```

Abrir el reporte en macOS:

```bash
open target/site/serenity/index.html
```

El reporte se genera en:

```text
target/site/serenity/index.html
```

## Ejecución completa

```bash
rm -rf target
npx cucumber-js
npx serenity-bdd run
open target/site/serenity/index.html
```

También puede ejecutarse mediante:

```bash
npm run test:report
```

## Reporte generado

El reporte Serenity incluye:

* Features ejecutados.
* Escenarios.
* Pasos.
* Resultado de las pruebas.
* Porcentaje de aprobación.
* Tiempos de ejecución.
* Cobertura funcional.

Actualmente se ejecutan:

* 2 escenarios de inicio de sesión.
* 1 escenario de compra.
* 3 casos de prueba aprobados.
* 100 % de aprobación.

## Autor

**Nombre:** MYRIAM JOHANA MONTES AVILA
**Rol:** QA Automation Engineer
**Proyecto:** Reto técnico de automatización E2E
