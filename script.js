const apiKey = "37545284156f1d694c861e7457356ddb";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox = document.querySelector('.search input');
const searchBtn = document.querySelector('.search button');

const weatherIcon = document.querySelector('.weather-icon');

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`)
    let data = await response.json()

    document.querySelector('.city').innerHTML = data.name;
    document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector('.humidity').innerHTML = data.main.humidity + "%";    
    document.querySelector('.wind').innerHTML = Math.round(data.wind.speed) + " km/h";

    switch(data.weather[0].main){
        case "Clouds": weatherIcon.src = 'https://cdn-icons-png.flaticon.com/512/218/218706.png';
        case "Clear": weatherIcon.src = 'https://images.emojiterra.com/google/android-12l/512px/2600.png';
        case "Rain": weatherIcon.src = 'https://cdn-icons-png.flaticon.com/512/7038/7038403.png';
        case "Drizzle": weatherIcon.src = 'https://cdn-icons-png.flaticon.com/512/4837/4837678.png';
        case "Mist": weatherIcon.src = 'https://static.thenounproject.com/png/75094-200.png';
    }

    document.querySelector('.weather').style.display = 'block';
}

searchBtn.addEventListener('click', ()=>{
    checkWeather(searchBox.value);
})



