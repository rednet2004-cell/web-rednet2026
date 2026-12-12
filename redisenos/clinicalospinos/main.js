(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cab = document.querySelector('.cabecera');

  // Cabecera: esconde la barra de aviso al bajar
  let ultimo = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    cab.classList.toggle('is-bajando', y > 120 && y > ultimo);
    ultimo = y;
  }, { passive: true });

  // Menú móvil
  const ham = document.querySelector('.hamburguesa');
  const menu = document.getElementById('menu-movil');
  const cerrar = () => {
    ham.setAttribute('aria-expanded', 'false');
    ham.setAttribute('aria-label', 'Abrir menú');
    menu.classList.remove('is-visible');
    setTimeout(() => { menu.hidden = true; }, reduce ? 0 : 300);
    document.body.style.overflow = '';
  };
  ham.addEventListener('click', () => {
    if (ham.getAttribute('aria-expanded') === 'true') return cerrar();
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-visible'));
    ham.setAttribute('aria-expanded', 'true');
    ham.setAttribute('aria-label', 'Cerrar menú');
    document.body.style.overflow = 'hidden';
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) cerrar(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { cerrar(); ham.focus(); } });

  // Acordeón horizontal de servicios
  const paneles = [...document.querySelectorAll('[data-acordeon] .panel')];
  const abrir = p => paneles.forEach(x => {
    const on = x === p;
    x.classList.toggle('is-abierto', on);
    x.querySelector('.panel__gatillo').setAttribute('aria-expanded', on);
  });
  const escritorio = window.matchMedia('(min-width: 861px) and (hover: hover)');
  paneles.forEach(p => {
    const g = p.querySelector('.panel__gatillo');
    g.addEventListener('click', () => abrir(p));
    g.addEventListener('focus', () => abrir(p));
    p.addEventListener('mouseenter', () => { if (escritorio.matches) abrir(p); });
  });

  // Formulario: arma el mensaje y abre WhatsApp
  const form = document.querySelector('[data-form]');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const nombre = (d.get('nombre') || '').trim();
    const tel = (d.get('telefono') || '').trim();
    const err = form.querySelector('.formulario__error');
    form.nombre.setAttribute('aria-invalid', !nombre);
    form.telefono.setAttribute('aria-invalid', !tel);
    if (!nombre || !tel) { err.hidden = false; (!nombre ? form.nombre : form.telefono).focus(); return; }
    err.hidden = true;
    const txt = `Hola, soy ${nombre} (${tel}). Me interesa: ${d.get('tratamiento')}. Sede: ${d.get('sede')}.` + (d.get('mensaje') ? ` ${d.get('mensaje').trim()}` : '');
    window.open('https://wa.me/56953493329?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });

  // Manifiesto: separa en palabras para el revelado con scroll
  const scrub = document.querySelector('[data-scrub]');
  if (scrub && !reduce) {
    const nodos = [...scrub.childNodes];
    scrub.textContent = '';
    nodos.forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) scrub.append(t);
          else { const s = document.createElement('span'); s.className = 'palabra'; s.textContent = t; scrub.append(s); }
        });
      } else { n.classList.add('palabra'); scrub.append(n); }
    });
  }

  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const ease = 'power3.out';

  // Hero: entrada
  const tl = gsap.timeline({ defaults: { ease, duration: 1.1 } });
  tl.from('.hero .ceja, .hero__titulo, .hero__bajada, .hero__acciones', { y: 40, opacity: 0, stagger: .1 })
    .from('.arco', { y: 60, opacity: 0, duration: 1.4 }, .15)
    .from('.arco__nucleo img', { scale: 1.18, duration: 1.8, ease: 'power2.out' }, .15)
    .from('.ficha', { y: 20, opacity: 0 }, .7);

  // Hero: la imagen se desplaza suave al bajar
  gsap.to('.arco__nucleo img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Manifiesto: opacidad palabra por palabra
  const palabras = gsap.utils.toArray('.manifiesto .palabra');
  if (palabras.length) {
    gsap.to(palabras, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '.manifiesto', start: 'top 75%', end: 'bottom 55%', scrub: .6 } });
  }

})();
