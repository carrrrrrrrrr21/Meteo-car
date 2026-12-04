/* Meteo Car - app.js */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const state = { lat: 44.646, lon: 7.486, place: 'Saluzzo', unit: 'celsius', map: 'radar' };
  const weatherCode = (code) => {
    if (code === 0) return ['Sereno', '☀️'];
    if ([1,2].includes(code)) return ['Poco nuvoloso', '🌤️'];
    if (code === 3) return ['Nuvoloso', '☁️'];
    if ([45,48].includes(code)) return ['Nebbia', '🌫️'];
    if ([51,53,55,56,57].includes(code)) return ['Pioviggine', '🌦️'];
    if ([61,63,65,66,67,80,81,82].includes(code)) return ['Pioggia', '🌧️'];
    if ([71,73,75,77,85,86].includes(code)) return ['Neve', '❄️'];
    if ([95,96,99].includes(code)) return ['Temporale', '⛈️'];
    return ['Variabile', '🌤️'];
  };
  const fmt = (n, digits=0) => Number.isFinite(Number(n)) ? Number(n).toFixed(digits) : '—';
  const setStatus = (msg, error=false) => { const el=$('status'); if(el){el.textContent=msg; el.classList.toggle('error',!!error);} };
  function updateMap() {
    const overlays = { radar: 'radar', wind: 'wind', temp: 'temp' };
    const overlay = overlays[state.map] || 'radar';
    const url = `https://embed.windy.com/embed2.html?lat=${state.lat}&lon=${state.lon}&detailLat=${state.lat}&detailLon=${state.lon}&width=650&height=450&zoom=7&level=surface&overlay=${overlay}&product=ecmwf&menu=&message=true&marker=true&calendar=now&pressure=true&type=map&location=coordinates&detail=true&metricWind=km%2Fh&metricTemp=%C2%B0C`;
    const frame=$('windyMap'); if(frame) frame.src=url;
    const cap=$('mapCaption'); if(cap) cap.textContent=`Mappa ${state.map==='radar'?'radar pioggia':state.map==='wind'?'vento':'temperatura'} fornita da Windy.com.`;
  }
  async function getJson(url) { const r=await fetch(url,{headers:{Accept:'application/json'}}); if(!r.ok) throw new Error(`Servizio meteo non disponibile (${r.status})`); return r.json(); }
  async function loadWeather() {
    setStatus(`Caricamento meteo per ${state.place}…`);
    try {
      const u=state.unit;
      const params = new URLSearchParams({latitude:state.lat,longitude:state.lon,current:'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m',hourly:'temperature_2m,precipitation_probability,weather_code,wind_speed_10m',daily:'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max',forecast_days:'7',timezone:'auto',temperature_unit:u,wind_speed_unit:'kmh'});
      const data=await getJson(`https://api.open-meteo.com/v1/forecast?${params}`);
      const c=data.current, d=data.daily, h=data.hourly;
      $('dashboard')?.classList.remove('hidden');
      $('alerts')?.classList.add('hidden');
      $('placeName').textContent=state.place;
      $('updated').textContent=`Aggiornato: ${new Date(c.time).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})}`;
      $('temperature').textContent=fmt(c.temperature_2m);
      $('degree').textContent=u==='celsius'?'°C':'°F';
      $('condition').textContent=weatherCode(c.weather_code)[0];
      $('currentIcon').textContent=weatherCode(c.weather_code)[1];
      $('feels').textContent=`${fmt(c.apparent_temperature)}${u==='celsius'?'°C':'°F'}`;
      $('humidity').textContent=`${fmt(c.relative_humidity_2m)}%`;
      $('wind').textContent=`${fmt(c.wind_speed_10m)} km/h`;
      $('pressure').textContent=`${fmt(c.pressure_msl)} hPa`;
      $('sunrise').textContent=new Date(d.sunrise[0]).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
      $('sunset').textContent=new Date(d.sunset[0]).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
      const nowIndex=Math.max(0,h.time.findIndex(t=>t>=c.time));
      $('hourly').innerHTML=Array.from({length:24},(_,i)=>{const j=nowIndex+i;if(j>=h.time.length)return '';const [label,icon]=weatherCode(h.weather_code[j]);return `<div class="hour-item"><span>${new Date(h.time[j]).toLocaleTimeString('it-IT',{hour:'2-digit'})}</span><b>${icon}</b><strong>${fmt(h.temperature_2m[j])}°</strong><small>${fmt(h.precipitation_probability[j])}%</small></div>`;}).join('');
      $('daily').innerHTML=d.time.map((day,i)=>{const [label,icon]=weatherCode(d.weather_code[i]);return `<div class="day-item"><span>${new Date(day+'T12:00:00').toLocaleDateString('it-IT',{weekday:'short',day:'2-digit'})}</span><b>${icon} ${label}</b><strong>${fmt(d.temperature_2m_max[i])}° / ${fmt(d.temperature_2m_min[i])}°</strong><small>Pioggia ${fmt(d.precipitation_probability_max[i])}%</small></div>`;}).join('');
      try { await loadAir(); } catch(e) { $('aqiText').textContent='Qualità dell’aria temporaneamente non disponibile'; }
      updateMap();
      setStatus(`Meteo aggiornato per ${state.place}.`);
    } catch (e) {
      setStatus(`${e.message}. Controlla la connessione e riprova.`,true);
      console.error('Meteo Car:',e);
    }
  }
  async function loadAir(){
    const p=new URLSearchParams({latitude:state.lat,longitude:state.lon,current:'european_aqi,pm2_5,pm10,nitrogen_dioxide,ozone',timezone:'auto'});
    const data=await getJson(`https://air-quality-api.open-meteo.com/v1/air-quality?${p}`); const c=data.current;
    const aqi=Math.round(c.european_aqi); $('aqi').textContent=Number.isFinite(aqi)?aqi:'—'; $('aqiBadge').textContent=aqi<=20?'Buona':aqi<=40?'Discreta':aqi<=60?'Moderata':aqi<=80?'Scarsa':'Molto scarsa'; $('aqiText').textContent='Indice europeo di qualità dell’aria';
    $('pm25').textContent=fmt(c.pm2_5,1); $('pm10').textContent=fmt(c.pm10,1); $('no2').textContent=fmt(c.nitrogen_dioxide,1); $('o3').textContent=fmt(c.ozone,1);
  }
  async function searchCity(name){
    const q=name.trim(); if(!q){setStatus('Inserisci il nome di una località.',true);return;}
    setStatus(`Cerco ${q}…`);
    try { const p=new URLSearchParams({name:q,count:1,language:'it',format:'json'}); const g=await getJson(`https://geocoding-api.open-meteo.com/v1/search?${p}`); if(!g.results?.length) throw new Error('Località non trovata'); const r=g.results[0]; state.lat=r.latitude;state.lon=r.longitude;state.place=[r.name,r.admin1,r.country].filter(Boolean).join(', '); await loadWeather(); }
    catch(e){setStatus(`${e.message}. Prova con un altro nome.`,true);}
  }
  $('searchForm')?.addEventListener('submit',e=>{e.preventDefault();searchCity($('cityInput').value);});
  $('unitBtn')?.addEventListener('click',()=>{state.unit=state.unit==='celsius'?'fahrenheit':'celsius';$('unitBtn').textContent=state.unit==='celsius'?'°C':'°F';loadWeather();});
  $('locBtn')?.addEventListener('click',()=>{if(!navigator.geolocation){setStatus('Geolocalizzazione non supportata.',true);return;}setStatus('Rilevo la posizione…');navigator.geolocation.getCurrentPosition(pos=>{state.lat=pos.coords.latitude;state.lon=pos.coords.longitude;state.place='La mia posizione';loadWeather();},()=>setStatus('Posizione non disponibile: autorizza la localizzazione o cerca una città.',true),{enableHighAccuracy:true,timeout:12000});});
  document.querySelectorAll('[data-map]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-map]').forEach(b=>b.classList.toggle('active',b===btn));state.map=btn.dataset.map;updateMap();}));
  $('year').textContent=new Date().getFullYear();
  if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(err=>console.warn('Service worker:',err)));
  loadWeather();
})();
