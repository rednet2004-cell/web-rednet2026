/* VS · motor común de las demos "Video / Motion (video-shotcraft)".
   Código propio de Rednet: imita el movimiento de cada shot del skill
   video-shotcraft (Apache-2.0) sin copiar su código.
   Uso en una demo:
     VS.shot({ variantes: [{ nombre:'blinds-slice', etiqueta:'Persiana', dur:4.4,
       html:'<div>…</div>', init:function(f){ return {…} }, render:function(t,c){…}, quieto:2.2 }] });
   - El cuadro es un lienzo virtual de 1280×720 (16:9) que se escala a la ventana.
   - render(t,c) recibe el segundo actual (0…dur) y lo que devolvió init.
   - Loop automático; botones pausa / repetir; con prefers-reduced-motion queda un cuadro fijo
     (el usuario puede darle play igual). */
(function(){
  var W=1280,H=720;
  var VS=window.VS={};
  /* ── utilidades de tiempo ── */
  VS.clamp=function(x,a,b){return Math.min(b===undefined?1:b,Math.max(a||0,x))};
  VS.lerp=function(a,b,t){return a+(b-a)*t};
  VS.prog=function(t,a,b){return VS.clamp((t-a)/(b-a))};            // 0→1 entre a y b
  VS.ease={
    lin:function(t){return t},
    inQ:function(t){return t*t}, outQ:function(t){return 1-(1-t)*(1-t)},
    inC:function(t){return t*t*t}, outC:function(t){return 1-Math.pow(1-t,3)},
    inOutC:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},
    outQuint:function(t){return 1-Math.pow(1-t,5)},
    outExpo:function(t){return t>=1?1:1-Math.pow(2,-10*t)},
    inExpo:function(t){return t<=0?0:Math.pow(2,10*t-10)},
    inOutExpo:function(t){return t<=0?0:t>=1?1:t<.5?Math.pow(2,20*t-10)/2:(2-Math.pow(2,-20*t+10))/2},
    outBack:function(t,s){s=s||1.70158;return 1+(s+1)*Math.pow(t-1,3)+s*Math.pow(t-1,2)},
    inOutSine:function(t){return -(Math.cos(Math.PI*t)-1)/2}
  };
  /* resorte amortiguado normalizado (0→1 con sobrepaso), t en segundos */
  VS.spring=function(t,k,z){if(t<=0)return 0;k=k||170;z=z||.55;var w=Math.sqrt(k),wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))};
  VS.fade=function(t,d,a){a=a||.3;return VS.clamp(Math.min(t/a,(d-t)/a))}; // fundido de entrada/salida para el loop
  /* fotogramas clave: VS.kf(t,[[0,{x:0}],[1,{x:100}]],VS.ease.inOutC) → {x:…} interpolado tramo a tramo */
  VS.kf=function(t,K,e){e=e||VS.ease.inOutC;if(t<=K[0][0])return Object.assign({},K[0][1]);
    for(var i=1;i<K.length;i++){if(t<=K[i][0]){var a=K[i-1],b=K[i],p=e((t-a[0])/(b[0]-a[0])),o={};for(var k in b[1])o[k]=VS.lerp(a[1][k]!=null?a[1][k]:b[1][k],b[1][k],p);return o}}
    return Object.assign({},K[K.length-1][1])};
  /* texto que se escribe: VS.typed('hola',t,t0,cps) */
  VS.typed=function(s,t,t0,cps){var n=Math.max(0,Math.floor((t-t0)*(cps||22)));return s.slice(0,n)};
  /* cursor de flecha y posicionamiento rápido */
  VS.cur=function(id,col){return '<svg class="vs-cur" id="'+id+'" viewBox="0 0 24 24"><path d="M3 2l7 19 2.5-7.5L20 11z" fill="'+(col||'#fff')+'" stroke="#17161a" stroke-width="1.6"/></svg>'};
  VS.at=function(el,x,y,s){el.style.transform='translate('+x+'px,'+y+'px) scale('+(s==null?1:s)+')'};
  VS.rnd=function(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}; // pseudoaleatorio estable
  VS.$=function(s,r){return (r||document).querySelector(s)};
  VS.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* ── contenido de muestra neutro ── */
  var TEMAS={
    claro:{bg:'#f6f4f0',ink:'#17161a',dim:'#8b867e',card:'#ffffff',line:'#e6e1d8',acc:'#ff5a3c'},
    oscuro:{bg:'#15151b',ink:'#f2f0ec',dim:'#8d8a95',card:'#1f1f27',line:'#2c2c36',acc:'#7c8cff'},
    arena:{bg:'#efe6d6',ink:'#2a2118',dim:'#8a7a63',card:'#fbf6ec',line:'#dccfb8',acc:'#c2552b'},
    noche:{bg:'#0d1424',ink:'#e8eefc',dim:'#7f8aa6',card:'#152039',line:'#22304f',acc:'#38d6c4'}
  };
  VS.tema=function(n){return TEMAS[n]||TEMAS.claro};
  /* Ventana de app genérica. o: {tema, titulo, h, tipo:'panel'|'lista'|'grafico', acc} */
  VS.ui=function(o){
    o=o||{};var c=VS.tema(o.tema),acc=o.acc||c.acc,tipo=o.tipo||'panel',i,h='';
    var st='--bg:'+c.bg+';--ink:'+c.ink+';--dim:'+c.dim+';--card:'+c.card+';--line:'+c.line+';--acc:'+acc;
    h+='<div class="ui" style="'+st+'"><div class="ui-top"><i></i><i></i><i></i><span>'+(o.titulo||'app.ejemplo')+'</span></div><div class="ui-body"><aside class="ui-side"><b></b>';
    for(i=0;i<6;i++)h+='<span style="width:'+(50+VS.rnd(i+3)*40|0)+'%"'+(i===1?' class="on"':'')+'></span>';
    h+='</aside><section class="ui-main"><h3>'+(o.h||'Resumen del mes')+'</h3>';
    if(tipo==='panel'||tipo==='grafico'){
      h+='<div class="ui-kpis">';
      var k=o.kpis||[['Visitas','12.480'],['Pedidos','318'],['Conversión','2,6 %']];
      for(i=0;i<k.length;i++)h+='<div><small>'+k[i][0]+'</small><b>'+k[i][1]+'</b></div>';
      h+='</div><div class="ui-chart">';
      for(i=0;i<14;i++)h+='<i style="height:'+(25+VS.rnd(i+(o.semilla||1))*70|0)+'%"></i>';
      h+='</div>';
    }
    if(tipo==='panel'||tipo==='lista'){
      h+='<div class="ui-rows">';
      for(i=0;i<(tipo==='lista'?6:3);i++)h+='<div><em></em><span style="width:'+(40+VS.rnd(i+7)*35|0)+'%"></span><small></small></div>';
      h+='</div>';
    }
    return h+'</section></div></div>';
  };

  /* ── escenario ── */
  var css='.vs-stage{position:fixed;inset:0;display:grid;place-items:center;background:#0e0d0c;overflow:hidden}'
  +'.vs-frame{position:absolute;left:50%;top:50%;width:'+W+'px;height:'+H+'px;overflow:hidden;border-radius:10px;box-shadow:0 30px 90px rgba(0,0,0,.5);transform-origin:0 0;background:#000;contain:strict}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);

  VS.shot=function(cfg){
    var vars=cfg.variantes, cur=0, ctx=null, t0=0, tp=0, playing=true, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    var stage=document.createElement('div');stage.className='vs-stage';
    var frame=document.createElement('div');frame.className='vs-frame';frame.setAttribute('role','img');
    stage.appendChild(frame);document.body.insertBefore(stage,document.body.firstChild);
    var ctl=document.createElement('div');ctl.className='vs-ctl';
    var vh='';if(vars.length>1){vh='<div class="vs-var" role="group" aria-label="Variante">';vars.forEach(function(v,i){vh+='<button data-i="'+i+'" aria-pressed="'+(i===0)+'">'+v.etiqueta+'</button>'});vh+='</div>'}
    ctl.innerHTML=vh+'<div class="vs-row"><span class="vs-shot" title="Nombre del shot en video-shotcraft"></span><button class="vs-play" aria-label="Pausar">❚❚</button><button class="vs-rep" aria-label="Repetir desde el inicio">↺</button></div><div class="vs-prog" aria-hidden="true"><i></i></div>';
    document.body.appendChild(ctl);
    var bPlay=VS.$('.vs-play',ctl),bar=VS.$('.vs-prog i',ctl),lab=VS.$('.vs-shot',ctl);
    if(reduced){var n=document.createElement('p');n.className='vs-rm';n.textContent='Movimiento reducido activo: ves un cuadro fijo. Pulsa ▶ para reproducir.';document.body.appendChild(n)}
    function fit(){var pad=window.innerWidth<600?12:40,top=vars.length>1?120:84,bot=74,sc=Math.min((window.innerWidth-pad*2)/W,(window.innerHeight-top-bot)/H);sc=Math.max(sc,.1);
      var x=(window.innerWidth-W*sc)/2,y=top+((window.innerHeight-top-bot)-H*sc)/2;frame.style.transform='translate('+(x-window.innerWidth/2)+'px,'+(y-window.innerHeight/2)+'px) scale('+sc+')'}
    window.addEventListener('resize',fit);fit();
    function load(i){cur=i;var v=vars[i];frame.innerHTML=v.html;frame.setAttribute('aria-label','Demo del shot '+v.nombre);ctx=v.init?v.init(frame):{};lab.textContent=v.nombre;
      VS.$$('.vs-var button',ctl).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.i==i)});
      tp=0;t0=performance.now();
      if(!playing){var q=v.quieto!=null?v.quieto:v.dur*.55;v.render(q,ctx);bar.style.width=(q/v.dur*100)+'%'}}
    function setPlay(p){playing=p;bPlay.textContent=p?'❚❚':'▶';bPlay.setAttribute('aria-label',p?'Pausar':'Reproducir');if(p)t0=performance.now()-tp*1000}
    bPlay.onclick=function(){setPlay(!playing)};
    VS.$('.vs-rep',ctl).onclick=function(){tp=0;t0=performance.now();if(!playing){setPlay(true)}};
    ctl.addEventListener('click',function(e){var b=e.target.closest('.vs-var button');if(b)load(+b.dataset.i)});
    if(reduced)playing=false;
    load(0);setPlay(playing);
    function loop(now){var v=vars[cur];if(playing){tp=((now-t0)/1000)%v.dur;v.render(tp,ctx);bar.style.width=(tp/v.dur*100)+'%'}requestAnimationFrame(loop)}
    requestAnimationFrame(loop);
    VS.render=function(t){var v=vars[cur];setPlay(false);tp=t;v.render(t,ctx);bar.style.width=(t/v.dur*100)+'%'}; // para capturas
  };
})();
