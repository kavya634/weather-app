const apiKey = "02e7c5b75d1f6b979bde8b1689947b3a"; 

async function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found");
            return;
        }

        document.getElementById("city-name").innerText = data.name;
        document.getElementById("temperature").innerText = `🌡️ Temp: ${data.main.temp}°C`;
        document.getElementById("description").innerText = `🌥️ ${data.weather[0].description}`;
        document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `🌬️ Wind: ${data.wind.speed} m/s`;

    } catch (error) {
        console.log(error);
        alert("Error fetching data");
    }
}