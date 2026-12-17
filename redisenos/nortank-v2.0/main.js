(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = document.querySelector('.top');
  const hero = document.querySelector('.hero');

  // Header: transparente sobre el hero, sólido al bajar
  const solid = () => top.classList.toggle('solid', scrollY > hero.offsetHeight - 120);
  solid(); addEventListener('scroll', solid, { passive: true });

  // Menú móvil
  const btn = document.querySelector('.menu'), mnav = document.getElementById('mnav');
  const setMenu = (open) => {
    btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mnav.hidden = !open; top.classList.toggle('open', open);
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mnav.hidden) { setMenu(false); btn.focus(); } });

  // Video del hero: sin autoplay si el usuario pide menos movimiento
  const v = document.querySelector('.hero-v');
  if (reduce) { v.removeAttribute('autoplay'); v.pause(); }

  // Servicios: la foto del escenario cambia según el servicio en foco
  const stage = [...document.querySelectorAll('.sv-stage img')];
  const count = document.querySelector('.sv-count b');
  const items = [...document.querySelectorAll('.sv-i')];
  const show = (k) => {
    stage.forEach((im) => im.classList.toggle('on', im.dataset.k === k));
    items.forEach((it) => it.classList.toggle('on', it.dataset.k === k));
    count.textContent = +k + 1;
  };
  show('0');
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && show(e.target.dataset.k)),
    { rootMargin: '-45% 0px -45% 0px' });
  items.forEach((it) => io.observe(it));

  // Formulario → WhatsApp
  const f = document.getElementById('f'), err = f.querySelector('.err');
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = [...f.querySelectorAll('[required]')].filter((el) => !el.checkValidity());
    f.querySelectorAll('input,textarea').forEach((el) => el.removeAttribute('aria-invalid'));
    if (bad.length) {
      bad.forEach((el) => el.setAttribute('aria-invalid', 'true'));
      err.textContent = bad.some((el) => el.type === 'email' && el.value)
        ? 'Revisa el correo: debe tener el formato nombre@empresa.cl.'
        : 'Completa nombre, correo y mensaje para enviar.';
      err.hidden = false; bad[0].focus(); return;
    }
    err.hidden = true;
    const d = new FormData(f);
    const t = `Hola Nortank, soy ${d.get('n')} (${d.get('e')}).${d.get('a') ? '\nEmpresa/faena: ' + d.get('a') : ''}\n${d.get('m')}`;
    window.open('https://wa.me/56944900097?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });

  if (reduce || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  // Momento principal: el titular sube línea a línea sobre el video
  gsap.from('.hero-h .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.15 });
  gsap.from('.hero-side, .lines', { opacity: 0, y: 24, duration: 1, ease: 'expo.out', delay: 0.6, stagger: 0.1 });

  // Parallax suave del video al salir del hero
  gsap.to('.hero-v', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

  // Frase de empresa: revelado con máscara
  gsap.fromTo('.big', { clipPath: 'inset(0 0 100% 0)', y: 30 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.big', start: 'top 82%' } });
  gsap.fromTo('.emp-f img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.emp-f', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Tabla SEC: filas entran en secuencia
  gsap.from('.tr tbody tr', { opacity: 0, x: -16, duration: .7, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.tr', start: 'top 78%' } });

  // Franja de fotos: se abre de los bordes
  gsap.fromTo('.strip img', { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.strip', start: 'top 85%' } });
})();
