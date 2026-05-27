const nupp = document.getElementById("ilm");
const tulemus = document.getElementById("tulemus");

nupp.addEventListener("click", function() {

    fetch("https://api.open-meteo.com/v1/forecast?latitude=59.35&longitude=24.55&current=temperature_2m,wind_speed_10m")

    .then(response => response.json())

    .then(data => {

        tulemus.innerHTML =
        data.current.temperature_2m +
        "°C Tuul: " +
        data.current.wind_speed_10m +
        " km/h";

    });

});