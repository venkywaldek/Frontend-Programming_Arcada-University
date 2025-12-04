function dateOutput() {
  const date = new Date();
  document.body.append(date.toISOString());
  console.log(date);
}
dateOutput();

//IIFE
(function () {
  const date = new Date();
  document.body.append(date.toISOString());
})();

//IIFE pilsyntax
(async () => {
  const date = new Date();
  document.body.append(date.toISOString());
})();

//Rena functiner

//Inte ren pga fetch men nödvändig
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

//ren funktion
function pureWeather(weatherObj) {
  return `
Det är ${weatherObj.current_weather.temperature} C
och blåser ${weatherObj.current_weather.windspeed} m/s
`;
}

//Vi modiferar DOM:en utanför vår ren funktion
(async() => {
  document.body.append(pureWeather(await getWeather()))
})()