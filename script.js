// 1. Grab all our HTML elements
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherInfo = document.querySelector('.weather-container'); // FIXED: Targets the whole app box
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
                    const code = current.weather_code; // This gives us the weather code number

                    // 1. Put the real data into our HTML elements
                    cityName.textContent = properName;
                    temperature.textContent = Math.round(current.temperature_2m);
                    humidity.textContent = current.relative_humidity_2m;
                    wind.textContent = Math.round(current.wind_speed_10m);

                    // 2. Remove any previous weather backgrounds so they don't stack up
                    weatherInfo.classList.remove("sunny-bg", "cloudy-bg", "rainy-bg"); 

                    // 3. Check the code and add the matching background class
                    if (code === 0) {
                        description.textContent = "Clear Sky ☀️";
                        weatherInfo.classList.add("sunny-bg");
                    } else if (code >= 1 && code <= 3) {
                        description.textContent = "Partly Cloudy ☁️";
                        weatherInfo.classList.add("cloudy-bg");
                    } else if (code >= 51 && code <= 67) {
                        description.textContent = "Rainy Weather 🌧️";
                        weatherInfo.classList.add("rainy-bg");
                    } else {
                        description.textContent = "Live Conditions";
                    }

                    // 4. Make the inner weather info block visible if it was hidden
                    const infoBox = document.getElementById('weather-info');
                    if (infoBox) {
                        infoBox.classList.remove('hidden');
                    }
                });
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            alert("Something went wrong. Please try again later.");
        });
}