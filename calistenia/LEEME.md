# Catálogo de videos de calistenia (v1.0, 2026-12-20)

Base para una futura app que arme planes de ejercicio según peso, estatura, nivel, etc.

## Contenido
- `catalogo-calistenia.json` — todo en un archivo: `meta`, `ejercicios` (112, cada uno con sus videos) y `rutinas` (22 grupos, 83 videos completos para seguir).
- `ejercicios.csv` — 1 fila por ejercicio: id, nombre ES/EN, grupo, subgrupo, músculos, nivel 1-5, equipo, progresión anterior/siguiente.
- `videos-ejercicios.csv` — 768 filas, 1 por video (tutorial o short, ES/EN), con canal, duración, vistas, youtube_id, url y confianza.
- `videos-rutinas.csv` — rutinas completas (8 a 70 min) por nivel y tipo.
- `visor-catalogo.html` — copia del catálogo navegable publicado.
- `herramientas/` — scripts para regenerar o ampliar (requiere `pip install yt-dlp`): editar `ejercicios.py` y correr `python3 buscar.py` y `python3 rutinas.py`.

## Grupos
empuje (20), tiron (17), piernas (23), core (23), habilidades (13), acondicionamiento (8), movilidad (8).
Niveles: 1 inicio absoluto · 2 principiante · 3 intermedio · 4 avanzado · 5 élite/habilidad.
`progresion_anterior` / `progresion_siguiente` forman cadenas (ej. colgarse → escapulares → negativa → dominada → explosiva → muscle up), útiles para que la app suba o baje la dificultad.

## Cómo se eligieron los videos
Búsqueda en YouTube con yt-dlp (solo metadatos públicos), por ejercicio: tutorial EN (hasta 3), tutorial ES (hasta 2), short EN (hasta 2, ≤60 s), short ES (1).
Orden: primero los que contienen todas las palabras clave del ejercicio en el título (`confianza=alta`), luego por vistas, posición en la búsqueda y un pequeño bono a canales reconocidos de calistenia.
`confianza=media` = el título coincide solo en parte: revisar antes de usar (≈13 %).
Sin tutorial en español: 23 ejercicios; sin short en español: 30 (sobre todo habilidades avanzadas).

## Uso en la app
Enlazar o incrustar (embed de YouTube con `youtube_id`). No descargar ni resubir los videos: son de sus autores.
Las vistas son de la fecha de búsqueda y cambian; algunos videos pueden quedar privados con el tiempo.

## Miniaturas (agregadas 2026-12-20)
- `miniaturas/<id>.webp` (400×300) y campo `miniatura` en el JSON (`archivo`, `fuente`, `original`).
- 47 vienen de free-exercise-db (github.com/yuhonas/free-exercise-db, fotos de estudio parejas) y 65 son la portada del video principal en YouTube (calistenia avanzada no existe en ese catálogo).
- Todas recortadas y teñidas al mismo tono naranja/negro para que se vean uniformes.
- Derechos: los datos de free-exercise-db son de dominio público, pero el propio repo advierte que sus imágenes NO lo son necesariamente; las portadas de YouTube son de sus autores. Uso interno / prototipo. Para la app pública: ilustraciones propias generadas con IA en un estilo único (ver propuesta en el hilo).
