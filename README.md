# Sergio.dev

Mercado digital de juegos, aplicaciones y proyectos independientes.

## Primera versión
- Catálogo responsive para móviles y PC.
- Búsqueda y filtros por categoría.
- Fichas de proyectos.
- Selector de tema claro/oscuro.
- Interfaz de acceso preparada para conectar Google Authentication.
- Despliegue automático en GitHub Pages.

Los proyectos que aparecen son ejemplos iniciales. Las descargas reales, cuentas persistentes, publicaciones de usuarios y administración requieren conectar un backend.

## GitHub Pages
1. Abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions**.
3. El workflow `.github/workflows/pages.yml` publicará el sitio al hacer push a `main`.

## Dominio is-a.dev
Cuando el subdominio esté aprobado, configura el registro DNS solicitado por is-a.dev y añade el dominio personalizado en **Settings → Pages → Custom domain**. Sigue el procedimiento y las reglas vigentes de is-a.dev.

## Activar Google Login
Esta primera entrega no contiene credenciales Firebase ni simula una sesión real. Para activar la autenticación:
1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/).
2. Añade una aplicación web y copia su configuración.
3. Habilita **Authentication → Sign-in method → Google**.
4. Añade el dominio publicado a **Authentication → Settings → Authorized domains**.
5. Sustituye el aviso temporal del botón Google en `app.js` por Firebase Authentication.

La configuración web de Firebase identifica el proyecto, pero no es una contraseña. Nunca guardes claves privadas de servidor ni cuentas de servicio en este repositorio.

## Archivos
- `index.html`: estructura.
- `styles.css`: diseño.
- `app.js`: catálogo, filtros y diálogos.
- `.github/workflows/pages.yml`: despliegue.
