# SEO/GEO de Rednet

Todo el SEO sale de un solo script: `python3 seo/build-seo.py` (desde la raíz del repo). Es idempotente.

Genera en el home (v5) y en las 20 landings pulidas: title y description únicos, canonical, hreflang es-CL, Open Graph, Twitter Card y JSON-LD (Organization, WebSite, Service, BreadcrumbList y FAQPage con las preguntas visibles). También crea `sitemap.xml`, `robots.txt` y `llms.txt` (resumen para buscadores de IA).

## Estado actual
GitHub Pages, con `noindex` en todas las páginas (no es el dominio final).

## Al pasar a rednetspa.cl (un solo comando)
```
python3 seo/build-seo.py --base https://rednetspa.cl --indexar --ruta-home "" --ruta-prod "{slug}/"
```
Ajusta `--ruta-home` y `--ruta-prod` a las URL reales del sitio. `--indexar` quita el `noindex`. Después, subir `sitemap.xml`, `robots.txt` y `llms.txt` a la raíz del dominio y enviar el sitemap en Google Search Console.

## Para editar textos
Títulos y descripciones están en el diccionario `P` del script. No edites a mano el bloque entre `SEO:INICIO` y `SEO:FIN`.
No se declaran dirección, RUT, precios ni reseñas en los datos estructurados hasta tener datos reales.
