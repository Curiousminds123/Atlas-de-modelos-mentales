/* Atlas de modelos mentales · Ana H. Iranzo · CC BY-SA 4.0
   Dibuja las tarjetas y los esquemas. Los datos están en modelos.js. */
(function(){
'use strict';
var uid=0;

/* ---------- Texto que se ajusta a su caja ----------
   (x,y) = centro de la caja · w,h = ancho y alto disponibles · z = tamaño máximo · r = giro
   El tamaño final se calcula midiendo el texto real (ajustar()), así nunca se sale de la forma. */
function t(x,y,s,z,w,h,r){
  s=String(s||'');if(!s)return '';
  var L=s.split('|');
  return '<text class="tx" text-anchor="middle" font-size="'+z+'" data-x="'+x+'" data-y="'+y+'" data-z="'+z+'" data-w="'+w.toFixed(1)+'" data-h="'+h.toFixed(1)+'"'+
    (r?' transform="rotate('+r+' '+x+' '+y+')"':'')+'>'+
    L.map(function(e,i){return '<tspan x="'+x+'" y="'+(y+(i-(L.length-1)/2)*z*1.05+z*.33).toFixed(1)+'">'+e+'</tspan>'}).join('')+'</text>';
}
function ajustar(raiz){
  raiz.querySelectorAll('text.tx[data-w]').forEach(function(el){
    var sp=[].slice.call(el.children),n=sp.length,d=el.dataset,x=+d.x,y=+d.y,z=+d.z,w=+d.w,h=+d.h,m=0;
    el.setAttribute('font-size',z);
    sp.forEach(function(s){m=Math.max(m,s.getComputedTextLength())});
    if(!m)return;                                   // no visible todavía
    var f=Math.min(z,z*w/m,h/(n*1.05+.15)),lh=f*1.05;
    el.setAttribute('font-size',f.toFixed(2));
    sp.forEach(function(s,i){s.setAttribute('y',(y+(i-(n-1)/2)*lh).toFixed(2))});
    // centrado vertical exacto según la caja real del texto
    var b=el.getBBox(),dy=y-(b.y+b.height/2);
    sp.forEach(function(s,i){s.setAttribute('y',(y+(i-(n-1)/2)*lh+dy).toFixed(2))});
  });
}

/* ---------- Piezas de dibujo ---------- */
function W(b,c){var id='fl'+(++uid);
  return '<svg viewBox="0 0 300 180" role="img" aria-hidden="true"><defs><marker id="'+id+'" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8z" fill="'+c+'"/></marker></defs>'+b.split('#FLECHA').join('#'+id)+'</svg>'}
function S(c,o){return 'fill="'+c+'" fill-opacity="'+(o==null?.2:o)+'" stroke="var(--tx)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"'}
function K(x1,y1,x2,y2,c){return '<line class="fl rough" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="3" stroke-linecap="round" marker-end="url(#FLECHA)"/>'}
function AX(i){return '<path style="--i:'+i+'" d="M30 10V'+(i>1?148:160)+'H288" fill="none" stroke="var(--tx)" stroke-width="2" stroke-linecap="round"/>'}

var G={
 // Pirámide: cada texto cabe en su trapecio
 pyr:function(l,c){var n=l.length,h=160/n,hw=function(y){return 30+(y-10)/160*100},a='',b='';
  l.forEach(function(s,i){var yb=170-i*h,yt=yb-h,ym=yb-h/2,th=h*.78,ancho=2*(hw(ym-th/2))-12;
   a+='<polygon style="--i:'+i+'" points="'+(150-hw(yt))+','+yt+' '+(150+hw(yt))+','+yt+' '+(150+hw(yb))+','+yb+' '+(150-hw(yb))+','+yb+'" '+S(c,.15+.1*i)+'/>';
   b+=t(150,ym,s,14,ancho,th)});
  return '<g class="sk">'+a+'</g>'+b},
 // Matriz 2×2 con ejes
 mat:function(l,c){var a='',b='';
  [[48,8],[152,8],[48,88],[152,88]].forEach(function(p,i){
   a+='<rect style="--i:'+i+'" x="'+p[0]+'" y="'+p[1]+'" width="100" height="76" rx="8" '+S(c,i==1?.4:.15)+'/>';
   b+=t(p[0]+50,p[1]+38,l[i],15,86,62)});
  return '<g class="sk">'+a+'</g>'+b+t(150,173,l[4],12,236,13)+t(20,86,l[5],12,156,22,-90)},
 // Curvas
 cur:function(l,c){var P={exp:'M32 158Q170 150 284 16',dim:'M32 158C60 50 120 28 284 22',dk:'M32 158C48 25 70 15 92 40C112 120 130 150 170 130C220 100 250 60 284 48',mast:'M32 158L62 112L95 114L130 70L165 72L200 32L235 34L284 18',bell:'M32 158C90 158 100 22 158 22C216 22 224 158 284 158'};
  return '<g class="sk">'+AX(0)+'</g><path class="dr rough" pathLength="1" d="'+P[l[2]]+'" fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/>'+t(159,172,l[0],13,220,14)+t(15,85,l[1],13,140,22,-90)},
 // Ciclo
 cyc:function(l,c){var n=l.length,p=l.map(function(s,i){var g=i/n*6.283-1.571;return[150+104*Math.cos(g),90+62*Math.sin(g)]}),a='',b='',k='';
  p.forEach(function(q,i){var d=p[(i+1)%n];
   k+=K(q[0]+(d[0]-q[0])*.4,q[1]+(d[1]-q[1])*.4,q[0]+(d[0]-q[0])*.62,q[1]+(d[1]-q[1])*.62,c);
   a+='<rect style="--i:'+i+'" x="'+(q[0]-46)+'" y="'+(q[1]-15)+'" width="92" height="30" rx="10" '+S(c,.25)+'/>';
   b+=t(q[0],q[1],l[i],14,82,26)});
  return '<ellipse cx="150" cy="90" rx="104" ry="62" fill="none" stroke="var(--ln)" stroke-dasharray="3 4"/>'+k+'<g class="sk">'+a+'</g>'+b+'<circle r="5" fill="'+c+'"><animateMotion dur="6s" repeatCount="indefinite" path="M150 28A104 62 0 0 1 150 152A104 62 0 0 1 150 28"/></circle>'},
 // Venn de 3 o 4 círculos: cada texto en la zona propia de su círculo
 ven:function(l,c){var f=l.length>4,C=f?[[125,70],[175,70],[125,110],[175,110]]:[[118,68],[182,68],[150,118]],r=f?48:52,n=f?4:3,
   A=f?[[40,36,70,50],[260,36,70,50],[40,146,70,50],[260,146,70,50]]:[[104,42,50,32],[196,42,50,32],[150,146,66,34]],
   Z=f?[150,90,38,22]:[150,85,30,16];
  return '<g class="sk">'+C.map(function(p,i){return '<circle style="--i:'+i+'" cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" '+S(c,.16)+'/>'}).join('')+'</g>'+
   A.map(function(a,i){return t(a[0],a[1],l[i],14,a[2],a[3])}).join('')+t(Z[0],Z[1],l[n],14,Z[2],Z[3])},
 // Diagrama de flujo
 flo:function(l,c){var n=l.length,k=n<=3?n:n==4?2:3,rows=Math.ceil(n/k),w=Math.min(84,(284-(k-1)*20)/k),H=40,
   cx=function(r,q){var m=Math.min(k,n-r*k);return 150-(m*w+(m-1)*20)/2+q*(w+20)},a='',b='',z='';
  l.forEach(function(s,i){var r=Math.floor(i/k),q=i%k,m=Math.min(k,n-r*k),x=cx(r,q),y=rows>1?26+r*78:70;
   a+='<rect style="--i:'+i+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+H+'" rx="9" '+S(c,.25)+'/>';
   b+=t(x+w/2,y+H/2,s,14,w-10,H-6);
   if(i<n-1)z+=q<m-1?K(x+w+2,y+20,x+w+18,y+20,c):'<path class="fl rough" d="M'+(x+w/2)+' '+(y+H+2)+'V'+(y+58)+'H'+(cx(r+1,0)+w/2)+'V'+(y+74)+'" fill="none" stroke="'+c+'" stroke-width="3" marker-end="url(#FLECHA)"/>'});
  return z+'<g class="sk">'+a+'</g>'+b},
 // Barras
 bar:function(l,c,v){var n=l.length,s=250/n,w=Math.min(50,s-10),m=Math.max.apply(null,v),a=AX(9),b='';
  l.forEach(function(e,i){var h=v[i]/m*120,x=38+i*s+(s-w)/2;
   a+='<rect class="bg" style="--i:'+i+'" x="'+x+'" y="'+(148-h)+'" width="'+w+'" height="'+h+'" rx="4" '+S(c,.35)+'/>';
   b+=t(x+w/2,164,e,13,s-6,28)});
  return '<g class="sk">'+a+'</g>'+b},
 // Círculos anidados (tangentes abajo) para que cada anillo tenga sitio para su texto
 con:function(l,c){var n=l.length,R=function(i){return 84-i*48/Math.max(1,n-1)},B=172,a='',b='';
  l.forEach(function(s,i){var r=R(i),cy=B-r;
   a+='<circle style="--i:'+i+'" cx="150" cy="'+cy+'" r="'+r+'" '+S(c,.1+i*.14)+'/>';
   if(i<n-1){var top=B-2*r,bot=B-2*R(i+1),h=(bot-top)*.66,ym=(top+bot)/2,dy=cy-(ym-h/2),w=2*Math.sqrt(Math.max(0,r*r-dy*dy))*.9;
    b+=t(150,ym,s,13,w,h)}
   else b+=t(150,cy,s,13,r*1.5,r*1.1)});
  return '<g class="sk">'+a+'</g>'+b},
 // Sol: núcleo con rayos
 sun:function(l,c){var n=l.length-1,a='',b='';
  for(var i=0;i<n;i++){var g=i/n*6.283-1.571,x=150+104*Math.cos(g),y=90+64*Math.sin(g);
   a+='<line x1="150" y1="90" x2="'+x+'" y2="'+y+'" stroke="var(--tx)" stroke-width="2"/><ellipse style="--i:'+i+'" cx="'+x+'" cy="'+y+'" rx="36" ry="14" '+S(c,.3)+'/>';
   b+=t(x,y,l[i],13,62,22)}
  return '<g class="sk">'+a+'<circle style="--i:'+n+'" cx="150" cy="90" r="27" '+S(c,.5)+'/></g>'+b+t(150,90,l[n],14,44,32)}
};
function svg(m){var c=C[m[0]][1];return W(G[m[2]](m[3].slice(),c,m[6]),c)}

/* ---------- Interfaz ---------- */
var bar=document.getElementById('bar'),grid=document.getElementById('grid'),dlg=document.getElementById('dlg'),dc=document.getElementById('dc'),
    cat='',q='',cur=0,list=[];
M.forEach(function(m){if(m[7])EX[m[1]]=m[7]});

function render(){
  list=M.map(function(m,i){return i}).filter(function(i){return(!cat||M[i][0]==cat)&&(M[i][1]+' '+M[i][4]).toLowerCase().indexOf(q)>-1});
  grid.innerHTML=list.map(function(i){var m=M[i];return '<button class="card" style="--c:'+C[m[0]][1]+'" data-i="'+i+'">'+svg(m)+'<h3>'+m[1]+'</h3><small>'+C[m[0]][0]+'</small></button>'}).join('')||'<p>Sin resultados. Prueba con otra palabra.</p>';
  ajustar(grid);
}
function abrir(i){
  cur=i;var m=M[i],c=C[m[0]][1],e=EX[m[1]];
  dc.innerHTML='<div style="--c:'+c+'"><span class="tag" style="color:'+c+'">'+C[m[0]][0]+'</span><h2>'+m[1]+'</h2>'+svg(m)+
   '<div class="box"><b>Qué es.</b> '+m[4]+'</div><div class="box"><b>Cuándo usarlo.</b> '+m[5]+'</div>'+
   (e?'<div class="box ex"><b>Ejercicio práctico.</b> '+e+'</div>':'')+
   '<p class="lic">Materiales de Ana H. Iranzo · CC BY-SA 4.0</p></div>';
  if(!dlg.open)dlg.showModal();
  ajustar(dc);
}
function paso(d){var k=list.indexOf(cur);if(k>-1)abrir(list[(k+d+list.length)%list.length])}

grid.addEventListener('click',function(e){var b=e.target.closest('.card');if(b)abrir(+b.dataset.i)});
document.getElementById('cerrar').onclick=function(){dlg.close()};
document.getElementById('ant').onclick=function(){paso(-1)};
document.getElementById('sig').onclick=function(){paso(1)};
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
dlg.addEventListener('keydown',function(e){if(e.key=='ArrowLeft')paso(-1);if(e.key=='ArrowRight')paso(1)});

function chip(k,txt){var b=document.createElement('button');b.className='chip';b.textContent=txt;b.setAttribute('aria-pressed',k==cat);
  if(k)b.style.setProperty('--c',C[k][1]);
  b.onclick=function(){cat=k;bar.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});render()};bar.append(b)}
chip('','Todos');Object.keys(C).forEach(function(k){chip(k,C[k][0])});
var s=document.createElement('input');s.type='search';s.placeholder='Buscar modelo…';s.setAttribute('aria-label','Buscar modelo');
s.oninput=function(){q=s.value.toLowerCase();render()};bar.append(s);

document.getElementById('intro').textContent=M.length+' marcos de pensamiento para decidir mejor, agrupados por tema. Filtra, busca y abre cualquiera para verlo animado y saber cuándo usarlo.';
render();
// Reajusta cuando terminan de cargar las fuentes (la letra manuscrita cambia el ancho)
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ajustar(grid);if(dlg.open)ajustar(dc)});
})();
