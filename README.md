# Veka Skin — Netlify (React + Vite + Tailwind + Framer Motion)

Sitio one‑page moderno y responsive listo para desplegar en Netlify.

## Scripts
- `npm install`
- `npm run dev`
- `npm run build` (Netlify: build command)
- `dist/` (Netlify: publish directory)

## Formularios (Netlify Forms)
El formulario ya viene con:
```html
<form name="contacto" method="POST" data-netlify="true">
  <input type="hidden" name="form-name" value="contacto" />
</form>
```

## Personalización rápida
- Edita colores en `tailwind.config.js` (veka, gold, skin)
- Cambia imágenes (URLs Unsplash) en `src/App.jsx`
- Edita textos/servicios/productos en los arrays de `src/App.jsx`
- SEO: `index.html` (title + meta description)

## Configuración Netlify
- Build command: `npm run build`
- Publish directory: `dist`
