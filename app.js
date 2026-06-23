const input = document.querySelector('.input')
const display = document.querySelector('.display')
const temp = document.querySelector('.temp')
const description = document.querySelector('.desc')
const wind = document.querySelector('.wind')



function inputs (e){
  e.preventDefault()
  const cityName = document.querySelector('#inputValue').value
  console.log(cityName)
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=1dc0a6e84e1cce2c04e466d2b37c46f3`)
  .then((data)=>{
    return data.json()
  })
  .then((data)=>{
    console.log(data)
    var temps = data.main.temp -272.15 ;
    var descriptions = data.weather[0].description;
    var winds = data.wind.speed
   
    temp.innerHTML = "Current temperature: " + Math.floor (temps);
    description.innerHTML = 'description: ' + descriptions;
    wind.innerHTML = 'wind: '+ winds
  })
   .catch((err)=>{
     console.error(err);
    })
  
}

input.addEventListener('submit', inputs);

