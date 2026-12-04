"use strict";

/* Mostra eventuali errori JavaScript invece di lasciare l’app bloccata */
window.addEventListener("error", event => {
  const status = document.getElementById("status");

  if (status) {
    status.classList.remove("hidden");
    status.textContent =
      "Errore dell’app: " + (event.message || "errore sconosciuto");
  }

  console.error(event.error || event.message);
});

const state = {
  unit: "celsius",
  place: null,
  weather: null,
  air: null
};

const weatherIcons = {
  0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️",
  45: "🌫️", 48: "🌫️",
  51: "🌦️", 53: "🌦️", 55: "🌦️",
  61: "🌧️", 63: "🌧️", 65: "🌧️",
  71: "🌨️", 73: "🌨️", 75: "🌨️",
  77: "🌨️",
  80: "🌦️", 81: "🌧️", 82: "🌧️",
  85: "🌨️", 86: "🌨️",
  95: "⛈️", 96: "⛈️", 99: "⛈️"
};

const weatherDescriptions = {
  0: "Sereno",
  1: "Poco nuvoloso",
  2: "Parzialmente nuvoloso",
  3: "Nuvoloso",
  45: "Nebbia",
  48: "Nebbia con brina",
  51: "Pioviggine leggera",
  53: "Pioviggine",
  55: "Pioviggine intensa",
  61: "Pioggia leggera",
  63: "Pioggia",
  65: "Pioggia forte",
  71: "Neve leggera",
  73: "Neve",
  75: "Neve forte",
  77: "Granelli di neve",
  80: "Rovesci leggeri",
  81: "Rovesci",
  82: "Rovesci forti",
  85: "Rovesci di neve",
  86: "Rovesci di neve forti",
  95: "Temporali",
  96: "Temporali con grandine",
  99: "Temporali forti con grandine"
};

const funnyWeather = {
  0: { emoji: "😎☀️", joke: "Cielo pulito: il sole ha deciso di fare overtime." },
  1: { emoji: "🙂🌤️", joke: "Poco nuvoloso: il sole fa il timido, ma c’è." },
  2: { emoji: "🤨⛅", joke: "Nuvole in modalità “forse esco, forse no”." },
  3: { emoji: "😴☁️", joke: "Cielo grigio: le nuvole hanno preso il giorno libero." },
  45: { emoji: "👻🌫️", joke: "Nebbia: modalità film horror, ma senza mostri." },
  48: { emoji: "🥶🌫️", joke: "Nebbia gelata: il mondo è in modalità soft-focus." },
  51: { emoji: "🤏💧", joke: "Pioviggine: pioggia in versione economy." },
  53: { emoji: "💧🙂", joke: "Pioviggine costante: prendi l’ombrello, non fare l’eroe." },
  55: { emoji: "💦😅", joke: "Pioviggine intensa: l’atmosfera ha scelto la modalità doccia." },
  61: { emoji: "☔🙂", joke: "Pioggia leggera: perfetta per un caffè e zero ambition." },
  63: { emoji: "🌧️😤", joke: "Pioggia vera: l’ombrello oggi non è un’opinione." },
  65: { emoji: "🌊😱", joke: "Pioggia forte: fuori ci si va solo se davvero necessario." },
  71: { emoji: "❄️🙂", joke: "Neve leggera: scenografia natalizia, senza impegno." },
  73: { emoji: "⛄🥶", joke: "Neve: costruisci un pupazzo, poi torna al caldo." },
  75: { emoji: "🌨️🥶", joke: "Neve forte: il meteo ha scelto la modalità freezer." },
  77: { emoji: "🌨️🤷", joke: "Granelli di neve: l’inverno sta facendo i capricci." },
  80: { emoji: "🌦️🤷", joke: "Rovesci: il cielo sta facendo i capricci." },
  81: { emoji: "🌧️🏃", joke: "Rovesci intensi: corri, ma con stile." },
  82: { emoji: "⛈️😱", joke: "Rovesci violenti: resta al coperto e guarda dalla finestra." },
  85: { emoji: "🌨️🙂", joke: "Rovesci di neve: l’inverno ha premuto il pulsante sbagliato." },
  86: { emoji: "🌨️🥶", joke: "Rovesci di neve forti: modalità pupazzo di neve attivata." },
  95: { emoji: "⛈️⚡", joke: "Temporale: Zeus ha perso le chiavi di casa." },
  96: { emoji: "⛈️🫣", joke: "Temporale con grandine: meglio restare dentro." },
  99: { emoji: "🌩️😬", joke: "Temporale forte: modalità “non aprire la porta”." }
};

