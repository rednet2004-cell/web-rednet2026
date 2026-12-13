/*
  CATÁLOGO DE EFECTOS · Rednet
  ------------------------------------------------------------
  Este archivo es la única "base de datos" del catálogo.
  Para agregar un efecto nuevo:
    1. Crea la carpeta demos/<slug>/ con su index.html
       (copia demos/_plantilla/index.html como punto de partida).
    2. Agrega un objeto en EFECTOS (abajo) con el mismo slug.
    3. (Opcional) Pon una miniatura en thumbs/<slug>.webp.
       Si no hay miniatura, la tarjeta muestra un degradado.
  Para agregar un sitio o librería de referencia, suma un objeto en FUENTES.
  Para una categoría nueva, suma un objeto en CATEGORIAS.

  Campos de un efecto:
    slug        nombre de la carpeta en demos/
    nombre      título visible
    categoria   id de CATEGORIAS
    libreria    con qué está hecho (texto corto)
    estilo      (opcional) a qué sitio se parece: "Estilo React Bits", etc.
    fuente      { texto, url } enlace a la librería o referencia original
    resumen     una frase: qué hace
    usar        cuándo conviene usarlo en una web de cliente
    peso        "liviano" | "medio" | "pesado"  (impacto en rendimiento)
    movil       true si funciona bien en celular
    etiquetas   palabras para el buscador
    agregado    fecha AAAA-MM-DD (los que se sumen después de la primera tanda muestran "Nuevo" por 30 días)

  Campos extra de la categoría "video" (shots de video-shotcraft):
    shot        nombre exacto del shot en el skill, para pedirlo: "usa el shot X de video-shotcraft"
    variantes   (opcional) nombres de las variantes del shot que trae la demo (selector arriba)
    vsCategoria id de la categoría original del skill (ver VS_CATEGORIAS)
    enVideo     para qué sirve dentro de un video (apertura, énfasis, cierre…)
    produccion  'Video / Remotion': en producción se genera con el skill, no es un efecto web
    aproximada  (opcional) true si la demo HTML es una versión simplificada (audio, ritmo, etc.)
*/

window.CATEGORIAS = [
  { id: 'rednet', nombre: 'Efectos Rednet', breve: 'Rednet', desc: 'Efectos propios de Rednet, escritos desde cero: se pueden usar en webs y videos de clientes sin pagar licencias.' },
  { id: 'fondos', nombre: 'Fondos interactivos', breve: 'Fondos', desc: 'Lo que va detrás del hero: shaders, partículas, auroras y grillas que responden al mouse.' },
  { id: 'scroll', nombre: 'Efectos de scroll y texto', breve: 'Scroll y texto', desc: 'Títulos que aparecen, textos que se pintan, secciones que se fijan y galerías que avanzan con la rueda.' },
  { id: 'ui', nombre: 'Componentes UI 3D y hover', breve: 'UI y hover', desc: 'Tarjetas con inclinación, botones magnéticos, bordes de luz y detalles que premian el mouse.' },
  { id: '3d', nombre: 'Escenas y objetos 3D', breve: 'Escenas 3D', desc: 'Three.js y React Three Fiber: vidrio, globos, recorridos de cámara e imágenes con distorsión.' },
  { id: 'video', nombre: 'Video / Motion (video-shotcraft)', breve: 'Video / Motion', desc: 'Shots para videos de producto del skill video-shotcraft. La demo es HTML liviano hecho desde cero que imita el movimiento; en producción el shot se genera con el skill (Remotion), no es un efecto web.' }
];

/* Categorías originales de video-shotcraft (filtro secundario dentro de "Video / Motion") */
window.VS_CATEGORIAS = [
  { id: 'opening', nombre: 'Opening & Brand', es: 'Apertura y marca' },
  { id: 'camera', nombre: 'Camera & Space', es: 'Cámara y espacio' },
  { id: 'transition', nombre: 'Transitions', es: 'Transiciones' },
  { id: 'typography', nombre: 'Typography & Title Cards', es: 'Tipografía' },
  { id: 'ui-entrance', nombre: 'UI Entrance & Showcase', es: 'Entrada de UI' },
  { id: 'interaction', nombre: 'Interaction & Feature Demo', es: 'Interacción' },
  { id: 'data', nombre: 'Data & Metrics', es: 'Datos' },
  { id: 'effects', nombre: 'Light & Emphasis', es: 'Luz y énfasis' },
  { id: 'rhythm', nombre: 'Rhythm & Montage', es: 'Ritmo' },
  { id: 'outro', nombre: 'Outro', es: 'Cierre' }
];

/* enlace a la receta de un shot en el repo de video-shotcraft */
function VSF(r){ return { texto: 'video-shotcraft (Apache-2.0) · receta ' + r.split('/').pop().replace('.md', ''), url: 'https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/' + r }; }

