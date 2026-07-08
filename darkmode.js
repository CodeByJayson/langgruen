const logo = document.querySelector('.logo');


// Schritt 1: Speichere den aktuellen Darkmode-Status aus dem Browser-Speicher
let whitemode = localStorage.getItem('whitemode');

// Schritt 2: Finde BEIDE Umschalter (Desktop + mobil) im HTML-Dokument
const themeSwitches = document.querySelectorAll('#theme-switch, #theme-switch-mobile');

// Schritt 3: Funktion zum Aktivieren des Darkmodes
function enableDarkmode() {
  document.body.classList.add('whitemode'); // Fügt eine Klasse hinzu, die den Darkmode aktiviert
  localStorage.setItem('whitemode', 'active'); // Speichert den Darkmode-Status im Browser
}

// Schritt 4: Funktion zum Deaktivieren des Darkmodes
function disableDarkmode() {
  document.body.classList.remove('whitemode'); // Entfernt die Klasse, die den Darkmode aktiviert
  localStorage.setItem('whitemode', null); // Setzt den Darkmode-Status auf "aus"
}

// Schritt 5: Prüfe, ob der Darkmode bereits aktiv ist – wenn ja, aktiviere ihn automatisch
if (whitemode === 'active') {
  enableDarkmode();
}

// Schritt 6: Füge eine Aktion hinzu, die beim Klicken auf einen der
// beiden Umschalter ausgelöst wird
themeSwitches.forEach((btn) => {
  btn.addEventListener('click', function() {
    // Hole den aktuellen Darkmode-Status erneut aus dem Speicher
    whitemode = localStorage.getItem('whitemode');

    // Wenn der Darkmode **nicht** aktiv ist, aktiviere ihn – sonst deaktiviere ihn
    if (whitemode !== 'active') {
      enableDarkmode();
    } else {
      disableDarkmode();
    }
  });
});







const countdownTime = document.querySelector('.countdown-time');
const targetDate = new Date('June 6, 2027 00:00:00').getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        countdownTime.innerText = "Das Event hat begonnen!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const d = days.toString().padStart(3, '0');
    const h = hours.toString().padStart(2, '0');
    const m = minutes.toString().padStart(2, '0');
    const s = seconds.toString().padStart(2, '0');

    countdownTime.innerText = `${d} Tage · ${h}:${m}:${s}`;
};

setInterval(updateCountdown, 1000);
updateCountdown();








async function loadWeather() {
  const lat = 50.45842161989615;
  const lon = 11.775576145192517;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    const temp = Math.round(data.current_weather.temperature);
    const code = data.current_weather.weathercode;

    document.getElementById("weather-temp").textContent = `${temp} °C`;
    document.getElementById("weather-desc").textContent = weatherText(code);
    document.getElementById("weather-icon").textContent = weatherIcon(code);

  } catch (err) {
    document.getElementById("weather-desc").textContent = "Wetter nicht verfügbar";
  }
}

/* Wettercode → Text */
function weatherText(code) {
  if (code === 0) return "sonnig";
  if (code <= 2) return "leicht bewölkt";
  if (code === 3) return "bewölkt";
  if (code <= 48) return "Nebel";
  if (code <= 67) return "Regen";
  if (code <= 77) return "Schnee";
  if (code <= 99) return "Gewitter";
  return "unbekannt";
}

/* Wettercode → Icon */
function weatherIcon(code) {
  if (code === 0) return "☀️";
  if (code <= 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  if (code <= 99) return "⛈️";
  return "❔";
}

/* beim Laden ausführen */
loadWeather();

/* alle 15 Minuten aktualisieren */
setInterval(loadWeather, 15 * 60 * 1000);












const root = document.documentElement;

document.querySelectorAll('.font-size-controls button').forEach(btn => {
  btn.addEventListener('click', () => {
    const size = btn.dataset.size;
    
    if (size === "small") {
      root.style.setProperty('--small-text', '0.9rem');
      root.style.setProperty('--medium-text', '1.3rem');
      root.style.setProperty('--huge-text', '1.7rem');
     }
     
    if (size === "medium") {
      root.style.setProperty('--small-text', '1rem');
      root.style.setProperty('--medium-text', '1.5rem');
      root.style.setProperty('--huge-text', '2rem');
    }

    if (size === "large") {
      root.style.setProperty('--small-text', '1.2rem');
      root.style.setProperty('--medium-text', '1.8rem');
      root.style.setProperty('--huge-text', '2.4rem');
    }
  });
});