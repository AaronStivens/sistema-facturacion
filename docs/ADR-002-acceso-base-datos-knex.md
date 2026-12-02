# ADR-002: Selección de Knex.js para el acceso a la base de datos

## Estado
Aceptado

## Contexto

El Sistema de Facturación necesita comunicarse con una base de datos MySQL para almacenar, consultar, actualizar y eliminar información relacionada con clientes, productos, categorías, ventas y detalles de venta.

Se necesitaba una herramienta que facilitara la construcción de consultas SQL desde el backend, permitiera organizar las operaciones con la base de datos y se integrara correctamente con Node.js y TypeScript.

## Decisión

Se decidió utilizar *Knex.js* como constructor de consultas para gestionar el acceso a la base de datos MySQL.

Knex.js permite construir consultas SQL mediante código JavaScript o TypeScript, evitando tener que escribir manualmente todas las consultas como cadenas de texto.

También se utiliza el controlador `mysql2` para establecer la comunicación con MySQL.

## Consecuencias

*Positivas:*

- Permite construir consultas SQL de manera organizada y legible.
- Facilita las operaciones CRUD (crear, consultar, actualizar y eliminar).
- Permite utilizar parámetros y valores de forma estructurada al construir consultas.
- Se integra con Node.js, TypeScript y MySQL.
- Facilita el mantenimiento de las operaciones de acceso a datos.

*Negativas:*

- Es necesario aprender la sintaxis y funcionamiento de Knex.js.
- Para consultas SQL complejas puede ser necesario conocer y utilizar SQL directamente.
- Se agrega una dependencia adicional al backend.