# Tripleten web_project_around_express

# Alrededor de los EE. UU. (Back-End) — API RESTful Proyecto 17

Esta es la sección de backend para la aplicación interactiva "Alrededor de los EE. UU.". En este sprint, el proyecto migró de un servidor básico de rutas estáticas a una **API RESTful completa**, conectada a una base de datos no relacional para gestionar de forma persistente los perfiles de los usuarios y las tarjetas de los lugares.

El proyecto está construido bajo el entorno de ejecución Node.js utilizando Express.js como framework de desarrollo y Mongoose como ODM para la comunicación con MongoDB.

---

## 🛠️ Tecnologías y Herramientas Utilizadas

- **Node.js**: Entorno de ejecución para JavaScript en el servidor.
- **Express.js**: Framework para el direccionamiento y manejo de middlewares en las peticiones HTTP.
- **MongoDB**: Base de datos NoSQL basada en documentos.
- **Mongoose**: Modelado de objetos de MongoDB (ODM) para Node.js, implementando validaciones estrictas mediante esquemas.
- **Nodemon**: Herramientas de desarrollo para el reinicio automático del servidor en entorno local.

---

## 📁 Estructura del Proyecto

El proyecto sigue una arquitectura limpia basada en la separación de responsabilidades:

```text
web_project_around_express/
├── controllers/          # Lógica de negocio e interacción con los modelos
│   ├── cards.js
│   └── users.js
├── models/               # Esquemas y validaciones de datos de Mongoose
│   ├── card.js
│   └── user.js
├── routes/               # Enrutadores que mapean los endpoints de la API
│   ├── cards.js
│   └── users.js
├── app.js                # Archivo principal, inicialización del servidor y conexión BD
├── package.json          # Gestión de dependencias y scripts
└── README.md             # Documentación del proyecto
```
