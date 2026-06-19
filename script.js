// 1. Grab all our HTML elements
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherInfo = document.getElementById('weather-info');
const cityName = document.getElementById('city-name');
const description = document.getElementById('description');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');

// 2. Add an event listener to the Search button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city !== "") {
        getWeatherData(city);
    }
});

// 3. Keyless Fetching Method
function getWeatherData(city) {
    // Step A: Find the city coordinates (Latitude & Longitude)
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;

    fetch(geoUrl)
        .then(response => response.json())
        .then(geoData => {
            if (!geoData.results || geoData.results.length === 0) {
                alert("City not found! Please check the spelling.");
                return;
            }

            // Get coordinates and correct city name format
            const lat = geoData.results[0].latitude;
            const lon = geoData.results[0].longitude;
            const properName = geoData.results[0].name;

            // Step B: Fetch the actual weather using those coordinates
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&metric`;

            return fetch(weatherUrl)
                .then(res => res.json())
                .then(weatherData => {
                    const current = weatherData.current;

                    // Put the real data into our HTML elements
                    cityName.textContent = properName;
                    temperature.textContent = Math.round(current.temperature_2m);
                    humidity.textContent = current.relative_humidity_2m;
                    wind.textContent = Math.round(current.wind_speed_10m);
                    description.textContent = "Live Conditions"; // Keyless API provides code descriptions instead of text strings

                    // Reveal the weather box
                    weatherInfo.classList.remove('hidden');
                });
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            alert("Something went wrong. Please try again later.");
        });
}