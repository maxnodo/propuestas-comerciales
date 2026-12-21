'use strict';
// Chat guiado sin servidor. Los mensajes solo duran mientras la página está abierta.
let voice=null,chatDraft='',lastContext='',chatLog=[],choicesByKey=new Map(),seq=0;
function stopVoice(){
 if(voice){voice.onend=voice.onerror=voice.onresult=null;voice.abort();voice=null}
}
function listen(){
 const field=$('#message'),status=$('#dictado'),Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(voice){voice.stop();return}
 if(!Speech||!window.isSecureContext){status.textContent='El dictado no está disponible en este navegador. Escribe o usa el micrófono del teclado.';return}
 const rec=voice=new Speech();rec.lang='es-ES';rec.continuous=false;
 const end=()=>{$('#listen')?.classList.remove('listening');voice=null};
 rec.onresult=e=>{
  field.value=chatDraft=(field.value+' '+e.results[0][0].transcript).trim().slice(0,600);
  status.textContent='Revisa el texto antes de enviarlo.';field.focus();
 };
 rec.onerror=()=>{status.textContent='No he podido oírte. Revisa el permiso del micrófono o escribe tu pedido.';end()};
 rec.onend=()=>{if(status.textContent.startsWith('Escuchando'))status.textContent='Dictado terminado.';end()};
 try{rec.start();$('#listen').classList.add('listening');status.textContent='Escuchando… Toca para parar.'}catch{rec.onerror()}
}
function timeOfDay(){
 const hour=Number(new Intl.DateTimeFormat('es-ES',{hour:'numeric',hourCycle:'h23',timeZone:'Europe/Madrid'}).format(new Date()));
 return period||(hour<12?1:hour<19?2:3);
}
const contextLine=()=>[sectors[sector].name,periods[timeOfDay()],(live?.temp??moods[climate][1])+' °C',campaign?campaigns[campaign][0]:''].filter(Boolean).join(' · ');
const contextKey=()=>[sector,climate,campaign,period,live?.temp,timeOfDay()].join('|');
const starter=()=>['100 kg de harina panificable','2 cajas de cacao IRCA','Helado eco de pistacho','3 cajas de aceite de oliva virgen extra'][sector];
const quick=(id,label,sym)=>button('quick',(sym?icon(sym):'')+label,'quick',id);
function welcome(){
 return `<section class="greeting"><div class="wheatMark">${icon('wheat')}</div>
 <h3>¿Qué necesitas hoy?</h3><p>Escribe tu lista o dime qué cantidad necesitas. Te ayudaré a calcular los envases.</p></section>
 <div class="chatOptions">${quick('order','Hacer un pedido','bag')}${quick('repeat','Repetir pedido','clock')}${quick('find','Buscar producto','search')}${quick('recommend','Recomiéndame',live?.symbol||climate)}${quick('calc','Calcular envases','box')}${quick('call','Mi comercial','phone')}</div>
 <div class="try"><small>Prueba con un ejemplo</small>${quick('example',starter(),'send')}</div>`;
}
function showChat(changed=false){
 const key=contextKey();
 if(lastContext&&lastContext!==key){chatLog=[];choicesByKey.clear();chatDraft=''}
 lastContext=key;
 open('Asistente Dúo',`<button class="context" data-act="personalize">${icon(live?.symbol||climate)}<span>${contextLine()}</span>${icon('tune')}</button>
 <div id="thread" role="log" aria-label="Conversación de pedido"></div>
 <div class="compose">
 <div class="between"><button class="smallLink" data-act="restart">${icon('menu')} Opciones</button><button data-act="cart" class="smallLink bagLink">${icon('bag')} Mi pedido <b data-bag>${qty()}</b></button></div>
 <form id="composer"><textarea rows="1" id="message" aria-label="Escribe tu pedido" maxlength="600" placeholder="Escribe tu pedido…"></textarea>
 <button type="button" class="icon" id="listen" aria-label="Dictar pedido" title="Dictar con el servicio de voz del navegador">${icon('mic')}</button><button class="icon red" type="submit" aria-label="Enviar mensaje">${icon('send')}</button></form>
 <small id="dictado" role="status">Demo sin envíos · Dictado opcional del navegador</small></div>`,'chat');
 const field=$('#message');field.value=chatDraft;
 field.oninput=()=>{chatDraft=field.value;field.style.height='auto';field.style.height=Math.min(96,field.scrollHeight)+'px'};
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#composer').requestSubmit()}};
 $('#composer').onsubmit=e=>{
  e.preventDefault();const text=field.value.trim();if(!text)return;
  stopVoice();field.value=chatDraft='';field.style.height='';ask(text);
 };
 $('#listen').onclick=listen;
 if(changed)recommend();else paintChat();
}
function paintChat(){
 const thread=$('#thread');if(!thread)return;
 thread.innerHTML=chatLog.length?chatLog.map(line=>`<div class="${line.type}">${line.html}</div>`).join(''):welcome();
 if(chatLog.length){
  const first=$$('#thread .said').at(-1)||thread.lastElementChild;
  thread.scrollTop=Math.min(first.offsetTop-10,thread.scrollHeight-thread.clientHeight);
 }
}
function say(text){chatLog.push({type:'said',html:clean(text)})}
function reply(text,html=''){
 chatLog.push({type:'answer',html:(text?'<p>'+clean(text)+'</p>':'')+html});
 if(chatLog.length>40)chatLog=chatLog.slice(-40);
 paintChat();
}
function offer(lines,label='Añadir al pedido'){
 const key=String(++seq);
 choicesByKey.set(key,lines);
 const detail=lines.map(([id,n])=>{
  const p=products.get(id);
  return `<button data-act="detail" data-id="${clean(p.id)}" class="chatLine">${pic(p)}<span><small>${refLabel(p)}</small><b>${clean(p.name)}</b>${n} × ${clean(packLabel(p))}${(p.g||p.ml)&&(n>1||p.pack.includes('×'))?' · '+sumLabel({[id]:n}):''}</span></button>`;
 }).join('');
 return `<div class="offer">${detail}${button('accept',icon('plus')+label,'red wide',key)}</div>`;
}
function recommend(){
 const time=timeOfDay();
 const when=['','Para empezar la jornada','Para el servicio de tarde','Para preparar mañana'][time];
 const extras=[['7403','10107','RU313006','9403'],['11253','9062','52384','19270'],['1206','9095','RU325006','2305']][time-1][sector];
 const candidates=[...new Set([...selection.slice(0,4),extras,...selection])].filter(id=>!bag[id]);
 if(!candidates.length){reply('Ya tienes toda la selección en el pedido.',quick('cart','Revisar pedido','bag'));return}
 const chosen=candidates.slice(0,4);
 if(!campaign&&climate!=='hot'&&!chosen.includes(extras)&&!bag[extras])chosen[3]=extras;
 reply(when+' en '+sectors[sector].name.toLowerCase()+', con '+(live?.temp??moods[climate][1])+' °C en Madrid, te propongo '+profile[0].toLowerCase()+'. '+profile[1]+(qty()?' He omitido lo que ya tienes.':''),
 offer(chosen.map(id=>[id,1]),'Añadir selección')+quick('alternatives','Ver más opciones','right'));
}
function afterChatAdd(id,n){
 const p=products.get(id);
 say('Añadir '+n+' × '+p.name);
 const extra=complementary()[0];
 reply('Ya tienes '+quantityLabel()+' en el pedido. '+sumLabel(bag)+'.',
 quick('cart','Revisar mi pedido','bag')+quick('finish','Preparar WhatsApp','chat')+
 (extra?`<p>¿Te hace falta algo más?</p>${offer([[extra,1]],'Añadir complemento')}`:''));
}
function accept(key){
 const lines=choicesByKey.get(key);if(!lines)return;
 const data={};for(const [id,n] of lines)data[id]=(data[id]||0)+n;
 if(!mergeOrder(data)){reply('Revisa la cantidad. El máximo por producto es 99.999.');return}
 choicesByKey.delete(key);
 for(const line of chatLog)if(line.html.includes('data-act="accept" data-id="'+key+'"')){
  line.html=line.html.replace(`data-act="accept" data-id="${key}"`,`disabled data-id="${key}"`);
 }
 if(lines.length===1)afterChatAdd(...lines[0]);
 else{say('Añadir selección');reply('Listo, ya tienes '+quantityLabel()+' en el pedido. '+sumLabel(bag)+'.',quick('cart','Revisar mi pedido','bag')+quick('finish','Preparar WhatsApp','chat'))}
}
function repeatOrder(){
 if(!savedOrders.length){reply('Aún no tienes listas guardadas en este navegador. Guarda una desde Mi pedido para repetirla.',quick('cart','Mi pedido','bag')+quick('order','Hacer un pedido','plus'));return}
 const h=savedOrders[0];
 reply('Esta es tu última lista, «'+h.name+'». '+(qty()?'Se sumará a tu pedido actual.':''),offer(Object.entries(h.data),'Recuperar lista')+quick('history','Ver mis listas','clock'));
}
function quickAction(id,el){
 const go={cart:()=>cart(),calc:()=>calculator(),call:actions.contact,finish:()=>qty()?checkout():cart(),history:showHistory,alternatives:openSelection,
  find:()=>{catalogState=newFilters();catalog(true)}};
 if(go[id]){go[id]();return}
 if(id==='example'){ask(starter());return}
 if(id==='sample'){ask('100 kg de harina panificable Dúo y 2 cajas de cacao IRCA');return}
 if(id==='order'){
  say('Hacer un pedido');reply('Puedes escribir varios productos separados por comas, por líneas o con «y». También puedes usar la referencia.',quick('sample','Probar una lista de ejemplo','send'));$('#message').focus();return
 }
 say(el.textContent.trim());
 if(id==='repeat')repeatOrder();
 if(id==='recommend')recommend();
}
const wordsToNumber={un:1,una:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,veinte:20,cincuenta:50,cien:100};
function parseLine(text){
 let q=normalize(text).replace(/[¿?¡!]/g,'').replace(/\.$/,'').replace(/\b(hola|quisiera|queria|quiero|necesito|anade|anadir|agrega|agregar|sumame|ponme|dame|busco|buscar|pedir|pedido|por favor|gracias|me gustaria|comprar)\b/g,' ').replace(/\s+/g,' ').trim();
 q=q.replace(/^(un[oa]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|veinte|cincuenta|cien)\b/,k=>wordsToNumber[k]);
 let n=1,amount=0,unit='',box='';
 const size=q.match(/(?:^|\s)(\d+(?:[.,]\d+)?)\s*(kg|kilos?|kilogramos?|g|grs?|gramos?|ml|l|litros?)\b/);
 const pieces=q.match(/^(\d+)\s*(sacos?|cajas?|botes?|envases?|unidades?|bolsas?|cubos?|packs?|uds?|x)\b\.?\s*/);
 const byRef=q.match(/^((?:[a-z]+-?)?\d{3,})\s*(?:x|×)\s*(\d+)$/);
 if(byRef){q=byRef[1];n=+byRef[2]}
 else if(pieces){
  n=+pieces[1];box=pieces[2].replace(/s$/,'');q=q.slice(pieces[0].length).trim();
 }else if(size){
  unit=/^(l|ml)/.test(size[2])?'ml':'g';
  amount=unitNumber(size[1])*(/^(k|l)/.test(size[2])?1000:1);
  q=q.replace(size[0],' ').trim();
 }else{
  const qtyText=q.match(/^(\d+)\s+(?=\S)/);
  if(qtyText){n=+qtyText[1];q=q.slice(qtyText[0].length)}
 }
 q=q.replace(/^(?:de |del |la |el |ref\.? |referencia |codigo )+/,'').trim();
 if(!q||!n||(unit&&!amount)||n>99999||/^[-]/.test(q)||/^[-]/.test(text.trim()))return {q,hits:[]};
 let hits=findProducts(q);
 if(unit)hits=hits.filter(p=>p[unit]);
 if(/^(saco|caja|bote|bolsa|cubo)$/.test(box))hits=hits.filter(p=>p.type===box);
 const matches=hits.map(p=>[p.id,unit?Math.ceil(amount/p[unit]):n]).filter(([,n])=>n<=99999);
 return {q,hits:matches,amount,unit};
}
// Ajustes por referencia o por nombre solo se aplican tras confirmar.
function editRequest(text){
 const removing=text.match(/^(?:quita(?:r|me)?|elimina(?:r)?|borra(?:r)?)\s+(.+?)\.?$/);
 const changing=text.match(/^(?:cambia|cambiar|ajusta|deja|dejame)\s+(.+?)\s+(?:a|en)\s+(\d+)(?:\s+(?:sacos?|cajas?|envases?|unidades?))?\.?$/);
 if(!removing&&!changing)return false;
 const keyword=(removing||changing)[1].replace(/\s+(?:de mi pedido|del pedido|del carrito)$/,'');
 const line=findProducts(keyword,Object.keys(bag).map(id=>products.get(id)));
 const units=changing?Number(changing[2]):0;
 if(line.length!==1||units>99999){
  reply('Para evitar cambiar otra referencia, elige el artículo en Mi pedido.',quick('cart','Editar pedido','bag'));return true;
 }
 const p=line[0],change=units?'Dejar en '+units+(units===1?' envase':' envases'):'Quitar del pedido';
 const key=String(++seq);
 choicesByKey.set(key,{id:p.id,from:bag[p.id],to:units});
 reply('Tienes '+bag[p.id]+' × '+p.name+' ('+packLabel(p)+').',button('applyEdit',change,'quick',key)+quick('cart','Ver pedido','bag'));
 return true;
}
function applyEdit(key){
 const edit=choicesByKey.get(key);
 if(!edit||edit.from!==bag[edit.id]){reply('El pedido ha cambiado. Revisa las cantidades.',quick('cart','Ver pedido','bag'));return}
 choicesByKey.delete(key);
 for(const line of chatLog)line.html=line.html.replace('data-act="applyEdit" data-id="'+key+'"','disabled');
 if(edit.to)bag[edit.id]=edit.to;else delete bag[edit.id];
 count();say(edit.to?'Dejar en '+edit.to:'Quitar del pedido');
 reply(qty()?'Pedido actualizado. '+quantityLabel()+' · '+sumLabel(bag)+'.':'Tu pedido está vacío.',quick('cart','Ver pedido','bag'));
}

