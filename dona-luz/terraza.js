(() => {
  const icons = {
    sun: '<circle cx="12" cy="12" r="4.65"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.2 2.2m11.6 11.6L20 20M4 20l2.2-2.2M17.8 6.2L20 4"/>',
    rain: '<path d="M5 15a4.5 4.5 0 0 1 1-9 6.5 6.5 0 0 1 12 3 3.5 3.5 0 0 1 1 7M8 14l-2 5m7-5-3 8m8-8-2 5"/>',
    night: '<path d="M21.5 14.5A10 10 0 0 1 9.5 2.3a10 10 0 1 0 12 12.2ZM17 2v6m-3-3h6"/>',
    live: '<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="9"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
    arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
    drink: '<path d="M3 7h18l-9 9L3 7Zm9 9v6m-4 0h8M14 9l5-8M6 4a3 3 0 1 0-3 5"/>',
    plate: '<path d="M2 17h20M5 20h14M4 15a8 8 0 0 1 16 0M12 7V4m-2 0h4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18m-13 5h3"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
  // Each pair refers to existing dishes in MENU, keeping prices and descriptions in one place.
  const periods = {
    afternoon: ['Tarde',18,15,'Para la tarde'],
    sunset: ['Atardecer',20,14,'Al atardecer'],
    night: ['Noche',21,30,'Para la noche']
  };
  const climates = {
    sun: ['Sol',25,25,21], heat: ['Calor',34,32,29],
    rain: ['Lluvia',18,17,15], cold: ['Frío',11,9,7]
  };
  const ideas = {
    afternoon: {
      sun: ['Una tarde','en Sol.', 'Ensalada de dos tomates con ventresca y un Hugo Spritz de saúco y hierbabuena.', 'tomates','hugo','Hugo Spritz','drink'],
      heat: ['Un respiro','en Madrid.', 'Para las tardes de calor, ensalada de fresas y un Berrylush sin alcohol con albahaca fresca.', 'fresas','berry','Berrylush','drink'],
      rain: ['Llueve en','Montera.', 'Para cuando escampe, nachos con ternera mechada para compartir y un Pisco Punch.', 'nachos','punch','Nachos DoñaLuz'],
      cold: ['Una tarde','a la brasa.', 'Para entrar en calor, sándwich cubano de cerdo marinado y un Cocolicius de coco y jengibre.', 'cubano','coco','Sándwich cubano'],
      mild: ['A media','tarde.', 'Una pausa con causa de pollo, ají y un Hugo Spritz con hierbabuena.', 'causa','hugo','Causa de pollo']
    },
    sunset: {
      sun: ['La última luz','de Madrid.', 'Un Mojito Doña Luz con piña fresca y tacos de langostinos mientras cae el sol sobre Madrid.', 'langostinos','mojito','Mojito Doña Luz','drink'],
      heat: ['Brindis','con hielo.', 'Con este calor, un Doñaluz Spritz de limoncello y mejillones a la chalaca con limón y cilantro.', 'mejillones','spritz','Doñaluz Spritz','drink'],
      rain: ['Madrid bajo','la lluvia.', 'Para la próxima tarde sin lluvia, tacos al pastor con piña y un Doñaluz Sour de maracuyá.', 'pastor','sour','Tacos al pastor'],
      cold: ['Al calor','de la brasa.', 'Mientras baja la temperatura, pollo a la brasa con patatas baby y un Pisco Punch.', 'pollo','punch','Pollo parrillero'],
      mild: ['Cae la tarde','en Madrid.', 'Chicharrón de mar con mayonesa de cilantro y un Doñaluz Sour para acompañar.', 'chicharron','sour','Chicharrón de mar']
    },
    night: {
      sun: ['Se enciende','Madrid.', 'Una cena entre luces con ceviche de corvina en leche de tigre y un Doñaluz Sour.', 'corvina','sour','Ceviche de corvina'],
      heat: ['La noche,','bien fresca.', 'Para una noche cálida, falso ceviche de pulpo y langostinos con una limonada Berrylush.', 'pulpo','berry','Falso ceviche'],
      rain: ['Noche de','lluvia.', 'Elige otra noche para probar el pollo a la brasa con patatas baby y un Doñaluz Spritz.', 'pollo','spritz','Pollo parrillero'],
      cold: ['Noche','de tacos.', 'Tacos al pastor con cerdo marinado y piña, y un Cocolicius sin alcohol con jengibre.', 'pastor','coco','Tacos al pastor'],
      mild: ['Madrid','de noche.', 'Una cena con tacos de langostinos al chipotle y un Pisco Punch de piña y limón.', 'langostinos','punch','Tacos de langostinos']
    }
  };
  Object.assign(icons,{
    afternoon:'<path d="M2 18h20M6 15a6 6 0 0 1 12 0M12 2v3M3 6l2 2m16-2-2 2M2 21h20"/>',
    sunset:'<path d="M2 17h20M6 17a6 6 0 0 1 12 0M12 2v6m-3-3 3 3 3-3M3 8l2 2m16-2-2 2M6 21h12"/>',
    heat:'<path d="M8 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0ZM11 9v8m7-12h3m-3 4h2"/><circle cx="11" cy="17" r="1.5"/>',
    cold:'<path d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3 7l18 10M4 11l4-1-1-4m10 12-1-4 4-1M3 17 21 7M4 13l4 1-1 4M17 6l-1 4 4 1"/>',
    mild:'<path d="M7 18a5 5 0 1 1 .4-10A6.2 6.2 0 0 1 19 11a3.5 3.5 0 0 1-.2 7Z"/>'
  });
  const pad = n => String(n).padStart(2,'0');
  const madrid = new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const api = 'https://api.open-meteo.com/v1/forecast?latitude=40.4176&longitude=-3.7029&current=temperature_2m,weather_code,is_day&daily=sunrise,sunset&timezone=Europe%2FMadrid&forecast_days=1&timeformat=unixtime';
  const weatherName = code => code===0 ? 'Despejado' : code<=2 ? 'Pocas nubes' : code===3 ? 'Nublado' : code<=48 ? 'Niebla' : code>=95 ? 'Tormenta' : (code>=71 && code<=77)||code>=85 ? 'Nieve' : 'Lluvia';

  class MadridRooftop extends HTMLElement {
    connectedCallback() {
      if (this.closest("x-dc")) return;
      const buttons = options => Object.entries(options).map(([key,[label]]) =>
        '<button type="button" data-mode="'+key+'">'+icon(key)+'<span>'+label+'</span></button>').join('');
      this.innerHTML = `
      <div class="sky-photo" aria-hidden="true"><div class="sun"></div><div class="afternoon"></div><div class="night"></div></div>
      <div class="drops" aria-hidden="true">${Array.from({length:48},(_,i)=>'<i style="left:'+(i*37%100)+'%;animation-delay:-'+(i*0.57)+'s;animation-duration:'+(1.6+i%7*.37)+'s"></i>').join('')}</div>
      <div class="sky-body">
        <div class="sky-copy">
          <div class="address">${icon('pin')} Madrid · Puerta del Sol</div>
          <h1><span></span><em></em></h1>
          <p aria-live="polite"></p>
          <div class="sky-actions"><a href="#reservar" class="primary"><span></span>${icon('arrow')}</a><a class="secondary" href="#propuesta">Ver propuesta</a></div>
        </div>
        <aside class="glass" aria-label="El tiempo en Montera 10">
          <div class="conditions"><div><strong>Montera 10</strong><small></small></div><div class="temperature"></div></div>
          <div class="dial">
            <svg viewBox="0 0 320 110" preserveAspectRatio="none" aria-hidden="true">
              <path d="M8 105Q160 -85 312 105" fill="none" stroke="currentColor" opacity=".6" stroke-dasharray="2 5"/>
              <path class="orbit" d="M8 105Q160 -85 312 105" pathLength="1" fill="none" stroke="currentColor"/>
              <circle r="5" fill="currentColor" class="point"/><circle cx="8" cy="105" r="2" fill="currentColor"/><circle cx="312" cy="105" r="2" fill="currentColor"/>
            </svg>
            <div class="digits"></div>
            <div class="caption"></div>
          </div>
          <div class="times"><span></span><span></span></div>
          <a class="pick" href="#propuesta"><span class="pick-icon"></span><span><small></small><strong></strong></span>${icon('arrow')}</a>
        </aside>
      </div>
      <div class="sky-bottom">
        <div class="modes">
          <div role="group" aria-label="Momento del día" class="periods">${buttons(periods)}</div>
          <div role="group" aria-label="Tiempo de la demo" class="climates">${buttons(climates)}</div>
          <button type="button" data-mode="live">${icon('live')}<span>Ahora</span></button>
        </div>
        <div class="weather-note" role="status"></div>
      </div>`;
      this.$ = sel => this.querySelector(sel);
      this.querySelectorAll('button').forEach(button => button.onclick = () => this.select(button.dataset.mode));
      this.period='sunset';
      this.sky='sun';
      this.select('sunset');
      this.timer=setInterval(()=>this.tick(),500);
    }
    disconnectedCallback() {clearInterval(this.timer); this.request?.abort();}
    select(mode) {
      this.request?.abort();
      this.request=null;
      if(mode==='live') return this.refresh();
      if(mode in periods) this.period=mode;
      if(mode in climates) this.sky=mode;
      if(!(this.sky in climates)) this.sky='sun';
      this.$('.weather-note').textContent='';
      this.started=Date.now();
      this.live=null;
      this.tick();
    }
    async refresh() {
      const request=this.request=new AbortController();
      const timeout=setTimeout(()=>request.abort(),8000);
      this.$('.weather-note').textContent='Consultando el tiempo en Madrid…';
      try {
        const response=await fetch(api,{signal:request.signal});
        if(!response.ok) throw Error();
        const {current:c,daily}=await response.json();
        if(request!==this.request) return;
        const sunset=daily.sunset[0]*1000, sunrise=daily.sunrise[0]*1000;
        if(![c.time,c.temperature_2m,c.weather_code,c.is_day,sunrise,sunset].every(Number.isFinite) ||
            Math.abs(Date.now()-c.time*1000)>5400000 || sunrise>=sunset) throw Error();
        const temp=c.temperature_2m, code=c.weather_code;
        const sky=code>=51?'rain':temp<16?'cold':temp>=28?'heat':code>=3||temp<20?'mild':'sun';
        this.live={sunrise,sunset,updated:Date.now(),temp:Math.round(temp),name:weatherName(code),sky};
        this.$('.weather-note').innerHTML='<a href="https://open-meteo.com/" target="_blank" rel="noopener">Tiempo de Madrid · Open-Meteo</a>';
        this.tick();
      } catch {
        if(request!==this.request) return;
        this.sky='sun';
        this.select('sunset');
        this.$('.weather-note').textContent='Tiempo no disponible. Mostrando la demo.';
      } finally {
        clearTimeout(timeout);
        if(this.request===request) this.request=null;
      }
    }
    paint(temp,name,countdown) {
      const {period,sky,live}=this;
      const night=period==='night', wet=sky==='rain';
      const [first,last,desc,food,drink,pick,lead]=ideas[period][sky];
      const beverage=lead==='drink';
      this.dataset.scene=wet?'rain':night?'night':'sun';
      this.dataset.period=period;
      this.dataset.sky=sky;
      this.dataset.source=live?'live':'demo';
      this.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(
        live?b.dataset.mode==='live':[period,sky].includes(b.dataset.mode))));
      const clear=this.$('[data-mode=sun]');
      clear.querySelector('span').textContent=night?'Despejado':'Sol';
      clear.querySelector('svg').outerHTML=icon(night?'night':'sun');
      const snow=wet && live?.name==='Nieve', storm=wet && live?.name==='Tormenta';
      this.$('h1 span').textContent=snow||storm?'Madrid en':first;
      this.$('h1 em').textContent=snow?'blanco.':storm?'tormenta.':last;
      this.$('p').textContent=snow||storm?desc.replace('sin lluvia','despejada'):desc;
      this.$('.primary span').textContent=wet?'Elegir otra fecha':night?'Reservar mesa':'Ver horarios';
      this.$('.primary').toggleAttribute('data-date',wet||!night);
      this.$('.conditions small').textContent=name+' · '+(live?'Ahora':'Demo');
      this.$('.temperature').innerHTML=icon(snow?'cold':night&&sky==='sun'?'night':sky)+temp+'°C';
      this.$('.pick-icon').innerHTML=icon(beverage?'drink':'plate');
      this.$('.pick small').textContent=wet?'Para otra fecha':periods[period][3];
      this.$('.pick strong').textContent=pick;
      this.$('.caption').textContent=countdown?'Hasta la puesta de sol':'Hora de Madrid';
      this.proposal={ids:beverage?[drink,food]:[food,drink],title:wet?'Para otra fecha':periods[period][3]};
      this.dispatchEvent(new CustomEvent('rooftop:proposal',{bubbles:true,detail:this.proposal}));
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for(const target of [this.$('.sky-copy'),this.$('.pick')]) {
          target.getAnimations().forEach(a=>a.cancel());
          target.animate([{opacity:.12,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:570,easing:'ease-out'});
        }
      }
    }
    tick() {
      const now=Date.now(), live=this.live;
      if(live && now-live.updated>900000 && !this.request) this.refresh();
      const elapsed=Math.floor((now-this.started)/1000);
      const [,h,m]=periods[this.period];
      const local=h*60+m+Math.floor(elapsed/60);
      const clock=live?madrid.format(now):pad(Math.floor(local/60)%24)+':'+pad(local%60);
      const left=live?Math.ceil((live.sunset-now)/1000):20*3600+42*60-(h*60+m)*60-elapsed;
      if(live) {
        this.period=now<live.sunrise||left<=0?'night':left<=5400?'sunset':'afternoon';
        this.sky=live.sky;
      } else if(this.period==='afternoon' && left<=5400 && left>0) {
        this.period='sunset';
        this.started=now-(1680-left)*1000;
      } else if(this.period!=='night' && left<=0) {
        this.select('night');
        return;
      }
      const {period,sky}=this;
      const countdown=period==='sunset' && sky!=='rain';
      const climate=climates[sky];
      const temp=live?live.temp:climate[Object.keys(periods).indexOf(period)+1];
      const name=live?live.name:sky==='sun'?'Despejado':climate[0];
      const key=[period,sky,temp,name,!!live].join('/');
      if(key!==this.lastKey){
        this.lastKey=key;
        this.paint(temp,name,countdown);
      }
      const time=countdown?(left>=3600?pad(Math.floor(left/3600))+':':'')+pad(Math.floor(left/60)%60)+':'+pad(left%60):clock;
      const digits=this.$('.digits');
      digits.classList.toggle('long',time.length>5);
      if(digits.textContent!==time) digits.textContent=time;
      this.$('.times span').textContent=countdown?'Madrid · '+clock:'Puerta del Sol';
      this.$('.times span:last-child').textContent=countdown?'Ocaso · '+(live?madrid.format(live.sunset):'20:42'):periods[period][0];
      const progress=countdown?Math.max(.06,1-left/7200):period==='night'?.91:period==='sunset'?.74:.38;
      const orbit=this.$('.orbit');
      orbit.style.strokeDasharray=progress+' 1';
      const point=orbit.getPointAtLength(orbit.getTotalLength()*progress);
      this.$('.point').setAttribute('cx',point.x);
      this.$('.point').setAttribute('cy',point.y);
    }
  }
  customElements.define('madrid-rooftop',MadridRooftop);
})();
