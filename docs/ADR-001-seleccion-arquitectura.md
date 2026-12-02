# ADR-001: Selección de la arquitectura tecnológica

## Estado
Aceptado

## Contexto

El proyecto Sistema de Facturación requiere una arquitectura que permita desarrollar una aplicación web para administrar clientes, productos, categorías, facturas e inventario.

Se necesitaba seleccionar tecnologías que facilitaran la separación entre la interfaz de usuario, la lógica de negocio y el almacenamiento de información. También era importante utilizar herramientas que permitieran mantener, ampliar y probar el sistema de manera organizada.

## Decisión

Se decidió utilizar una arquitectura cliente-servidor, separando el frontend del backend.

Las tecnologías seleccionadas fueron:

- *React con TypeScript:* para desarrollar la interfaz de usuario y gestionar la interacción con los diferentes módulos del sistema.
- *Node.js con Express y TypeScript:* para implementar el backend, desarrollar la API REST y gestionar la lógica de negocio.
- *MySQL:* como sistema de gestión de bases de datos relacional para almacenar la información del sistema.

La comunicación entre frontend y backend se realiza mediante solicitudes HTTP utilizando JSON.

## Consecuencias

*Positivas:*

- Separación de responsabilidades entre frontend y backend.
- Posibilidad de desarrollar y mantener ambos componentes de manera independiente.
- TypeScript permite detectar errores relacionados con los tipos de datos durante el desarrollo.
- La arquitectura facilita agregar nuevos módulos y funcionalidades.
- La API REST permite que otros clientes puedan consumir los servicios del backend.

*Negativas:*

- Se deben mantener y configurar dos proyectos independientes.
- Es necesario gestionar la comunicación entre frontend y backend.
- Se requiere implementar mecanismos de validación y manejo de errores en ambos componentes.