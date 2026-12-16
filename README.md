# Sergio.dev

Mercado digital de juegos, aplicaciones y proyectos independientes.

## Funciones de esta versión
- Catálogo responsive para móviles y PC.
- Búsqueda y filtros por categoría.
- Fichas de proyectos.
- Selector de tema claro/oscuro.
- Inicio y cierre de sesión con Google mediante Firebase Authentication.
- Detección de sesión activa.
- Despliegue automático en GitHub Pages.

Las publicaciones de usuarios, perfiles públicos completos, descargas y administración todavía requieren la siguiente fase de desarrollo.

## Configurar Firebase y Google Login
1. Abre [Firebase Console](https://console.firebase.google.com/) y crea un proyecto.
2. En el proyecto, añade una aplicación web.
3. Copia los valores de configuración del SDK web.
4. Abre el archivo `firebase-config.js` de este repositorio y rellena `apiKey`, `authDomain`, `projectId` y `appId` con los valores reales de tu aplicación.
5. En Firebase, entra en **Authentication → Sign-in method** y habilita **Google**.
6. En **Authentication → Settings → Authorized domains**, añade el dominio donde está publicada Sergio.dev. Para el dominio personalizado, añádelo también cuando esté activo.
7. Guarda los cambios y abre Sergio.dev para probar el inicio de sesión.

La configuración web identifica tu proyecto Firebase y está diseñada para utilizarse en el navegador. No publiques claves privadas, contraseñas ni archivos de cuentas de servicio. Las reglas de Firestore deberán configurarse antes de guardar perfiles o publicaciones.

## GitHub Pages
1. Abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions**.
3. El workflow `.github/workflows/pages.yml` publicará el sitio al hacer push a `main`.

## Dominio is-a.dev
Cuando el subdominio esté aprobado, configura el registro DNS solicitado por is-a.dev y añade el dominio personalizado en **Settings → Pages → Custom domain**. Sigue el procedimiento y las reglas vigentes de is-a.dev.

## Archivos principales
- `index.html`: estructura.
- `styles.css`: diseño.
- `app.js`: catálogo y autenticación.
- `firebase-config.js`: configuración pública de la aplicación Firebase.
- `.github/workflows/pages.yml`: despliegue.
