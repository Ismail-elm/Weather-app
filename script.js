const API_KEY = "";

const cityInput = document.getElementById("city_to_search");
const searchButton = document.getElementById("button_search");
const statusElem = document.getElementById("status");

const cityElem = document.getElementById("city");
const dateElem = document.getElementById("actual_date");
const tempElem = document.getElementById("actual_temp");
const iconElem = document.getElementById("actual_icon");

const forecastContainer = document.getElementById("actual_forecast");
const forecastTemplate = document.querySelector(".each_3_hour.template");

const airConditionsContainer = document.getElementById("air_conditions");

const day5Container = document.getElementById("day_5_forcast");
const dayTemplate = document.querySelector(".each_day.template");

// URL de base pour les icônes Meteocons (Basmilius)
const ICON_BASE_URL = "https://basmilius.github.io/weather-icons/production/fill/all/";

// Mapping des codes OpenWeatherMap vers les icônes Meteocons
function getMeteoconIcon(iconCode, description = "") {
    const iconMap = {
        // Clear sky
        '01d': 'clear-day.svg',
        '01n': 'clear-night.svg',
        
        // Few clouds
        '02d': 'partly-cloudy-day.svg',
        '02n': 'partly-cloudy-night.svg',
        
        // Scattered clouds
        '03d': 'cloudy.svg',
        '03n': 'cloudy.svg',
        
        // Broken clouds / Overcast
        '04d': 'overcast-day.svg',
        '04n': 'overcast-night.svg',
        
        // Shower rain
        '09d': 'drizzle.svg',
        '09n': 'drizzle.svg',
        
        // Rain
        '10d': 'partly-cloudy-day-rain.svg',
        '10n': 'partly-cloudy-night-rain.svg',
        
        // Thunderstorm
        '11d': 'thunderstorms-day-rain.svg',
        '11n': 'thunderstorms-night-rain.svg',
        
        // Snow
        '13d': 'partly-cloudy-day-snow.svg',
        '13n': 'partly-cloudy-night-snow.svg',
        
        // Mist / Fog
        '50d': 'fog-day.svg',
        '50n': 'fog-night.svg'
    };
    
    return ICON_BASE_URL + (iconMap[iconCode] || 'not-available.svg');
}

// Format date pour affichage 3h
function formatDate(dt_txt) {
    const d = new Date(dt_txt);
    const day = d.getDate();
    const month = d.getMonth() + 1;
    const hours = d.getHours().toString().padStart(2, '0');
    return `${day}/${month} ${hours}:00`;
}

// Formater la date actuelle
function formatCurrentDate() {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date().toLocaleDateString('fr-FR', options);
}

// Afficher les conditions atmosphériques
function updateAirConditions(data) {
    airConditionsContainer.innerHTML = "";

    const conditions = [
        { label: "Wind Speed", value: data.wind.speed + " m/s" },
        { label: "Wind Direction", value: data.wind.deg + "°" },
        { label: "Humidity", value: data.main.humidity + "%" },
        { label: "Pressure", value: data.main.pressure + " hPa" }
    ];

    conditions.forEach(cond => {
        const div = document.createElement("div");
        div.className = "air_block";
        div.innerHTML = `
            <p class="label">${cond.label}</p>
            <p class="value">${cond.value}</p>
        `;
        airConditionsContainer.appendChild(div);
    });
}

