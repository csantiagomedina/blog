# Pasos para el cambio final (Blogger → GitHub Pages)

Nada de esto se hace sin el OK de Carlos. Orden recomendado:

1. **Revisar el sitio.** Carlos revisa portada, 2-3 entradas, categorías, buscador, Contacto y Política.
2. **Repo público.** GitHub Pages gratis necesita el repo público (Settings > General > Change visibility).
3. **Activar GitHub Pages.** Settings > Pages > Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
4. **ads.txt (AdSense).** En AdSense > Sitios > casmitpro.edu.do copiar la línea de ads.txt
   (formato `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`) y crear el archivo `ads.txt` en la raíz del repo.
   Si AdSense da código de anuncios, se pega en `_layouts/default.html` antes de `</head>`.
5. **Comentarios con Giscus.** Los comentarios de Blogger no pasan.
   - Settings del repo > General > Features: activar **Discussions**.
   - Instalar la app Giscus: https://github.com/apps/giscus (solo para el repo `blog`).
   - En https://giscus.app poner `csantiagomedina/blog`, mapeo "pathname", categoría "Announcements".
   - Copiar `data-repo-id` y `data-category-id` a la sección `giscus` de `_config.yml`.
6. **Quitar el dominio en Blogger.** Blogger > Configuración > Publicación > Dominio personalizado: quitar `www.casmitpro.edu.do`
   (el blog vuelve a `casmitpro.blogspot.com`). **No borrar el blog de Blogger:** las imágenes de las entradas siguen alojadas en Google (blogger.googleusercontent.com).
7. **DNS en MiDominio.do.** Cambiar el CNAME de `www` → `csantiagomedina.github.io.`
   (quitar los CNAME/registros de Blogger: `www → ghs.google.com` y el CNAME de verificación de Blogger).
   Para que `casmitpro.edu.do` sin www abra el blog: registros A del apex a 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   (solo si hoy el apex apunta a Blogger; los subdominios ccna., linux. y portafolio. no se tocan).
8. **Dominio en GitHub.** Settings > Pages > Custom domain: `www.casmitpro.edu.do` (esto crea el archivo `CNAME`). Esperar el certificado y marcar **Enforce HTTPS**.
9. **Search Console.** La propiedad `casmitpro.edu.do` ya verificada por DNS se mantiene. Enviar el sitemap nuevo: `https://www.casmitpro.edu.do/sitemap.xml`
   y usar "Inspección de URL" en 2-3 entradas. El feed viejo `/feeds/posts/default` pasa a `/feed.xml`.
10. **AdSense.** Pedir revisión del sitio si hace falta (Sitios > casmitpro.edu.do).
11. **Verificar.** Abrir 3-4 direcciones viejas desde Google y comprobar que abren igual.

**Volver atrás:** poner otra vez el dominio en Blogger y el CNAME `www → ghs.google.com` en MiDominio.do.
