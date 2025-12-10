document.querySelector('button').addEventListener('click',()=>{

    const place = document.getElementById('location').value;
    
    function updateTemp(data){
       const element = document.getElementById('weatherInfo');
       element.innerHTML = `Today's Temperature: ${data.current.temp_c} and condition ${data.current.condition.text}`;
    }

    const prom = fetch(`http://api.weatherapi.com/v1/current.json?key=4eb805c69023494f90181304250308&q=${place}&aqi=yes`)
  
    prom
    .then(response=>response.json())
    .then(data=> updateTemp(data));



})

document.body.addEventListener('keydown',(e)=>{
    if(e.key=='Enter'){

    const place = document.getElementById('location').value;
    
    function updateTemp(data){
       const element = document.getElementById('weatherInfo');
       element.innerHTML = `Today's Temperature: ${data.current.temp_c} and condition ${data.current.condition.text}`;
    }

    const prom = fetch(`http://api.weatherapi.com/v1/current.json?key=4eb805c69023494f90181304250308&q=${place}&aqi=yes`)
    


    prom
    .then(response=>response.json())
    .then(data=> updateTemp(data))
    .then(error=> console.error("errrrror"))

    }

})