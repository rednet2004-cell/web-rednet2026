/* Rednet · Asistente para clínicas v2 (sin librerías) */
(() => {
const $ = id => document.getElementById(id);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const espera = ms => new Promise(r => setTimeout(r, quieto ? 0 : ms));
const SALE = 'cubic-bezier(.16,1,.3,1)';

/* Reloj de la barra: avanza de 19:00 a la mañana siguiente según la sección en pantalla */
const tramos = [...document.querySelectorAll('[data-hora]')].map(el => {
  const [h, m] = el.dataset.hora.split(':').map(Number);
  return {el, min: (h < 12 ? h + 24 : h) * 60 + m};
});
const APERTURA = 33 * 60;
let pedido = false;
const reloj = () => {
  pedido = false;
  const linea = innerHeight * .45;
  let i = 0;
  tramos.forEach((t, k) => { if (t.el.getBoundingClientRect().top <= linea) i = k; });
  const a = tramos[i], b = tramos[i + 1];
  let min = a.min;
  if (b) {
    const desde = i ? a.el.getBoundingClientRect().top : -scrollY + linea;
    const hasta = b.el.getBoundingClientRect().top;
    min += (b.min - a.min) * Math.min(1, Math.max(0, (linea - desde) / (hasta - desde)));
  }
  min = Math.floor(min / 5) * 5;
  $('relojHora').textContent = Math.floor(min / 60) % 24 + ':' + String(min % 60).padStart(2, '0');
  $('relojTxt').textContent = min >= APERTURA ? 'Recepción abierta' : 'Recepción cerrada';
};
const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(reloj); } };
addEventListener('scroll', pedir, {passive: true});
addEventListener('resize', pedir);
reloj();

/* Hero: tres mensajes de la noche llegan y ocupan su lugar en la agenda (una sola vez) */
const llenarAgenda = async () => {
  const citas = [...document.querySelectorAll('.nocturna')], globo = $('entrante'), agenda = globo.parentElement;
  await espera(700);
  for (const c of citas) {
    globo.querySelector('time').textContent = c.dataset.h;
    globo.querySelector('p').textContent = c.dataset.msj;
    globo.hidden = false;
    const base = agenda.getBoundingClientRect(), r = c.getBoundingClientRect();
    globo.style.top = r.top - base.top - globo.offsetHeight - 6 + 'px';
    globo.animate([{opacity: 0, transform: 'translateY(18px) scale(.94)'}, {opacity: 1, transform: 'none'}], {duration: 520, easing: SALE});
    await espera(1500);
    await globo.animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'translate(60px,40px) scale(.7)'}], {duration: 260, easing: 'ease-in'}).finished;
    globo.hidden = true;
    c.classList.remove('espera');
    c.animate([{clipPath: 'inset(0 100% 0 0 round 9px)'}, {clipPath: 'inset(0 0 0 0 round 9px)'}], {duration: 560, easing: SALE});
    await espera(450);
  }
};
if (!quieto) {
  document.querySelectorAll('.nocturna').forEach(c => c.classList.add('espera'));
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); llenarAgenda(); } }, {threshold: .45});
  io.observe($('agenda'));
}

