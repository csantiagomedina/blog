# Plan del blog en GitHub (subdominio blog.casmitpro.edu.do)

Plan acordado con Carlos (18 dic 2026):
- **Blogger se queda** con el dominio raíz `www.casmitpro.edu.do`. No se toca, no se borra
  (además, las imágenes de las entradas siguen alojadas en Google).
- **Este repo** queda en `https://csantiagomedina.github.io/blog/` para pruebas, y más adelante en `https://blog.casmitpro.edu.do/`.
- **Contenido duplicado:** cada página lleva `<link rel="canonical">` (y `og:url`) apuntando a la misma
  dirección en `https://www.casmitpro.edu.do/`, así Google toma la de Blogger como la original.
  Se hace en `_layouts/default.html`, a partir de `url` en `_config.yml`.

Nada de esto se hace sin el OK de Carlos.

## Cuando quiera pasar a blog.casmitpro.edu.do

1. **DNS en MiDominio.do:** crear `CNAME blog → csantiagomedina.github.io.` (igual que `ccna`, `linux` y `portafolio`). No tocar `www` ni la raíz.
2. **`_config.yml`:** cambiar `baseurl: "/blog"` por `baseurl: ""`. Dejar `url: "https://www.casmitpro.edu.do"` mientras Blogger sea el original
   (así el canonical sigue apuntando a Blogger).
3. **GitHub:** Settings > Pages > Custom domain: `blog.casmitpro.edu.do` > Save (crea el archivo `CNAME`). Esperar el certificado y marcar **Enforce HTTPS**.
   El dominio `casmitpro.edu.do` ya está verificado en GitHub.
4. **Verificar:** abrir 3-4 entradas y las categorías en `https://blog.casmitpro.edu.do/`.

## Opcional después

- **Comentarios con Giscus** (los de Blogger no pasan):
  Settings del repo > General > Features: activar **Discussions**; instalar la app https://github.com/apps/giscus solo para `blog`;
  en https://giscus.app poner `csantiagomedina/blog`, mapeo "pathname", categoría "Announcements";
  copiar `data-repo-id` y `data-category-id` a la sección `giscus` de `_config.yml`.
- **AdSense:** el `ads.txt` vale en el dominio raíz (Blogger) y cubre los subdominios. Si se quieren anuncios aquí,
  agregar `blog.casmitpro.edu.do` en AdSense > Sitios y pegar el código en `_layouts/default.html` antes de `</head>`.
- **Search Console:** no hace falta enviar nada mientras el canonical apunte a Blogger.

## Si algún día el blog de GitHub pasa a ser el principal

- Cambiar `url` en `_config.yml` a la dirección nueva (el canonical apuntará a ella).
- Quitar el dominio en Blogger y redirigir, enviar `sitemap.xml` en Search Console y subir `ads.txt` a la raíz del repo.
