const searchBar = document.getElementById("searchbar");
const searchBtn = document.getElementById("searchbtn");

searchBtn.addEventListener("click", function (e) {
  e.preventDefault();
  let city = searchBar.value;
  if (city === "") {
  alert("Enter city name");
  return;
}


getWeather(city);
});
  // Check online or offline
  function getWeather(city) {
  if (navigator.onLine) {

    fetch(`http://localhost/prototype3isa/connection.php?q=${encodeURIComponent(city)}`)

      .then(response => {
        //Error Handeling
        if (!response.ok) {
          throw new Error("Invalid: Enter correct city");
        }
        return response.json();
      })

      
      .then(data => {

        localStorage.setItem(city, JSON.stringify(data));
        newData(data);
        //Fetching data from API
        console.log(data.name);
        console.log(data.sys.country);
        console.log(data.dt);
        console.log(data.weather[0]);
        console.log(data.weather[0].description);
        console.log(data.weather[0].icon);
        console.log(data.main.temp);
        console.log(data.main.pressure);
        console.log(data.main.humidity);
        console.log(data.wind.speed);
        console.log(data.wind.deg);
      })

      .catch(error => {
        alert(error.message);
      });

  } else {

    //  Offline – Retrieve data from localStorage
    const storedData = localStorage.getItem(city);

    if (storedData) {
      const data = JSON.parse(storedData);
      newData(data);
    } else {
      alert("No data available for this city.");
    }
  }
  }
//Converting Date
function newData(data) {

  const updateDate = new Date(data.dt * 1000);

  const formatDate = {
    year: "numeric",
    month: "long",
    day: "numeric"
  };

  //Applying weather icon
  const iconImg = data.weather[0].icon;
  const iconURL = "https://openweathermap.org/img/wn/" + iconImg + "@2x.png";

  //DOM
  document.querySelector("#temperature").innerHTML = "Temperature: " + data.main.temp + "°C";
  document.querySelector("#city").innerHTML = "City: " + data.name;
  document.querySelector("#country").innerHTML = "Country: " + data.sys.country;
  document.querySelector("#pressure").innerHTML = "Pressure: " + data.main.pressure + " hPa";
  document.querySelector("#humidity").innerHTML = "Humidity: " + data.main.humidity + "%";
  document.querySelector("#wspeed").innerHTML = "Wind Speed: " + data.wind.speed + " m/s";
  document.querySelector("#mainweather").innerHTML = data.weather[0].main;
  document.querySelector("#weatherdescription").innerHTML = data.weather[0].description;
  document.querySelector("#day").innerHTML = updateDate.toLocaleDateString("en-US", { weekday: "long" });
  document.querySelector("#date").innerHTML = updateDate.toLocaleDateString("en-US", formatDate);
  document.querySelector("#weathericon").src = iconURL;
  document.querySelector("#wdirection").innerHTML = "Wind direction: " + data.wind.deg + "°";
}

getWeather("Colchester");