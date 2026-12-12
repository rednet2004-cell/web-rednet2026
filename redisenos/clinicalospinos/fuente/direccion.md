# Dirección de diseño: Clínica Los Pinos (rediseño piloto)

**Rubro:** clínica dental + estética facial/corporal + bienestar (masaje thai), Santiago oriente (La Reina, Chicureo). Público: adultos 30-55 de sector medio-alto, decisión por confianza y estética del lugar. Conversión: WhatsApp y evaluación dental gratis.

## Lo que dijo ui-ux-pro-max (rubro)
- Patrón: Hero → propuesta → servicios → prueba social → CTA; CTA en hero y al cierre.
- Estilo: "Soft UI Evolution" (salud/bienestar): sombras suaves, contraste medido, foco visible, movimiento calmo 200-300 ms en UI.
- Evitar: neón, animaciones bruscas, modo oscuro como base.
- Tipografía: par "Luxury Serif" (Cormorant + sans geométrica).
- Paleta sugerida (rosa/lavanda) **descartada**: manda la marca dorada de la clínica (design.md).

## Cruce con la marca
- Arquetipo de textura (high-end-visual-design): **Editorial Luxury**: marfil #F4EFEB, tinta café #2B2420, dorado #9A7339 como acento, grano de papel fijo al 3%.
- Tipos: **Cormorant Garamond** 300-500 (titulares, eco de la serif de los banners) + **Outfit** 300-500 (cuerpo; Inter/Open Sans prohibidas por la skill).
- Motivo: el **arco** de los espejos con luz de las fotos se usa como forma de las imágenes principales.
- Sistema D1-D4 de la marca se usa como numeración de Odontología 4D™.

## Selección gpt-taste
- Hero: asimetría artística (texto a la izquierda, retrato en arco a la derecha con ficha flotante de sedes/horario).
- Componentes: imágenes en línea dentro del titular (manifiesto), acordeón horizontal de 5 servicios, bento sin huecos para "¿Por qué Los Pinos?".
- GSAP: texto que se revela con el scroll (manifiesto) y columna fijada con tarjetas D1-D4 que suben a la derecha. Todo con `prefers-reduced-motion`.
- AIDA: nav isla → hero → servicios/bento → Odontología 4D fijada → agenda + sedes → footer.

## Reglas de contenido
- Solo datos del sitio original. Sin testimonios inventados (la sección queda fuera hasta que la clínica entregue reseñas reales).
- Chicureo sin dirección publicada → se muestra como pendiente.
- Formulario sin servidor: arma el mensaje y abre WhatsApp con el texto listo.