// Récupérer et afficher la météo
async function fetchWeather(city) {
    try {
        statusElem.className = 'loading';
        statusElem.textContent = '';

        // === Météo actuelle ===
        const currentRes = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fr`
        );
        
        if (!currentRes.ok) {
            throw new Error("Ville non trouvée");
        }

        const currentData = await currentRes.json();
        
        // Affichage météo actuelle avec icônes Meteocons
        cityElem.textContent = currentData.name + ", " + currentData.sys.country;
        dateElem.textContent = formatCurrentDate();
        tempElem.textContent = Math.round(currentData.main.temp) + "°C";
        iconElem.src = getMeteoconIcon(currentData.weather[0].icon, currentData.weather[0].description);
        iconElem.alt = currentData.weather[0].description;

        // Conditions atmosphériques
        updateAirConditions(currentData);

        // === Prévisions ===
        const forecastRes = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=fr`
        );
        
        if (!forecastRes.ok) {
            throw new Error("Prévisions non disponibles");
        }

        const forecastData = await forecastRes.json();

        // === Prévisions 3 heures (8 prochaines périodes = 24h) ===
        forecastContainer.innerHTML = "";
        
        for (let i = 0; i < Math.min(8, forecastData.list.length); i++) {
            const item = forecastData.list[i];
            const block = forecastTemplate.cloneNode(true);
            block.classList.remove("template");

            block.querySelector(".hour").textContent = formatDate(item.dt_txt);
            block.querySelector(".temp").textContent = Math.round(item.main.temp) + "°C";
            const iconImg = block.querySelector(".icon");
            iconImg.src = getMeteoconIcon(item.weather[0].icon, item.weather[0].description);
            iconImg.alt = item.weather[0].description;

            forecastContainer.appendChild(block);
        }

        // === Prévisions 5 jours (corrigé) ===
        day5Container.querySelectorAll(".each_day:not(.template)").forEach(el => el.remove());

        // Grouper par jour et calculer les vraies min/max
        const dailyData = {};
        
        forecastData.list.forEach(item => {
            const day = item.dt_txt.split(" ")[0];
            
            if (!dailyData[day]) {
                dailyData[day] = {
                    temps: [],
                    items: [],
                    date: item.dt_txt,
                    icons: {}
                };
            }
            
            dailyData[day].temps.push(item.main.temp);
            dailyData[day].items.push(item);
            
            // Compter les icônes pour trouver la plus fréquente
            const icon = item.weather[0].icon;
            dailyData[day].icons[icon] = (dailyData[day].icons[icon] || 0) + 1;
        });

        // Convertir en tableau et prendre jusqu'à 5 jours
        const dailyArray = Object.entries(dailyData);
        const daysToShow = dailyArray.slice(0, 5);

        daysToShow.forEach(([day, data]) => {
            const dayBlock = dayTemplate.cloneNode(true);
            dayBlock.classList.remove("template");

            // Jour de la semaine
            const d = new Date(data.date);
            const dayName = d.toLocaleDateString('fr-FR', { weekday: 'long' });
            dayBlock.querySelector(".day").textContent = dayName.charAt(0).toUpperCase() + dayName.slice(1);
            
            // Icône la plus fréquente du jour
            const mostFrequentIcon = Object.entries(data.icons)
                .sort((a, b) => b[1] - a[1])[0][0];
            
            // État météo (du milieu de journée pour plus de pertinence)
            const midDayItem = data.items[Math.floor(data.items.length / 2)];
            const stateText = midDayItem.weather[0].description;
            dayBlock.querySelector(".state").textContent = stateText.charAt(0).toUpperCase() + stateText.slice(1);
            
            const iconImg = dayBlock.querySelector(".icon");
            iconImg.src = getMeteoconIcon(mostFrequentIcon, stateText);
            iconImg.alt = stateText;
            
            // Températures min/max réelles du jour
            const maxTemp = Math.max(...data.temps);
            const minTemp = Math.min(...data.temps);
            
            dayBlock.querySelector(".max").textContent = Math.round(maxTemp) + "°C";
            dayBlock.querySelector(".min").textContent = Math.round(minTemp) + "°C";

            day5Container.appendChild(dayBlock);
        });

        // Clear status
        statusElem.className = '';
        statusElem.textContent = '';

    } catch (error) {
        statusElem.className = 'error';
        statusElem.textContent = error.message;
        
        // Clear les données en cas d'erreur
        cityElem.textContent = '';
        tempElem.textContent = '';
        iconElem.src = '';
        forecastContainer.innerHTML = '';
        airConditionsContainer.innerHTML = '';
        
        console.error('Erreur météo:', error);
    }
}

// Événement clic sur le bouton
searchButton.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    } else {
        statusElem.className = 'error';
        statusElem.textContent = 'Veuillez entrer un nom de ville';
    }
});

// Événement touche Entrée
cityInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        } else {
            statusElem.className = 'error';
            statusElem.textContent = 'Veuillez entrer un nom de ville';
        }
    }
});

// Charger Paris par défaut au démarrage
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page chargée, récupération météo Paris...');
    fetchWeather('Paris');
});

// Backup au cas où DOMContentLoaded ne fonctionne pas
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => fetchWeather('Paris'));
} else {
    fetchWeather('Paris');
}