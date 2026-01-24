const apiKey = "9b30337551bf0de649b6e5884792b57f";

// 🔹 CLEAR OLD WEATHER DATA
function clearWeatherData() {
    document.getElementById("city").innerText = "";
    document.getElementById("date").innerText = "";
    document.getElementById("temp").innerText = "";
    document.getElementById("desc").innerText = "";
    document.getElementById("wind").innerText = "";

    // reset icon to default
    document.getElementById("icon").src =
        "https://cdn-icons-png.flaticon.com/512/869/869869.png";
}

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const error = document.getElementById("error");
    const icon = document.getElementById("icon");

    if (city === "") {
        clearWeatherData();
        error.innerText = "Please enter a city name";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {

            if (data.cod !== 200) {
                clearWeatherData();          // ✅ KEY FIX
                error.innerText = "City not found";
                return;
            }

            error.innerText = "";

            document.getElementById("city").innerText = data.name;
            document.getElementById("date").innerText = new Date().toLocaleString();
            document.getElementById("temp").innerText = `${data.main.temp}°C`;
            document.getElementById("desc").innerText = data.weather[0].description;
            document.getElementById("wind").innerText =
                `Wind Speed: ${data.wind.speed} m/s`;

            // 🔹 UPDATE ICON
            const iconCode = data.weather[0].icon;
            icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        })
        .catch(() => {
            clearWeatherData();
            error.innerText = "Error fetching data";
        });
}
