// Version 1
// async function getWeather() {
//   const resp = await fetch(
//     'https://api.open-meteo.com/v1/forecast?latitude=60&longitude=25&current_weather=true&windspeed_unit=ms'
//   );
//   console.log(resp);
//   const weatherObj = await resp.json();
//   console.log(weatherObj);
//   const temp = weatherObj.current_weather.temperature;
//   const kalltVarmt = temp < 15 ? 'kallt' : 'varmt';
//   console.log(temp);
//   const windspeed = weatherObj.current_weather.windspeed;
//   document.getElementById(
//     'väder'
//   ).innerHTML = ` <h1> Det är ${temp}<span>&#8451; </span>och blåser ${windspeed} m/s. Det är alltså ${kalltVarmt}</h1>`;
// }

// getWeather();

//Version 2
(async () => {
  const resp = await fetch(
    'https://api.open-meteo.com/v1/forecast?latitude=60&longitude=25&current_weather=true&windspeed_unit=ms'
  );
  console.log(resp);
  const weatherObj = await resp.json();
  console.log(weatherObj);
  const temp = weatherObj.current_weather.temperature;
  const kalltVarmt = temp < 15 ? 'kallt' : 'varmt';
  console.log(temp);
  const windspeed = weatherObj.current_weather.windspeed;
  document.getElementById(
    'väder'
  ).innerHTML = ` <h1> Det är ${temp}<span>&#8451; </span>och blåser ${windspeed} m/s. Det är alltså ${kalltVarmt}</h1>`;
})();