window.EFECTOS = [
  /* ───────── EFECTOS REDNET ───────── */
  { slug: 'rednet-nubes', nombre: 'Nubes en ventana de avión', categoria: 'rednet', libreria: 'WebGL puro (GLSL)', estilo: 'Estilo Aceternity',
    fuente: { texto: 'Inspirado en Aceternity: Plane Window Hero', url: 'https://ui.aceternity.com/' },
    resumen: 'Cielo azul con tres capas de nubes iluminadas que pasan a distinta velocidad, vistas por la ventana de un avión que se mece. El mouse inclina la vista. Trae botón para verlo a pantalla completa, sin ventana.',
    usar: 'Turismo, viajes, aerolíneas, logística, o cualquier hero claro que quiera transmitir "despegar". Código propio de Rednet (no copia el de Aceternity), libre para clientes. También existe en video: clips 13-nubes del catálogo de videos.',
    peso: 'medio', movil: true, etiquetas: ['nubes', 'cielo', 'avion', 'ventana', 'shader', 'glsl', 'viajes', 'hero', 'rednet'], agregado: '2026-12-12' },

  { slug: 'rednet-plexus', nombre: 'Red plexus azul', categoria: 'rednet', libreria: 'Canvas 2D (JS puro)',
    fuente: { texto: 'Código propio de Rednet (versión web de un clip de video)', url: 'https://github.com/rednet2004-cell/web-rednet2026/tree/main/efectos' },
    resumen: 'Red de nodos azules que flotan y se unen con líneas sobre fondo azul noche; los nodos cercanos se conectan con el cursor. Trae botón para verlo sin texto.',
    usar: 'Tecnología, redes, telecomunicaciones, ciberseguridad, IA o "conectamos tu negocio". Código propio de Rednet, libre para clientes. También existe en video: clip 01-red-plexus-azul (loop de 10 s).',
    peso: 'liviano', movil: true, etiquetas: ['plexus', 'red', 'nodos', 'conexiones', 'tecnologia', 'canvas', 'hero', 'rednet'], agregado: '2026-12-12' },
  { slug: 'rednet-globo-datos', nombre: 'Globo de puntos con datos', categoria: 'rednet', libreria: 'Canvas 2D (JS puro)',
    fuente: { texto: 'Código propio de Rednet (versión web de un clip de video)', url: 'https://github.com/rednet2004-cell/web-rednet2026/tree/main/efectos' },
    resumen: 'Planeta hecho de puntos que gira, con arcos de datos que se encienden entre continentes. El mouse inclina y gira el globo.',
    usar: 'Logística, comercio exterior, empresas con clientes en varios países, SaaS. Código propio de Rednet, libre para clientes. También existe en video: clip 02-globo-de-puntos-datos.',
    peso: 'medio', movil: true, etiquetas: ['globo', 'planeta', 'mundo', 'datos', 'global', 'logistica', 'canvas', 'rednet'], agregado: '2026-12-12' },
  { slug: 'rednet-ondas-luz', nombre: 'Ondas de luz violeta', categoria: 'rednet', libreria: 'Canvas 2D (JS puro)',
    fuente: { texto: 'Código propio de Rednet (versión web de un clip de video)', url: 'https://github.com/rednet2004-cell/web-rednet2026/tree/main/efectos' },
    resumen: 'Decenas de hilos de luz que ondulan juntos en degradé violeta a cian; el mouse cambia la amplitud y la fase.',
    usar: 'Hero oscuro y elegante: software, música, eventos, marcas premium. Código propio de Rednet, libre para clientes. También existe en video: clip 03-ondas-de-luz-violeta.',
    peso: 'liviano', movil: true, etiquetas: ['ondas', 'lineas', 'luz', 'violeta', 'degradado', 'abstracto', 'canvas', 'rednet'], agregado: '2026-12-12' },
  { slug: 'rednet-grafico-financiero', nombre: 'Gráfico financiero animado', categoria: 'rednet', libreria: 'Canvas 2D (JS puro)',
    fuente: { texto: 'Código propio de Rednet (versión web de un clip de video)', url: 'https://github.com/rednet2004-cell/web-rednet2026/tree/main/efectos' },
    resumen: 'Barras que suben y bajan y una línea de tendencia que avanza en loop sobre una grilla verde.',
    usar: 'Contadores, finanzas, inversiones, seguros, reportes o paneles de resultados. Código propio de Rednet, libre para clientes. También existe en video: clip 04-grafico-financiero-crecimiento.',
    peso: 'liviano', movil: true, etiquetas: ['grafico', 'finanzas', 'barras', 'linea', 'crecimiento', 'contabilidad', 'canvas', 'rednet'], agregado: '2026-12-12' },
  { slug: 'rednet-bokeh-dorado', nombre: 'Bokeh dorado', categoria: 'rednet', libreria: 'Canvas 2D (JS puro)',
    fuente: { texto: 'Código propio de Rednet (versión web de un clip de video)', url: 'https://github.com/rednet2004-cell/web-rednet2026/tree/main/efectos' },
    resumen: 'Luces doradas desenfocadas que suben lento con brillo que titila; el mouse mueve las capas en profundidad.',
    usar: 'Fiestas, Navidad y Año Nuevo, eventos, joyería, hoteles, marcas de lujo. Código propio de Rednet, libre para clientes. También existe en video: clip 05-bokeh-dorado-particulas.',
    peso: 'medio', movil: true, etiquetas: ['bokeh', 'dorado', 'luces', 'particulas', 'navidad', 'lujo', 'eventos', 'canvas', 'rednet'], agregado: '2026-12-12' },

  /* ───────── FONDOS ───────── */
  { slug: 'vanta', nombre: 'Vanta.js: 8 fondos animados', categoria: 'fondos', libreria: 'Vanta.js + Three.js r134',
    fuente: { texto: 'vantajs.com', url: 'https://www.vantajs.com/' },
    resumen: 'Olas, red de nodos, niebla, pájaros, globo, halo, puntos y células. Cambia entre ellos y ajusta el color.',
    usar: 'Hero de una landing cuando quieres algo vistoso en 5 minutos. Elige uno y úsalo con color de marca.',
    peso: 'medio', movil: true, etiquetas: ['olas', 'red', 'niebla', 'webgl', 'hero'], agregado: '2026-11-24' },
  { slug: 'shader-aurora', nombre: 'Aurora de luz (shader)', categoria: 'fondos', libreria: 'WebGL puro (GLSL)', estilo: 'Estilo Shadertoy',
    fuente: { texto: 'shadertoy.com', url: 'https://www.shadertoy.com/' },
    resumen: 'Cortinas de luz que ondulan y se inclinan hacia el cursor. Un solo shader, sin librerías.',
    usar: 'Hero oscuro y elegante (tecnología, finanzas, salud premium). Pesa casi nada.',
    peso: 'liviano', movil: true, etiquetas: ['shader', 'glsl', 'aurora', 'degradado'], agregado: '2026-11-24' },
  { slug: 'shader-tinta', nombre: 'Tinta líquida (shader)', categoria: 'fondos', libreria: 'WebGL puro (GLSL)', estilo: 'Estilo Shadertoy',
    fuente: { texto: 'The Book of Shaders: ruido', url: 'https://thebookofshaders.com/13/?lan=es' },
    resumen: 'Humo de colores que se deforma sin fin; el mouse lo revuelve. Paleta editable.',
    usar: 'Fondos de marca con mucha personalidad, portadas de campaña, pantallas de carga.',
    peso: 'liviano', movil: true, etiquetas: ['shader', 'humo', 'fluido', 'ruido'], agregado: '2026-11-24' },
  { slug: 'particulas', nombre: 'Partículas que esquivan el cursor', categoria: 'fondos', libreria: 'Canvas 2D (JS puro)', estilo: 'Estilo React Bits',
    fuente: { texto: 'reactbits.dev', url: 'https://reactbits.dev/' },
    resumen: 'Puntos conectados por líneas que se apartan del mouse y vuelven a su lugar.',
    usar: 'Tecnología, redes, logística, "conectamos todo". Muy compatible con celulares.',
    peso: 'liviano', movil: true, etiquetas: ['particulas', 'red', 'constelación', 'canvas'], agregado: '2026-11-24' },
  { slug: 'grilla-foco', nombre: 'Grilla de puntos con foco', categoria: 'fondos', libreria: 'CSS + JS mínimo', estilo: 'Estilo Aceternity / Magic UI',
    fuente: { texto: 'ui.aceternity.com', url: 'https://ui.aceternity.com/components' },
    resumen: 'Patrón de puntos que se ilumina donde está el mouse, con haces de luz que cruzan.',
    usar: 'SaaS, software, fondos de secciones de precios o funciones. Ultra liviano.',
    peso: 'liviano', movil: true, etiquetas: ['grilla', 'puntos', 'spotlight', 'beams'], agregado: '2026-11-24' },
  { slug: 'aurora-css', nombre: 'Aurora de colores (solo CSS)', categoria: 'fondos', libreria: 'CSS puro', estilo: 'Estilo Aceternity',
    fuente: { texto: 'Aceternity: Aurora Background', url: 'https://ui.aceternity.com/components/aurora-background' },
    resumen: 'Manchas de color difuminadas que se mueven lento. Cero JavaScript.',
    usar: 'Cuando el cliente quiere "algo moderno" pero la web tiene que volar en celular.',
    peso: 'liviano', movil: true, etiquetas: ['aurora', 'blur', 'degradado', 'css'], agregado: '2026-11-24' },

  /* ───────── SCROLL Y TEXTO ───────── */
  { slug: 'gsap-titulos', nombre: 'Títulos que aparecen al hacer scroll', categoria: 'scroll', libreria: 'GSAP + ScrollTrigger + SplitText',
    fuente: { texto: 'gsap.com/docs: SplitText', url: 'https://gsap.com/docs/v3/Plugins/SplitText/' },
    resumen: 'Cuatro formas de revelar un título: por letras, palabras, líneas con máscara y desenfoque.',
    usar: 'En casi cualquier web premium. Es el efecto que más "sube el nivel" con menos riesgo.',
    peso: 'liviano', movil: true, etiquetas: ['texto', 'titulo', 'reveal', 'splittext'], agregado: '2026-11-24' },
  { slug: 'gsap-texto-pintado', nombre: 'Texto que se pinta con el scroll', categoria: 'scroll', libreria: 'GSAP + ScrollTrigger',
    fuente: { texto: 'gsap.com/scroll', url: 'https://gsap.com/scroll/' },
    resumen: 'La sección se fija y el párrafo se va encendiendo palabra por palabra mientras bajas.',
    usar: 'Manifiesto de marca, "quiénes somos", la frase que el cliente quiere que se lea sí o sí.',
    peso: 'liviano', movil: true, etiquetas: ['scrub', 'pin', 'manifiesto', 'texto'], agregado: '2026-11-24' },
  { slug: 'gsap-horizontal', nombre: 'Galería horizontal fijada', categoria: 'scroll', libreria: 'GSAP + ScrollTrigger',
    fuente: { texto: 'gsap.com/scroll', url: 'https://gsap.com/scroll/' },
    resumen: 'Bajas con la rueda y las tarjetas avanzan de lado, con barra de progreso.',
    usar: 'Servicios, proyectos, pasos de un proceso. Muy bueno para mostrar 4 a 8 ítems.',
    peso: 'liviano', movil: true, etiquetas: ['horizontal', 'pin', 'galeria', 'proyectos'], agregado: '2026-11-24' },
  { slug: 'gsap-cartas-apiladas', nombre: 'Cartas que se apilan', categoria: 'scroll', libreria: 'GSAP + ScrollTrigger',
    fuente: { texto: 'gsap.com/scroll', url: 'https://gsap.com/scroll/' },
    resumen: 'Cada tarjeta se queda pegada arriba y la siguiente la cubre; las de atrás se achican.',
    usar: 'Servicios o beneficios con foto. Ordena mucha información sin aburrir.',
    peso: 'liviano', movil: true, etiquetas: ['stack', 'sticky', 'tarjetas', 'servicios'], agregado: '2026-11-24' },
  { slug: 'gsap-portada-zoom', nombre: 'Portada que se abre y parallax', categoria: 'scroll', libreria: 'GSAP + ScrollTrigger + Lenis',
    fuente: { texto: 'lenis.darkroom.engineering', url: 'https://lenis.darkroom.engineering/' },
    resumen: 'La foto del hero se expande desde una ventana a pantalla completa; luego capas en parallax.',
    usar: 'Inmobiliarias, hoteles, construcción, turismo: rubros donde la foto vende.',
    peso: 'liviano', movil: true, etiquetas: ['parallax', 'clip-path', 'hero', 'smooth scroll'], agregado: '2026-11-24' },
  { slug: 'anime-texto', nombre: 'Anime.js v4: letras, contadores y trazos', categoria: 'scroll', libreria: 'Anime.js v4',
    fuente: { texto: 'animejs.com', url: 'https://animejs.com/' },
    resumen: 'Letras que rebotan en ola, números que cuentan hasta su valor y un logo que se dibuja solo.',
    usar: 'Cifras de la empresa ("+500 clientes"), intros de marca, íconos que se dibujan al aparecer.',
    peso: 'liviano', movil: true, etiquetas: ['contador', 'svg', 'stagger', 'trazo'], agregado: '2026-11-24' },
  { slug: 'texto-descifrado', nombre: 'Texto que se descifra', categoria: 'scroll', libreria: 'JS puro', estilo: 'Estilo React Bits',
    fuente: { texto: 'React Bits: Decrypted Text', url: 'https://reactbits.dev/text-animations/decrypted-text' },
    resumen: 'Las letras pasan por caracteres al azar hasta formar la palabra. Al cargar y al pasar el mouse.',
    usar: 'Tecnología, ciberseguridad, datos. Un toque "hacker" en títulos cortos o menús.',
    peso: 'liviano', movil: true, etiquetas: ['scramble', 'decrypt', 'hacker', 'menu'], agregado: '2026-11-24' },
  { slug: 'marquee-scroll', nombre: 'Cinta infinita que reacciona al scroll', categoria: 'scroll', libreria: 'GSAP',
    fuente: { texto: 'gsap.com/docs: horizontalLoop', url: 'https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/' },
    resumen: 'Texto o logos en cinta sin fin que se acelera y cambia de sentido según cómo bajas.',
    usar: 'Logos de clientes, rubros atendidos, frases de marca entre secciones.',
    peso: 'liviano', movil: true, etiquetas: ['marquee', 'logos', 'cinta', 'velocidad'], agregado: '2026-11-24' },

  /* ───────── UI 3D Y HOVER ───────── */
  { slug: 'tarjeta-inclinacion', nombre: 'Tarjetas con inclinación 3D y brillo', categoria: 'ui', libreria: 'CSS 3D + JS puro', estilo: 'Estilo Aceternity 3D Card',
    fuente: { texto: 'Aceternity: 3D Card', url: 'https://ui.aceternity.com/components/3d-card-effect' },
    resumen: 'La tarjeta sigue al mouse en 3D, con capas a distinta profundidad y un reflejo de luz.',
    usar: 'Planes y precios, productos destacados, equipo. En celular reacciona al giro del teléfono.',
    peso: 'liviano', movil: true, etiquetas: ['tilt', 'glare', 'tarjeta', 'precios'], agregado: '2026-11-24' },
  { slug: 'cursor-magnetico', nombre: 'Botones magnéticos y cursor propio', categoria: 'ui', libreria: 'GSAP (quickTo)', estilo: 'Estilo Awwwards',
    fuente: { texto: 'gsap.com/docs: quickTo', url: 'https://gsap.com/docs/v3/GSAP/gsap.quickTo()/' },
    resumen: 'Los botones se "pegan" al mouse cuando te acercas y el cursor cambia según lo que tocas.',
    usar: 'Webs de agencias, portafolios, marcas creativas. En celular se desactiva solo.',
    peso: 'liviano', movil: false, etiquetas: ['magnetico', 'cursor', 'boton', 'hover'], agregado: '2026-11-24' },
  { slug: 'borde-luz', nombre: 'Tarjetas con borde de luz', categoria: 'ui', libreria: 'CSS + JS mínimo', estilo: 'Estilo Magic UI',
    fuente: { texto: 'magicui.design', url: 'https://magicui.design/docs/components/magic-card' },
    resumen: 'Un foco sigue al mouse por la grilla iluminando bordes, y un haz recorre la tarjeta destacada.',
    usar: 'Grillas de funciones o servicios en webs oscuras. Muy de producto digital.',
    peso: 'liviano', movil: true, etiquetas: ['spotlight', 'border beam', 'bento', 'grilla'], agregado: '2026-11-24' },
  { slug: 'lista-imagen-flotante', nombre: 'Lista con imagen que sigue al cursor', categoria: 'ui', libreria: 'GSAP', estilo: 'Estilo Awwwards',
    fuente: { texto: 'gsap.com', url: 'https://gsap.com/' },
    resumen: 'Pasas el mouse por una lista de servicios y la foto de cada uno aparece flotando junto al cursor.',
    usar: 'Listas de servicios, proyectos o sucursales con foto. Elegante y muy liviano.',
    peso: 'liviano', movil: false, etiquetas: ['hover', 'imagen', 'lista', 'servicios'], agregado: '2026-11-24' },
  { slug: 'dock-iconos', nombre: 'Barra de íconos que se agranda', categoria: 'ui', libreria: 'JS puro', estilo: 'Estilo Magic UI Dock',
    fuente: { texto: 'Magic UI: Dock', url: 'https://magicui.design/docs/components/dock' },
    resumen: 'Como el dock de Mac: los íconos crecen según la distancia al mouse.',
    usar: 'Accesos rápidos, redes sociales, menú de una app o un demo de producto.',
    peso: 'liviano', movil: false, etiquetas: ['dock', 'iconos', 'mac', 'menu'], agregado: '2026-11-24' },

  /* ───────── ESCENAS 3D ───────── */
  { slug: 'three-vidrio', nombre: 'Objetos de vidrio flotando', categoria: '3d', libreria: 'Three.js',
    fuente: { texto: 'threejs.org', url: 'https://threejs.org/' },
    resumen: 'Formas de vidrio que refractan luz, flotan y giran hacia el mouse. Misma estética que los videos Rednet.',
    usar: 'Hero de marca tecnológica o premium. Reemplaza una foto genérica por algo único.',
    peso: 'pesado', movil: true, etiquetas: ['vidrio', 'glass', 'transmission', 'hero'], agregado: '2026-11-24' },
  { slug: 'three-globo', nombre: 'Globo con rutas', categoria: '3d', libreria: 'Three.js',
    fuente: { texto: 'threejs.org', url: 'https://threejs.org/' },
    resumen: 'Planeta de puntos que gira con arcos de luz entre ciudades. Se arrastra con el mouse.',
    usar: 'Logística, importación, exportación, cobertura nacional o internacional.',
    peso: 'medio', movil: true, etiquetas: ['globo', 'mapa', 'rutas', 'logistica'], agregado: '2026-11-24' },
  { slug: 'three-recorrido', nombre: 'Recorrido 3D con el scroll', categoria: '3d', libreria: 'Three.js + GSAP ScrollTrigger',
    fuente: { texto: 'threejs.org/examples', url: 'https://threejs.org/examples/' },
    resumen: 'La cámara viaja por un túnel de piezas mientras bajas; cada tramo muestra un texto.',
    usar: 'Contar un proceso en etapas ("así trabajamos") o una presentación de producto.',
    peso: 'medio', movil: true, etiquetas: ['camara', 'scroll', 'storytelling', 'tunel'], agregado: '2026-11-24' },
  { slug: 'r3f-escena', nombre: 'Escena interactiva en React Three Fiber', categoria: '3d', libreria: 'React Three Fiber + Drei',
    fuente: { texto: 'r3f.docs.pmnd.rs', url: 'https://r3f.docs.pmnd.rs/' },
    resumen: 'Piezas que flotan, crecen al pasar el mouse y cambian de color al hacer clic. Hecho en React.',
    usar: 'Cuando la web del cliente es React/Next.js: el 3D vive como un componente más.',
    peso: 'pesado', movil: true, etiquetas: ['react', 'r3f', 'drei', 'interactivo'], agregado: '2026-11-24' },
  { slug: 'imagen-liquida', nombre: 'Imagen con distorsión líquida', categoria: '3d', libreria: 'Three.js (shader)', estilo: 'Estilo Unicorn Studio',
    fuente: { texto: 'unicorn.studio', url: 'https://www.unicorn.studio/' },
    resumen: 'La foto se ondula como agua donde pasa el mouse, con separación de color en los bordes.',
    usar: 'Hero con foto del cliente que se siente "viva". Funciona con cualquier imagen.',
    peso: 'medio', movil: true, etiquetas: ['distorsion', 'imagen', 'rgb shift', 'agua'], agregado: '2026-11-24' }
,{ slug: 'codrops-ambient', nombre: 'Codrops: Ambient Canvas Backgrounds (5 fondos)', categoria: 'fondos', libreria: 'Canvas 2D + SimplexNoise', estilo: 'Paquete Codrops · Sean Free',
    fuente: { texto: 'Codrops / AmbientCanvasBackgrounds', url: 'https://github.com/codrops/AmbientCanvasBackgrounds' },
    resumen: 'Cinco fondos de partículas y rayos con ruido simplex y brillo: Swirl, Pipeline, Shift, Coalesce y Aurora. Cambia entre ellos arriba.',
    usar: 'Hero oscuro con mucha vida (tecnología, seguridad, hosting). Ya se usó Swirl adaptado en el hero de Web Guardian. LICENCIA: libre en proyectos personales o comerciales adaptado; NO republicar ni vender el paquete tal cual; mención y enlace si se publica algo gratuito derivado. Detalle en demos/codrops-ambient/LICENCIA.md.',
    peso: 'medio', movil: true, etiquetas: ['codrops', 'swirl', 'pipeline', 'shift', 'coalesce', 'aurora', 'canvas', 'simplex', 'particulas', 'hero'], agregado: '2026-12-06' },
  /* ───────── VIDEO / MOTION (video-shotcraft) · Transitions ───────── */
  { slug: 'vs-transition-bottom-push-stack-wipe', nombre: 'Capítulos que empujan desde abajo', categoria: 'video', vsCategoria: 'transition', shot: 'bottom-push-stack-wipe', produccion: 'Video / Remotion', libreria: 'CSS + JS (demo propia)',
    fuente: VSF('transition/bottom-push-stack-wipe.md'),
    resumen: 'Cada capítulo entra desde abajo con su propio color y empuja fuera al anterior, como hojas que se apilan.',
    usar: 'Videos con varios puntos de venta, uno por capítulo y un color por capítulo.',
    enVideo: 'Cambio de capítulo con ritmo de "pasar página" a lo largo de todo el video.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'capitulos', 'empuje', 'color', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-card-flip-reveal', nombre: 'Tarjetas que giran y muestran el resultado', categoria: 'video', vsCategoria: 'transition', shot: 'card-flip-reveal', produccion: 'Video / Remotion', libreria: 'CSS 3D + JS (demo propia)',
    fuente: VSF('transition/card-flip-reveal.md'),
    resumen: 'Una fila de tarjetas de funciones gira 180° una tras otra; al reverso aparece una cifra grande. Un brillo cruza el canto al girar.',
    usar: 'Contar "función → resultado": cada servicio con su número.',
    enVideo: 'Pasar de lo que hace el producto a lo que logra, tarjeta por tarjeta.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'tarjetas', 'giro', 'flip', '3d', 'cifras', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-card-flock-tumble', nombre: 'Bandada de tarjetas que explota en una palabra', categoria: 'video', vsCategoria: 'transition', shot: 'card-flock-tumble', produccion: 'Video / Remotion', libreria: 'CSS 3D + filtro SVG (demo propia)',
    fuente: VSF('transition/card-flock-tumble.md'),
    resumen: 'Tres pantallas llegan girando en 3D y quedan en escalera; se succionan al centro, sale un anillo de humo y cruza una palabra gigante.',
    usar: 'Clímax de un video oscuro: varias pantallas que se resumen en un lema.',
    enVideo: 'Punto alto de energía: de "muchas funciones" a una sola frase de marca.',
    peso: 'medio', movil: true, etiquetas: ['transicion', 'tarjetas', '3d', 'humo', 'lema', 'oscuro', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-circle-match-iris', nombre: 'Iris que empalma dos círculos', categoria: 'video', vsCategoria: 'transition', shot: 'circle-match-iris', produccion: 'Video / Remotion', libreria: 'CSS clip-path + JS (demo propia)',
    fuente: VSF('transition/circle-match-iris.md'),
    resumen: 'Un círculo se abre desde un avatar y deja ver la escena nueva, donde un gráfico de dona nace exactamente del mismo círculo.',
    usar: 'Unir dos escenas que tienen algo redondo: avatar, ícono, botón, gráfico circular.',
    enVideo: 'Transición con sentido: el ojo sigue el círculo y no nota el cambio de escena.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'iris', 'circulo', 'dona', 'grafico', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-gradient-transition', nombre: 'Fondo que pasa por tres degradados', categoria: 'video', vsCategoria: 'transition', shot: 'gradient-transition', produccion: 'Video / Remotion', libreria: 'CSS (degradados) + JS',
    fuente: VSF('transition/gradient-transition.md'),
    resumen: 'El fondo cambia suave de degradado lineal a radial y a cónico; ángulo, centro y colores se mueven sin saltos.',
    usar: 'Fondos de tarjetas de texto que no deben verse quietos.',
    enVideo: 'Capa de fondo "viva" bajo títulos o entre secciones.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'degradado', 'fondo', 'color', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-line-carry-transition', nombre: 'Línea que lleva a la escena siguiente', categoria: 'video', vsCategoria: 'transition', shot: 'line-carry-transition', produccion: 'Video / Remotion', libreria: 'SVG + JS (demo propia)',
    fuente: VSF('transition/line-carry-transition.md'),
    resumen: 'Una barra de progreso se llena, sigue de largo fuera de la tarjeta, la cámara la acompaña y la línea dibuja el marco de la escena nueva. Sin cortes.',
    usar: 'Pasar de "procesando" a "listo" o unir dos escenas con una línea en común.',
    enVideo: 'Transición insignia del video, de una sola toma.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'linea', 'progreso', 'svg', 'camara', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-mosaic-reframe', nombre: 'Mosaico que cambia de diseño', categoria: 'video', vsCategoria: 'transition', shot: 'mosaic-reframe', produccion: 'Video / Remotion', libreria: 'CSS + JS (demo propia)',
    fuente: VSF('transition/mosaic-reframe.md'),
    resumen: 'Doce mosaicos pasan de grilla a mosaico destacado y a cascada diagonal; cada uno con un pequeño desfase.',
    usar: 'Portafolios, catálogos, galerías de plantillas o de fotos.',
    enVideo: 'Mostrar el mismo contenido de varias formas sin cortar.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'mosaico', 'grilla', 'galeria', 'layout', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-page-turn-transitions', nombre: 'Puertas que se abren a la página nueva', categoria: 'video', vsCategoria: 'transition', shot: 'page-turn-transitions', variantes: ['barn-door-split'], produccion: 'Video / Remotion', libreria: 'CSS 3D + JS (demo propia)',
    fuente: VSF('transition/page-turn-transitions.md'),
    resumen: 'La página actual se parte al medio y las dos mitades se abren como puertas; detrás aparece la página nueva.',
    usar: 'Cambio entre dos bloques grandes del video, con algo de ceremonia.',
    enVideo: 'Cambio de capítulo ("damos vuelta la página").',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'puertas', 'pagina', 'capitulo', '3d', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-print-texture-transitions', nombre: 'Mancha de tinta que cubre la escena', categoria: 'video', vsCategoria: 'transition', shot: 'print-texture-transitions', variantes: ['ink-bleed-reveal'], produccion: 'Video / Remotion', libreria: 'CSS + filtro SVG (demo propia)',
    fuente: VSF('transition/print-texture-transitions.md'),
    resumen: 'Manchas de tinta de borde fibroso se expanden sobre papel hasta cubrir todo; ahí aparece la escena nueva.',
    usar: 'Marcas con estética de papel, imprenta o artesanal.',
    enVideo: 'Transición con textura de papel y tinta entre dos escenas.',
    peso: 'medio', movil: true, etiquetas: ['transicion', 'tinta', 'papel', 'imprenta', 'mancha', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-shot-transitions', nombre: 'Tres formas de unir tomas', categoria: 'video', vsCategoria: 'transition', shot: 'shot-transitions', variantes: ['flash-cut', 'whip-pan', 'mask-wipe'], produccion: 'Video / Remotion', libreria: 'CSS + JS + filtro SVG (demo propia)',
    fuente: VSF('transition/shot-transitions.md'),
    resumen: 'Destello: la cámara empuja y un flash blanco tapa el corte. Barrido: la toma se va de lado con desenfoque y frena suave. Portal: una tarjeta crece hasta ser la pantalla y la escena nueva nace adentro.',
    usar: 'Cualquier unión entre dos tomas; elige la variante según la energía.',
    enVideo: 'Unir tomas sin corte seco: destello para pasar al detalle, barrido para ritmo rápido, portal para "entrar" a una función.',
    peso: 'medio', movil: true, etiquetas: ['transicion', 'flash', 'barrido', 'whip', 'portal', 'corte', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-tear-streak-transitions', nombre: 'Falla digital que rasga la pantalla', categoria: 'video', vsCategoria: 'transition', shot: 'tear-streak-transitions', variantes: ['glitch-displace'], produccion: 'Video / Remotion', libreria: 'CSS + JS (demo propia)',
    fuente: VSF('transition/tear-streak-transitions.md'),
    resumen: 'La pantalla se divide en 16 franjas que se desplazan y tiemblan con separación de color; en medio del ruido cambia a la versión nueva.',
    usar: 'Tecnología, ciberseguridad, "antes y después" con energía alta.',
    enVideo: 'Cambio de alta energía con estética de falla digital.',
    peso: 'medio', movil: true, etiquetas: ['transicion', 'glitch', 'falla', 'franjas', 'rgb', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-transition-hidden-cut', nombre: 'Cortes escondidos', categoria: 'video', vsCategoria: 'transition', shot: 'transition-hidden-cut', variantes: ['invisible-cut', 'versus-slam', 'light-leak-burn'], produccion: 'Video / Remotion', libreria: 'CSS + JS (demo propia)',
    fuente: VSF('transition/transition-hidden-cut.md'),
    resumen: 'Corte oculto: un objeto oscuro pasa pegado a la cámara y tapa el cambio. Choque: dos paneles chocan con flash y sello "VS". Fuga de luz: una luz cálida cruza y el corte ocurre en su punto más brillante.',
    usar: 'Cuando el cambio de escena no se debe notar, o para comparar dos opciones.',
    enVideo: 'Esconder el corte detrás de un objeto, un golpe o un destello cálido.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'corte', 'oculto', 'versus', 'comparacion', 'luz', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-transition-travel', nombre: 'Entrar por dentro de una letra', categoria: 'video', vsCategoria: 'transition', shot: 'transition-travel', produccion: 'Video / Remotion', libreria: 'SVG (máscara) + JS',
    fuente: VSF('transition/transition-travel.md'),
    resumen: 'Un título gigante deja ver la escena siguiente dentro de sus letras; la cámara acelera hacia una letra y atraviesa el trazo.',
    usar: 'Pasar de un título de capítulo a su contenido.',
    enVideo: 'Cambio de escena "a través" del título.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'tipografia', 'mascara', 'zoom', 'letra', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-white-flash-logo-simplify-cut', nombre: 'Logo metálico que se vuelve plano', categoria: 'video', vsCategoria: 'transition', shot: 'white-flash-logo-simplify-cut', produccion: 'Video / Remotion', libreria: 'CSS + JS (demo propia)',
    fuente: VSF('transition/white-flash-logo-simplify-cut.md'),
    resumen: 'Un logotipo con brillo de metal líquido se carga, estalla en un destello blanco y, al bajar la luz, queda la versión plana.',
    usar: 'Cierre de un bloque de marca antes del mensaje formal.',
    enVideo: 'Pasar del logo vistoso al logo limpio de cierre.',
    peso: 'liviano', movil: true, etiquetas: ['transicion', 'logo', 'flash', 'metal', 'marca', 'video', 'remotion'], agregado: '2026-12-13' },
  { slug: 'vs-transition-wipe-transitions', nombre: 'Persiana de láminas 3D', categoria: 'video', vsCategoria: 'transition', shot: 'wipe-transitions', variantes: ['blinds-slice'], produccion: 'Video / Remotion', libreria: 'CSS 3D + JS (demo propia)',
    fuente: VSF('transition/wipe-transitions.md'),
    resumen: 'Doce láminas verticales giran en ola, cada vez más rápido; al frente la página A, al reverso la página B, con luz y sombra según el ángulo.',
    usar: 'Transición genérica que sirve en cualquier composición.',
    enVideo: 'Cambiar de página con sensación de avance horizontal.',
    peso: 'medio', movil: true, etiquetas: ['transicion', 'persiana', 'laminas', 'wipe', '3d', 'video', 'remotion'], agregado: '2026-12-13' }
];

/* Sitios y librerías de referencia. tipo: "libreria" (se instala) | "galeria" (se copia/adapta) | "editor" (se diseña y se incrusta) */
window.FUENTES = [
  { nombre: 'Three.js', url: 'https://threejs.org/', tipo: 'libreria', licencia: 'MIT', para: 'Base de todo el 3D en la web: escenas, vidrio, partículas, shaders.' },
  { nombre: 'React Three Fiber', url: 'https://r3f.docs.pmnd.rs/', tipo: 'libreria', licencia: 'MIT', para: 'Three.js escrito como componentes de React. Ideal si la web es Next.js.' },
  { nombre: 'GSAP + ScrollTrigger', url: 'https://gsap.com/', tipo: 'libreria', licencia: 'Gratis (incluye SplitText desde 2025)', para: 'El estándar para animar con scroll, timelines y texto.' },
  { nombre: 'Anime.js v4', url: 'https://animejs.com/', tipo: 'libreria', licencia: 'MIT', para: 'Animaciones livianas: stagger, SVG, contadores, timelines.' },
  { nombre: 'Vanta.js', url: 'https://www.vantajs.com/', tipo: 'libreria', licencia: 'MIT', para: 'Fondos 3D listos en una línea de código.' },
  { nombre: 'Lenis', url: 'https://lenis.darkroom.engineering/', tipo: 'libreria', licencia: 'MIT', para: 'Scroll suave que hace que todo lo demás se sienta premium.' },
  { nombre: 'React Bits', url: 'https://reactbits.dev/', tipo: 'galeria', licencia: 'MIT + Commons Clause', para: 'Animaciones de texto, fondos y componentes React para copiar y adaptar.' },
  { nombre: 'Aceternity UI', url: 'https://ui.aceternity.com/', tipo: 'galeria', licencia: 'Gratis + Pro de pago', para: 'Componentes Tailwind/React con efectos: tarjetas 3D, beams, auroras.' },
  { nombre: 'Magic UI', url: 'https://magicui.design/', tipo: 'galeria', licencia: 'MIT (Pro de pago)', para: 'Componentes shadcn animados: bordes de luz, dock, marquee, partículas.' },
  { nombre: 'Shadertoy', url: 'https://www.shadertoy.com/', tipo: 'galeria', licencia: 'Por defecto CC BY-NC-SA (no comercial)', para: 'Inspiración de shaders. Para clientes, escribir uno propio o pedir permiso al autor.' },
  { nombre: 'Codrops (Ambient Canvas Backgrounds)', url: 'https://github.com/codrops/AmbientCanvasBackgrounds', tipo: 'galeria', licencia: 'Libre adaptado en proyectos propios/comerciales; no redistribuir tal cual', para: 'Cinco fondos canvas con ruido simplex; Swirl ya adaptado en Web Guardian.' },
  { nombre: 'Spline', url: 'https://spline.design/', tipo: 'editor', licencia: 'Freemium', para: '3D diseñado a mano en un editor visual y pegado en la web con un componente.' },
  { nombre: 'video-shotcraft', url: 'https://github.com/Vincentwei1021/video-shotcraft', tipo: 'libreria', licencia: 'Apache-2.0 (mantener aviso de licencia y atribución)', para: 'Skill de Claude Code que arma videos de producto con Remotion: 150 shots de cámara, transiciones, tipografía y UI. Las demos de "Video / Motion" lo imitan desde cero.' },
  { nombre: 'Unicorn Studio', url: 'https://www.unicorn.studio/', tipo: 'editor', licencia: 'Freemium', para: 'Efectos WebGL sobre imágenes y texto sin programar; se exporta como script.' }
];
