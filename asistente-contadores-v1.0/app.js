(() => {
'use strict';
const $ = s => document.querySelector(s);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const R = {
  inicio: ['¿Cómo inicio actividades?', 'Se hace en el sitio del SII con tu clave tributaria. Antes conviene definir qué vas a hacer (el giro), dónde, y si parte una persona o una empresa. Un contador de la oficina te acompaña para elegir bien desde el principio.'],
  boleta: ['¿Boleta o factura?', 'Depende de a quién le vendes. A personas normalmente se les da boleta; a empresas que necesitan usar el IVA, factura. Si me cuentas qué vendes y a quién, te oriento.'],
  f29: ['¿Qué es el F29?', 'Es la declaración mensual de impuestos, donde se informa el IVA y otros pagos. Se presenta todos los meses. La oficina la prepara y te avisa antes del vencimiento.'],
  honorarios: ['Soy freelance', 'Si emites boletas de honorarios, hay retención de impuesto y una declaración anual de renta. Un contador puede revisar tu caso y decirte si te conviene seguir así o formalizar una empresa.'],
  sociedad: ['¿Persona o empresa?', 'No hay una única respuesta: depende de tus ventas, de si tienes socios y de cuánto riesgo quieres separar. Te lo evaluamos con números de tu caso, sin compromiso.'],
  costo: ['¿Cuánto cuesta?', 'Depende de cuántos movimientos tienes al mes y si hay remuneraciones. Una persona del equipo te cotiza sin compromiso: déjanos tus datos más abajo.']
};
const claves = [['inicio', /inici|parti|empez|giro/i], ['boleta', /boleta|factura|vend/i], ['f29', /f29|iva|mensual|declara/i], ['honorarios', /honorario|freelance|independiente/i], ['sociedad', /sociedad|spa|empresa|persona natural/i], ['costo', /cuesta|precio|valor|cobr|tarifa/i]];
const chat = $('#chat');
const add = (t, c) => { const p = document.createElement('p'); p.className = 'm ' + c; p.textContent = t; chat.append(p); chat.scrollTop = chat.scrollHeight; return p; };
const responde = (pregunta, texto, derivar) => {
  add(pregunta, 'yo');
  const esp = add('Escribiendo…', 'bot');
  setTimeout(() => { esp.textContent = texto; if (derivar) add('Queda anotado para que lo vea una persona del equipo', 'nota'); chat.scrollTop = chat.scrollHeight; }, quieto ? 0 : 650);
};
document.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => { const r = R[b.dataset.q]; responde(r[0], r[1], false); }));
$('#libre').addEventListener('submit', e => {
  e.preventDefault();
  const i = $('#txt'), t = i.value.trim(); if (!t) return;
  const k = claves.find(c => c[1].test(t));
  if (k) responde(t, R[k[0]][1], false);
  else responde(t, 'Esa consulta depende de tu caso, así que prefiero que la vea un contador. Déjanos tu contacto más abajo y te escribimos.', true);
  i.value = '';
});
/* Botón fijo en celular */
const barra = $('#barra'), ver = {};
const mide = new IntersectionObserver(es => {
  es.forEach(e => ver[e.target.className] = e.isIntersecting);
  barra.classList.toggle('sube', !ver.portada && !ver.contacto);
});
mide.observe($('.portada')); mide.observe($('.contacto'));
/* Formulario */
const f = $('#form'), estado = $('#estado'), btn = f.querySelector('button'), txt = btn.textContent;
const falta = {nombre: 'Escribe tu nombre.', contacto: 'Escribe un WhatsApp o correo válido para responderte.'};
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
      body: JSON.stringify({...Object.fromEntries(new FormData(f)), _subject: 'Landing contadores (demo): nueva solicitud', _template: 'table'})});
    const d = await r.json();
    if (d.success !== true && d.success !== 'true') throw 0;
    btn.textContent = 'Enviado'; estado.textContent = 'Listo, recibimos tus datos. Te escribimos pronto.';
  } catch {
    btn.disabled = false; btn.textContent = txt;
    estado.textContent = 'No pudimos enviar tus datos. Escríbenos por WhatsApp al +56 9 4469 6070 o a conversemos@rednetspa.cl.';
  }
  btn.removeAttribute('aria-busy');
});
})();
