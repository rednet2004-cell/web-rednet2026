#!/usr/bin/env python3
"""Genera/actualiza todo el SEO/GEO de Rednet: title, description, canonical, hreflang,
Open Graph, Twitter, JSON-LD (Organization, WebSite, Service, FAQPage, BreadcrumbList),
sitemap.xml, robots.txt y llms.txt.

Uso (desde la raíz del repo):
  python3 seo/build-seo.py                       # estado actual: GitHub Pages + noindex
  python3 seo/build-seo.py --base https://rednetspa.cl --indexar \
      --ruta-home "" --ruta-prod "{slug}/"        # al pasar al dominio final

Es idempotente: reemplaza el bloque entre <!--SEO:INICIO--> y <!--SEO:FIN-->.
Con --indexar quita el noindex de todas las páginas y publica sitemap/robots abiertos.
"""
import re, json, argparse, pathlib, html

ap = argparse.ArgumentParser()
ap.add_argument('--base', default='https://rednet2004-cell.github.io/web-rednet2026')
ap.add_argument('--indexar', action='store_true', help='quita noindex (dominio final)')
ap.add_argument('--ruta-home', default='v5/', help='carpeta del home dentro del sitio publicado ("" = raíz)')
ap.add_argument('--ruta-prod', default='productos/{slug}-pulido/', help='ruta de cada landing; {slug} = carpeta sin "-pulido"')
a = ap.parse_args()
BASE = a.base.rstrip('/')
ROOT = pathlib.Path(__file__).resolve().parent.parent
EMAIL, TEL, WA = 'conversemos@rednetspa.cl', '+56944696070', 'https://wa.me/56944696070'
SITE_NAME = 'Rednet'

def url(path): return f'{BASE}/{path}'

HOME = dict(
    dir='v5', path=a.ruta_home,
    title='Rednet | Web, hosting, seguridad e IA para pymes en Chile',
    desc='Rednet diseña, mantiene y cuida el mundo digital de tu pyme en Chile: sitio web, tienda online, hosting, seguridad, SEO, asistentes con IA y automatizaciones, con soporte humano.',
    img=None, alt='Rednet: servicios digitales para pymes en Chile')

