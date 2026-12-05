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
function pintar(d){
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
$('recargar').addEventListener('click',cargar);cargar();setInterval(cargar,60000);
})();
