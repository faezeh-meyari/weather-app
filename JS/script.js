const apiKey = "0600b3fb09fd342e93b185403ddb38d0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherCard = document.querySelector(".weather");
const errorBox = document.querySelector(".error");
const cityText = document.querySelector(".city");
const tempText = document.querySelector(".temp");
const humidityText = document.querySelector(".humidity");
const windText = document.querySelector(".wind");

const weatherIcons = {
    Clouds: "images/clouds.png",
    Clear: "images/clear.png",
    Rain: "images/rain.png",
    Drizzle: "images/drizzle.png",
    Mist: "images/mist.png",
    Snow: "images/snow.png"
};

function setErrorState() {
    errorBox.style.display = "block";
    weatherCard.style.display = "none";
}

function setWeatherState() {
    errorBox.style.display = "none";
    weatherCard.style.display = "block";
}

async function fetchWeather(city) {
    const query = encodeURIComponent(city.trim());
    const response = await fetch(`${apiUrl}?units=metric&q=${query}&appid=${apiKey}`);
    const data = await response.json();
    console.log(data);

    if (!response.ok) {
        throw new Error("HTTP ERROR: " + response.status);
    }
    return data;
}

function renderWeather(weather) {
    cityText.textContent = weather.name;
    tempText.textContent = `${Math.round(weather.main.temp)}°C`;
    humidityText.textContent = `${weather.main.humidity}%`;
    windText.textContent = `${weather.wind.speed} km/h`;

    const condition = weather.weather[0].main;

    if (weatherIcons[condition]) {
        weatherIcon.src = weatherIcons[condition];
    } else {
        weatherIcon.src = "images/clouds.png";
    }
}

async function showWeather() {
    const city = searchBox.value.trim();
    if (!city) {
        setErrorState();
        return;
    }

    try {
        const weather = await fetchWeather(city);
        renderWeather(weather);
        setWeatherState();
    } catch (error) {
        console.error("Weather fetch failed:", error);
        setErrorState();
    }
}

searchBtn.addEventListener("click", showWeather);
searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        showWeather();
    }
});
