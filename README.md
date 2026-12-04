# rescatandomujeres.com

Sitio oficial de **Rescatando Mujeres A.C.** (Pachuca y Mineral de la Reforma, Hidalgo).

Sitio estático: HTML + CSS + JavaScript, sin dependencias ni compilación.

```
index.html          página completa
css/styles.css      diseño (paleta del logo, tipografías Fraunces + Outfit)
js/main.js          interacciones y DATOS DE CONTACTO
assets/logo.png     logo recortado
assets/img/         fotos y carteles de campañas
CNAME               dominio para GitHub Pages
```

## Antes de publicar

Edita el objeto `CONTACTO` al inicio de `js/main.js`:

- `whatsapp`: número con lada de país, p. ej. `5217711234567`
- `facebook`, `instagram`: URL de las páginas
- `email`: correo de contacto

Cada nuevo tianguis: cambia `TOTAL_TIANGUIS` en `js/main.js` y los dos `data-count="11"` de `index.html`.

## Ver en local

```
npx http-server -p 5173
```

## Publicar gratis con GitHub Pages

1. Sube este repositorio a GitHub.
2. Settings → Pages → Branch `main` / root.
3. En tu proveedor de dominio, apunta `rescatandomujeres.com` a GitHub Pages
   (registros A a 185.199.108.153, .109.153, .110.153, .111.153 y CNAME `www` a `<usuario>.github.io`).

También funciona tal cual en Netlify, Vercel o Cloudflare Pages.
