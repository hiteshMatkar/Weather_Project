// Replace with your OpenWeatherMap API key
const API_KEY = 'dea2e74fe2190bf2e4b8640d14aeb45d';

const form = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const weatherIcon = document.getElementById('weather-icon');
const errorMessage = document.getElementById('error-message');

// Function to fetch weather data
async function getWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('City not found');
        }

        const data = await response.json();

        // Extract required info
        const temp = Math.round(data.main.temp);
        const desc = data.weather[0].description;
        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        // Update UI
        cityName.textContent = data.name + ', ' + data.sys.country;
        temperature.textContent = temp;
        description.textContent = desc.charAt(0).toUpperCase() + desc.slice(1);
        weatherIcon.src = iconUrl;
        weatherIcon.alt = desc;

        weatherResult.classList.remove('hidden');
        errorMessage.textContent = '';

    } catch (error) {
        weatherResult.classList.add('hidden');
        errorMessage.textContent = error.message;
    }
}

// Handle form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
        cityInput.value = '';
    }
});
