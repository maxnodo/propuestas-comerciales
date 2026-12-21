document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const root = document.querySelector('#inicio');
  const get = selector => root.querySelector(selector);
  const icons = {
    breakfast: '<path d="M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 10h2a3 3 0 0 1 0 6h-2M6 3l1 3m4-3 1 3"/>',
    brunch: '<path d="M2 17h20M4 17a8 8 0 0 1 16 0M12 9V5m-2 0h4M5 20h14"/>',
    snack: '<path d="M3 12l12-6 6 6v8H3zM3 12h18M3 16h18M13 7c-2-2-1-4 1-5"/>',
    night: '<path d="M20.8 14.3A9.2 9.2 0 0 1 9.7 3.2a9.2 9.2 0 1 0 11.1 11.1ZM17 3v5m-2.5-2.5h5"/>',
    sun: '<circle cx="12" cy="12" r="4.6"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.2 2.2m11.6 11.6L20 20M4 20l2.2-2.2M17.8 6.2L20 4"/>',
    rain: '<path d="M5 15a4.5 4.5 0 0 1 1-9 6.5 6.5 0 0 1 12 3 3.5 3.5 0 0 1 1 7M8 14l-2 5m7-5-3 8m8-8-2 5"/>',
    cold: '<path d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.3 7l17.4 10M4 11l4-1-1-4m10 12-1-4 4-1M3.3 17 20.7 7M4 13l4 1-1 4M17 6l-1 4 4 1"/>',
    cloud: '<path d="M7 18a5 5 0 1 1 .4-10A6.2 6.2 0 0 1 19 11a3.5 3.5 0 0 1-.2 7Z"/>',
    live: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true">'+icons[key]+'</svg>';
  const periods = { breakfast:['Desayuno','09:30'], brunch:['Brunch','12:30'], snack:['Merienda','17:30'], night:['Cierre','21:30'] };
  const skies = { sun:['Sol',26], rain:['Lluvia',14], cold:['Frío',7] };
  const clock = new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const madridDate = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'});
  const forecastUrl = 'https://api.open-meteo.com/v1/forecast?latitude=40.4217&longitude=-3.68304&current=temperature_2m,weather_code,is_day&timezone=Europe%2FMadrid&timeformat=unixtime';
  const photos = {
    'iced-latte.jpeg':'Dos cafés con hielo servidos en una bandeja de MÖOI',
    'desayuno.png':'Mesa de brunch con tostadas, huevos y fruta',
    'tosta.jpeg':'Tosta con aguacate y huevo',
    'frutos-rojos.jpg':'Cheesecake de frutos rojos de MÖOI',
    'dulce-de-leche.jpg':'Cheesecake de dulce de leche de MÖOI',
    'zanahoria.jpg':'Tarta de zanahoria con nueces y crema',
    'sala.png':'Interior de MÖOI Petit en Alcalá 105',
    'vitrina.png':'Pastelería en el mostrador de MÖOI',
    'portada.png':'Tarta con crema y frutos rojos',
    'mesa.jpg':'Desayuno junto a la ventana de MÖOI',
    'alcala.jpeg':'Entrada de MÖOI Petit en Madrid'
  };

  function momentAt(time) {
    const hour=Number(time.slice(0,2));
    if (hour < 9 || hour >= 21) return 'night';
    if (hour < 11) return 'breakfast';
    return hour < 16 ? 'brunch' : 'snack';
  }
  function atmosphere(code,temp) {
    if (code===71 || code===73 || code===75 || code===77 || code===85 || code===86) return ['cold','Nieve'];
    if (code >= 51) return ['rain',code>=95?'Tormenta':'Lluvia'];
    const label=code>=45?'Niebla':code>=3?'Nublado':code>=1?'Sol y nubes':'Despejado';
    return [temp<16?'cold':temp>=23?'sun':'mild',label];
  }
  const meals = {
    breakfast:['Ver desayunos','Desayunos & Meriendas'],
    brunch:['Ver brunch','Brunch: Platones armados'],
    snack:['Ver tartas','Tartas y pastelería'],
    night:['Ver desayunos','Desayunos & Meriendas']
  };
  function recommendation(period, sky, time) {
    const rain=sky==='rain', cold=sky==='cold', warm=sky==='sun';
    if (period==='night') {
      const morning=time<'09:00';
      const drink=rain||cold?'un cacao caliente con canela':'un café con leche';
      return [morning?'¿Nos vemos':'¿Mañana',morning?'a las nueve?':'en MÖOI?',
        (morning?'Hoy abrimos':'Volvemos mañana')+' a las 9:00. Empieza el día con '+drink+' y un croissant artesanal.',morning?'alcala.jpeg':'sala.png'];
    }
    if (period==='breakfast') {
      if (rain) return ['Hoy apetece','cacao.','Cuando llueve en Alcalá, un cacao caliente con canela y un croissant de mantequilla saben aún mejor.','mesa.jpg'];
      if (cold) return ['Una mañana','bien calentita.','Café con leche y una tostada de masa madre con tomate y aceite de oliva para entrar en calor.','vitrina.png'];
      if (warm) return ['¿Hielo o','canela?','Hoy, hielo. Empieza la mañana con un iced latte y un bol de yogur con granola y fruta de temporada.','iced-latte.jpeg'];
      return ['Buenos días,','Madrid.','Una tostada con tomate y aceite de oliva, un café con leche y un rato para ti en Alcalá.','mesa.jpg'];
    }
    if (period==='brunch') {
      if (rain) return ['Llueve fuera.','Brunch dentro.','Una mesa junto al cristal, huevos revueltos con tosta y un cacao con canela. Pide el Platón Möoi.','desayuno.png'];
      if (cold) return ['Brunch para','entrar en calor.','El Platón Möoi combina huevos revueltos, aguacate y tosta de masa madre. Acompáñalo con un café con leche.','tosta.jpeg'];
      if (warm) return ['Brunch','al sol.','Prueba el Platón Möoi con huevos revueltos, aguacate y fruta fresca. Para beber, un iced latte.','desayuno.png'];
      return ['Un brunch','sin prisa.','El Platón verde lleva hummus, falafel y quinoa. Pídelo con un café con leche.','sala.png'];
    }
    if (rain) return ['Hoy apetece','cacao.','Un cacao caliente con canela, una porción de cheesecake de dulce de leche y la lluvia al otro lado del cristal.','dulce-de-leche.jpg'];
    if (cold) return ['Una pausa,','algo dulce.','Una porción de tarta de zanahoria con nueces y un cacao caliente para esta tarde fría.','zanahoria.jpg'];
    if (warm) return ['La tarde,','con hielo.','Un iced latte y una porción de cheesecake de frutos rojos. La merienda más fresca de Alcalá.','frutos-rojos.jpg'];
    return ['¿Merendamos','juntos?','Una porción de cheesecake de dulce de leche y un café con leche para hacer una pausa.','dulce-de-leche.jpg'];
  }

  let period='breakfast', sky='sun', mode='demo', weather, pending, lastRender='', nextUpdate=0;
  let imageVersion=0;
  function showPhoto(file) {
    const container=get('.photos'), version=++imageVersion;
    const current=container.querySelector('.visible');
    if(current.getAttribute('src')==='./assets/'+file) return;
    const img=new Image();
    img.alt=photos[file];
    img.src='./assets/'+file;
    img.decode().then(()=>{
      if(version!==imageVersion) return;
      container.append(img);
      img.getBoundingClientRect();
      img.classList.add('visible');
      current.classList.remove('visible');
      current.alt='';
      setTimeout(()=>current.remove(),900);
    }).catch(()=>{if(version===imageVersion && file!=='portada.png') showPhoto('portada.png');});
  }
  function announce(text) {
    get('.source').textContent=text;
  }
  function render() {
    const live=mode==='live', fallback=mode==='fallback';
    const time=mode==='demo'?periods[period][1]:clock.format(new Date());
    if(live) {
      period=momentAt(time);
      sky=weather.kind;
    }
    const closed=period==='night';
    const temp=live?weather.temp:skies[sky]?.[1];
    const label=live?weather.label:closed && sky==='sun'?'Despejado':skies[sky]?.[0];
    const signature=[period,sky,mode,temp,label,time<'09:00'].join('/');
    get('.place span').textContent=fallback?time+' · Madrid':time+' · '+label;
    if(lastRender===signature) return;
    if(lastRender) document.dispatchEvent(new CustomEvent('mooi:clear'));

    lastRender=signature;
    root.dataset.period=fallback?'default':period;
    root.dataset.sky=fallback?'default':sky;
    root.dataset.mode=mode;
    const [line1,line2,body,file]=fallback?['MÖOI Petit','en Alcalá.','Cocina artesanal, pastelería de cada mañana y un lugar para quedarse en el barrio de Salamanca.','portada.png']:recommendation(period,sky,time);
    showPhoto(file);
    get('.condition-icon').innerHTML=icon(fallback?'live':sky==='rain'?'rain':sky==='cold'?'cold':(live?!weather.day:closed)?'night':live && weather.code>=2?'cloud':'sun');
    get('.degrees strong').textContent=fallback?'':temp+' °C';
    get('.forecast small').textContent=fallback?'Sin datos':live?'Ahora':'Demo';
    get('.eyebrow span').textContent=fallback?'Alcalá 105':closed?'Fuera de horario':periods[period][0]+' en MÖOI';
    get('h1').classList.toggle('long',Math.max(line1.length,line2.length)>11);
    get('h1 span').textContent=line1;
    get('h1 em').textContent=line2;
    get('.suggestion p').textContent=body;
    get('.to-menu span').textContent=fallback?'Ver la carta':meals[period][0];
    get('.book').textContent='Reservar mesa';
    get('.live').setAttribute('aria-pressed',String(live));
    root.querySelectorAll('[data-choice]').forEach(btn=>{
      const active=mode==='demo' && [period,sky].includes(btn.dataset.choice);
      btn.setAttribute('aria-pressed',String(active));
    });
    get('[data-choice="sun"] .icon').innerHTML=icon(closed?'night':'sun');
    get('[data-choice="sun"] .text').textContent=closed?'Despejado':'Sol';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      get('.suggestion').animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:570,easing:'ease-out'});
      get('.degrees').animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:400});
    }
  }

  async function liveWeather(){
    pending?.abort();
    const request=pending=new AbortController();
    const timeout=setTimeout(()=>request.abort(),8000);
    announce('Consultando el tiempo en Alcalá 105…');
    try {
      const response=await fetch(forecastUrl,{signal:request.signal});
      if(!response.ok) throw Error();
      const {current:c}=await response.json();
      if(request!==pending) return;
      if(![c.time,c.temperature_2m,c.weather_code].every(Number.isFinite) || Math.abs(Date.now()-c.time*1000)>5400000) throw Error();
      const [kind,label]=atmosphere(c.weather_code,c.temperature_2m);
      weather={kind,label:!c.is_day && label==='Sol y nubes'?'Algo nublado':label,day:c.is_day,temp:Math.round(c.temperature_2m),code:c.weather_code};
      mode='live';
      nextUpdate=Date.now()+900000;
      get('.source').innerHTML='<a href="https://open-meteo.com/" target="_blank" rel="noopener">Tiempo en Madrid · Open-Meteo</a>';
      render();
    } catch {
      if(pending!==request) return;
      mode='fallback';
      announce('Tiempo no disponible. Pulsa Ahora para reintentar.');
      render();
    } finally {
      clearTimeout(timeout);
      if(pending===request) pending=null;
    }
  }
  for(const [selector,values] of [['.periods',periods],['.skies',skies]]){
    for(const [key,[name]] of Object.entries(values)){
      const btn=document.createElement('button');
      btn.type='button';
      btn.dataset.choice=key;
      btn.innerHTML='<span class="icon">'+icon(key)+'</span><span class="text">'+name+'</span>';
      btn.onclick=()=>{
        pending?.abort();
        pending=null;
        if(key in periods) period=key;
        else sky=key;
        if(!(sky in skies)) sky='sun';
        mode='demo';
        announce('');
        render();
      };
      get(selector).append(btn);
    }
  }
  get('.live').insertAdjacentHTML('afterbegin',icon('live'));
  get('.live').onclick=liveWeather;
  get('.showers').innerHTML=Array.from({length:42},(_,i)=>'<i style="left:'+(i*37%100)+'%;animation-delay:-'+i*.55+'s;animation-duration:'+(1.6+i%7*.49)+'s"></i>').join('');
  setInterval(()=>{
    if(mode==='demo') return;
    if(mode==='live' && Date.now()>=nextUpdate && !pending) liveWeather();
    render();
  },10000);

  // Only hide the floating chat when it overlaps the demo controls on small screens.
  const controls=get('.controls');
  function clearControls(){
    const rect=controls.getBoundingClientRect();
    root.classList.toggle('chat-overlap',rect.bottom>innerHeight-60 && rect.top<innerHeight);
  }
  window.addEventListener('scroll',clearControls,{passive:true});
  window.addEventListener('resize',clearControls);
  new ResizeObserver(clearControls).observe(root);

  function featuredDish(category) {
    if(mode==='fallback') return '';
    if(category==='Bebidas'){
      if(sky==='rain'||(period==='snack' && sky==='cold')) return 'Cacao latte';
      return sky==='sun'?'Iced latte':'Café con leche';
    }
    if(period==='night') return 'Croissant artesanal';
    if(period==='brunch') return sky==='mild'?'Platón verde':'Platón Möoi';
    if(period==='snack') {
      if(sky==='cold') return 'Mini carrot cake';
      return sky==='sun'?'Cheesecake de frutos rojos':'Cheesecake de dulce de leche';
    }
    if(sky==='sun') return 'Yogur, granola y fruta de temporada';
    if(sky==='rain') return 'Croissant artesanal';
    return 'Tostada de masa madre con tomate';
  }

  function openMenu(category){
    document.dispatchEvent(new CustomEvent('mooi:menu',{detail:{category,featured:featuredDish(category)}}));
    document.getElementById('carta').scrollIntoView();
  }
  get('.to-menu').onclick=e=>{
    e.preventDefault();
    openMenu(mode==='fallback'?meals.breakfast[1]:meals[period][1]);
  };
  get('.drinks').onclick=e=>{e.preventDefault();openMenu('Bebidas');};

  const dialog=document.querySelector('#visit'), form=dialog.querySelector('form');
  const guests=form.elements.guests,date=form.elements.date;
  for(let n=1;n<=8;n++) guests.add(new Option(n+(n===1?' persona':' personas'),String(n)));
  const resetNote=()=>{form.querySelector('[role=status]').textContent='No se enviará ninguna solicitud al restaurante.';};
  document.addEventListener('click',event=>{
    if(!event.target.closest('[data-book]'))return;
    const today=madridDate.format(new Date());
    const next=new Date(today+'T12:00:00Z');
    next.setUTCDate(next.getUTCDate()+1);
    const time=mode==='demo'?periods[period][1]:clock.format(new Date());
    date.min=time>='21:00'?next.toISOString().slice(0,10):today;
    date.value=date.min;
    guests.value='2';
    resetNote();
    dialog.showModal();
  });
  form.oninput=resetNote;
  form.onsubmit=e=>{
    e.preventDefault();
    const pretty=new Intl.DateTimeFormat('es-ES',{dateStyle:'long',timeZone:'Europe/Madrid'}).format(new Date(date.value+'T12:00:00Z'));
    form.querySelector('[role=status]').textContent=pretty+' · '+guests.selectedOptions[0].text+'. Esta demo no consulta disponibilidad real ni confirma reservas.';
  };
  form.querySelector('.dismiss').onclick=()=>dialog.close();
  render();
}, {once:true});