# slug carpeta -> (nombre, titulo<=60, descripcion<=158, tipo de servicio)
P = {
 'hosting':('Hosting','Hosting web para pymes en Chile | Rednet','Hosting rápido y estable para tu sitio, con una persona que responde si algo falla. Incluye correo @tuempresa.cl, migración sin costo y primer mes gratis.','Hosting web'),
 'diseno-web':('Sitio/Web Pro','Diseño web a medida para pymes en Chile | Rednet','Diseño de sitios web a medida, serios y rápidos, que reflejan tu negocio. Pide una portada rediseñada de muestra o una auditoría frente a 2 competidores.','Diseño de sitios web'),
 'wordpress':('Web Administrable','Web administrable en WordPress | Rednet Chile','Sitio web en WordPress que editas tú, sin programar. Incluye capacitación de 45 minutos y una guía con tus 5 cambios más frecuentes.','Desarrollo de sitios web administrables'),
 'tienda-online':('Tienda Online','Tienda online con pago y despacho en Chile | Rednet','Tienda online con pedido, bodega y despacho conectados, medios de pago chilenos y soporte humano. Deja de anotar pedidos a mano y vende 24/7.','Desarrollo de tiendas online'),
 'webguardian':('WebGuardian Sitio Seguro','WebGuardian: seguridad y mantención de sitios | Rednet','Vigilancia constante de tu sitio web: monitoreo, firewall, revisión de malware e informe mensual. Primer mes gratis con informe y mejoras detectadas.','Seguridad de sitios web'),
 'respaldo':('Respaldo de Datos Seguro','Respaldo automático de datos y sitio web | Rednet','Respaldo automático diario de tus archivos y tu sitio web, con pruebas de restauración, para volver atrás si algo falla.','Respaldo de datos'),
 'soporte':('Soporte','Soporte técnico web y TI para pymes | Rednet Chile','Cuando algo falla, te responde una persona real del equipo y lo resuelve contigo, sin tecnicismos. Soporte para sitio, correo y sistemas de tu pyme.','Soporte técnico'),
 'seo-geo':('SEO+GEO Posiciona Web','SEO y GEO: aparece en Google y en ChatGPT | Rednet','Trabajo constante de SEO y GEO para que tu negocio aparezca en Google y en las respuestas de IA como ChatGPT y Perplexity. Constancia, no promesas vacías.','Posicionamiento web SEO y GEO'),
 'publicador-ia':('Publicador Inteligente','Publicador con IA para tu sitio, app o sistema | Rednet','Contenido que se publica con criterio y constancia en tu sitio o en la app que ya usas. Tú apruebas, el resto corre solo gracias a la IA.','Publicación de contenidos con IA'),
 'asistente-virtual':('Asistente Virtual','Asistente virtual con IA por WhatsApp | Rednet Chile','Asistente virtual con IA que atiende por WhatsApp, Telegram o llamada, en tu tono y a cualquier hora, configurado para tu rubro. Pruébalo 7 días en tu web.','Asistente virtual con IA'),
 'asistentes':('Asistente Virtual para Ecommerce','Asistente con IA para tiendas online | Rednet Chile','Asistente para tu tienda online: conoce tus productos, responde precios, stock y despacho, sugiere alternativas y lleva al cliente al carrito.','Asistente virtual para ecommerce'),
 'automatizaciones':('Automatizaciones de Tareas','Automatización de tareas para pymes | Rednet Chile','Automatizamos el trabajo repetitivo de punta a punta: facturas, avisos de despacho, recordatorios de pago. Evaluación gratis y reunión de 45 minutos sin costo.','Automatización de procesos'),
 'rrss':('Publicador Web/RRSS','Publicador de blog, noticias y redes sociales | Rednet','Mantenemos al día el blog, las noticias y los destacados de tu sitio y los cruzamos con tus redes sociales. El contenido sale solo, a tiempo.','Publicación de contenidos web y redes sociales'),
 'apps':('Apps Móviles','Apps móviles a medida Android e iPhone | Rednet Chile','Apps a medida para Android e iPhone, para tus clientes o tu equipo en terreno. Antes de cotizar te decimos con honestidad si necesitas una app, una web o nada.','Desarrollo de aplicaciones móviles'),
 'documentos':('Nube Documental','Gestión documental en la nube para pymes | Rednet','Los documentos de tu oficina ordenados y accesibles desde el computador o el celular, con permisos por persona y versiones. 30 días de prueba con tus carpetas.','Gestión documental en la nube'),
 'mantencion':('Mantención Web','Mantención web mensual para tu sitio | Rednet Chile','Pides un cambio por WhatsApp y lo hacemos. Tu sitio revisado y al día cada mes. Tu primer cambio de contenido es gratis.','Mantención de sitios web'),
 'mantencion-rrss':('Mantención RRSS','Mantención de redes sociales para pymes | Rednet','Mantenemos tus redes vivas y consistentes, con tu trabajo ordenado en destacados. Incluye TikTok donde pesa. Presencia constante, sin que te ocupe el día.','Mantención de redes sociales'),
 'mailing':('Mailing a Contactos','Email marketing para pymes en Chile | Rednet','Ordenamos tu lista de clientes, diseñamos el correo, lo enviamos con link de baja y te entregamos un informe simple. El mensaje correcto al cliente correcto.','Email marketing'),
 'webmotion':('WebMotion Cortos Comerciales','Videos cortos comerciales desde tu web | Rednet','Videos cortos con tu marca y un llamado a la acción, hechos desde tu web, sin grabar nada. En 9:16, 1:1 y 16:9, para tus redes y tus propuestas.','Producción de videos comerciales'),
 'tutoriales':('Tutoriales/Manuales Animados','Videos tutoriales y manuales animados | Rednet Chile','Videos y slides explicativos para tu aplicación web, cursos, presentaciones y servicios. Paso a paso, con la pantalla real, recuadros y subtítulos.','Videos tutoriales y manuales animados'),
}
POSTER = {'seo-geo':'video/poster.jpg','tutoriales':'video/poster.jpg','webmotion':'video/portada.jpg',
 'asistentes':'video/asistente-ecommerce-poster.jpg','respaldo':'video/respaldo-datos-poster.jpg','mantencion':'video/mantencion-web-poster.jpg',
 'wordpress':'video/web-administrable-poster.jpg','apps':'video/apps-moviles-poster.jpg'}