const nightWeather = {
  emoji: "🌙✨",
  joke: "Notte serena: le stelle stanno facendo overtime."
};

const elements = {
  status: document.getElementById("status"),
  alerts: document.getElementById("alerts"),
  dashboard: document.getElementById("dashboard"),
  placeName: document.getElementById("placeName"),
  updated: document.getElementById("updated"),
  currentIcon: document.getElementById("currentIcon"),
  temperature: document.getElementById("temperature"),
  degree: document.getElementById("degree"),
  condition: document.getElementById("condition"),
  feels: document.getElementById("feels"),
  humidity: document.getElementById("humidity"),
  wind: document.getElementById("wind"),
  pressure: document.getElementById("pressure"),
  sunrise: document.getElementById("sunrise"),
  sunset: document.getElementById("sunset"),
  hourly: document.getElementById("hourly"),
  daily: document.getElementById("daily"),
  aqi: document.getElementById("aqi"),
  aqiText: document.getElementById("aqiText"),
  aqiBadge: document.getElementById("aqiBadge"),
  pm25: document.getElementById("pm25"),
  pm10: document.getElementById("pm10"),
  no2: document.getElementById("no2"),
  o3: document.getElementById("o3"),
  windyMap: document.getElementById("windyMap"),
  mapCaption: document.getElementById("mapCaption"),
  unitBtn: document.getElementById("unitBtn"),
  installBtn: document.getElementById("installBtn"),
  searchForm: document.getElementById("searchForm"),
  cityInput: document.getElementById("cityInput"),
  locBtn: document.getElementById("locBtn"),
  year: document.getElementById("year"),
  widgetPlace: document.getElementById("widgetPlace"),
  widgetCondition: document.getElementById("widgetCondition"),
  widgetIcon: document.getElementById("widgetIcon"),
  widgetJoke: document.getElementById("widgetJoke"),
  widgetTemp: document.getElementById("widgetTemp"),
  widgetRain: document.getElementById("widgetRain"),
  widgetStrip: document.getElementById("widgetStrip"),
  widgetAqi: document.getElementById("widgetAqi"),
  widgetWind: document.getElementById("widgetWind"),
  widgetFeels: document.getElementById("widgetFeels"),
  openDashboard: document.getElementById("openDashboard")
};

/* Modalità widget */
function showWidgetMode() {
  document.body.classList.add("widget-open");
  document.body.classList.remove("dashboard-open");
}

function showFullDashboard() {
  document.body.classList.remove("widget-open");
  document.body.classList.add("dashboard-open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

showWidgetMode();

elements.openDashboard?.addEventListener("click", () => {
  showFullDashboard();
  history.pushState(null, "", "#dashboard");
});

window.addEventListener("popstate", () => {
  if (location.hash === "#dashboard") {
    showFullDashboard();
  } else {
    showWidgetMode();
  }
});

/* Emoji e joke */
function getWeatherPersonality(code, isNight = false) {
  if (isNight && [0, 1].includes(Number(code))) {
    return nightWeather;
  }

  return funnyWeather[Number(code)] || {
    emoji: "🤔🌤️",
    joke: "Meteo in modalità mistero: meglio avere un ombrello con sé."
  };
}

function getBrutalWeatherJoke({
  code = 0,
  temperature = 15,
  wind = 0,
  isNight = false
} = {}) {
  const raining = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99]
    .includes(Number(code));

  const snowing = [71, 73, 75, 77, 85, 86].includes(Number(code));
  const windy = Number(wind) >= 20;
  const cold = Number(temperature) < 10;

  if ((raining || snowing) && windy) {
    return {
      emoji: "🌧️💨😤",
      joke: "Tempo di merda, car: pioggia e vento. Restacene a casa."
    };
  }

  if (cold && windy) {
    return {
      emoji: "🥶💨👀",
      joke: "Vento di merda, car: occhi che fa freddo."
    };
  }

  if (raining && windy) {
    return {
      emoji: "☔💨🙄",
      joke: "Pioggia e vento: l’ombrello oggi sta litigando con te."
    };
  }

  if (cold) {
    return {
      emoji: "🥶🧣",
      joke: "Fa freddo: vestiti come se uscissi in missione artica."
    };
  }

  if (windy) {
    return {
      emoji: "💨😤",
      joke: "Vento forte: tieni salda la pettinatura, se ce l’hai ancora."
    };
  }

  return null;
}

/* Utility */
function formatTemp(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "—";
  }

  if (state.unit === "fahrenheit") {
    return `${Math.round(Number(value) * 9 / 5 + 32)}°F`;
  }

  return `${Math.round(Number(value))}°C`;
}

