(function(){
var $=function(i){return document.getElementById(i)},D=null;
var PLANT={
 red:['El servidor no responde ping. Revisando la máquina y la red.','Servidor caído por falla de hardware. Estamos reemplazando el componente.','Caída de red en el datacenter. Esperando al proveedor.'],
 yellow:['Partición llena. Liberando espacio; algunos sitios van lentos.','Carga alta de CPU/memoria. Estamos optimizando.','Mantención en curso. Puede haber cortes breves.']
};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function loc(iso){if(!iso)return '';var d=new Date(iso);if(isNaN(d))return '';var p=function(n){return String(n).padStart(2,'0')};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes())}
function toIso(v){if(!v)return '';var d=new Date(v);return isNaN(d)?'':d.toISOString()}
function msg(t,ok){var m=$('msg');m.textContent=t;m.style.color=ok===false?'#A00410':'#116B3A'}
function pintar(){
  $('aviso').value=D.aviso||'';
  $('eq').innerHTML=D.equipos.map(function(e,i){
    var pl=(PLANT[e.estado]||[]).map(function(t,k){return '<button type="button" class="chip" data-i="'+i+'" data-pl="'+k+'">'+esc(t.slice(0,38))+'…</button>'}).join('');
    return '<div class="card '+e.estado+'"><b>'+esc(e.nombre)+'</b> <small>'+esc(e.rol)+' · Rack '+esc(e.rack)+' U'+e.u+'</small>'+
    '<div class="row est">'+['ok','yellow','red'].map(function(s){return '<button type="button" class="'+s+'" aria-pressed="'+(e.estado===s)+'" data-i="'+i+'" data-s="'+s+'">'+({ok:'Operativo',yellow:'Con problemas',red:'Caído'})[s]+'</button>'}).join('')+'</div>'+
    (e.estado!=='ok'?'<div class="row">'+pl+'</div><div class="row" style="display:block"><label>Qué ocurre (lo ven los clientes)</label><textarea data-i="'+i+'" data-f="detalle">'+esc(e.detalle)+'</textarea></div>'+
    '<div class="g2 row"><div><label>TER (hora estimada de reparación)</label><input type="datetime-local" data-i="'+i+'" data-f="ter" value="'+loc(e.ter)+'"></div>'+
    '<div><label>Sumar al TER desde ahora</label><div class="row" style="margin:0">'+[30,60,120,240].map(function(m){return '<button class="chip" type="button" data-i="'+i+'" data-m="'+m+'">+'+(m>=60?m/60+' h':m+' min')+'</button>'}).join('')+'</div></div></div>':'')+'</div>'}).join('');
}
document.addEventListener('click',function(ev){
  var b=ev.target.closest('button');if(!b||!D)return;var e=D.equipos[b.dataset.i];
  if(b.dataset.s){e.estado=b.dataset.s;if(e.estado==='ok'){e.detalle='Operativo.';e.ter='';e.desde=''}else{if(!e.desde)e.desde=new Date().toISOString();if(!e.detalle||e.detalle==='Operativo.')e.detalle=PLANT[e.estado][0]}pintar()}
  else if(b.dataset.pl){e.detalle=PLANT[e.estado][b.dataset.pl];pintar()}
  else if(b.dataset.m){e.ter=new Date(Date.now()+b.dataset.m*60000).toISOString();pintar()}
});
document.addEventListener('input',function(ev){var t=ev.target;if(!D||t.dataset.i==null)return;var e=D.equipos[t.dataset.i];e[t.dataset.f]=t.dataset.f==='ter'?toIso(t.value):t.value});
$('aviso').addEventListener('input',function(){if(D)D.aviso=this.value});
$('todo-ok').onclick=function(){D.equipos.forEach(function(e){e.estado='ok';e.detalle='Operativo.';e.ter='';e.desde=''});pintar()};
$('bajar').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D,null,2)],{type:'application/json'}));a.download='estado.json';a.click()};
$('guardar').onclick=function(){
  var tok=$('tok').value.trim();D.actualizado=new Date().toISOString();
  if(!tok){localStorage.setItem('rednet-estado-borrador',JSON.stringify(D));msg('Borrador guardado. Míralo en ../?demo=local',true);return}
  fetch('../api/estado.php',{method:'POST',headers:{'Authorization':'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify(D)})
   .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||r.status);return j})})
   .then(function(){sessionStorage.setItem('rednet-tok',tok);msg('Publicado. Los clientes lo ven en menos de 1 minuto.',true)})
   .catch(function(e){msg('No se pudo publicar: '+e.message,false)});
};
$('cargar').onclick=function(){var t=$('tok').value.trim();if(t)sessionStorage.setItem('rednet-tok',t);$('modo').textContent=t?'Con token: "Publicar" escribe en el servidor.':'Sin token: modo borrador (no publica; solo prueba en tu navegador).';cargar()};
function cargar(){fetch('../estado.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){D=d;pintar()})}
$('tok').value=sessionStorage.getItem('rednet-tok')||'';if($('tok').value)$('cargar').click();else cargar();
})();
