/* Aurora pastel para el hero. Adaptado de "Aurora" (Ambient Canvas Backgrounds,
   Sean Free / Codrops 2018, https://github.com/codrops/AmbientCanvasBackgrounds).
   Cambios: dibuja dentro del hero sobre fondo claro, tonos pastel cálidos, menos rayos,
   se pausa fuera de pantalla y queda quieto con prefers-reduced-motion. */
(() => {
  const host = document.querySelector('[data-aurora]');
  if (!host || typeof SimplexNoise === 'undefined') return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { random, abs, round } = Math;
  const rand = n => n * random();
  const fadeInOut = (t, m) => { const h = .5 * m; return abs((t + h) % m - h) / h; };

  // Paleta: durazno, arena dorada y rosa empolvado (tonos de la marca, muy suaves)
  const tonos = [[22, 70, 78], [36, 62, 74], [8, 58, 81], [44, 58, 76], [340, 45, 83]];
  const N = innerWidth < 700 ? 110 : 220, P = 8;
  const a = document.createElement('canvas'), b = document.createElement('canvas');
  const ca = a.getContext('2d'), cb = b.getContext('2d');
  b.setAttribute('aria-hidden', 'true');
  host.appendChild(b);
  const simplex = new SimplexNoise();
  const props = new Float32Array(N * P);
  let W = 0, H = 0, cy = 0, tick = 0, raf = 0, visible = true;

  function resize() {
    const r = host.getBoundingClientRect();
    W = a.width = b.width = Math.max(1, round(r.width / 1.5));   // media resolución: va difuminado igual
    H = a.height = b.height = Math.max(1, round(r.height / 1.5));
    cy = H * .48;
  }
  function init(i) {
    const len = H * (.35 + rand(.45));
    const x = rand(W);
    const n = simplex.noise3D(x * .003, cy * .003, tick * .004) * H * .2;
    const y1 = cy + H * .18 + n, y2 = y1 - len;
    const sp = (.25 + rand(.5)) * (round(rand(1)) ? 1 : -1);
    const t = rand(tonos.length) | 0;
    props.set([x, y1, y2, 0, 50 + rand(90), 8 + rand(18), sp, t], i);
  }
  function frame() {
    tick++;
    ca.clearRect(0, 0, W, H);
    for (let i = 0; i < N * P; i += P) {
      let [x, y1, y2, life, ttl, w, sp, t] = props.subarray(i, i + P);
      const [h, s, l] = tonos[t];
      const al = fadeInOut(life, ttl) * .6;
      const g = ca.createLinearGradient(x, y1, x, y2);
      g.addColorStop(0, `hsla(${h},${s}%,${l}%,0)`);
      g.addColorStop(.5, `hsla(${h},${s}%,${l}%,${al})`);
      g.addColorStop(1, `hsla(${h},${s}%,${l}%,0)`);
      ca.strokeStyle = g; ca.lineWidth = w;
      ca.beginPath(); ca.moveTo(x, y1); ca.lineTo(x, y2); ca.stroke();
      const dy = simplex.noise3D(x * .003, 0, tick * .006) * .6;
      x += sp; life++;
      props[i] = x; props[i + 1] = y1 + dy; props[i + 2] = y2 + dy; props[i + 3] = life;
      if (x < 0 || x > W || life > ttl) init(i);
    }
    cb.clearRect(0, 0, W, H);
    cb.filter = 'blur(11px)';
    cb.drawImage(a, 0, 0);
    cb.filter = 'none';
  }
  function loop() { frame(); raf = visible ? requestAnimationFrame(loop) : 0; }

  resize();
  for (let i = 0; i < N * P; i += P) { init(i); props[i + 3] = rand(props[i + 4]); }
  if (reduce) { for (let k = 0; k < 40; k++) frame(); return; }   // una imagen quieta
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(host);
  let t0; addEventListener('resize', () => { clearTimeout(t0); t0 = setTimeout(resize, 150); });
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible && !raf) raf = requestAnimationFrame(loop); });
})();
