async function getWeather() {
  const resp = await fetch(
    'https://api.open-meteo.com/v1/forecast?latitude=60&longitude=25&current_weather=true&windspeed_unit=ms'
  );
console.log(resp);
  const weatherObj = await resp.json();
  console.log(weatherObj);
  const temp = weatherObj.current_weather.temperature;
  console.log(temp);
  const windspeed = weatherObj.current_weather.windspeed;
  document.getElementById(
    'väder'
  ).innerHTML = ` <h1> Det är ${temp}<span>&#8451; </span>och blåser ${windspeed} m/s</h1>`;
}

getWeather();
