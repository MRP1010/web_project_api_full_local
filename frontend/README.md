# Tripleten web_project_around_auth

# Around The U.S. (Alrededor de los EE. UU.) - Auth & Refactor

## 📝 Descripción del Proyecto

Esta es una aplicación web interactiva y responsiva construida con **React**. En esta etapa del proyecto, se ha migrado el diseño base y se ha implementado un sistema completo de **Autenticación de Usuarios (Registro e Inicio de Sesión)** junto con el manejo seguro de tokens y rutas protegidas.

El objetivo principal es permitir a los usuarios registrarse, iniciar sesión de manera persistente gracias al uso de almacenamiento local, y explorar la aplicación principal donde pueden interactuar con tarjetas de lugares, dar "likes" y gestionar su información de perfil.

---

## ✨ Características Principales

- **Autenticación Completa:** Formularios funcionales para el registro de usuarios (`/signup`) e inicio de sesión (`/signin`).
- **Seguridad con JWT:** Implementación de tokens web (JSON Web Tokens) gestionados y guardados de forma persistente en el navegador a través de `localStorage`.
- **Persistencia de Sesión:** Al recargar la página, la aplicación comprueba automáticamente la validez del token en el servidor para mantener al usuario autenticado.
- **Rutas Protegidas (HOC):** El acceso a la línea de tiempo principal (`/`) está restringido mediante un componente de orden superior (`ProtectedRoute`). Si no hay un token válido, se redirige automáticamente al flujo de inicio de sesión.
- **Componente InfoTooltip:** Un modal interactivo que notifica de manera visual al usuario si su registro o autenticación se procesó de forma exitosa o si ocurrió un error en el servidor.
- **Diseño e Interacciones Responsivas:** Efectos de transición suaves (`hover`) con opacidad al 0.6 en todos los enlaces, botones y menús interactivos siguiendo fielmente las especificaciones de Figma.

---

## 🛠️ Tecnologías y Técnicas Utilizadas

- **React** (Componentes Funcionales, Hooks: `useState`, `useEffect`)
- **React Router DOM v6** (Estructuración de navegación por rutas dinámicas: `Routes`, `Route`, `Maps`)
- **JavaScript Moderno (ES6+)** (Programación asíncrona mediante promesas y bloques `try/catch`)
- **Almacenamiento en Cliente:** Uso de la API `localStorage` de JavaScript para guardar y remover tokens de sesión.
- **CSS3 Avanzado:** Diseño responsivo con Flexbox, Grid Layout, estados de interacción (`:hover`, `:disabled`) y transiciones de opacidad para una experiencia interactiva fluida.
- **API REST:** Integración con servidores externos para el manejo de credenciales de usuario y control de base de datos de tarjetas.
