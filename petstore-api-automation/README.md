# Automatización de pruebas API de una PetStore

## 1. Descripción del proyecto

Este proyecto contiene la automatización de pruebas funcionales para la API pública de Swagger PetStore.

La solución fue desarrollada utilizando Karate, Java, Maven y JUnit, y cubre un flujo completo de gestión de mascotas mediante servicios REST.

La API utilizada es:

```text
https://petstore.swagger.io/v2
```

---

## 2. Objetivo del ejercicio

Automatizar el siguiente flujo sobre Swagger PetStore:

1. Añadir una mascota a la tienda.
2. Consultar la mascota ingresada mediante su identificador.
3. Actualizar el nombre de la mascota.
4. Actualizar su estado a `sold`.
5. Consultar las mascotas por estado `sold`.
6. Validar que la mascota actualizada se encuentre dentro de la respuesta.

---

## 3. Tecnologías utilizadas

* Karate
* Java 21
* Maven
* JUnit 5
* JavaScript
* Gherkin
* Visual Studio Code
* Git
* GitHub

---

## 4. Flujo automatizado

El escenario automatizado ejecuta las operaciones de manera encadenada:

```text
Crear mascota
      ↓
Guardar el identificador generado
      ↓
Consultar la mascota por ID
      ↓
Actualizar el nombre y el estado
      ↓
Consultar mascotas con estado sold
      ↓
Filtrar y validar la mascota creada
```

Las operaciones utilizadas son:

```http
POST /pet
GET /pet/{petId}
PUT /pet
GET /pet/findByStatus?status=sold
```

---

## 5. Escenario automatizado

### Gestión completa de una mascota

El escenario realiza las siguientes acciones:

* Genera un identificador dinámico para la mascota.
* Crea una mascota con estado inicial `available`.
* Valida el código de respuesta HTTP.
* Valida los datos retornados por la API.
* Consulta la mascota mediante su identificador.
* Modifica el nombre de la mascota.
* Modifica su estado a `sold`.
* Consulta todas las mascotas con estado `sold`.
* Filtra la respuesta por el identificador generado.
* Verifica que la mascota actualizada se encuentre en el resultado.

---

## 6. Validaciones realizadas

Durante la ejecución se validan los siguientes elementos:

* Código HTTP de las respuestas.
* Identificador de la mascota.
* Nombre inicial.
* Nombre actualizado.
* Estado inicial `available`.
* Estado actualizado `sold`.
* Categoría.
* Fotografías.
* Tipo de respuesta retornada.
* Existencia de la mascota dentro del arreglo consultado por estado.

---

## 7. Estructura del proyecto

```text
petstore-api-automation/
├── src/
│   └── test/
│       └── java/
│           └── petstore/
│               ├── PetStoreTest.java
│               ├── petstore.feature
│               └── test-data.json
├── karate-config.js
├── pom.xml
├── README.md
├── conclusiones.txt
└── .gitignore
```

---

## 8. Descripción de los archivos principales

### `PetStoreTest.java`

Es la clase runner encargada de iniciar la ejecución de Karate mediante JUnit.

El runner:

* Localiza el archivo `petstore.feature`.
* Ejecuta el escenario.
* Genera el reporte HTML.
* Valida que la ejecución haya finalizado correctamente.

### `petstore.feature`

Contiene el escenario automatizado y las peticiones HTTP realizadas contra Swagger PetStore.

Dentro de este archivo se encuentran:

* Preparación de datos.
* Construcción de los requests.
* Ejecución de métodos HTTP.
* Validaciones de las respuestas.
* Filtrado de la mascota por identificador.

### `test-data.json`

Contiene los datos utilizados durante la prueba, entre ellos:

* Nombre inicial.
* Nombre actualizado.
* Estado inicial.
* Estado actualizado.
* Categoría.
* Etiquetas.
* Fotografías.

La centralización de estos datos evita incluir valores directamente dentro del escenario.

### `karate-config.js`

Contiene la configuración global de Karate.

En este archivo se define la URL base:

```javascript
function fn() {
    return {
        baseUrl: 'https://petstore.swagger.io/v2'
    };
}
```

### `pom.xml`

Contiene la configuración del proyecto Maven, incluyendo:

