'use strict';
// Todas las vistas comparten los mismos productos y cantidades. Las referencias
// impresas no son claves únicas (un mismo código puede tener varios envases).
const unitNumber=x=>Number(String(x).replace(',','.'));
const number=x=>x.toLocaleString('es-ES',{maximumFractionDigits:4});
const unpad=ref=>normalize(ref).replace(/^0+(?=\d)/,'');
const weight=g=>g>=1000?number(g/1000)+' kg':number(g)+' g';
const volume=ml=>ml>=1000?number(ml/1000)+' l':number(ml)+' ml';
function measure(pack){
 const m=pack.match(/^(?:[a-záéíóú.]+ )?(?:(\d+) (?:ud[s.]? )?× )?(\d+(?:[,.]\d+)?)\s*(kg|g|l|ml)$/i);
 if(!m)return {};
 const unit=m[3].toLowerCase(),value=(Number(m[1])||1)*unitNumber(m[2])*(['kg','l'].includes(unit)?1000:1);
 return ['kg','g'].includes(unit)?{g:value}:{ml:value};
}
function tokens(input){
 const text=normalize(input).replace(/\b(kilos?|kilogramos?|kgs?)\b/g,'kg').replace(/\b(gramos?|grs?)\b/g,'g')
  .replace(/\b(litros?|lts?)\b/g,'l').replace(/\b(sacos|botes|cajas|bolsas|cubos|harinas|helados|almendras|semillas|tarrinas|levaduras|chocolates|pistachos)\b/g,w=>w.slice(0,-1))
  .replace(/(\d)\s*(kg|ml|g|l)\b/g,'$1$2').replace(/(\d),(\d)/g,'$1.$2');
 return text.split(/[^a-z0-9.]+/).filter(t=>t&&!/^(de|del|la|las|los|el|en|con|para|por|un|una|y|ref|referencia)$/.test(t));
}
const sourceNames=['Materias primas · 2025','Hostelería · 2026','Decoración · 2023','Archivo de la tienda','Índice de la tienda'];
const products=new Map(),catalogItems=[],webItems=[],packs={};
for(const [id,ref,name,pack,family,brand,segments,source,page,photo,review] of inventario){
 const p={id,ref,name,pack,family,brand,segments,source,page,photo,review,...measure(pack)};
 p.words=tokens([name,pack,brand,id==='11253'?'mix':'',id==='1206'?'panadera':''].join(' '));
 p.type=pack.match(/^[a-záéíóú]+(?= )/)?.[0]||'';
 p.url=page?fuentesPDF[source]+'#page='+page:'';
 if(p.g)packs[id]=p.g;
 catalogItems.push(p);products.set(id,p);
}
for(const [name,slug] of enlacesTienda){
 const id='web-'+slug;
 const p={id,name,ref:'',pack:'',family:'Tienda',brand:'',segments:'',source:4,review:1,words:tokens(slug),url:'https://tienda-duoharinero.com/producto/'+slug+'/'};
 webItems.push(p);products.set(id,p);
}
function findProducts(query,items=catalogItems){
 const ref=unpad(query.replace(/^(?:ref\.?|referencia)\s*/i,''));
 if(/^(?:[a-z]{0,3}-?)?\d{3,}[a-z]?$/.test(ref)&&items!==webItems)
  return items.filter(p=>p.ref&&unpad(p.ref)===ref);
 const terms=tokens(query);
 if(!terms.length)return query.trim()?[]:items;
 const matches=[];
 for(const p of items){
  let score=0;
  for(const t of terms){
   if(p.ref&&unpad(p.ref)===unpad(t)){score+=50;continue}
   if(p.words.includes(t)){score+=5;continue}
   if(/^\d+(?:\.\d+)?(?:kg|g|l|ml)?$/.test(t)||!p.words.some(w=>w.startsWith(t))){score=-1;break}
   score+=2;
  }
  if(score>=0)matches.push([p,score+(p.words[0]===terms[0]?2:0)+(p.id==='1206'?1:0)]);
 }
 return matches.sort((a,b)=>b[1]-a[1]).map(m=>m[0]);
}
const validBag=data=>Object.fromEntries(Object.entries(data||{}).filter(([id,n])=>products.has(id)&&Number.isSafeInteger(n)&&n>0&&n<=99999));
const bag=validBag(read('pedido',{})),favs=new Set(read('favoritos',[]).filter(id=>products.has(id)));
const qty=()=>Object.values(bag).reduce((a,b)=>a+b,0);
const quantityLabel=()=>number(qty())+(qty()===1?' envase':' envases');
const refLabel=p=>p.ref?'Ref. '+p.ref:p.source===4?'Consulta web':'Archivo';
const packLabel=p=>p.pack||'Formato por confirmar';
function sumLabel(data){
 let g=0,ml=0,other=0;
 for(const [id,n] of Object.entries(data)){
  const p=products.get(id);
  if(p.g)g+=p.g*n;else if(p.ml)ml+=p.ml*n;else other+=n;
 }
 return [g?weight(g):'',ml?volume(ml):'',other?(g||ml?'+ ':'')+other+' sin peso indicado':''].filter(Boolean).join(' · ');
}
function count(){
 $('#num').textContent=qty();
 $('.cart').setAttribute('aria-label','Mi pedido, '+quantityLabel());
 $('.fave').classList.toggle('has',favs.size>0);
 save('pedido',bag);save('favoritos',[...favs]);
 $$('[data-bag]').forEach(n=>n.textContent=qty());
}
function canAdd(data){
 return Object.entries(data).every(([id,n])=>products.has(id)&&Number.isInteger(n)&&n>0&&n+(bag[id]||0)<=99999);
}
function mergeOrder(data){
 if(!canAdd(data)){notify('Revisa la cantidad. Máximo 99.999 por artículo.');return false}
 for(const [id,n] of Object.entries(data))bag[id]=(bag[id]||0)+n;
 count();return true;
}
function add(ids,n=1){
 if(!mergeOrder(Object.fromEntries(ids.map(id=>[id,n]))))return false;
 notify(ids.length===1?'Añadido · '+bag[ids[0]]+' en tu pedido':'Selección añadida al pedido');return true;
}
function pic(p){
 if(!p.photo)return '<span class="symbol">'+icon(p.family==='Menaje'?'hat':'box')+'</span>';
 const url=p.photo.startsWith('@')?path(p.photo.slice(1)):'assets/catalogo/'+p.photo+'.webp';
 const isFamily=/^[mh]/.test(p.photo);
 // Dos tiras de fotos ilustrativas en la página de helados del catálogo.
 if(p.photo==='h023-01'||p.photo==='h023-02'){
  const pos=/granada|frutos|fresa|limón|coco|nata/.test(p.name)?'left':/chocolate|moka|turrón|horchata|vainilla/.test(p.name)?'right':'center';
  return '<span class="icePhoto '+pos+'"><img loading="lazy" src="'+url+'" alt="Imagen de la familia de helados"></span>';
 }
 return `<img loading="lazy" class="${isFamily?'familyPic':''}" alt="${isFamily?'Imagen de la familia':clean(p.name)}" src="${url}">`;
}
function heart(p){
 const saved=favs.has(p.id);
 return action('heart',clean(p.id),(saved?'Quitar de favoritos ':'Guardar ')+p.name,icon('heart'),'icon fav '+(saved?'saved':''));
}
function row(id,cartMode=false){
 const p=products.get(id);
 if(!p)return '';
 const name=clean(p.name),key=clean(id);
 const step=cartMode?`<div class="quantity">${action('less',key,'Restar '+p.name,icon('minus'))}<input inputmode="numeric" type="number" min="0" max="99999" data-qty="${key}" aria-label="Cantidad de ${name}" value="${bag[id]}">${action('more',key,'Sumar '+p.name,icon('plus'))}</div>`:
  heart(p)+action('add',key,'Añadir '+p.name,icon('plus'),'icon add');
 return `<div class="row"><button class="item" data-act="detail" data-id="${key}">${pic(p)}<span><small>${refLabel(p)}</small><b>${name}</b><small>${clean(packLabel(p))}${cartMode&&(p.g||p.ml)?' · '+sumLabel({[id]:bag[id]}):''}</small></span></button>${step}</div>`;
}
const rows=ids=>ids.map(id=>row(id)).join('');
const highlights=[['1206','11256','11253','1307'],['9062','9095','10107','52384'],['30255','RU313006','11455','52384'],['2305','12700','9403','RU325006']];
function drawShelf(){
 const cards=(campaign||climate!=='sun')?selection.slice(0,4):highlights[sector];
 $('#featured').innerHTML=cards.map(id=>{
  const p=products.get(id);
  return `<article class="productCard">${heart(p)}<button data-act="detail" data-id="${id}">${pic(p)}<small>${refLabel(p)}</small><b>${p.name}</b></button><div class="between"><span>${packLabel(p)}</span>${action('add',id,'Añadir '+p.name,icon('plus'),'icon add')}</div></article>`;
 }).join('');
}
const newFilters=()=>({q:'',brand:'',family:'',sector:'',format:'',web:false,limit:24,scroll:0});
let catalogState=newFilters(),lastList,returnDetail;
function options(items,selected){
 return items.map(x=>`<option value="${clean(x)}" ${selected===x?'selected':''}>${clean(x)}</option>`).join('');
}
const choices=k=>[...new Set(catalogItems.map(p=>p[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
function catalog(focus=false){
 const st=catalogState;
 const pos=st.scroll;
 const field=(k,label,opts)=>`<select aria-label="${label}" data-filter="${k}"><option value="">${label}</option>${opts}</select>`;
 const filters=field('sector','Sector',sectors.map((s,i)=>`<option value="${i}" ${String(i)===st.sector?'selected':''}>${s.name}</option>`).join(''))+
  field('family','Categoría',options(choices('family'),st.family))+field('brand','Marca',options(choices('brand'),st.brand))+
  field('format','Envase',options(choices('type'),st.format));
 open('Catálogo',`<label class="field">${icon('search')}<input type="search" aria-label="Buscar por nombre o referencia" placeholder="Producto, marca o referencia" id="search" maxlength="120" value="${clean(st.q)}"></label>
 <div class="tabs">${['Productos','Índice web'].map((l,i)=>`<button data-act="tab" data-id="${i}" aria-pressed="${!!i===st.web}">${l} <small>${(i?webItems:catalogItems).length.toLocaleString('de-DE')}</small></button>`).join('')}</div>
 ${st.web?note('Nombres orientativos de la tienda. Abre una ficha para comprobar el formato o añadir una consulta.'):`<div class="filters">${filters}</div>`}
 <div class="between resultsMeta"><span id="matches" role="status"></span>${button('clearFilters','Limpiar','link')}</div><div id="results"></div>
 <div class="dock">${button('cart',icon('bag')+' Revisar mi pedido · <span data-bag>'+qty()+'</span>','dark')}${action('chat','','Pedir por chat',icon('chat'),'icon red')}</div>`,'catalog');
 $('#search').oninput=e=>{st.q=e.target.value;st.limit=24;results()};
 $$('[data-filter]').forEach(el=>el.onchange=()=>{st[el.dataset.filter]=el.value;st.limit=24;results()});
 results();body.scrollTop=pos;if(focus)$('#search').focus();
}
function results(){
 const st=catalogState;
 let hits=findProducts(st.q,st.web?webItems:catalogItems);
 if(!st.web){
  hits=hits.filter(p=>(!st.family||p.family===st.family)&&(!st.brand||st.brand===p.brand)&&(!st.sector||p.segments.includes(st.sector))&&(!st.format||st.format===p.type));
  if(!st.q&&!st.sector&&!st.brand&&!st.family&&!st.format){
   const first=new Set([...highlights[sector],...selection]);
   hits=[...[...first].map(id=>products.get(id)),...hits.filter(p=>!first.has(p.id))];
  }
 }
 $('#matches').textContent=hits.length+(hits.length===1?' resultado':' resultados');
 $('#results').innerHTML=rows(hits.slice(0,st.limit).map(p=>p.id))+(hits.length>st.limit?button('moreResults','Ver más productos','outline wide'):'')+
  (!hits.length?note('Prueba otra palabra o quita un filtro.'):'')+
  (!st.web&&st.q?button('tab','Buscar también en la tienda '+icon('right'),'link wide','1'):'');
}
function list(title,ids,intro){
 lastList=[title,ids,intro];
 open(title,intro+rows(ids)+button('cart','Revisar mi pedido '+icon('bag'),'dark wide'),'list');
}
function favorites(){
 open('Mis favoritos',favs.size?rows([...favs])+button('cart','Ver mi pedido','red wide'):note('Toca el corazón de un artículo para guardarlo aquí.')+button('catalog','Buscar productos','dark wide'),'favs');
}
function detail(id){
 const p=products.get(id);
 if(view!=='detail'){
  const prev=view,y=body.scrollTop;
  returnDetail=()=>{
   const go={catalog:()=>catalog(),list:()=>list(...lastList),cart:()=>cart(),favs:favorites,chat:()=>showChat()};
   if(go[prev]){go[prev]();body.scrollTop=y}else close();
  };
 }
 const title=sourceNames[p.source]+(p.page?' · pág. '+p.page:'');
 open('Ficha de producto',`<div class="photoDetail">${pic(p)}${heart(p)}</div><p class="caption">${/^[mh]/.test(p.photo)?'Imagen ilustrativa de la familia':p.photo?'Imagen de catálogo · orientativa':''}</p>
 <div class="eyebrow">${refLabel(p)}</div><h3 class="productName">${clean(p.name)}</h3>
 <dl>${[['Formato',packLabel(p)],['Marca',p.brand],['Familia',p.family],['En el pedido',bag[id]?String(bag[id]):'']].filter(v=>v[1]).map(([k,v])=>`<div class="between"><dt>${k}</dt><dd>${clean(v)}</dd></div>`).join('')}</dl>
 ${p.url?`<a href="${clean(p.url)}" class="link source" target="_blank" rel="noopener noreferrer">${title} ${icon('up')}</a>`:note(title)}
 ${note(p.review?'Confirma la referencia y el formato con el comercial antes de comprar.':'Precio y disponibilidad sujetos a confirmación.')}
 <form id="addForm" class="inlineForm"><label>Envases<input type="number" inputmode="numeric" min="1" max="99999" required value="1"></label><button class="red" type="submit">${p.source===4?'Añadir consulta':'Añadir al pedido'}</button></form>
 ${p.g?button('calculator','Calcular cantidades','outline wide',clean(p.id)):''}${button('chat','Continuar por chat '+icon('chat'),'link wide')}`,'detail');
 $('#addForm').onsubmit=e=>{e.preventDefault();if(mergeOrder({[id]:Number($('#addForm input').value)}))cart()};
}
$('#homeSearch').onsubmit=e=>{e.preventDefault();catalogState={...newFilters(),q:$('#homeSearch input').value};catalog()};


// Guardar un borrador nunca implica enviarlo. WhatsApp abre su selector sin destinatario.
const savedOrders=read('listas',[]).map(h=>({...h,data:validBag(h.data)})).filter(h=>Object.keys(h.data).length);

function saveOrder(name){
 if(!qty())return;
 const data={...bag},label=name?.trim()||'Pedido de '+sectors[sector].name.toLowerCase();
 const same=savedOrders.findIndex(h=>JSON.stringify(h.data)===JSON.stringify(data)&&(h.name===label||!name));
 if(same===0&&!name)return;
 if(same>=0)savedOrders.splice(same,1);
 savedOrders.unshift({name:label,data,date:new Date().toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'})});
 savedOrders.splice(20);save('listas',savedOrders);
}
function showHistory(){
 const cards=savedOrders.map((h,i)=>`<article class="stored"><small>${clean(h.date||'Lista anterior')}</small><h3>${clean(h.name)}</h3>
 ${Object.entries(h.data).map(([id,n])=>`<p>${n} × ${clean(products.get(id).name)} · ${clean(packLabel(products.get(id)))}</p>`).join('')}
 <div class="between">${button('restore',qty()?'Sumar a mi pedido':'Repetir pedido','dark',i)}${button('deleteList','Eliminar','link',i)}</div></article>`).join('');
 open('Mis listas',note('Pedidos guardados en este navegador, hasta 20 listas. '+
 (qty()?'Puedes sumar los productos a tu pedido actual.':'Recupera una lista para volver a usarla.'))+(cards||note('Aún no tienes listas guardadas.'))+button('cart','Ir a mi pedido','outline wide'),'history');
}
function summary(){
 return ['Hola, me gustaría solicitar presupuesto a El Dúo Harinero.','',...Object.entries(bag).map(([id,n])=>{
  const p=products.get(id);
  return n+' × '+p.name+' · '+packLabel(p)+(p.ref?' · Ref. '+p.ref:'')+(p.source===4?'\n'+p.url:'');
 }),'',quantityLabel()+' · '+sumLabel(bag),'¿Podéis confirmar formatos, precios, disponibilidad y fecha de entrega?','Gracias.'].join('\n');
}
function download(){
 const data='El Dúo Harinero · Solicitud de prueba\n\n'+summary();
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));a.download='mi-pedido-duo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 saveOrder();notify('Lista guardada y descargada');
}
function checkout(){
 if(!qty())return cart();
 const text=summary(),url='https://wa.me/?text='+encodeURIComponent(text);
 open('Preparar WhatsApp',note('Revisa tu solicitud de presupuesto antes de compartirla. La demo no envía pedidos ni confirma existencias.')+
 `<div class="previewText">${clean(text)}</div>`+
 button('copyOrder',icon('copy')+' Copiar mensaje','dark wide')+
 (url.length<7500?`<a class="red wide" id="shareOrder" href="${clean(url)}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp ${icon('up')}</a>`:note('El mensaje es largo. Copia el texto o descarga la lista para compartirla.'))+
 note('Si abres WhatsApp, le pasarás el texto. Tú eliges el destinatario y decides si enviarlo.')+
 button('cart','Volver al pedido','link wide'),'checkout');
 if($('#shareOrder'))$('#shareOrder').onclick=()=>saveOrder();
}
function complementary(){
 const ids=Object.keys(bag);
 const groups=[
  [p=>/harina/i.test(p.name),['7403','11256','7264','11253']],
  [p=>/helado|pistacho/i.test(p.name),['52384','19270','11455','RU313006']],
  [p=>/chocolate|cacao/i.test(p.name),['10107','11455','52384','9062']],
 ];
 const extra=groups.find(([match])=>ids.some(id=>match(products.get(id))))?.[1]||[];
 return [...new Set([...extra,...selection])].filter(id=>!bag[id]&&products.has(id)).slice(0,2);
}
function cart(keep=false){
 const y=keep?body.scrollTop:0;
 const ids=Object.keys(bag);
 const cartBody=ids.length?ids.map(id=>row(id,true)).join('')+
 `<div class="between total"><strong>${quantityLabel()}</strong><strong>${sumLabel(bag)}</strong></div>
 ${ids.some(id=>products.get(id).review)?note('Hay formatos o referencias pendientes de confirmación.'):''}
 ${button('checkout',icon('chat')+' Preparar WhatsApp','red wide')}
 <div class="cartLinks">${button('store',icon('heart')+' Guardar lista','link')}${button('export',icon('download')+' Descargar','link')}</div>
 <div class="subHead">Completa tu pedido</div>${rows(complementary())}`:
 '<div class="empty">'+icon('bag')+'<h3>Tu pedido está vacío</h3></div>';
 open('Mi pedido',note('Simulación · Sin envío ni pago. Confirma los precios y las existencias con tu comercial.')+cartBody+
 button('chat',icon('chat')+(ids.length?' Seguir por chat':' Pedir por chat'),ids.length?'outline wide':'red wide')+
 button('catalog','Seguir explorando','outline wide')+(savedOrders.length?button('history',icon('clock')+' Mis listas y pedidos','outline wide'):'')+
 (ids.length?button('reset','Vaciar lista','link wide'):''),'cart');
 body.scrollTop=y;
}
function changeQuantity(id,n){
 if(!Number.isInteger(n)||n<0||n>99999){notify('Introduce una cantidad entre 0 y 99.999');cart(true);return}
 if(n)bag[id]=n;else delete bag[id];
 count();cart(true);
}
body.addEventListener('change',e=>{
 const id=e.target.dataset.qty;
 if(!id)return;
 if(e.target.value===''){e.target.value=bag[id];return}
 changeQuantity(id,Number(e.target.value));
});
Object.assign(actions,{
 catalog:()=>catalog(),search:()=>catalog(true),sectorCatalog:()=>{catalogState={...newFilters(),sector:String(sector)};catalog()},
 clearFilters:()=>{catalogState={...newFilters(),web:catalogState.web};catalog(true);body.scrollTop=0},
 tab:id=>{const q=catalogState.q;catalogState={...newFilters(),q,web:id==='1'};catalog();body.scrollTop=0},
 moreResults:()=>{const y=body.scrollTop;catalogState.limit+=24;results();body.scrollTop=y},
 detail,back:()=>view==='detail'?returnDetail():view==='checkout'||view==='store'||view==='reset'?cart():view==='delete'?showHistory():close(),
 favs:favorites,cart:()=>cart(),history:showHistory,
 add:id=>{if(!add([id]))return;if(view==='cart')cart(true);if(view==='chat')afterChatAdd(id,1)},
 more:id=>changeQuantity(id,bag[id]+1),less:id=>changeQuantity(id,bag[id]-1),
 checkout,export:download,
 copyOrder:async()=>{
  try{await navigator.clipboard.writeText(summary());saveOrder();notify('Mensaje copiado y lista guardada')}
  catch{const range=document.createRange();range.selectNodeContents($('.previewText'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);notify('Texto seleccionado. Usa la opción Copiar.')}
 },
 store:()=>{
  open('Guardar lista',note('Dale un nombre para repetir este pedido cuando lo necesites.')+`<form id="store"><label>Nombre de la lista<input required maxlength="60" placeholder="Por ejemplo, pedido semanal" value="${sectors[sector].name} · ${new Date().toLocaleDateString('es-ES')}"></label><button class="red wide">Guardar en este dispositivo</button></form>`,'store');
  $('#store').onsubmit=e=>{e.preventDefault();saveOrder($('#store input').value);showHistory()};
 },
 restore:i=>{if(savedOrders[i]&&mergeOrder(savedOrders[i].data))cart()},
 deleteList:i=>open('¿Eliminar la lista?',note(clean(savedOrders[i].name))+button('removeList','Eliminar de este dispositivo','red wide',i)+button('history','Cancelar','outline wide'),'delete'),
 removeList:i=>{savedOrders.splice(i,1);save('listas',savedOrders);showHistory()},
 about:()=>open('Sobre la demo',note('El Dúo Harinero 2.1 · Propuesta de Nodo Studio. Las fichas proceden de Materias primas (2025), Hostelería (2026), una selección de Decoración (2023) y el archivo de la tienda. Las fotos de familia son ilustrativas.')+
 note('El índice web se consulta por separado. Sus nombres se deducen de las direcciones públicas y pueden coincidir con los productos de los catálogos.')+
 note('El asistente interpreta búsquedas y cantidades en este dispositivo. El dictado opcional depende del navegador y puede usar un servicio de voz externo. Los favoritos y las listas se guardan en este navegador.')+
 note('No se tramitan pedidos, pagos ni inscripciones. «Ahora» consulta el tiempo de Madrid sin usar tu ubicación.')+
 '<a class="link wide" target="_blank" rel="noopener" href="https://open-meteo.com/">Datos meteorológicos de Open-Meteo ↗</a>','about')
});
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{$('.floatingChat').hidden=$('.launcher').hidden=entry.isIntersecting;}).observe($('.ask'));

