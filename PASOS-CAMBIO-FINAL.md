# Paso del dominio principal a GitHub (casmitpro.edu.do)

Decisión de Carlos (19 dic 2026): el blog queda en `https://casmitpro.edu.do` (sin www).
GitHub manda `www.casmitpro.edu.do` a esa dirección. Blogger queda privado como respaldo; no se borra.
Las imágenes ya están en este repo (`assets/img/posts/`), así que no dependen de Blogger.

## Pasos de Carlos, en orden
1. **MiDominio.do, raíz (@):** borrar los 4 registros A de Blogger (216.239.32.21, .34.21, .36.21, .38.21)
   y crear 4 registros A: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153.
2. **MiDominio.do, www:** CNAME `www` → `csantiagomedina.github.io` (hoy va a ghs.google.com).
   No tocar ccna, linux, portafolio, blog ni el CNAME de verificación de Google.
3. **GitHub, repo blog:** Settings > Pages > Custom domain: `casmitpro.edu.do` > Save.
   Cuando se active, marcar **Enforce HTTPS**.
4. **Blogger:** Configuración > quitar el dominio personalizado y poner el blog en privado. No borrarlo.

## Lo que se publica después (rama dominio-principal)
- `_config.yml`: `url: "https://casmitpro.edu.do"`.
- Se quita el canonical a Blogger: cada página apunta a sí misma en casmitpro.edu.do.
- `CNAME`: `casmitpro.edu.do`. Política de privacidad con la dirección nueva.
- Los botones de compartir y la imagen de vista previa pasan solos a casmitpro.edu.do.
- Enlaces del portafolio y de los simuladores: de `blog.casmitpro.edu.do` a `casmitpro.edu.do`.

## Después
- Search Console: agregar la propiedad `casmitpro.edu.do` y enviar `https://casmitpro.edu.do/sitemap.xml`.
- AdSense: cuando se active, subir `ads.txt` a la raíz de este repo con la línea que da AdSense.
- El registro `blog` en MiDominio.do puede quedarse o borrarse; dejará de abrir el blog.
