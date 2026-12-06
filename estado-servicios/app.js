(function(){
var ETQ={ok:'Operativo',yellow:'Con problemas',red:'Caído'};
var $=function(i){return document.getElementById(i)};
var NS='http://www.w3.org/2000/svg';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fh(iso){var d=new Date(iso);return isNaN(d)?'':d.toLocaleString('es-CL',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}
function ter(e){
  if(e.estado==='ok')return '<span class="ter">—</span>';
  if(!e.ter)return '<span class="ter">Por definir<small><br>Estamos diagnosticando.</small></span>';
  var t=new Date(e.ter),m=Math.round((t-Date.now())/60000);
  if(isNaN(t))return '<span class="ter">'+esc(e.ter)+'</span>';
  var r=m>0?'en ~'+(m>=60?Math.floor(m/60)+' h '+(m%60?m%60+' min':''):m+' min'):'Demorando más de lo previsto';
  return '<span class="ter">'+fh(e.ter)+'<small><br>'+r+'</small></span>';
}
function peor(l){return l.some(function(e){return e.estado==='red'})?'red':l.some(function(e){return e.estado==='yellow'})?'yellow':'ok'}
function rack(r,eq){
  var U=r.unidades,uh=34,top=18,w=360,h=top*2+U*uh;
  var s='<svg viewBox="0 0 '+w+' '+h+'" role="group" aria-label="'+esc(r.nombre)+'"><rect x="2" y="2" width="'+(w-4)+'" height="'+(h-4)+'" rx="10" class="rail"/>';
  for(var i=0;i<U;i++){s+='<rect class="slot" x="24" y="'+(top+i*uh+2)+'" width="'+(w-48)+'" height="'+(uh-4)+'" rx="3"/><text class="rs" x="10" y="'+(top+i*uh+uh/2+3)+'" text-anchor="middle">'+(i+1)+'</text>'}
  eq.forEach(function(e){
    var y=top+(e.u-1)*uh+2,hh=e.alto*uh-4;
    s+='<g class="srv '+e.estado+'" tabindex="0" role="button" data-id="'+esc(e.id)+'" aria-label="'+esc(e.nombre+', '+ETQ[e.estado])+'">';
    s+='<rect class="chasis" x="24" y="'+y+'" width="'+(w-48)+'" height="'+hh+'" rx="4"/>';
    for(var v=0;v<Math.min(e.alto,3);v++){for(var k=0;k<14;k++){s+='<rect x="'+(168+k*8)+'" y="'+(y+10+v*uh)+'" width="3" height="'+(uh-24)+'" rx="1" fill="#171514"/>'}}
    s+='<text class="rt" x="36" y="'+(y+18)+'">'+esc(e.nombre)+'</text>'+(e.alto>1?'<text class="rs" x="36" y="'+(y+31)+'">'+esc(e.rol.length>26?e.rol.slice(0,25)+'…':e.rol)+'</text>':'');
    s+='<circle class="led '+e.estado+'" cx="'+(w-40)+'" cy="'+(y+14)+'" r="4.5"/><circle class="led ok" cx="'+(w-54)+'" cy="'+(y+14)+'" r="3" opacity=".5" style="animation:none"/>';
    s+='</g>';
  });
  return s+'</svg>';
}
function pintar(d){d.equipos=d.equipos.filter(function(e){return !e.oculto});DATA=d;
  var eq=d.equipos,g=peor(eq),n={ok:0,yellow:0,red:0};eq.forEach(function(e){n[e.estado]++});
  var T={ok:['Todo funciona con normalidad','Todos nuestros servidores están operativos.'],yellow:['Algunos servicios van más lentos','Estamos trabajando en ello. Abajo ves qué ocurre y cuánto estimamos demorar.'],red:['Hay un servicio caído','Ya estamos trabajando en la reparación. No hace falta escribirnos: abajo ves el detalle y el tiempo estimado (TER).']}[g];
  $('titulo').innerHTML='<i class="d '+g+'"></i>'+T[0];$('resumen').textContent=T[1]+(g!=='ok'?'  ('+n.red+' caído'+(n.red==1?'':'s')+', '+n.yellow+' con problemas)':'');
  $('actualizado').textContent='Actualizado '+fh(d.actualizado);
  $('aviso').hidden=!d.aviso;$('aviso').textContent=d.aviso||'';$('demo').hidden=!d.demo;
  $('racks').innerHTML=d.racks.map(function(r){return '<div class="rack"><h3>'+esc(r.nombre)+'</h3>'+rack(r,eq.filter(function(e){return e.rack===r.id}))+'</div>'}).join('');
  var orden={red:0,yellow:1,ok:2};
  $('filas').innerHTML=eq.slice().sort(function(a,b){return orden[a.estado]-orden[b.estado]}).map(function(e){
    return '<div class="fila" role="row" id="f-'+esc(e.id)+'"><span role="cell"><b>'+esc(e.nombre)+'</b><small>'+esc(e.rol)+'</small></span>'+
    '<span role="cell"><span class="pill '+e.estado+'"><i class="d '+e.estado+'"></i>'+ETQ[e.estado]+'</span>'+(e.desde&&e.estado!=='ok'?'<small>Desde '+fh(e.desde)+'</small>':'')+'</span>'+
    '<span role="cell">'+esc(e.detalle)+'</span><span role="cell">'+ter(e)+'</span></div>'}).join('');
}
function sel(id){var f=$('f-'+id);if(!f)return;[].forEach.call(document.querySelectorAll('.fila.sel'),function(x){x.classList.remove('sel')});f.classList.add('sel');f.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})}
document.addEventListener('click',function(ev){var g=ev.target.closest&&ev.target.closest('.srv');if(g)sel(g.dataset.id)});
document.addEventListener('keydown',function(ev){if((ev.key==='Enter'||ev.key===' ')&&ev.target.classList&&ev.target.classList.contains('srv')){ev.preventDefault();sel(ev.target.dataset.id)}});
function cargar(){
  var loc=null;try{if(/[?&]demo=local/.test(location.search))loc=JSON.parse(localStorage.getItem('rednet-estado-borrador'))}catch(e){}
  if(loc){pintar(loc);return}
  fetch('estado.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(pintar).catch(function(){$('titulo').textContent='No pudimos cargar el estado';$('resumen').textContent='Intenta de nuevo en un minuto o escríbenos por WhatsApp.'});
}

var DATA=null;
function dohA(n,t){return fetch('https://cloudflare-dns.com/dns-query?name='+encodeURIComponent(n)+'&type='+t,{headers:{accept:'application/dns-json'}}).then(function(r){return r.json()}).then(function(j){return j.Answer||[]})}
function limpiar(v){v=v.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[\/?#]/)[0];return /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(v)?v:''}
function resolver(dom,tipo){
  if(tipo==='correo')return dohA(dom,'MX').then(function(m){
    var hosts=m.filter(function(x){return x.type===15}).map(function(x){return x.data.split(' ')[1].replace(/\.$/,'')});
    if(!hosts.length)return[];
    return Promise.all(hosts.map(function(h){return dohA(h,'A')})).then(function(r){return [].concat.apply([],r).filter(function(x){return x.type===1}).map(function(x){return x.data})})});
  return dohA(dom,'A').then(function(a){return a.filter(function(x){return x.type===1}).map(function(x){return x.data})});
}
function mostrar(dom,tipo,ips){
  var out=$('res');
  if(!ips.length){out.innerHTML='<div class="r"><b>No encontramos '+(tipo==='correo'?'correo configurado':'un sitio')+' para '+esc(dom)+'.</b><br>Revisa que el dominio esté bien escrito. Si está bien, escríbenos a emergencias@rednetspa.cl.</div>';return}
  var eq=DATA.equipos.filter(function(e){return e.ips&&e.ips.some(function(i){return ips.indexOf(i)>-1})&&(!DATA.uso||!DATA.uso[e.id]||DATA.uso[e.id]===tipo)});
  if(!eq.length){out.innerHTML='<div class="r"><b>'+esc(dom)+' apunta a '+esc(ips.join(', '))+'.</b><br>Esa dirección no es de un servidor de Rednet, así que el problema probablemente no está en nuestra plataforma. Si crees que sí, escríbenos a emergencias@rednetspa.cl.</div>';return}
  out.innerHTML=eq.map(function(e){return '<div class="r '+e.estado+'"><b>'+(tipo==='correo'?'Tu correo':'Tu sitio')+' está en '+esc(e.nombre)+'</b> <span class="pill '+e.estado+'"><i class="d '+e.estado+'"></i>'+ETQ[e.estado]+'</span><br>'+esc(e.detalle)+(e.estado!=='ok'?'<br>TER: '+ter(e).replace(/<[^>]+>/g,' '):'')+'</div>'}).join('');
  var f=$('f-'+eq[0].id);if(f)f.classList.add('sel');
}
$('donde').addEventListener('submit',function(ev){
  ev.preventDefault();var dom=limpiar($('dom').value),tipo=document.querySelector('input[name=tipo]:checked').value;
  if(!dom){$('res').innerHTML='<div class="r"><b>Escribe un dominio válido, por ejemplo ejemplo.cl</b></div>';return}
  $('res').innerHTML='<div class="r">Buscando…</div>';
  resolver(dom,tipo).then(function(ips){mostrar(dom,tipo,ips)}).catch(function(){$('res').innerHTML='<div class="r"><b>No pudimos consultar el DNS ahora.</b> Escríbenos a emergencias@rednetspa.cl.</div>'});
});

$('reporte').addEventListener('submit',function(ev){
  ev.preventDefault();var f=ev.target,o={};new FormData(f).forEach(function(v,k){o[k]=v});
  if(o._honey)return;delete o._honey;o._subject='Reporte de cliente desde Estado de servicios: '+o.problema;o._template='table';
  var b=f.querySelector('button');b.disabled=true;$('rres').innerHTML='<div class="r">Enviando…</div>';
  fetch('https://formsubmit.co/ajax/emergencias@rednetspa.cl',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o)})
   .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(){f.reset();$('rres').innerHTML='<div class="r ok"><b>Recibimos tu reporte.</b> Te contactaremos al celular que indicaste. Mientras, revisa el estado de tus servidores en esta página.</div>'})
   .catch(function(){$('rres').innerHTML='<div class="r red"><b>No pudimos enviar el reporte.</b> Escríbenos a emergencias@rednetspa.cl o por WhatsApp.</div>'}).then(function(){b.disabled=false});
});
$('recargar').addEventListener('click',cargar);cargar();setInterval(cargar,60000);
})();

