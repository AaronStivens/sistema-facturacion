# Arquitectura del Sistema de Facturación

## 1. Descripción general

El Sistema de Facturación *Smarty Market* es una aplicación web desarrollada para gestionar las operaciones comerciales de un emprendimiento dedicado a la venta de artículos tecnológicos. Su objetivo es facilitar la administración de clientes, productos, categorías, facturas e inventario

La aplicación utiliza una arquitectura cliente-servidor, separando la interfaz de usuario de la lógica de negocio y del almacenamiento de información.

## 2. Tecnologías utilizadas

-Frontend: React
-Backend: TypeScript + nodeJs
-Base datos: MYSQL
-Calculos: DecimalJS
-Pruebas: Jest
-Documentacion: Swagger

## 3. Arquitectura del sistema

El sistema está organizado en tres componentes principales:

- *Frontend:* permite al usuario interactuar con el sistema mediante formularios, tablas, menús y diferentes módulos.
- *Backend:* recibe las solicitudes HTTP, valida los datos, ejecuta las reglas de negocio y coordina las operaciones con la base de datos.
- *Base de datos:* almacena la información de clientes, productos, categorías, ventas y detalles de las facturas.

## 4. Diagrama C4 - Nivel de contenedores

```mermaid
C4Container
    title Smarty Market HN - Diagrama de contenedores

    Person(usuario, "Usuario", "Gestiona las operaciones comerciales")

    System_Boundary(sistema, "Sistema de Facturación") {
        Container(frontend, "Frontend", "React + TypeScript", "Interfaz para gestionar clientes, inventario, facturas y reportes")

        Container(backend, "Backend", "Node.js + Express + TypeScript", "API REST, validaciones y lógica de negocio")

        ContainerDb(database, "Base de datos", "MySQL", "Almacena clientes, productos, categorías, ventas y detalles de venta")
    }

    Rel(usuario, frontend, "Interactúa con")
    Rel(frontend, backend, "Envía solicitudes HTTP", "JSON")
    Rel(backend, database, "Consulta y modifica información", "Knex.js / SQL")
```

## 5. Organización interna del backend

El backend utiliza una estructura modular para separar las responsabilidades de cada componente:

- *Rutas:* definen los endpoints disponibles en la API.
- *Controladores:* reciben las solicitudes HTTP y gestionan las respuestas.
- *Servicios:* contienen la lógica de negocio y las operaciones principales del sistema.
- *DTO:* definen la estructura de los datos recibidos y permiten realizar validaciones.
- *Auxiliares:* contienen funciones reutilizables para operaciones específicas.
- *Base de datos:* contiene la configuración de conexión y las interfaces utilizadas para representar las estructuras de datos.

## 6. Comunicación entre componentes

La comunicación comienza cuando el usuario realiza una acción desde el frontend. React envía una solicitud HTTP al backend, donde Express dirige la petición hacia la ruta correspondiente.

Posteriormente, el controlador recibe los datos y delega la operación al servicio encargado de ejecutar la lógica de negocio. Cuando es necesario consultar o modificar información, el servicio utiliza Knex para comunicarse con MySQL.

Finalmente, el backend devuelve una respuesta al frontend, que actualiza la interfaz según el resultado de la operación.

## 7. Consideraciones arquitectónicas

- Se utiliza separación de responsabilidades para facilitar el mantenimiento del código.
- El frontend y el backend se desarrollan de manera independiente.
- Las operaciones monetarias utilizan Decimal.js para reducir errores de precisión.
- Las operaciones que requieren consistencia de datos pueden utilizar transacciones de base de datos.
- Jest permite verificar el comportamiento de los servicios mediante pruebas automatizadas.