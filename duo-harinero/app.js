'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const shapes={
 right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',up:'M5 19 19 5M6 5h13v13',down:'m5 9 7 7 7-7',
 x:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',menu:'M3 6h18M3 12h18M3 18h18',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.2 5.3L21 21',
 bag:'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3',
 heart:'M12 21C10 19 2 14 2 8.5a5.4 5.4 0 0 1 10-3 5.4 5.4 0 0 1 10 3C22 14 14 19 12 21Z',
 wheat:'M3 21 17 7M7 17Q1 17 3 10Q8 11 7 17ZM12 12Q6 12 8 5Q13 6 12 12ZM7 17Q7 23 14 21Q13 16 7 17ZM12 12Q12 18 19 16Q18 11 12 12ZM16 8Q15 2 22 2Q22 9 16 8Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 cold:'M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3 7l18 10M4 11l4-1-1-4m10 12-1-4 4-1M3 17 21 7M4 13l4 1-1 4M17 6l-1 4 4 1',
 cloud:'M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5.5 5.5 0 0 1 0 11Z',
 moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
 rain:'M5 15a4.5 4.5 0 0 1 1-9 6.5 6.5 0 0 1 12 3 3.5 3.5 0 0 1 1 7M8 14l-2 5m7-5-3 8m8-8-2 5',
 live:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2',tune:'M3 7h5m5 0h8M3 17h10m5 0h3M13 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
 hat:'M5 14a5 5 0 1 1 2-10 6 6 0 0 1 10 0 5 5 0 1 1 2 10v7H5v-7ZM5 17h14M10 14l-1-4m5 4 1-4',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.4',
 box:'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5M12 12v10M7 4.5l10 5',check:'m4 12 5 5L20 6',
 ice:'M4 10a8 8 0 0 1 16 0H4Zm2 0 6 12 6-12M3 10h18',cookie:'M21 13a9 9 0 1 1-10-10 5 5 0 0 0 5 5 5 5 0 0 0 5 5ZM8 10h.2M12 16h.2M7 15h.2',
 plate:'M2 17h20M5 20h14M4 15a8 8 0 0 1 16 0M12 7V4m-2 0h4'
};
const svg=n=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[n]+'"/></svg>';
const icon=n=>'<i>'+svg(n)+'</i>';
$$('[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));
const sectors=[
 {name:'Panadería',symbol:'wheat',photo:'masa',tile:0,headline:['Todo empieza','con la harina.'],lead:'Harinas, semillas y mejorantes para dar carácter a cada hornada de tu obrador.',base:'1206 11256 11253 7463 1307 1120 7264 11265 11208 11280 1201 1122'},
 {name:'Pastelería',symbol:'cookie',photo:'coulant',tile:4,headline:['El arte está','en el detalle.'],lead:'Chocolates, rellenos y decoraciones para dar tu toque personal a cada creación.',base:'52384 9062 5302 9095 9039 11455 1201 9178 9079 14454 52519 50027'},
 {name:'Heladería',symbol:'ice',photo:10,tile:12,headline:['El sabor de','cada estación.'],lead:'Pastas, cremas y toppings para crear nuevos sabores en tu vitrina de helados.',base:'30255 9217 11455 9055 9079 52384 9178 9062 7216 52519 9039 11412'},
 {name:'Hostelería',symbol:'plate',photo:14,tile:15,headline:['El oficio de','dar de comer.'],lead:'Ingredientes de cocina, productos gourmet y menaje para el día a día de tu equipo.',base:'2305 45611 12146 12217 M-510540 2324 1336 45600 1253 9403 2302 12700'}
];
const moods={
 sun:['Sol',25,[
 ['Pan de semillas','Sésamo y cereales para una corteza crujiente.',0,'11256 1206 11253 11280'],
 ['Tartas de fruta','Acabados ligeros con chocolate blanco, cerezas y almendra.',4,'9039 14454 10107 1201'],
 ['Vitrina de pistacho','Una base de pistacho con contrastes de textura.',12,'30255 11455 9055 9217'],
 ['Servicio de terraza','Aperitivos y básicos de cocina para servir al aire libre.',15,'2305 12700 45611 1336']]],
 cold:['Frío',7,[
 ['Hogazas de centeno','Harinas integrales y semillas para panes de miga densa.',2,'1307 7463 11265 11253'],
 ['Chocolate fundido','Coberturas y cacao para postres que se sirven calientes.','coulant','9095 9062 1201 9178'],
 ['Chocolate y crocanti','Sabores de cacao y frutos secos para la vitrina de invierno.',9,'9062 9095 11455 9079'],
 ['Churros y chocolate','Una merienda caliente para las tardes de frío.',8,'1253 9403 9404 2302']]],
 rain:['Lluvia',14,[
 ['Bollería de tarde','Harinas de fuerza y chocolate para acompañar el café.',8,'1120 9220 10107 9178'],
 ['Brownies de cacao','Cacao y trozos de chocolate para una tarde de horno.',25,'9079 9062 1201 11412'],
 ['Copas de helado','Ideas para terminar en mesa con crema y abanicos de chocolate.',9,'52384 9217 9055 9178'],
 ['Merienda de interior','Palmeras, bollería y chocolate para el servicio de tarde.',8,'12217 12146 9403 9404']]]
};
const campaigns=[
 ['Día a día'],
 ['Navidad',[
  ['Masas de Navidad','Planifica tus hornadas de roscón con harina especial, cereza y almendra.',3,'1122 14454 10107'],
  ['Tartas de fiesta','Combina cereza, almendra y chocolate para rematar las tartas de Navidad.',19,'14454 10107 9095'],
  ['Helado de almendra','Prepara una copa de almendra con un toque crujiente y cerezas confitadas.',9,'11455 11412 14454'],
  ['Desayuno de Reyes','Acompaña el roscón y la bollería con una taza de chocolate caliente.',8,'12146 9403 1122']]],
 ['San Valentín',[
  ['Bollería para dos','Prepara masas dulces con un corazón de chocolate y cereza.',8,'9220 1120 14454'],
  ['Chocolate para dos','Decora tus postres de chocolate con rosas y abanicos para el 14 de febrero.',19,'50027 9095 52384','postres'],
  ['Copas para compartir','Combina arándanos de chocolate con abanicos y cobertura blanca.',9,'52519 52384 9039'],
  ['Merienda para dos','Sirve palmeras y pequeños bocados junto a un chocolate a la taza.',15,'12217 9403 12146']]],
 ['Semana Santa',[
  ['Pan de anís','Dale a las masas de Pascua el aroma del anís en grano.',3,'1206 1120 11201'],
  ['Tartas de Pascua','Prepara bases de masa quebrada con chocolate blanco y almendras.',21,'1201 9039 10107'],
  ['Helado de Pascua','Combina cacao y almendra con trocitos de cereza confitada.',10,'11412 14454 9062'],
  ['Meriendas de Pascua','Prepara el servicio de churros con chocolate para las tardes de Pascua.',15,'2302 1253 9403']]]
];
const lessons=[
 ['Panes especiales','Loïck Fort','2','Combina harinas y semillas para variar la textura de cada hogaza.','1206 1307 11253 11256'],
 ['Bollería y pastelería','Amador Castillo','8','Prepara una selección de harinas y rellenos para tus masas laminadas.','1120 9220 10107'],
 ['Postres de verano','Oriol Portabella','4','Elige contrastes de fruta, chocolate y frutos secos para una vitrina de temporada.','9039 14454 11455']
];
const names={'1206':'Harina de trigo panificable Dúo · 25 kg','5302':'Almidón de maíz · 25 kg','11256':'Sésamo negro natural · 900 g','52384':'Abanicos de chocolate blanco y negro · 2,5 kg','1307':'Harina integral de centeno · 25 kg','7463':'Harina a la piedra T80 GMP · 25 kg','1122':'Harina para roscón Achirica · 25 kg','1120':'Harina de gran fuerza Dúo · 25 kg','11280':'Semilla de calabaza pelada · 900 g','11253':'Mezcla de 5 semillas · 1 kg','11455':'Almendra crocanti Tasty Line · 1 kg','9062':'Cacao en polvo IRCA 22/24 · 1 kg','2305':'Aceite de oliva virgen extra · 15 l','14454':'Cereza confitada en mitades · 4 kg','10107':'Almendras laminadas Borges · 5 kg','9095':'Cobertura negra Valor 70 % · 5 kg','9217':'Crema de pistacho · 5 kg','1201':'Harina de trigo floja Cifuentes · 25 kg'};
const families={harinas:'Harinas y semillas',chocolate:'Chocolate',decoracion:'Decoración',pasteleria:'Ingredientes',menaje:'Menaje',gourmet:'Gourmet',helados:'Heladería'};
const normalize=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const clean=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const products=new Map(inventario.map(([id,n,c])=>{
 let name=names[id]||n;
 if(/[A-Z]{5}/.test(name)) name=name[0]+name.slice(1).toLowerCase();
 return [id,{id,name,c,key:normalize([id,name,n,families[c]].join(' '))}];
}));
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('duo2.'+k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem('duo2.'+k,JSON.stringify(v))}catch{}};
let sector=0,climate='sun',campaign=0,live=null,profile,selection,view='',filter='',term='';
const bag=read('pedido',{}),favs=new Set(read('favoritos',[]));
const panel=$('#panel'),body=$('#body');
const path=n=>'assets/'+n+'.jpg';
const action=(act,id,label,content,cls='icon')=>'<button class="'+cls+'" data-act="'+act+'" data-id="'+id+'" aria-label="'+clean(label)+'" title="'+clean(label)+'">'+content+'</button>';
function notify(msg){
 const e=$('#notice');(panel.open?panel:document.body).append(e);clearTimeout(e.timer);e.textContent=msg;e.classList.add('show');e.timer=setTimeout(()=>e.classList.remove('show'),2400);
}
function row(id,cart=false){
 const p=products.get(id);
 if(!p)return '';
 const name=clean(p.name),saved=favs.has(id);
 const img=['5302','11256','52384','30255'].includes(id)?'<img alt="" src="'+path(id)+'">':'<span class="symbol">'+icon(({chocolate:'cookie',menaje:'hat',harinas:'wheat',gourmet:'plate',decoracion:'cookie'})[p.c]||'box')+'</span>';
 return '<div class="row">'+img+'<div class="item"><small>'+families[p.c]+(id.startsWith('s')?'':' · Ref. '+id)+'</small><h3>'+name+'</h3></div>'+
 (cart?'<div class="quantity">'+action('less',id,'Restar '+p.name,icon('minus'))+'<b>'+bag[id]+'</b>'+action('more',id,'Sumar '+p.name,icon('plus'))+'</div>':
 action('heart',id,(saved?'Quitar de favoritos ':'Guardar ')+p.name,icon('heart'),'icon fav '+(saved?'saved':''))+action('add',id,'Añadir '+p.name,icon('plus'),'icon add'))+'</div>';
}
const rows=ids=>ids.map(id=>row(id)).join('');
const quantityLabel=()=>$('#num').textContent+($('#num').textContent==='1'?' unidad':' unidades');
function count(){
 $('#num').textContent=Object.values(bag).reduce((a,b)=>a+b,0);
 $('.cart').setAttribute('aria-label','Mi pedido, '+quantityLabel());
 $('.fave').classList.toggle('has',favs.size>0);
 save('pedido',bag);save('favoritos',[...favs]);
}
function add(ids,n=1){
 for(const id of ids)bag[id]=(bag[id]||0)+n;count();
 notify(ids.length===1?'Añadido al pedido · '+bag[ids[0]]+' ud.':'Selección añadida al pedido');
}
function drawPicks(){
 $('#picks').innerHTML='<div class="feature"><img loading="lazy" src="'+path(profile[4]||profile[2])+'" alt="'+profile[0]+'"></div><div>'+rows(selection.slice(0,4))+'</div>';
}
let photoKey=0;
function render(){
 const s=sectors[sector],c=campaigns[campaign],m=moods[climate],base=m[2][sector];
 profile=campaign?c[1][sector]:base;
 selection=[...new Set((profile[3]+' '+base[3]+' '+s.base).split(' '))];
 const version=++photoKey,old=$('#scene .active');
 const src=path(campaign?profile[2]:climate==='sun'?s.photo:base[2]);
 if(old.getAttribute('src')!==src){
  const img=new Image();img.src=src;img.alt=campaign||climate!=='sun'?profile[0]:s.name;
  img.decode().then(()=>{
   if(version!==photoKey)return;
   $('#scene').append(img);img.getBoundingClientRect();img.className='active';
   old.className='';setTimeout(()=>old.remove(),800);
  }).catch(()=>notify('No se pudo cargar la fotografía.'));
 }
 $('.eyebrow i').innerHTML=svg(s.symbol);
 $('#kicker').textContent=s.name+' profesional'+(campaign?' · '+c[0]:'');
 const headline=campaign?[['','Sabores de','Un detalle','Dulces de'][campaign],['','Navidad.','para dos.','Pascua.'][campaign]]:climate==='sun'?s.headline:climate==='cold'?['Cuando baja','el termómetro.']:['Para días','de lluvia.'];
 $('h1 span').textContent=headline[0];$('h1 em').textContent=headline[1];
 $('#lead').textContent=campaign?profile[1]:climate==='sun'?s.lead:profile[1];
 $('.cta span').textContent='Explorar '+s.name.toLowerCase();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#copy').animate([{opacity:.32,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:480});
 $('#index').textContent='0'+(sector+1);$('.meter').style.setProperty('--progress',25*(sector+1)+'%');
 $('.weather').innerHTML=icon(live?.symbol||climate)+'<span>Madrid · '+(live?live.temp:m[1])+' °C <small>'+(live?'Ahora':'Demo')+'</small></span>'+icon('down');
 $('.weather').setAttribute('aria-label','Madrid, '+(live?live.temp+' grados ahora':m[1]+' grados simulados')+'. Personalizar clima y campaña');
 $('#recTitle').textContent=profile[0];$('#reason').textContent=profile[1]+(campaign?' Para completar la campaña de '+c[0]+', te proponemos '+base[0].toLowerCase()+' según el tiempo en Madrid.':' Selección para '+s.name.toLowerCase()+'.');
 drawPicks();
}
$('#sectors').innerHTML=sectors.map((s,i)=>'<button data-act="sector" data-id="'+i+'" class="tile"><img src="'+path(s.tile)+'" alt=""><span>'+s.name+'</span>'+icon('up')+'</button>').join('');
$('#classes').innerHTML=lessons.map(([title,author,img],i)=>'<button class="lesson" data-act="lesson" data-id="'+i+'"><img loading="lazy" src="'+path(img)+'" alt=""><b>'+title+'<small>'+author+'</small></b>'+icon('up')+'</button>').join('');
function open(title,html,mode){
 view=mode;$('#heading').textContent=title;body.innerHTML=html;body.scrollTop=0;
 if(!panel.open)panel.showModal();
 panel.querySelector('.panelTop button').focus({preventScroll:true});
}
function close(){panel.close()}
panel.addEventListener('click',e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)close()});
const button=(act,label,cls='red',id='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" data-id="'+id+'">'+label+'</button>';
const note=t=>'<p class="note">'+t+'</p>';
function catalog(search){
 term='';filter='';
 open('Catálogo', '<label class="field">'+icon('search')+'<input type="search" aria-label="Buscar por nombre o referencia" placeholder="Producto o referencia" id="search"></label><select aria-label="Categoría" id="family"><option value="">Todas las categorías</option>'+Object.entries(families).map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select><div id="results"></div>','catalog');
 $('#search').oninput=e=>{term=normalize(e.target.value);results()};
 $('#family').onchange=e=>{filter=e.target.value;results()};
 results();if(search)$('#search').focus();
}
function results(){
 const ids=[...products.values()].filter(p=>(!filter||p.c===filter)&&term.split(/\s+/).every(v=>p.key.includes(v))).map(p=>p.id);
 $('#results').innerHTML='<p class="muted" role="status">'+ids.length+' resultados · Catálogo de muestra</p>'+rows(ids)+(ids.length?'':note('Prueba otra palabra o categoría.'))+button('cart','Revisar mi pedido '+icon('bag'),'dark wide');
}
function list(title,ids,intro){
 open(title,intro+rows(ids)+button('cart','Revisar mi pedido '+icon('bag'),'dark wide'),'list');
}
function favorites(){
 open('Mis favoritos',favs.size?rows([...favs])+button('cart','Ver mi pedido','red wide'):note('Toca el corazón junto a un producto para guardarlo en este navegador.')+button('catalog','Buscar productos','dark wide'),'favs');
}
function cart(keep=false){
 const y=keep?body.scrollTop:0;
 const ids=Object.keys(bag);
 const last=read('ultimo',null);
 open('Mi pedido',note('Lista de prueba guardada en este navegador. No se envían pedidos ni se confirma disponibilidad.')+
 (ids.length?ids.map(id=>row(id,true)).join('')+'<div class="between total"><strong>'+ids.length+(ids.length===1?' referencia':' referencias')+'</strong><strong>'+quantityLabel()+'</strong></div>'+button('export','Descargar lista '+icon('down'),'red wide'):
 '<div class="empty">'+icon('bag')+'<h3>Tu lista está vacía</h3></div>'+(last?button('repeat','Recuperar última lista descargada','red wide'):''))+
 button('catalog','Seguir explorando','outline wide')+(ids.length?button('reset','Vaciar lista','link wide'):''),'cart');
 body.scrollTop=y;
}
function download(){
 const data=['El Dúo Harinero · Lista de prueba','Referencia | Producto | Cantidad',...Object.entries(bag).map(([id,n])=>(id.startsWith('s')?'Sin referencia':id)+' | '+products.get(id).name+' | '+n),'Sin envío ni confirmación de stock.'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));a.download='mi-pedido-duo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 save('ultimo',bag);notify('Lista preparada. No se ha enviado ningún pedido.');
}
let draft,request;
const weatherNote=()=>draft.climate==='live'?'Consulta de Open-Meteo para Madrid.':'Clima simulado. «Ahora» consulta el tiempo real de Madrid.';
const group=(key,title,options)=>'<fieldset><legend>'+title+'</legend>'+options.map(([id,label,sym])=>'<button data-act="option" data-key="'+key+'" data-id="'+id+'" aria-pressed="'+(draft[key]===id)+'">'+(sym?icon(sym):'')+label+'</button>').join('')+'</fieldset>';
function personalize(){
 open('Tu selección',note('Combina sector, clima y campaña para adaptar la portada y los ingredientes sugeridos.')+
 group('sector','Tu sector',sectors.map((s,i)=>[i,s.name,s.symbol]))+
 group('climate','Tiempo en Madrid',[['sun','Sol · 25 °C','sun'],['cold','Frío · 7 °C','cold'],['rain','Lluvia · 14 °C','rain'],['live','Ahora','live']])+
 '<small class="muted" id="status" role="status">'+weatherNote()+'</small>'+
 group('campaign','Campaña',campaigns.map(([label],i)=>[i,label]))+
 note('Las campañas tienen prioridad en la portada. El clima completa la selección del sector.')+button('apply','Aplicar selección '+icon('right'),'red wide'),'personalize');
}
async function apply(){
 let next=draft.climate,forecast=null;
 if(next==='live'){
  request?.abort();const req=request=new AbortController();
  const timer=setTimeout(()=>req.abort(),7500);
  $('#status').textContent='Consultando el tiempo en Madrid…';
  try{
   const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=40.37&longitude=-3.63&current=temperature_2m,weather_code,is_day&timezone=Europe%2FMadrid&timeformat=unixtime',{signal:req.signal});
   if(!res.ok)throw Error();
   const {current:c}=await res.json();
   if(request!==req||!panel.open)return;
   if(![c.temperature_2m,c.weather_code,c.time].every(Number.isFinite)||Math.abs(Date.now()/1000-c.time)>5400)throw Error();
   const snow=(c.weather_code>=71&&c.weather_code<=77)||[85,86].includes(c.weather_code);
   next=snow?'cold':c.weather_code>=51?'rain':c.temperature_2m<16?'cold':'sun';
   forecast={temp:Math.round(c.temperature_2m),symbol:next!=='sun'?next:c.weather_code>=2?'cloud':c.is_day===0?'moon':'sun'};
  }catch{
   if(request===req&&$('#status')){ $('#status').textContent='El tiempo no está disponible. Prueba otro clima o vuelve a intentarlo.';$('#status').scrollIntoView({block:'nearest'}); }
   return;
  }finally{clearTimeout(timer)}
 }
 live=forecast;sector=draft.sector;climate=next;campaign=draft.campaign;close();render();
 if(live)notify('Tiempo de Madrid · Open-Meteo · '+forecast.temp+' °C');
}
panel.onclose=()=>{if(panel.open)return;request?.abort();request=null;view=''};
const packs={'1206':25000,'1120':25000,'9062':1000,'11256':900,'5302':25000,'9095':5000,'30255':1200,'52384':2500,'11455':1000};
function calculator(){
 open('Calculadora de envases',note('Introduce las cantidades de tu propia receta. Calculamos envases completos según los formatos del catálogo de muestra.')+
 '<form id="calc"><label>Ingrediente<select id="ing">'+Object.keys(packs).map(id=>'<option value="'+id+'">'+clean(products.get(id).name)+'</option>').join('')+'</select></label><div class="numbers"><label>Unidades<input type="number" id="units" required min="1" max="100000" value="200"></label><label>Gramos por unidad<input id="grams" type="number" required min="0.01" step="0.01" max="50000" value="70"></label></div><output id="out" aria-live="polite"></output><button type="submit" class="red wide">Añadir envases al pedido</button></form>','calculator');
 $('#ing').value='1206';
 function calculate(){
  const product=$('#ing').value,g=Number($('#units').value)*Number($('#grams').value),n=Math.ceil(Math.round(g*100)/(100*packs[product]));
  const valid=$('#calc').checkValidity();
  $('#out').textContent=valid?(g/1000).toLocaleString('es-ES',{maximumFractionDigits:5})+' kg en total · '+n+(n===1?' envase':' envases'):'Revisa las cantidades';
  return {product,n,valid};
 }
 $('#calc').oninput=calculate;
 $('#calc').onsubmit=e=>{e.preventDefault();const {product,n,valid}=calculate();if(valid){add([product],n);cart()}};
 calculate();
}
function choose(n){sector=(n+4)%4;render()}
function openSelection(){list(sectors[sector].name,selection,note(profile[0]+' · '+profile[1])+'<p class="muted">Formatos de muestra. Confirma la disponibilidad con el proveedor.</p>')}
const actions={
 close,prev:()=>choose(sector-1),next:()=>choose(sector+1),
 sector:id=>{choose(+id);$('#inspiracion').scrollIntoView()},selection:openSelection,
 catalog:()=>catalog(false),search:()=>catalog(true),favs:favorites,cart:()=>cart(),
 heart:id=>{
  if(favs.has(id))favs.delete(id);else favs.add(id);
  count();
  if(view==='favs'){favorites();return}
  $$('button[data-act=heart]').filter(b=>b.dataset.id===id).forEach(b=>{
   b.classList.toggle('saved',favs.has(id));b.title=(favs.has(id)?'Quitar de favoritos ':'Guardar ')+products.get(id).name;b.setAttribute('aria-label',b.title)
  });
 },
 add:id=>add([id]),all:()=>{add(selection.slice(0,4));cart()},
 more:id=>{bag[id]++;count();cart(true)},less:id=>{if(--bag[id]<=0)delete bag[id];count();cart(true)},
 export:download,repeat:()=>{Object.assign(bag,read('ultimo',{}));count();cart()},
 reset:()=>open('¿Vaciar la lista?',note('Se quitarán los productos de este pedido. Tus favoritos se conservarán.')+button('confirm','Vaciar lista','red wide')+button('cart','Volver','outline wide'),'reset'),
 confirm:()=>{for(const id in bag)delete bag[id];count();cart()},
 personalize:()=>{draft={sector,climate:live?'live':climate,campaign};personalize()},
 option:(id,b)=>{
  request?.abort();request=null;
  const key=b.dataset.key;
  draft[key]=key==='climate'?id:+id;
  for(const btn of b.closest('fieldset').querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn===b));
  $('#status').textContent=weatherNote();
 },
 apply,calculator,lesson:id=>{
  const [name,author,img,desc,ids]=lessons[id];
  list(name,ids.split(' '),note('Archivo de formación · '+author)+'<img alt="" class="example" src="'+path(img)+'">'+note(desc)+note('Selección orientativa para la demo. No corresponde a una receta oficial.')+button('calculator','Calcular cantidades','outline wide'));
 },
 contact:()=>open('Contacto comercial',note('El Dúo Harinero · Camino de las Hormigueras 108, 28031 Madrid.')+'<a class="red wide" href="tel:+34917788411">91 778 84 11</a><a class="outline wide" href="mailto:comercial@duoharinero.com">comercial@duoharinero.com</a>'+note('Datos públicos de la empresa. Estos enlaces abren tu aplicación de teléfono o correo.'),'contact'),
 about:()=>open('Sobre la demo',note('Propuesta de Nodo Studio para El Dúo Harinero. Las referencias provienen de copias históricas del catálogo de la tienda. Las fotos de ambiente combinan material de la marca y fotografías ilustrativas de Unsplash.')+note('Los favoritos y la lista se guardan en este navegador. No se tramitan pedidos ni se comprueban precios, existencias o inscripciones.')+note('Los escenarios de clima y las campañas son ilustrativos. «Ahora» consulta el tiempo al aplicar la selección, sin usar tu ubicación.')+'<a class="link wide" target="_blank" rel="noopener" href="https://open-meteo.com/">Datos meteorológicos de Open-Meteo ↗</a>','about'),
 nav:()=>open('Menú',button('catalog','Catálogo','navLink')+button('favs','Mis favoritos','navLink')+['Sectores','Inspiración','Formación','Nosotros'].map(t=>'<a class="navLink" href="#'+normalize(t)+'" data-act="close">'+t+icon('right')+'</a>').join('')+button('personalize','Personalizar selección','outline wide'),'nav')
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)actions[b.dataset.act]?.(b.dataset.id,b)});
count();render();
