const apiKey = "dbf6da7cd388fa458b73036880ffecef";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherDiv = document.getElementById("weatherResult");

  if (!city) {
    weatherDiv.innerHTML = "Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  console.log("Fetching weather from:", url);

  try {
    const response = await fetch(url);
    console.log("Response status:", response.status);
    
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    console.log("Weather data:", data);

    const output = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p><strong>Weather:</strong> ${data.weather[0].description}</p>
      <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
      <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
      <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
    `;

    weatherDiv.innerHTML = output;
  } catch (error) {
    console.error("Error fetching weather:", error);
    weatherDiv.innerHTML = `Error: ${error.message}`;
  }
}

