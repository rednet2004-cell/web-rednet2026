(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clp=n=>'$'+Math.round(n).toLocaleString('es-CL');

// Cabecera
const cab=$('.cab');
addEventListener('scroll',()=>cab.classList.toggle('es-scroll',scrollY>8),{passive:true});

// Calculadora
const v=$('#ventas'),d=$('#dias');
function calc(){
  const s=+v.value,dd=+d.value;
  $('#ventasO').textContent=clp(s);
  $('#diasO').textContent=dd+' días';
  $('#porCobrar').textContent=clp(s*dd/30);
  const ex=s*Math.max(0,dd-30)/30;
  $('#exceso').innerHTML=dd>30
    ?'<strong>'+clp(ex)+'</strong> de esa plata está ahí solo porque te pagan después de los 30 días.'
    :'Te pagan dentro del plazo legal. Plazo te ayuda a que siga así cuando sumes clientes.';
  $('#liberan').textContent=clp(s*10/30);
  const tot=dd/30; $('#barraLegal').style.width=(Math.min(1,30/dd)*100)+'%';
  $('#barraExceso').style.width=(dd>30?(1-30/dd)*100:0)+'%';
  [v,d].forEach(el=>el.style.setProperty('--p',((el.value-el.min)/(el.max-el.min)*100)+'%'));
}
[v,d].forEach(el=>el.addEventListener('input',calc));calc();

// Formulario de cierre (maqueta)
$('#formProbar').addEventListener('submit',e=>{e.preventDefault();$('#okProbar').hidden=false});

if(reduce||!window.gsap){return}
document.documentElement.classList.add('js');
gsap.registerPlugin(ScrollTrigger);

// Hero: entrada y línea de tiempo de la factura
const tl=gsap.timeline({defaults:{ease:'power3.out'}});
tl.from('.hero h1',{y:40,opacity:0,duration:.9})
  .from('.hero__bajada,.hero__acciones,.nota',{y:24,opacity:0,duration:.7,stagger:.1},'-=.5')
  .from('.foto-hero',{clipPath:'inset(0 0 100% 0)',duration:1,ease:'power4.inOut'},0.1)
  .from('.factura',{y:60,opacity:0,rotate:2,duration:.9},'-=.5')
  .from('.linea li',{x:-14,opacity:0,duration:.45,stagger:.28},'-=.3')
  .from('.timbre',{scale:2.4,opacity:0,rotate:-24,duration:.35,ease:'power4.in'},'+=.05');

// Revelados
$$('.titulo-xl,.titulo-l,.cifra,.b,.plan,.faq__lista details,.paso,.video__marco,.calc__panel').forEach(el=>el.setAttribute('data-rev',''));
ScrollTrigger.batch('[data-rev]',{start:'top 88%',once:true,onEnter:els=>gsap.to(els,{opacity:1,y:0,duration:.8,stagger:.09,ease:'power3.out'})});

// Cifras que cuentan
$$('.cifra__n').forEach(el=>{
  const n=+el.dataset.n;if(n===1)return;
  const suf=el.dataset.suf||'';const o={v:0};
  ScrollTrigger.create({trigger:el,start:'top 85%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.4,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)+suf})});
});

// Riel de pasos
const riel=$('[data-riel]');
if(riel&&matchMedia('(min-width:961px)').matches){
  gsap.to(riel,{scaleY:1,ease:'none',scrollTrigger:{trigger:'.pasos__lista',start:'top 55%',end:'bottom 70%',scrub:true}});
}
})();