(function(){
var cv=document.getElementById('brasas');if(!cv)return;var x=cv.getContext('2d'),P=[],W,H,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var COL=['232,163,61','255,196,90','227,6,19','255,140,40'];
function size(){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=cv.width=r.width*d;H=cv.height=r.height*d;x.setTransform(d,0,0,d,0,0);W/=d;H/=d;
 var n=Math.round(W/14);P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.4,vx:(Math.random()-.5)*.15,vy:-Math.random()*.2-.03,a:Math.random()*Math.PI*2,c:COL[i%COL.length]})}
function draw(t){x.clearRect(0,0,W,H);P.forEach(function(p){if(!reduce){p.x+=p.vx;p.y+=p.vy;p.a+=.02;if(p.y<-4)p.y=H+4;if(p.x<-4)p.x=W+4;if(p.x>W+4)p.x=-4}
 var o=.35+.45*Math.abs(Math.sin(p.a));x.beginPath();x.fillStyle='rgba('+p.c+','+o+')';x.arc(p.x,p.y,p.r,0,6.283);x.fill()});if(!reduce)requestAnimationFrame(draw)}
size();draw();addEventListener('resize',function(){size();if(reduce)draw()});
var v=document.getElementById('vc');if(v&&!reduce&&'IntersectionObserver' in window){new IntersectionObserver(function(e){e.forEach(function(i){if(i.isIntersecting){v.play().catch(function(){})}else v.pause()})}).observe(v)}
})();
