# Blog CASMITPro

Blog de redes, Linux, Cisco y tecnología de CASMITPro, migrado desde Blogger a GitHub Pages con Jekyll.

- Entradas: `_posts/` (HTML limpio, con `permalink` igual al de Blogger: `/AAAA/MM/slug.html`).
- Páginas: `p/contacto.html` y `p/politica-de-privacidad.html` (misma ruta `/p/...` de Blogger).
- Categorías: `/search/label/Linux`, `/search/label/Microsoft`, `/search/label/Redes` (mismas rutas de Blogger).
- Buscador: `/search/?q=...` (busca dentro de `search.json`).
- Diseño: `_layouts/`, `_includes/`, `assets/css/main.css` (portado de la plantilla "Tech Magazine Layout v2"), `assets/js/main.js`.
- Comentarios: Giscus, se activa llenando la sección `giscus` de `_config.yml`.

## Nueva entrada

Crear `_posts/AAAA-MM-DD-slug.html` (o `.md`) con este encabezado:

```yaml
---
layout: post
title: "Título"
date: 2026-12-20 10:00:00 -0400
labels: ["Redes"]
image: "https://url-de-la-imagen-principal"
thumb: "https://url-de-la-imagen-principal"
snippet: "Resumen corto para la tarjeta."
description: "Descripción para Google (máx. 155 caracteres)."
---
```

## Probar en local

```
bundle install
bundle exec jekyll serve
```

Los pasos para el cambio final del dominio están en `PASOS-CAMBIO-FINAL.md`.