/* Prueba: conversaciones de ejemplo por tipo de clínica */
const HORAS = ['10:30', '12:00'];
const GUION = {
  dental: {nombre: 'Clínica Ejemplo', q: [
    {p: '¿Cuánto sale una limpieza?', r: 'La limpieza dental vale $35.000. Mañana quedan estas dos horas, ¿te acomoda alguna?', horas: 'Limpieza dental'},
    {p: '¿Atienden con Fonasa?', r: 'Sí, en algunas prestaciones. Cuéntale a recepción qué tratamiento necesitas y te confirma la cobertura. Ya les dejé anotada tu consulta.', n: ['Consulta por Fonasa', 'Confirmar cobertura según tratamiento.', 'Por responder', 'pide']},
    {p: '¿Dónde quedan?', r: 'En Av. Ejemplo 123, segundo piso. Atendemos de lunes a viernes de 9:00 a 19:00.', n: ['Dirección y horario', 'El asistente ya respondió.', 'Resuelta', '']},
    {p: 'Me duele mucho una muela, ¿qué tomo?', r: 'Lamento que estés con dolor. No puedo darte indicaciones médicas, pero dejé tu mensaje primero en la lista para que el equipo te llame al abrir. Si empeora antes, acude a un servicio de urgencia.', n: ['Paciente con dolor', 'Pregunta clínica: no se le dio indicación.', 'Llamar primero', 'urge']}
  ]},
  medico: {nombre: 'Centro Médico Ejemplo', q: [
    {p: '¿Tienen hora con dermatología?', r: 'Sí, mañana quedan estas dos horas con dermatología. ¿Te acomoda alguna?', horas: 'Dermatología'},
    {p: '¿Reciben mi isapre?', r: 'Trabajamos con varias isapres. Dejé anotada tu consulta para que recepción te confirme el convenio de tu plan.', n: ['Consulta por isapre', 'Confirmar convenio del plan.', 'Por responder', 'pide']},
    {p: 'Necesito cancelar mi hora del jueves', r: 'Listo, dejé tu solicitud de cancelación. Recepción la confirma en la mañana y te ofrece otra fecha si la necesitas.', n: ['Cancelación del jueves', 'Liberar la hora y ofrecer otra fecha.', 'Por confirmar', 'pide']},
    {p: 'Llevo tres días con fiebre, ¿qué hago?', r: 'Eso lo tiene que ver un profesional, no puedo darte indicaciones médicas. Dejé tu mensaje primero en la lista para cuando abra recepción. Si te sientes peor, acude a un servicio de urgencia.', n: ['Paciente con fiebre', 'Pregunta clínica: no se le dio indicación.', 'Llamar primero', 'urge']}
  ]},
  radio: {nombre: 'Centro Radiológico Ejemplo', q: [
    {p: '¿Cuánto sale una panorámica?', r: 'La radiografía panorámica vale $25.000. Trae la orden de tu dentista. Mañana quedan estas dos horas:', horas: 'Radiografía panorámica'},
    {p: '¿Cuándo entregan el resultado?', r: 'Las radiografías se envían por correo el mismo día.', n: ['Entrega de resultados', 'El asistente ya respondió.', 'Resuelta', '']},
    {p: '¿La ecografía necesita preparación?', r: 'Depende del tipo de ecografía. Dejé tu consulta para que recepción te mande la preparación exacta según tu orden.', n: ['Preparación de ecografía', 'Enviar indicaciones según la orden.', 'Por responder', 'pide']},
    {p: '¿Qué significa lo que dice mi informe?', r: 'No puedo interpretar exámenes, eso le corresponde a tu médico tratante. Si quieres, recepción te llama para resolver dudas sobre la entrega.', n: ['Duda sobre un informe', 'Pregunta clínica: no se interpretó.', 'Llamar primero', 'urge']}
  ]}
};
const msjs = $('msjs'), preguntas = $('preguntas'), informe = $('informe');
let tipo = 'dental', turno = 0;
const alFinal = () => msjs.scrollTo({top: msjs.scrollHeight, behavior: quieto ? 'auto' : 'smooth'});
const decir = (quien, texto) => {
  const p = document.createElement('p');
  p.className = 'm ' + quien; p.textContent = texto;
  msjs.append(p);
  if (!quieto) p.animate([{opacity: 0, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}], {duration: 320, easing: SALE});
  alFinal();
  return p;
};
const responder = async (texto, t) => {
  const p = document.createElement('p');
  p.className = 'm bot escribe'; p.setAttribute('aria-hidden', 'true');
  p.append(...[0, 1, 2].map(() => document.createElement('i')));
  msjs.append(p); alFinal();
  await espera(850);
  p.remove();
  if (t !== turno) return false;
  decir('bot', texto);
  return true;
};
const anotar = ([titulo, detalle, estado, clase]) => {
  $('vacio').hidden = true;
  const li = document.createElement('li');
  li.className = clase;
  [['b', titulo], ['i', estado], ['span', detalle]].forEach(([tag, txt]) => { const e = document.createElement(tag); e.textContent = txt; li.append(e); });
  clase === 'urge' ? informe.prepend(li) : informe.append(li);
  if (!quieto) li.animate([{clipPath: 'inset(0 100% 0 0)', background: 'rgba(255,209,102,.35)'}, {clipPath: 'inset(0)', background: 'rgba(255,209,102,0)'}], {duration: 900, easing: SALE});
};
const trabar = si => preguntas.querySelectorAll('button').forEach(b => { b.disabled = si || b.dataset.usada === '1'; });
const ofrecerHoras = motivo => {
  const caja = document.createElement('div');
  caja.className = 'horas';
  HORAS.forEach(h => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = h; b.setAttribute('aria-label', 'Pedir hora a las ' + h);
    b.addEventListener('click', async () => {
      caja.querySelectorAll('button').forEach(x => { x.disabled = true; });
      b.setAttribute('aria-pressed', 'true');
      const t = turno;
      trabar(true); msjs.focus({preventScroll: true});
      decir('pac', 'La de las ' + h + ', por favor');
      if (!await responder('Listo, dejé tu solicitud para mañana a las ' + h + '. Recepción te la confirma a primera hora.', t)) return;
      anotar([motivo, 'Mañana a las ' + h + '. Falta que recepción la confirme.', 'Por confirmar', 'pide']);
      trabar(false);
    });
    caja.append(b);
  });
  msjs.append(caja); alFinal();
};
const montar = nuevo => {
  tipo = nuevo; turno++;
  const g = GUION[tipo];
  document.querySelectorAll('.tipos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tipo === tipo));
  $('chatNombre').textContent = g.nombre;
  msjs.replaceChildren(); informe.replaceChildren(); $('vacio').hidden = false;
  const p = document.createElement('p');
  p.className = 'm bot';
  p.textContent = 'Hola, soy el asistente de ' + g.nombre + '. La recepción abre a las 9:00, pero puedo ayudarte ahora. ¿Qué necesitas?';
  msjs.append(p);
  preguntas.replaceChildren(...g.q.map(q => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = q.p;
    b.addEventListener('click', async () => {
      const t = turno;
      b.dataset.usada = '1'; trabar(true); msjs.focus({preventScroll: true});
      decir('pac', q.p);
      if (!await responder(q.r, t)) return;
      q.horas ? ofrecerHoras(q.horas) : anotar(q.n);
      trabar(false);
    });
    return b;
  }));
};
document.querySelectorAll('.tipos button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.tipo === tipo) return;
  montar(b.dataset.tipo);
  const u = new URL(location.href);
  u.searchParams.set('v', tipo);
  history.replaceState(null, '', u);
}));
const v = new URLSearchParams(location.search).get('v') || '';
montar(v.startsWith('radio') ? 'radio' : v.startsWith('medic') ? 'medico' : 'dental');