function formatTime(value) {
  if (!value) return "—";

  return new Date(value).toLocaleTimeString("it-IT", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function isNightNow() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 6;
}

function getAqiInfo(aqi) {
  if (!aqi) {
    return {
      label: "—",
      text: "In attesa dei dati…",
      color: "var(--muted)"
    };
  }

  if (aqi <= 20) {
    return {
      label: "Buona",
      text: "Aria pulita: respira tranquillo. 🌿",
      color: "#7ee0c1"
    };
  }

  if (aqi <= 40) {
    return {
      label: "Discreta",
      text: "Qualità dell’aria accettabile. 🙂",
      color: "#a8e063"
    };
  }

  if (aqi <= 60) {
    return {
      label: "Media",
      text: "Aria mediocre: se sei sensibile, fai attenzione. 😐",
      color: "#ffd166"
    };
  }

  if (aqi <= 80) {
    return {
      label: "Scarsa",
      text: "Aria poco salubre: limita le attività intense all’aperto. 😷",
      color: "#ff9f43"
    };
  }

  if (aqi <= 100) {
    return {
      label: "Molto scarsa",
      text: "Aria scadente: meglio evitare sforzi all’aperto. 😬",
      color: "#ff7a7a"
    };
  }

  return {
    label: "Estremamente scarsa",
    text: "Aria molto inquinata: resta al chiuso se possibile. ☢️",
    color: "#c0392b"
  };
}

/* Widget */
function updateWidget({
  place = "—",
  temperature = null,
  condition = "—",
  code = 2,
  isNight = false,
  rain = "—",
  wind = 0,
  feels = "—",
  aqi = "—"
} = {}) {
  const normal = getWeatherPersonality(code, isNight);

  const brutal = getBrutalWeatherJoke({
    code,
    temperature,
    wind,
    isNight
  });

  const joke = brutal || normal;

  if (elements.widgetPlace) {
    elements.widgetPlace.textContent = place;
  }

  if (elements.widgetTemp) {
    elements.widgetTemp.textContent =
      formatTemp(temperature).replace("°C", "").replace("°F", "");
  }

  if (elements.widgetCondition) {
    elements.widgetCondition.textContent = condition;
  }

  if (elements.widgetIcon) {
    elements.widgetIcon.textContent = joke.emoji;
  }

  if (elements.widgetJoke) {
    elements.widgetJoke.textContent = joke.joke;
  }

  if (elements.widgetRain) {
    elements.widgetRain.textContent = rain;
  }

  if (elements.widgetWind?.querySelector("b")) {
    elements.widgetWind.querySelector("b").textContent =
      `${Math.round(Number(wind) || 0)} km/h`;
  }

  if (elements.widgetFeels?.querySelector("b")) {
    elements.widgetFeels.querySelector("b").textContent = feels;
  }

  if (elements.widgetAqi?.querySelector("b")) {
    elements.widgetAqi.querySelector("b").textContent = aqi;
  }
}

function updateWidgetStrip(hourly) {
  if (!elements.widgetStrip || !hourly?.time) return;

  const now = Date.now();

  const hours = hourly.time
    .map((time, index) => ({ time, index }))
    .filter(item => new Date(item.time).getTime() >= now)
    .slice(0, 8);

  elements.widgetStrip.innerHTML = hours.map(item => {
    const date = new Date(item.time);
    const code = hourly.weather_code[item.index];
    const temperature = hourly.temperature_2m[item.index];
    const personality = getWeatherPersonality(code);

    return `
      <div class="widget-hour">
        <time>${String(date.getHours()).padStart(2, "0")}:00</time>
        <span class="emoji">${personality.emoji}</span>
        <b>${formatTemp(temperature)}</b>
      </div>
    `;
  }).join("");
}

/* Dashboard */
function renderCurrent(place, weather) {
  const current = weather?.current;

  if (!current) {
    elements.status.classList.remove("hidden");
    elements.status.textContent = "Dati meteo non disponibili.";
    return;
  }

  const code = current.weather_code;
  const description = weatherDescriptions[code] || "Condizioni non disponibili";
  const isNight = current.is_day === 0 || isNightNow();

  elements.dashboard?.classList.remove("hidden");
  elements.status?.classList.add("hidden");

  if (elements.placeName) {
    elements.placeName.textContent = place.name;
  }

  if (elements.updated) {
    elements.updated.textContent =
      `Aggiornato alle ${formatTime(new Date())}`;
  }

  if (elements.currentIcon) {
    elements.currentIcon.textContent = weatherIcons[code] || "🌡️";
  }

  if (elements.temperature) {
    elements.temperature.textContent =
      formatTemp(current.temperature_2m)
        .replace("°C", "")
        .replace("°F", "");
  }

  if (elements.degree) {
    elements.degree.textContent =
      state.unit === "fahrenheit" ? "°F" : "°C";
  }

  if (elements.condition) {
    elements.condition.textContent = description;
  }

  if (elements.feels) {
    elements.feels.textContent = formatTemp(current.apparent_temperature);
  }

  if (elements.humidity) {
    elements.humidity.textContent = `${current.relative_humidity_2m}%`;
  }

  if (elements.wind) {
    elements.wind.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  }

  if (elements.pressure) {
    elements.pressure.textContent = `${Math.round(current.pressure_msl)} hPa`;
  }

  if (elements.sunrise) {
    elements.sunrise.textContent = formatTime(weather.daily?.sunrise?.[0]);
  }

  if (elements.sunset) {
    elements.sunset.textContent = formatTime(weather.daily?.sunset?.[0]);
  }

  updateWidget({
    place: place.name,
    temperature: current.temperature_2m,
    condition: description,
    code,
    isNight,
    rain: getNextRain(weather),
    wind: current.wind_speed_10m,
    feels: formatTemp(current.apparent_temperature),
    aqi: state.air?.current?.european_aqi
      ? Math.round(state.air.current.european_aqi)
      : "—"
  });

  updateWidgetStrip(weather.hourly);
}

function getNextRain(weather) {
  const now = Date.now();

  const nextRain = weather?.hourly?.time
    ?.map((time, index) => ({
      time,
      probability: weather.hourly.precipitation_probability[index]
    }))
    ?.filter(item => new Date(item.time).getTime() >= now)
    ?.find(item => item.probability >= 50);

  if (!nextRain) {
    return "Nessuna pioggia imminente";
  }

  const minutes = Math.max(
    0,
    Math.round((new Date(nextRain.time) - now) / 60000)
  );

  return `Tra ${minutes} min · ${nextRain.probability}%`;
}

function renderHourly(weather) {
  if (!elements.hourly || !weather?.hourly?.time) return;

  const now = Date.now();

  const hours = weather.hourly.time
    .map((time, index) => ({ time, index }))
    .filter(item => new Date(item.time).getTime() >= now)
    .slice(0, 24);

  elements.hourly.innerHTML = hours.map(item => {
    const date = new Date(item.time);
    const code = weather.hourly.weather_code[item.index];
    const temperature = weather.hourly.temperature_2m[item.index];
    const probability = weather.hourly.precipitation_probability[item.index];

    return `
      <div class="hour">
        <time>${String(date.getHours()).padStart(2, "0")}:00</time>
        <div class="icon">${weatherIcons[code] || "🌡️"}</div>
        <div class="temp">${formatTemp(temperature)}</div>
        <small>Pioggia ${probability}%</small>
      </div>
    `;
  }).join("");
}

function renderDaily(weather) {
  if (!elements.daily || !weather?.daily?.time) return;

  elements.daily.innerHTML = weather.daily.time.map((date, index) => {
    const day = new Date(date);
    const code = weather.daily.weather_code[index];
    const name = index === 0
      ? "Oggi"
      : day.toLocaleDateString("it-IT", { weekday: "long" });

    return `
      <div class="day">
        <span class="name">${name}</span>
        <span>${weatherIcons[code] || "🌡️"}</span>
        <span></span>
        <span class="temp">
          ${formatTemp(weather.daily.temperature_2m_min[index])} /
          ${formatTemp(weather.daily.temperature_2m_max[index])}
        </span>
      </div>
    `;
  }).join("");
}

function renderAir(air) {
  const aqi = air?.current?.european_aqi;

  if (!aqi) {
    if (elements.aqi) elements.aqi.textContent = "—";
    if (elements.aqiText) {
      elements.aqiText.textContent = "Dati qualità dell’aria non disponibili.";
    }
    if (elements.aqiBadge) elements.aqiBadge.textContent = "—";
    return;
  }

  const info = getAqiInfo(Math.round(aqi));

  if (elements.aqi) {
    elements.aqi.textContent = Math.round(aqi);
  }

  if (elements.aqiText) {
    elements.aqiText.textContent = info.text;
  }

  if (elements.aqiBadge) {
    elements.aqiBadge.textContent = info.label;
    elements.aqiBadge.style.color = info.color;
    elements.aqiBadge.style.borderColor = info.color;
  }

  if (elements.pm25) {
    elements.pm25.textContent = air.current.pm2_5
      ? Math.round(air.current.pm2_5)
      : "—";
  }

  if (elements.pm10) {
    elements.pm10.textContent = air.current.pm10
      ? Math.round(air.current.pm10)
      : "—";
  }

  if (elements.no2) {
    elements.no2.textContent = air.current.nitrogen_dioxide
      ? Math.round(air.current.nitrogen_dioxide)
      : "—";
  }

  if (elements.o3) {
    elements.o3.textContent = air.current.ozone
      ? Math.round(air.current.ozone)
      : "—";
  }
}

/* Mappa Windy */
const windyLayers = {
  radar: "rain",
  wind: "wind",
  temp: "temp"
};

function updateMap(layer = "radar") {
  if (!elements.windyMap || !state.place) return;

  const { latitude, longitude } = state.place;

  elements.windyMap.src =
    "https://embed.windy.com/embed2.html" +
    `?lat=${latitude}&lon=${longitude}&zoom=7&level=surface` +
    `&overlay=${windyLayers[layer]}&menu=&message=true&marker=` +
    "&calendar=now&pressure=&type=map&location=coordinates&detail=" +
    "&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1";

  if (elements.mapCaption) {
    elements.mapCaption.textContent =
      layer === "radar"
        ? "Radar delle precipitazioni fornito da Windy.com."
        : layer === "wind"
          ? "Mappa del vento fornita da Windy.com."
          : "Mappa della temperatura fornita da Windy.com.";
  }
}

document.querySelectorAll(".map-tabs button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".map-tabs button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    updateMap(button.dataset.map);
  });
});

