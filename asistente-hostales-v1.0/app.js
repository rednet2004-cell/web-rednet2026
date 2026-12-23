(() => {
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);

/* Literas: cada cortina muestra una pregunta y su respuesta de ejemplo [hora, pregunta, respuesta, qué pasa después] */
const R = {
  cama: ['00:20', 'Hola, ¿les queda una cama para mañana? Voy sola.', 'Hola, gracias por escribir. La cama en pieza compartida cuesta $16.000 por noche. Hay una pieza mixta y otra solo de mujeres, ¿cuál prefieres? Anoto tu fecha para que te confirmen el cupo en la mañana.', 'Queda anotado para ti'],
  bano: ['22:35', 'La pieza para dos, ¿tiene baño privado?', 'Tenemos las dos opciones. Con baño privado cuesta $42.000 por noche y con baño compartido, $34.000. ¿Para qué fechas la necesitas?', 'Resuelto en el momento'],
  tarde: ['23:50', 'Mi bus llega pasada la medianoche. ¿Alcanzo a entrar?', 'Sí, avisando antes. Desde las 22:00 la puerta está cerrada, así que dejo anotada tu hora de llegada y una persona te manda las instrucciones para entrar.', 'Queda anotado para ti'],
  cocina: ['01:15', '¿Puedo cocinar? ¿Y dónde guardo la mochila?', 'Sí, la cocina es de uso común hasta las 22:00. Cada cama tiene su casillero, solo trae tu candado. Después de esa hora pedimos silencio en las piezas.', 'Resuelto en el momento'],
  cuadrilla: ['06:40', 'Somos 8 trabajadores, por tres semanas. ¿Dan factura?', '¿Desde qué fecha sería y a qué hora salen en la mañana? Con eso le paso tu solicitud a la persona encargada, que te confirma precio por estadía larga y factura.', 'Pasa a una persona'],
  raro: ['07:05', '¿Puedo pagar la estadía ayudando en recepción?', 'Eso no lo puedo decidir yo y prefiero no inventarte una respuesta. Le paso tu mensaje a la persona encargada para que te conteste.', 'Pasa a una persona']
};
const chat = $('#chat'), literas = [...document.querySelectorAll('.litera')];
let espera;
const p = (clase, texto, hora) => {
  const e = document.createElement('p'); e.className = clase + ' entra'; e.textContent = texto;
  if (hora) { const t = document.createElement('time'); t.textContent = hora; e.append(t); }
  return e;
};
literas.forEach(b => b.addEventListener('click', () => {
  clearTimeout(espera);
  literas.forEach(x => x.setAttribute('aria-pressed', x === b));
  const [h, q, a, n] = R[b.dataset.q];
  chat.replaceChildren(p('m huesped', q, h));
  const responder = () => { chat.querySelector('.escribe')?.remove(); chat.append(p('m hostal-r', a, h), p('aviso', n)); };
  if (quieto) responder();
  else {
    const e = document.createElement('div'); e.className = 'escribe entra'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<i></i><i></i><i></i>';
    chat.append(e); espera = setTimeout(responder, 750);
  }
  /* En celular la conversación queda bajo las literas: se acerca si no se ve */
  const c = $('.charla').getBoundingClientRect();
  if (c.top > innerHeight - 260) scrollBy({top: c.top - innerHeight + 420, behavior: quieto ? 'auto' : 'smooth'});
}));
/* Al cargar, la primera cortina se corre sola */
if (!quieto) {
  literas[0].setAttribute('aria-pressed', false);
  setTimeout(() => { if (!literas.some(x => x.getAttribute('aria-pressed') === 'true')) literas[0].setAttribute('aria-pressed', true); }, 600);
}

/* Refrigerador: las notas se pegan al llegar */
const refri = $('.refri');
if (!quieto && 'IntersectionObserver' in window) {
  refri.classList.add('pegar');
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { refri.classList.add('visto'); o.disconnect(); } }, {rootMargin: '0px 0px -30% 0px'}).observe(refri);
}

/* Botón fijo en celular: aparece al pasar las literas y se va en el contacto */
const barra = $('#barra'), ver = {};
const mide = new IntersectionObserver(es => {
  es.forEach(e => ver[e.target.className] = e.isIntersecting || (e.target.className === 'contacto' && e.boundingClientRect.top < 0));
  barra.classList.toggle('sube', !ver.pieza && !ver.contacto);
});
mide.observe($('.pieza')); mide.observe($('.contacto'));

/* Formulario */
const f = $('#form'), estado = $('#estado'), btn = f.querySelector('button'), txt = btn.textContent;
const falta = {nombre: 'Escribe tu nombre.', hostal: 'Escribe el nombre del hostal.', contacto: 'Escribe un WhatsApp o correo válido para responderte.'};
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
      body: JSON.stringify({...Object.fromEntries(new FormData(f)), _subject: 'Asistente para hostales: nueva solicitud desde la landing', _template: 'table'})});
    const d = await r.json();
    if (d.success !== true && d.success !== 'true') throw 0;
    btn.textContent = 'Enviado'; estado.textContent = 'Listo, recibimos tus datos. Te escribimos para mostrarte cómo se vería en tu hostal.';
  } catch {
    btn.disabled = false; btn.textContent = txt;
    estado.textContent = 'No pudimos enviar tus datos. Escríbenos por WhatsApp al +56 9 4469 6070 o a conversemos@rednetspa.cl.';
  }
  btn.removeAttribute('aria-busy');
});
})();