/* Video del box: solo se descarga al acercarse, y no con ahorro de datos ni movimiento reducido */
const toma = $('toma');
if (!quieto && !(navigator.connection && navigator.connection.saveData)) {
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return toma.pause();
    if (!toma.children.length) {
      ['webm', 'mp4'].forEach(x => { const s = document.createElement('source'); s.src = 'video/hero.' + x; s.type = 'video/' + x; toma.append(s); });
      toma.load();
    }
    toma.play().catch(() => {});
  }, {rootMargin: '200px'}).observe(toma);
}

/* Formulario: llega a conversemos@rednetspa.cl por FormSubmit, igual que en el resto del sitio */
const form = $('form'), err = $('fError');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const campos = [...form.querySelectorAll('input')], malos = campos.filter(i => !i.value.trim());
  campos.forEach(i => i.setAttribute('aria-invalid', malos.includes(i)));
  err.hidden = !malos.length;
  if (malos.length) { err.textContent = 'Falta completar: ' + malos.map(i => i.labels[0].textContent.replace(/^[TN]/, c => c.toLowerCase())).join(', ') + '.'; malos[0].focus(); return; }
  const btn = form.querySelector('button'), txt = btn.textContent;
  btn.disabled = true; btn.textContent = 'Enviando…';
  const datos = {...Object.fromEntries(new FormData(form)), tipo, _subject: 'Asistente para clínicas: nuevo contacto', _template: 'table', _captcha: 'false', 'Página': location.href};
  try {
    const r = await fetch('https://formsubmit.co/ajax/conversemos@rednetspa.cl', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(datos)});
    const d = await r.json();
    if (String(d.success) !== 'true') throw new Error('envio');
    btn.textContent = 'Enviado'; $('fOk').hidden = false;
  } catch {
    btn.disabled = false; btn.textContent = txt;
    err.textContent = 'No pudimos enviar tus datos. Escríbenos por WhatsApp al +56 9 4469 6070 o a conversemos@rednetspa.cl.'; err.hidden = false;
  }
});
})();