/* Ricerca città */
async function geocodeCity(city) {
  if (!city) {
    throw new Error("Inserisci una città da cercare.");
  }

  const url =
    "https://geocoding-api.open-meteo.com/v1/search" +
    `?name=${encodeURIComponent(city)}` +
    "&count=1&language=it&format=json";

  let response;

  try {
    response = await fetch(url);
  } catch {
    throw new Error("Connessione al servizio di ricerca non riuscita.");
  }

  if (!response.ok) {
    throw new Error(
      `Servizio di ricerca non disponibile (${response.status}).`
    );
  }

  const data = await response.json();

  if (!data.results?.length) {
    throw new Error(`Nessuna località trovata per “${city}”.`);
  }

  return data.results[0];
}

/* Caricamento meteo */
async function loadWeather(place) {
  if (!place?.latitude || !place?.longitude) {
    if (elements.status) {
      elements.status.classList.remove("hidden");
      elements.status.textContent = "Posizione non valida.";
    }
    return;
  }

  if (elements.status) {
    elements.status.classList.remove("hidden");
    elements.status.textContent = "Caricamento delle condizioni meteo…";
  }

  elements.dashboard?.classList.add("hidden");

  try {
    state.place = place;

    const weatherUrl =
      "https://api.open-meteo.com/v1/forecast" +
      `?latitude=${place.latitude}&longitude=${place.longitude}` +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,pressure_msl" +
      "&hourly=temperature_2m,weather_code,precipitation_probability" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset" +
      "&timezone=auto&forecast_days=7";

    const airUrl =
      "https://air-quality-api.open-meteo.com/v1/air-quality" +
      `?latitude=${place.latitude}&longitude=${place.longitude}` +
      "&current=european_aqi,pm2_5,pm10,nitrogen_dioxide,ozone&t