def esc(s): return html.escape(s, quote=True)
def jl(o): return '<script type="application/ld+json">'+json.dumps(o, ensure_ascii=False, separators=(',',':')).replace('</','<\\/')+'</script>'

ORG_ID = url('') + '#organization'
ORG = {'@type':'Organization','@id':ORG_ID,'name':'Rednet SpA','alternateName':'Rednet','url':url(HOME['path']),
  'logo':url(HOME['path']+'img/logo-rednet.png'),'email':EMAIL,'telephone':TEL,'areaServed':{'@type':'Country','name':'Chile'},
  'description':'Servicios digitales para pymes en Chile: web, tienda online, hosting, seguridad, SEO, asistentes con IA, automatizaciones y video.',
  'contactPoint':[{'@type':'ContactPoint','contactType':'ventas y soporte','telephone':TEL,'email':EMAIL,'availableLanguage':'es','areaServed':'CL'}]}

def strip_comments(h): return re.sub(r'<!--.*?-->','',h,flags=re.S)
def text(s): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',s))).strip()
def faqs(h):
    h = strip_comments(h); out=[]
    for m in re.finditer(r'<details[^>]*>\s*<summary[^>]*>(.*?)</summary>\s*<div class="resp">(.*?)</div>\s*</details>', h, re.S):
        q=text(re.sub(r'<i\b.*?</i>','',m.group(1),flags=re.S)); ans=text(m.group(2))
        if '[' in ans or '[' in q or not q or not ans: continue
        out.append({'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':ans}})
    return out

def block(page_url, title, desc, img_rel, alt, extra_ld):
    img = url(img_rel)
    lines = [
     '<!--SEO:INICIO (generado por seo/build-seo.py; no editar a mano)-->',
     f'<title>{esc(title)}</title>',
     f'<meta name="description" content="{esc(desc)}">',
     ('<meta name="robots" content="index, follow, max-image-preview:large">' if a.indexar else '<meta name="robots" content="noindex">'),
     f'<link rel="canonical" href="{page_url}">',
     f'<link rel="alternate" hreflang="es-CL" href="{page_url}">',
     f'<link rel="alternate" hreflang="x-default" href="{page_url}">',
     '<meta name="author" content="Rednet SpA">',
     '<meta property="og:type" content="website">',
     '<meta property="og:locale" content="es_CL">',
     f'<meta property="og:site_name" content="{SITE_NAME}">',
     f'<meta property="og:title" content="{esc(title)}">',
     f'<meta property="og:description" content="{esc(desc)}">',
     f'<meta property="og:url" content="{page_url}">',
     f'<meta property="og:image" content="{img}">',
     '<meta property="og:image:width" content="1280">','<meta property="og:image:height" content="720">',
     f'<meta property="og:image:alt" content="{esc(alt)}">',
     '<meta name="twitter:card" content="summary_large_image">',
     f'<meta name="twitter:title" content="{esc(title)}">',
     f'<meta name="twitter:description" content="{esc(desc)}">',
     f'<meta name="twitter:image" content="{img}">',
     jl({'@context':'https://schema.org','@graph':[ORG]+extra_ld}),
     '<!--SEO:FIN-->']
    return '\n'.join(lines)

def apply(path, blk):
    h = path.read_text()
    h = re.sub(r'<!--SEO:INICIO.*?<!--SEO:FIN-->\n?','',h,flags=re.S)
    h = re.sub(r'<title>.*?</title>\n?','',h,flags=re.S)
    h = re.sub(r'<meta name="description"[^>]*>\n?','',h)
    h = re.sub(r'<meta name="robots"[^>]*>\n?','',h)
    h = h.replace('<meta name="theme-color"', blk+'\n<meta name="theme-color"',1)
    assert 'SEO:INICIO' in h, path
    path.write_text(h)

