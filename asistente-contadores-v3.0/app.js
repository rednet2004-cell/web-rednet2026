(() => {
'use strict';
const $ = s => document.querySelector(s);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const chat = $('#chat'), negocio = $('#negocio'), letrero = $('#letrero');

/* Menú en celular */
const menu = $('.menu'), nav = $('#nav');
const abre = v => { nav.classList.toggle('abre', v); menu.setAttribute('aria-expanded', v); };
menu.addEventListener('click', () => abre(!nav.classList.contains('abre')));
nav.addEventListener('click', e => { if (e.target.closest('a')) abre(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('abre')) { abre(false); menu.focus(); } });

/* Almanaque: 31 días con las tres fechas marcadas */
$('#hoja').innerHTML = Array.from({length: 31}, (_, i) => `<span${[12, 20, 28].includes(i + 1) ? ' class="f"' : ''}>${i + 1}</span>`).join('');

/* Letrero: el nombre se pinta mientras se escribe y se achica para caber */
const nombre = () => negocio.value.trim().replace(/\s+/g, ' ');
const pinta = () => {
  letrero.textContent = nombre() || 'Tu negocio';
  const caja = letrero.parentElement, cs = getComputedStyle(caja);
  const ancho = caja.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const max = caja.clientHeight * .58;
  letrero.style.fontSize = max + 'px';
  if (letrero.offsetWidth > ancho) letrero.style.fontSize = Math.floor(max * ancho / letrero.offsetWidth) + 'px';
};
const wsp = $('#wsp'), fNegocio = $('#fNegocio');
let tocado = false;
fNegocio.addEventListener('input', () => tocado = true);
negocio.addEventListener('input', () => {
  pinta();
  if (!tocado) fNegocio.value = nombre();
  wsp.href = 'https://wa.me/56944696070?text=' + encodeURIComponent('Hola, quiero cotizar un plan para mi emprendimiento' + (nombre() ? ': ' + nombre() : ''));
});
addEventListener('resize', pinta);
(document.fonts ? document.fonts.ready : Promise.resolve()).then(pinta);
pinta();

/* Asistente de ejemplo: respuestas generales, sin asesoría sobre el caso */
const R = {
  constituir: {p: 'Quiero crear la empresa', r: 'Puedes hacerlo en línea en el Registro de Empresas y Sociedades. Antes hay que decidir el tipo de sociedad, los socios y el giro. Eso es lo que más cuesta corregir después, por eso lo vemos contigo.', k: /crear|constitu|sociedad|\bspa\b|eirl|limitada|socio|\brut\b|formaliz|persona natural/},
  inicio: {p: '¿Qué es el inicio de actividades?', r: 'Es avisarle al SII que vas a empezar a trabajar y en qué. Se hace en línea y desde ahí puedes emitir boletas o facturas. Hay que elegir bien los códigos de actividad, y en eso te ayudamos.', k: /inicio|iniciar|actividades|\bgiro\b|empezar|partir|partiendo/},
  boleta: {p: '¿Doy boleta o factura?', r: 'Depende de quién te compra. A una persona que compra para ella, boleta. A una empresa que compra para su negocio, factura, porque así puede usar el IVA.', k: /boleta|factura|facturar/},
  honorarios: {p: 'Trabajo a honorarios', r: 'Con boletas de honorarios se retiene una parte de cada pago y en abril haces tu declaración de renta. Un contador puede ver contigo si te conviene seguir así o crear una empresa.', k: /honorario|freelance|independiente/},
  f29: {p: '¿Qué es el F29?', r: 'Es la declaración mensual de impuestos: ahí van el IVA y otros pagos. Como regla general vence el día 12 del mes siguiente, o el 20 si declaras y pagas por internet y emites documentos electrónicos.', k: /f ?29|formulario|\biva\b|mensual|declarar|declaracion|vence|plazo/},
  renta: {p: '¿Y la renta anual?', r: 'Se declara en abril, por todo el año anterior. Si tus meses están ordenados, llegas con casi todo hecho.', k: /renta|anual|abril|f ?22/},
  patente: {p: '¿Necesito patente municipal?', r: 'Si vas a tener un local, sí: la entrega la municipalidad donde está. Los requisitos cambian según la comuna y el rubro, así que conviene preguntar antes de arrendar.', k: /patente|municipal|\blocal\b|permiso|arrend/},
  sueldos: {p: 'Voy a contratar a alguien', r: 'Necesitas un contrato, una liquidación de sueldo cada mes y pagar sus cotizaciones. El Plan Mes a Mes lo incluye si tienes equipo.', k: /contratar|trabajador|sueldo|cotizacion|liquidacion|empleado|remuneracion/},
  cambio: {p: 'Ya tengo contador', r: 'Te puedes cambiar. Primero revisamos cómo está tu contabilidad y qué falta, y después acordamos desde qué mes la tomamos.', k: /tengo contador|cambiar|cambiarme|otro contador/},
  costo: {p: '¿Cuánto cuesta?', r: 'Depende del plan, de cuántas ventas y compras haces al mes y de si tienes trabajadores. Se cotiza sin compromiso.', k: /cuesta|cuanto|precio|valor|cobran|tarifa|plan/, c: true}
};
const limpia = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const pone = (t, c) => {
  const p = document.createElement('p'); p.className = 'm nuevo ' + c; p.textContent = t;
  chat.append(p); chat.scrollTop = chat.scrollHeight; return p;
};
const enlace = p => { const a = document.createElement('a'); a.href = '#contacto'; a.textContent = 'Dejar mis datos'; p.append(' ', a); };
let turno = 0, dudas = 0, espera;
const contesta = (texto, conDatos) => {
  clearTimeout(espera); chat.querySelector('.pensando')?.remove();
  const id = ++turno, p = pone('', 'bot pensando'); p.innerHTML = '<b></b><b></b><b></b>'; p.setAttribute('aria-hidden', 'true');
  espera = setTimeout(() => {
    if (id !== turno) return;
    p.remove(); const m = pone(texto, 'bot'); if (conDatos) enlace(m);
    chat.scrollTop = chat.scrollHeight;
  }, quieto ? 0 : 700);
};
const responde = (pregunta, x) => { pone(pregunta, 'yo'); dudas++; contesta(x.r, x.c || dudas % 3 === 0); };

const papeles = [...document.querySelectorAll('.papeles button')];
papeles.forEach(b => { b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => {
  papeles.forEach(o => o.setAttribute('aria-pressed', o === b));
  const x = R[b.dataset.q]; responde(x.p, x);
  if (chat.getBoundingClientRect().top < 70) $('#local').scrollIntoView({block: 'start'});
}); });

$('#libre').addEventListener('submit', e => {
  e.preventDefault();
  const i = $('#txt'), t = i.value.trim(); if (!t) return;
  i.value = ''; papeles.forEach(o => o.setAttribute('aria-pressed', 'false'));
  const l = limpia(t);
  /* Gana el tema con más palabras reconocidas */
  let mejor = null, n = 0;
  for (const x of Object.values(R)) { const c = (l.match(new RegExp(x.k.source, 'g')) || []).length; if (c > n) { n = c; mejor = x; } }
  if (mejor) return responde(t, mejor);
  pone(t, 'yo');
  if (/^(hola|buenas|buenos)/.test(l)) contesta('Hola. ¿Estás por abrir tu empresa o ya estás vendiendo? Cuéntame y te oriento.');
  else if (/gracias/.test(l)) contesta('De nada. Aquí sigo si te aparece otra duda.');
  else contesta('Eso depende de tu caso y prefiero que lo vea un contador. Si dejas tus datos, te escribe.', true);
});

$('#bautizo').addEventListener('submit', e => {
  e.preventDefault();
  const n = nombre();
  if (!n) return negocio.focus();
  const c = $('.cortina'); if (!quieto) { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; }
  contesta(`${n} ya tiene letrero. ¿Vas recién partiendo o ya estás vendiendo? También puedes tocar un papel de la puerta.`);
  if (matchMedia('(max-width:1080px)').matches) { negocio.blur(); $('#local').scrollIntoView({block: 'start'}); }
});

/* Los botones de cada plan dejan elegida la opción en el formulario */
document.querySelectorAll('[data-plan]').forEach(a => a.addEventListener('click', () => {
  $('#fPlan').value = a.dataset.plan;
  if (a.dataset.curso && !$('#fMsg').value.trim()) $('#fMsg').value = 'Me interesa el curso ' + a.dataset.curso + '.';
}));

/* Formulario */
const f = $('#form'), estado = $('#estado'), btn = f.querySelector('button'), txt = btn.textContent;
const falta = {nombre: 'Escribe tu nombre.', contacto: 'Escribe un WhatsApp o un correo válido para responderte.'};
const valido = c => c.name !== 'contacto' ? !!c.value.trim() : /^\S+@\S+\.\S+$/.test(c.value.trim()) || c.value.replace(/\D/g, '').length >= 8;
const marca = c => { const ok = valido(c); c.setAttribute('aria-invalid', !ok); $('#' + c.getAttribute('aria-describedby')).textContent = ok ? '' : falta[c.name]; return ok; };
const campos = [...f.querySelectorAll('[required]')];
campos.forEach(c => c.addEventListener('input', () => { if (c.getAttribute('aria-invalid') === 'true') marca(c); }));
f.addEventListener('submit', async ev => {
  ev.preventDefault();
  const malos = campos.filter(c => !marca(c));
  if (malos.length) return malos[0].focus();
  btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Enviando…'; estado.textContent = '';
  try {
    const r = await fetch('https://formsubmit.co/ajax/conversemos@rednetspa.cl', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify({...Object.fromEntries(new FormData(f)), _subject: 'Landing contadores v3.0 (demo): nueva solicitud', _template: 'table'})});
    const d = await r.json();
    if (d.success !== true && d.success !== 'true') throw 0;
    btn.textContent = 'Enviado'; $('#colgante').classList.add('abierto');
    estado.textContent = 'Recibimos tus datos. Un contador te escribe para conversar tu caso.';
  } catch {
    btn.disabled = false; btn.textContent = txt;
    estado.textContent = 'No se pudo enviar. Escríbenos por WhatsApp al +56 9 4469 6070 o a conversemos@rednetspa.cl.';
  }
  btn.removeAttribute('aria-busy');
});
})();
