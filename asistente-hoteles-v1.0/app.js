(() => {
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);

/* Tablero: cada llave muestra una pregunta y su respuesta de ejemplo */
const R = {
  tarifa: ['Hola, ¿tienen habitación para dos el viernes y sábado?', 'Hola, gracias por escribir. La habitación doble cuesta $68.000 por noche, con desayuno. Dejé tus fechas anotadas para que recepción te confirme la disponibilidad a primera hora.', 'Queda anotado para recepción'],
  llegada: ['Llegamos tipo 23:00, ¿hay problema?', 'Ninguno. El ingreso es desde las 15:00 y recepción te recibe a cualquier hora. ¿Quieres que deje anotada tu hora de llegada?', 'Resuelto en el momento'],
  auto: ['¿Tienen estacionamiento? Vamos con camioneta.', 'Sí, tenemos estacionamiento para huéspedes, sin costo. Si me das la patente, se la dejo a recepción para cuando llegues.', 'Resuelto en el momento'],
  ruta: ['Acabo de aterrizar, ¿cómo llego al hotel?', 'Bienvenido. Estamos a unos 25 minutos en auto. Te mando la ubicación para que la abras en el mapa o se la muestres al conductor.', 'Resuelto en el momento'],
  grupo: ['Somos 14 de una empresa y necesitamos un salón.', 'Perfecto. ¿Para qué fechas y cuántas habitaciones? Con eso le paso la solicitud a la persona que ve grupos y eventos, y te contacta para cotizar.', 'Pasa a la persona de eventos'],
  perro: ['Viajo con un gran danés, ¿puede entrar?', 'Eso no lo tengo confirmado y prefiero no inventarte una respuesta. Le paso tu consulta a recepción para que te conteste una persona.', 'Pasa a recepción']
};
const chat = $('#chat'), llaves = [...document.querySelectorAll('.llave')];
let espera;
const p = (clase, texto, hora) => {
  const e = document.createElement('p'); e.className = clase + ' entra'; e.textContent = texto;
  if (hora) { const t = document.createElement('time'); t.textContent = hora; e.append(t); }
  return e;
};
llaves.forEach((b, i) => {
  b.style.setProperty('--i', i);
  b.addEventListener('click', () => {
    clearTimeout(espera);
    llaves.forEach(x => x.setAttribute('aria-pressed', x === b));
    const [q, a, n] = R[b.dataset.q];
    chat.replaceChildren(p('m huesped', q, '02:10'));
    const responder = () => { chat.querySelector('.escribe')?.remove(); chat.append(p('m hotel', a, '02:10'), p('nota', n)); };
    if (quieto) responder();
    else {
      const e = document.createElement('div'); e.className = 'escribe entra'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<i></i><i></i><i></i>';
      chat.append(e); espera = setTimeout(responder, 750);
    }
    /* En celular la conversación queda bajo las llaves: se acerca si no se ve */
    const c = $('.casilla-chat').getBoundingClientRect();
    if (c.top > innerHeight - 260) scrollBy({top: c.top - innerHeight + 420, behavior: quieto ? 'auto' : 'smooth'});
  });
});
if (!quieto) $('.llaves').classList.add('listo');

/* Libro de novedades: los timbres se marcan al llegar */
const libro = $('.libro');
if (!quieto && 'IntersectionObserver' in window) {
  document.querySelectorAll('.timbre').forEach((t, i) => t.style.setProperty('--i', i));
  libro.classList.add('sellar');
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { libro.classList.add('visto'); o.disconnect(); } }, {rootMargin: '0px 0px -35% 0px'}).observe(libro);
}

/* Video del lobby: carga y corre solo cuando se ve */
const v = $('.lobby video');
if (!quieto && !navigator.connection?.saveData) new IntersectionObserver(e => {
  if (!e[0].isIntersecting) return v.pause();
  if (!v.children.length) {
    for (const t of ['webm', 'mp4']) { const s = document.createElement('source'); s.src = v.dataset[t]; s.type = 'video/' + t; v.append(s); }
    v.load();
  }
  v.play().catch(() => {});
}).observe(v);

/* Botón fijo en celular: aparece al pasar el tablero y se va en el contacto */
const barra = $('#barra'), ver = {};
const mide = new IntersectionObserver(es => {
  es.forEach(e => ver[e.target.className] = e.isIntersecting || (e.target.className === 'contacto' && e.boundingClientRect.top < 0));
  barra.classList.toggle('sube', !ver.tablero && !ver.contacto);
});
mide.observe($('.tablero')); mide.observe($('.contacto'));

/* Formulario */
const f = $('#form'), estado = $('#estado'), btn = f.querySelector('button'), txt = btn.textContent;
const falta = {nombre: 'Escribe tu nombre.', hotel: 'Escribe el nombre del hotel.', contacto: 'Escribe un WhatsApp o correo válido para responderte.'};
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
      body: JSON.stringify({...Object.fromEntries(new FormData(f)), _subject: 'Asistente para hoteles: nueva solicitud desde la landing', _template: 'table'})});
    const d = await r.json();
    if (d.success !== true && d.success !== 'true') throw 0;
    btn.textContent = 'Enviado'; estado.textContent = 'Listo, recibimos tus datos. Te escribimos para mostrarte cómo se vería en tu hotel.';
  } catch {
    btn.disabled = false; btn.textContent = txt;
    estado.textContent = 'No pudimos enviar tus datos. Escríbenos por WhatsApp al +56 9 4469 6070 o a conversemos@rednetspa.cl.';
  }
  btn.removeAttribute('aria-busy');
});
})();