sitemap=[]; llms=[]
# Home
hu = url(HOME['path'])
home_h = (ROOT/HOME['dir']/'index.html').read_text()
ld = [{'@type':'WebSite','@id':url('')+'#website','url':hu,'name':'Rednet','inLanguage':'es-CL','publisher':{'@id':ORG_ID}},
      {'@type':'WebPage','url':hu,'name':HOME['title'],'description':HOME['desc'],'inLanguage':'es-CL','isPartOf':{'@id':url('')+'#website'},'about':{'@id':ORG_ID}}]
fq = faqs(home_h)
if fq: ld.append({'@type':'FAQPage','mainEntity':fq})
apply(ROOT/HOME['dir']/'index.html', block(hu, HOME['title'], HOME['desc'], HOME['path']+'video/rednet-poster.jpg', HOME['alt'], ld))
sitemap.append((hu,'1.0'))

for slug,(nombre,title,desc,tipo) in P.items():
    d = ROOT/'productos'/f'{slug}-pulido'; f=d/'index.html'
    h = f.read_text()
    pu = url(a.ruta_prod.format(slug=slug))
    m = re.search(r'<nav class="miga".*?<a [^>]*>([^<]*)</a><i[^>]*>/</i><span', h, re.S)
    linea = m.group(1).strip() if m else 'Servicios'
    ph = re.search(r'poster="([^"]*)"', h)
    rel = POSTER.get(slug) or (ph.group(1) if ph else 'video/poster.jpg')
    assert (d/rel).exists(), (slug, rel)
    img_rel = f'productos/{slug}-pulido/{rel}'
    # la imagen se publica junto al sitio de origen; en dominio final sigue la misma ruta de la landing
    img_url_path = a.ruta_prod.format(slug=slug)+rel
    ld = [{'@type':'Service','@id':pu+'#service','name':nombre,'serviceType':tipo,'description':desc,'url':pu,'inLanguage':'es-CL',
           'provider':{'@id':ORG_ID},'areaServed':{'@type':'Country','name':'Chile'},'image':url(img_url_path),
           'availableChannel':{'@type':'ServiceChannel','serviceUrl':pu+'#contacto','servicePhone':TEL}},
          {'@type':'BreadcrumbList','itemListElement':[
             {'@type':'ListItem','position':1,'name':'Inicio','item':hu},
             {'@type':'ListItem','position':2,'name':linea,'item':hu+'#servicios'},
             {'@type':'ListItem','position':3,'name':nombre,'item':pu}]}]
    fq = faqs(h)
    if fq: ld.append({'@type':'FAQPage','mainEntity':fq})
    blk = block(pu, title, desc, img_url_path, f'{nombre} de Rednet', ld)
    apply(f, blk)
    sitemap.append((pu,'0.8')); llms.append((nombre,pu,desc))
    assert len(title)<=62 and len(desc)<=165, (slug,len(title),len(desc))

# sitemap, robots, llms
xml=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for u,pr in sitemap:
    xml.append(f'<url><loc>{u}</loc><xhtml:link rel="alternate" hreflang="es-CL" href="{u}"/><priority>{pr}</priority></url>')
xml.append('</urlset>')
(ROOT/'sitemap.xml').write_text('\n'.join(xml)+'\n')
(ROOT/'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {url("sitemap.xml")}\n')
L=['# Rednet','',f'> Rednet SpA ofrece servicios digitales para pymes en Chile: sitio web, tienda online, hosting, seguridad, SEO y GEO, asistentes con IA, automatizaciones y video. Atención en español con soporte humano.','',
   f'- Contacto: {EMAIL} · WhatsApp +56 9 4469 6070 ({WA})','- Idioma: español de Chile','','## Inicio',f'- [Rednet, servicios digitales para pymes]({hu}): las 7 líneas de trabajo y los 20 servicios.','','## Servicios']
L+= [f'- [{n}]({u}): {d}' for n,u,d in llms]
(ROOT/'llms.txt').write_text('\n'.join(L)+'\n')
print('OK', len(sitemap), 'páginas; indexable' if a.indexar else 'páginas; noindex')
