const apiKey = "e05586b155b6734363495262b2c17195";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weathericon = document.querySelector(".weather-icon");
const body= document.querySelector("body");


async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
 
  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    var data = await response.json();
   
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = 
      Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main == "Clouds") {
      weathericon.src = "images/clouds.png";
     body.style.backgroundImage="url('images/cloudy.jpg')";
    } else if (data.weather[0].main == "Clear") {
      weathericon.src = "images/clear.png";
      body.style.backgroundImage="url('images/cleary.png')";
       
    } else if (data.weather[0].main == "Rain") {
      weathericon.src = "images/rain.png";
      body.style.backgroundImage="url('images/rainy.jpg')";
      
    } else if (data.weather[0].main == "Drizzle") {
      weathericon.src = "images/drizzle.png";
      body.style.backgroundImage="url('images/drizzly.jpg')";

    } else if (data.weather[0].main == "Mist") {
      weathericon.src = "images/mist.png";
      body.style.backgroundImage="url('images/misty.jpg')";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    checkWeather(searchBox.value);
  }
});
checkWeather();
