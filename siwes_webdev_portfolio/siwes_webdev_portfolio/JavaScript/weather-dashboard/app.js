const form=document.querySelector("#search"), cityInput=document.querySelector("#city"), result=document.querySelector("#result");
const descriptions={0:"Clear sky",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Depositing rime fog",51:"Light drizzle",61:"Rain",71:"Snow",80:"Rain showers",95:"Thunderstorm"};
form.addEventListener("submit",async e=>{
 e.preventDefault(); const city=cityInput.value.trim(); if(!city)return;
 result.textContent="Loading weather…";
 try{
  const geo=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
  if(!geo.ok)throw new Error("Could not search for that city.");
  const g=await geo.json(); if(!g.results?.length)throw new Error("City not found. Check the spelling.");
  const place=g.results[0];
  const res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`);
  if(!res.ok)throw new Error("Weather service is unavailable.");
  const data=await res.json(), c=data.current;
  result.innerHTML="";
  const title=document.createElement("h2");title.textContent=`${place.name}, ${place.country}`;
  const temp=document.createElement("p");temp.textContent=`${c.temperature_2m}°C — ${descriptions[c.weather_code]||"Current conditions"}`;
  const details=document.createElement("p");details.textContent=`Feels like ${c.apparent_temperature}°C · Humidity ${c.relative_humidity_2m}% · Wind ${c.wind_speed_10m} km/h`;
  result.append(title,temp,details);
 }catch(err){result.textContent=err.message;}
});
form.requestSubmit();