function ask(input){
 const text=normalize(input);
 say(input);
 if(/^(hola|buenas|buenos dias|ayuda)[!. ]*$/.test(text)){reply('¡Hola! ¿Preparamos un pedido?',quick('order','Hacer pedido','bag')+quick('recommend','Recomiéndame','wheat'));return}
 if(/^(?:quiero |necesito )?(?:hacer |preparar |realizar )?(?:un )?pedido[.!]?$/.test(text)){reply('Dime los productos y las cantidades que necesitas.',quick('sample','Probar una lista de ejemplo','send'));return}
 if(/repetir|ultimo pedido|lo de siempre|mis listas/.test(text)){repeatOrder();return}
 if(/recom|sugiere|sugerencia|que me aconsejas/.test(text)){recommend();return}
 if(/calcul|receta/.test(text)){reply('Indica las unidades y los gramos por pieza en la calculadora.',quick('calc','Calcular envases','box'));return}
 if(/whatsapp|finalizar|terminar pedido/.test(text)){reply(qty()?'Revisa el resumen antes de compartirlo.':'Tu pedido está vacío.',qty()?quick('finish','Preparar WhatsApp','chat'):quick('order','Hacer pedido','bag'));return}
 if(/comercial|telefono|contacto|horario/.test(text)){reply('Puedes contactar directamente con el equipo comercial.',quick('call','Contacto comercial','phone'));return}
 if(/precio|stock|coste|disponib|cuanto cuesta/.test(text)){reply('El comercial confirma precios y existencias. Puedo preparar una solicitud de presupuesto.',quick('call','Contacto','phone')+quick('cart','Mi pedido','bag'));return}
 if(editRequest(text))return;
 if(/carrito|mi pedido|quitar|elimina|resta|vaci[aá]r/.test(text)){reply('Desde Mi pedido puedes editar las cantidades o quitar productos.',quick('cart','Editar pedido','bag'));return}
 const parts=text.split(/\n|;|,(?!\d)|\s+y\s+(?=\d|un[oa]?\s|dos |tres |cuatro |cinco |seis |siete |ocho |nueve |diez )/).map(x=>x.trim()).filter(Boolean);
 if(!parts.length||parts.length>12){reply('Escribe entre 1 y 12 productos por mensaje.');return}
 const parsed=parts.map(parseLine);
 if(parts.length>1&&parsed.every(a=>a.hits.length===1||(a.q==='harina panificable'&&a.hits[0]?.[0]==='1206'))){
  reply('He encontrado estos formatos para tu lista. Comprueba las cantidades.',offer(parsed.map(a=>a.hits[0]),'Añadir todo'));return
 }
 for(const {q,hits,unit,amount} of parsed){
  if(!hits.length){
   reply(q?'No encuentro un formato compatible con «'+q+'». Prueba otro nombre o la referencia.':'Dime qué producto necesitas y en qué cantidad.',quick('find','Buscar en catálogo','search')+button('webFor','Consultar índice web '+icon('right'),'quick',clean(q)));continue;
  }
  const [id,n]=hits[0],p=products.get(id);
  const preferred=hits.length===1||(q==='harina panificable'&&id==='1206');
  const unitName=p.type==='saco'?'saco':p.type==='caja'?'caja':'envase';
  const prompt=unit?'Para '+(unit==='g'?weight(amount):volume(amount))+' '+(preferred?'necesitas '+n+' '+unitName+(n===1?'.':'s.'):'elige un formato.'):preferred?'Este es el formato que he encontrado.':'Hay varias opciones para «'+q+'». Elige tu formato.';
  reply(prompt,hits.slice(0,preferred?1:3).map(line=>offer([line])).join('')+(hits.length>1?button('alternativesFor','Ver alternativas '+icon('right'),'quick',clean(q)):''));
 }
}
Object.assign(actions,{
 applyEdit,alternativesFor:q=>{catalogState={...newFilters(),q};catalog()},
 webFor:q=>{catalogState={...newFilters(),q,web:true};catalog()},
 chat:()=>showChat(),quick:quickAction,accept,restart:()=>{chatLog=[];choicesByKey.clear();paintChat()}});
count();render();
