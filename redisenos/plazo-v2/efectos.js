/* Efectos tomados del catálogo Rednet (efectos/). Adaptados, sin librerías extra.
   1) gsap-texto-pintado  2) borde-luz (spotlight en bordes)  3) codrops-ambient · Aurora (adaptada: partículas propias, hue rojo/ámbar; idea de Sean Free, Codrops) */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// 2) Spotlight: un solo listener, cada tarjeta calcula el mouse relativo a sí misma
const spots=[...document.querySelectorAll('[data-spot]')];
if(!reduce&&matchMedia('(hover:hover)').matches){
  addEventListener('pointermove',e=>spots.forEach(c=>{const r=c.getBoundingClientRect();
    const near=e.clientX>r.left-160&&e.clientX<r.right+160&&e.clientY>r.top-160&&e.clientY<r.bottom+160;
    c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px');c.style.setProperty('--o',near?1:0)}),{passive:true});
}
// 1) Texto pintado: palabra a palabra con el scroll (sin pin, la sección sigue fluyendo)
const t=document.querySelector('[data-pinta]');
if(t){
  const html=t.innerHTML.replace(/<br\s*\/?>/g,' <br> ');
  t.innerHTML=html.split(/\s+/).map(w=>w==='<br>'?w:'<span class="w">'+w+'</span>').join(' ');
  const ws=[...t.querySelectorAll('.w')];
  if(reduce||!window.gsap){ws.forEach(w=>w.classList.add('on'))}
  else{
    window.addEventListener('load',()=>{
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.create({trigger:t,start:'top 82%',end:'bottom 45%',scrub:.4,onUpdate:s=>{const n=Math.round(s.progress*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n))}});
    });
  }
}
// 3) Aurora del cierre: haces verticales suaves con ruido de senos, hue rojo→ámbar
const cv=document.getElementById('aurora');
if(cv){
  const ctx=cv.getContext('2d');let W,H,rays=[],raf,vis=true;
  const R=(a,b)=>a+Math.random()*(b-a);
  function size(){const d=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
    rays=Array.from({length:W<700?90:200},()=>({x:R(0,W),len:R(140,360),w:R(8,26),hue:R(2,32),ph:R(0,6.28),sp:R(.0004,.0012),a:R(.05,.16)}))}
  function frame(ms){
    ctx.globalCompositeOperation='source-over';ctx.fillStyle='#0B141D';ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation='lighter';
    for(const r of rays){
      const y=H*.72+Math.sin(r.x*.004+ms*r.sp*3+r.ph)*60,x=r.x+Math.sin(ms*r.sp+r.ph)*40;
      const g=ctx.createLinearGradient(0,y,0,y-r.len);
      g.addColorStop(0,`hsla(${r.hue},85%,58%,0)`);g.addColorStop(.5,`hsla(${r.hue},85%,58%,${r.a*(.6+.4*Math.sin(ms*r.sp*5+r.ph))})`);g.addColorStop(1,`hsla(${r.hue},85%,58%,0)`);
      ctx.fillStyle=g;ctx.fillRect(x,y-r.len,r.w,r.len);
    }
    if(!reduce&&vis)raf=requestAnimationFrame(frame);
  }
  size();addEventListener('resize',()=>{size();if(reduce)frame(0)});
  if(reduce)frame(0);
  else new IntersectionObserver(([e])=>{vis=e.isIntersecting;cancelAnimationFrame(raf);if(vis)raf=requestAnimationFrame(frame)}).observe(cv);
}
})();
