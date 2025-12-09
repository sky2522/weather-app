const API_KEY = "633387738b2443759b8161841250612";

const btn = document.getElementById("getWeatherBtn");
const input = document.getElementById("cityInput");
const output = document.getElementById("weatherResult");

/* EVENTS */
btn.addEventListener("click", searchWeather);
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchWeather();
});

/* MAIN HANDLER */
async function searchWeather() {
    const city = input.value.trim();

    if (!city) {
        showMessage("City name is required", true);
        return;
    }

    showMessage("Loading weather data...");

    try {
        const weatherData = await fetchWeatherData(city);
        displayWeather(weatherData);
    } catch (err) {
        showMessage(err.message, true);
    }
}

/* FETCH DATA */
async function fetchWeatherData(city) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("City not found");
    }

    return response.json();
}

/* DISPLAY RESULT */
function displayWeather({ location, current }) {
    output.innerHTML = `
        <img src="${current.condition.icon}" alt="${current.condition.text}">
        <h2>${location.name}, ${location.country}</h2>
        <p>🌡 <strong>${current.temp_c}°C</strong></p>
        <p>☁ ${current.condition.text}</p>
        <p>💧 Humidity: ${current.humidity}%</p>
        <p>🌬 Wind: ${current.wind_kph} km/h</p>
    `;
}

/* MESSAGE HANDLER */
function showMessage(msg, isError = false) {
    output.innerHTML = `
        <p class="${isError ? "error" : ""}">${msg}</p>
    `;
}
