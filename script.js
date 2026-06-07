function getWeather() {
  let city = document.getElementById("cityInput").value;

  fetch(`https://wttr.in/${city}?format=j1`)
    .then(response => response.json())
    .then(data => {
      document.getElementById("weatherResult").innerHTML = `
        <h2>${city}</h2>
        <div class="raper">
            <img class"temp" style="height: 25px;" src="./icons/temperature.png" alt="">
            <p>Temperature: ${data.current_condition[0].temp_C}°C</p>
        </div>
        <p>Weather: ${data.current_condition[0].weatherDesc[0].value}</p>
      `;
    });
}