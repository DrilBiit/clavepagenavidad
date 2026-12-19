# CLAVE — Landing Page

Paquete completo listo para subir a GitHub y publicar con **GitHub Pages**.

## Contenido

- `index.html` — Estructura principal de la página
- `styles.css` — Estilos y animaciones
- `app.js` — Lógica interactiva, portafolio y reproductor de reels
- `i18n.js` — Traducciones (ES / EN)
- `assets/` — Logotipo (`logotipo.svg`) y gráficos vectoriales de muestra
- `.nojekyll` — Evita el procesamiento de Jekyll en GitHub Pages
- `.gitignore` — Excluye archivos del sistema y videos locales pesados

> **Nota sobre los videos:** Los 6 reels del portafolio no se incluyen en esta carpeta porque se cargan directamente desde **Cloudflare R2** (ver `app.js`), y además el archivo local `04.mp4` supera el límite de 100 MB por archivo de GitHub.

## Publicar en GitHub Pages

1. Sube todo el contenido de esta carpeta a la raíz de tu repositorio en GitHub.
2. Ve a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`.
4. Guarda los cambios y en unos segundos tu sitio estará en línea.
