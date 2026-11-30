
async function getWeather() {

    const city = document.getElementById("city").value;

    const message = document.getElementById("message");
    const weatherDiv = document.getElementById("weather");

    if (city.trim() === "") {
        message.innerHTML = "Please enter a city name!";
        weatherDiv.innerHTML = "";
        return;
    }

    message.innerHTML = "Loading weather information...";
    weatherDiv.innerHTML = "";

    try {

        // Get city coordinates using Geocoding API

        const geoURL =
            "https://geocoding-api.open-meteo.com/v1/search?name="
            + encodeURIComponent(city) + "&count=1&language=en&format=json";

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Get weather information using Forecast API

        const weatherURL =
            "https://api.open-meteo.com/v1/forecast?latitude="
            + latitude + "&longitude=" + longitude
            + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m"
            + "&timezone=auto";

        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("Unable to retrieve weather data");
        }

        const data = await response.json();

        if (!data.current) {
            throw new Error("Invalid weather response");
        }

        const current = data.current;

        // Display weather information

        message.innerHTML = "Weather loaded successfully!";

        weatherDiv.innerHTML = `
            <h2>${location.name}, ${location.country}</h2>

            <h1>${current.temperature_2m} °C</h1>

            <h3>${getCondition(current.weather_code)}</h3>

            <p>Feels Like: ${current.apparent_temperature} °C</p>

            <p>Humidity: ${current.relative_humidity_2m} %</p>

            <p>Wind Speed: ${current.wind_speed_10m} km/h</p>

            <p>Time: ${current.time}</p>
        `;

    }
    catch (error) {

        message.innerHTML = "Error: " + error.message;

        weatherDiv.innerHTML = "";

    }
}


// Convert weather code into description

function getCondition(code) {

    if (code === 0)
        return "Clear Sky";

    else if (code === 1 || code === 2 || code === 3)
        return "Partly Cloudy";

    else if (code === 45 || code === 48)
        return "Foggy";

    else if (code >= 51 && code <= 67)
        return "Drizzle or Rain";

    else if (code >= 71 && code <= 77)
        return "Snowfall";

    else if (code >= 80 && code <= 82)
        return "Rain Showers";

    else if (code >= 95)
        return "Thunderstorm";

    else
        return "Unknown Weather";
}
