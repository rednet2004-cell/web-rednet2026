/* Swirl hero — adaptado de AmbientCanvasBackgrounds (Codrops/Sean Free, con
   SimplexNoise de Jonas Wagner) para el hero de Web Guardian.
   Cambios vs demo original (js/swirl.js):
   - Canvas absoluto dentro del hero (el original era fixed fullscreen).
   - Paleta rojiza de marca (hues 5-37) y fondo igual al bg del sitio.
   - Pausa cuando el hero sale del viewport + respeta reduced-motion. */
(function () {
  "use strict";

  var particleCount = 600;
  var particlePropCount = 9;
  var particlePropsLength = particleCount * particlePropCount;
  var rangeY = 100;
  var baseTTL = 50;
  var rangeTTL = 150;
  var baseSpeed = 0.1;
  var rangeSpeed = 2;
  var baseRadius = 1;
  var rangeRadius = 4;
  var baseHue = 5;
  var rangeHue = 32;
  var noiseSteps = 8;
  var xOff = 0.00125;
  var yOff = 0.00125;
  var zOff = 0.0005;
  var backgroundColor = "hsla(240,60%,4%,1)";

  var PI = Math.PI, cos = Math.cos, sin = Math.sin, abs = Math.abs;
  var TAU = 2 * PI;
  function rand(n) { return n * Math.random(); }
  function randRange(n) { return n - rand(2 * n); }
  function lerp(n1, n2, speed) { return (1 - speed) * n1 + speed * n2; }
  function fadeInOut(t, m) {
    var hm = 0.5 * m;
    return abs((t + hm) % m - hm) / hm;
  }

  var container, canvas, ctx, center, tick, simplex, particleProps, running = true;

  function initParticle(i) {
    particleProps.set([
      rand(canvas.a.width),
      center[1] + randRange(rangeY),
      0, 0, 0,
      baseTTL + rand(rangeTTL),
      baseSpeed + rand(rangeSpeed),
      baseRadius + rand(rangeRadius),
      baseHue + rand(rangeHue)
    ], i);
  }

  function initParticles() {
    tick = 0;
    simplex = new SimplexNoise();
    particleProps = new Float32Array(particlePropsLength);
    for (var i = 0; i < particlePropsLength; i += particlePropCount) initParticle(i);
  }

  function drawParticle(x, y, x2, y2, life, ttl, radius, hue) {
    ctx.a.save();
    ctx.a.lineCap = "round";
    ctx.a.lineWidth = radius;
    ctx.a.strokeStyle = "hsla(" + hue + ",100%,60%," + fadeInOut(life, ttl) + ")";
    ctx.a.beginPath();
    ctx.a.moveTo(x, y);
    ctx.a.lineTo(x2, y2);
    ctx.a.stroke();
    ctx.a.closePath();
    ctx.a.restore();
  }

  function updateParticle(i) {
    var i2 = 1 + i, i3 = 2 + i, i4 = 3 + i, i5 = 4 + i, i6 = 5 + i, i7 = 6 + i, i8 = 7 + i, i9 = 8 + i;
    var x = particleProps[i], y = particleProps[i2];
    var n = simplex.noise3D(x * xOff, y * yOff, tick * zOff) * noiseSteps * TAU;
    var vx = lerp(particleProps[i3], cos(n), 0.5);
    var vy = lerp(particleProps[i4], sin(n), 0.5);
    var life = particleProps[i5], ttl = particleProps[i6], speed = particleProps[i7];
    var x2 = x + vx * speed, y2 = y + vy * speed;

    drawParticle(x, y, x2, y2, life, ttl, particleProps[i8], particleProps[i9]);
    life++;
    particleProps[i] = x2; particleProps[i2] = y2;
    particleProps[i3] = vx; particleProps[i4] = vy; particleProps[i5] = life;

    if (x2 > canvas.a.width || x2 < 0 || y2 > canvas.a.height || y2 < 0 || life > ttl) initParticle(i);
  }

  function createCanvas() {
    container = document.querySelector("[data-swirl]");
    if (!container) return false;
    canvas = {
      a: document.createElement("canvas"),
      b: document.createElement("canvas")
    };
    canvas.b.className = "hero-swirl-canvas";
    canvas.b.setAttribute("aria-hidden", "true");
    container.insertBefore(canvas.b, container.firstChild);
    ctx = { a: canvas.a.getContext("2d"), b: canvas.b.getContext("2d") };
    center = [];
    return true;
  }

  function size() {
    var w = container.clientWidth || window.innerWidth;
    var h = container.clientHeight || window.innerHeight;
    canvas.a.width = w; canvas.a.height = h;
    try { ctx.a.drawImage(canvas.b, 0, 0); } catch (_) {}
    canvas.b.width = w; canvas.b.height = h;
    try { ctx.b.drawImage(canvas.a, 0, 0); } catch (_) {}
    center[0] = 0.5 * w; center[1] = 0.5 * h;
  }

  function renderGlow() {
    try {
      ctx.b.save();
      ctx.b.filter = "blur(8px) brightness(200%)";
      ctx.b.globalCompositeOperation = "lighter";
      ctx.b.drawImage(canvas.a, 0, 0);
      ctx.b.restore();
      ctx.b.save();
      ctx.b.filter = "blur(4px) brightness(200%)";
      ctx.b.globalCompositeOperation = "lighter";
      ctx.b.drawImage(canvas.a, 0, 0);
      ctx.b.restore();
    } catch (_) {
      ctx.b.save();
      ctx.b.globalCompositeOperation = "lighter";
      ctx.b.drawImage(canvas.a, 0, 0);
      ctx.b.restore();
    }
  }

  function draw() {
    window.requestAnimationFrame(draw);
    if (!running) return;
    tick++;
    ctx.a.clearRect(0, 0, canvas.a.width, canvas.a.height);
    ctx.b.fillStyle = backgroundColor;
    ctx.b.fillRect(0, 0, canvas.a.width, canvas.a.height);
    for (var i = 0; i < particlePropsLength; i += particlePropCount) updateParticle(i);
    renderGlow();
    ctx.b.save();
    ctx.b.globalCompositeOperation = "lighter";
    ctx.b.drawImage(canvas.a, 0, 0);
    ctx.b.restore();
  }

  function watchVisibility() {
    if (!("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entries) {
      running = entries[0].isIntersecting;
    }, { threshold: 0 }).observe(container);
  }

  function boot() {
    try {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (typeof SimplexNoise === "undefined") return;
      if (!createCanvas()) return;
      size();
      initParticles();
      watchVisibility();
      window.addEventListener("resize", size);
      draw();
    } catch (e) {
      if (window.console) console.warn("[swirl]", e);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