* Versión de Java.
* Dependencia de Karate.
* Dependencia de JUnit.
* Plugin de ejecución de pruebas.
* Configuración de los recursos de prueba.

### `conclusiones.txt`

Contiene los resultados, hallazgos, consideraciones y conclusiones obtenidas durante el desarrollo del ejercicio.

---

## 9. Prerrequisitos

Antes de ejecutar el proyecto se debe tener instalado:

* Java 21 o superior.
* Maven.
* Git.
* Un editor de código como Visual Studio Code.

Para comprobar las versiones instaladas:

```bash
java -version
mvn -version
git --version
```

---

## 10. Clonar el repositorio

Ejecutar:

```bash
git clone https://github.com/JohanaMontes/petstore-api-automation.git
```

Ingresar a la carpeta del proyecto:

```bash
cd petstore-api-automation
```

---

## 11. Instalación de dependencias

Desde la raíz del proyecto ejecutar:

```bash
mvn dependency:resolve
```

Este comando descarga las dependencias declaradas en el archivo `pom.xml`.

---

## 12. Ejecución de las pruebas

Para ejecutar el escenario automatizado:

```bash
mvn clean test
```

Este comando realiza las siguientes acciones:

1. Elimina resultados anteriores.
2. Compila el proyecto.
3. Ejecuta el runner de JUnit.
4. Ejecuta el archivo `petstore.feature`.
5. Realiza las peticiones a la API.
6. Ejecuta las validaciones.
7. Genera el reporte HTML.

El resultado esperado en la terminal es similar a:

```text
1 scenario passed
0 failed
BUILD SUCCESS
```

---

## 13. Reporte de ejecución

Después de ejecutar las pruebas, Karate genera el reporte HTML en la ruta:

```text
target/karate-reports/karate-summary.html
```

En macOS puede abrirse con:

```bash
open target/karate-reports/karate-summary.html
```

El reporte contiene:

* Feature ejecutado.
* Escenario ejecutado.
* Pasos aprobados o fallidos.
* Requests enviados.
* Responses recibidos.
* Códigos HTTP.
* Datos enviados.
* Datos retornados.
* Tiempo de ejecución.
* Resultado general.

---

## 14. Gestión de datos dinámicos

La mascota utiliza un identificador generado dinámicamente mediante la fecha y hora del sistema:

```gherkin
* def petId = java.lang.System.currentTimeMillis()
```

Esto evita utilizar siempre el mismo identificador y reduce la posibilidad de conflicto con datos existentes.

Swagger PetStore es una API pública y compartida, por lo cual otros usuarios pueden crear, modificar o eliminar registros simultáneamente.

---

## 15. Consulta por estado

El endpoint:

```http
GET /pet/findByStatus?status=sold
```

devuelve todas las mascotas cuyo estado es `sold`.

Por esta razón, la API retorna un arreglo y no únicamente la mascota creada durante la ejecución.

Para localizar la mascota correcta se filtra la respuesta utilizando el identificador dinámico:

```gherkin
* def modifiedPet = karate.filter(response, function(pet){ return pet.id == petId })
```

Posteriormente se validan:

```text
ID
Nombre actualizado
Estado sold
```

---

## 16. Datos de prueba

Los datos se encuentran centralizados en:

```text
src/test/java/petstore/test-data.json
```

Ejemplo:

```json
{
  "pet": {
    "name": "Kira",
    "updatedName": "Kira Cute",
    "initialStatus": "available",
    "updatedStatus": "sold",
    "category": {
      "id": 1,
      "name": "Dogs"
    },
    "tags": [
      {
        "id": 1,
        "name": "automation"
      }
    ],
    "photoUrls": [
      "https://example.com/kira.jpg"
    ]
  }
}
```
---

## 17. Resultado del ejercicio

La automatización cumple con los cuatro puntos solicitados:

* Creación de una mascota.
* Consulta por identificador.
* Actualización del nombre y estado.
* Consulta por estado `sold`.

Adicionalmente, se implementaron validaciones funcionales sobre las respuestas y se generó un reporte HTML como evidencia de ejecución.

---

## 18. Autor

Myriam Johana Montes Ávila
QA Automation Engineer Senior
