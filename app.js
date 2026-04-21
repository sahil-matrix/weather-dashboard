const API_KEY = "e1acabe4de24a731133358e13660bd87";

async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter city name");
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("weather").innerHTML = "City not found";
      return;
    }

    document.getElementById("weather").innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡 Temp: ${data.main.temp} °C</p>
      <p>☁ Weather: ${data.weather[0].main}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (err) {
    console.error(err);
    document.getElementById("weather").innerHTML = "Error fetching data";
  }
}
