
    const input=document.querySelector('.input');
    const button=document.querySelector('.button');
    const list=document.querySelector('.list');




    async function getWeather() {
      const city=input.value.trim();
      list.textContent='';
       if(input.value===''){list.textContent='Please enter country name';return;};
        try {
          const apiKey='6f44d7a7ee4850c41c76409e92ace9a4';
            const res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`  );
        const data=await res.json();
          list.style.color = 'black';
         
          list.innerHTML=`<h3>${data.name}, ${data.sys.country}</h3>
          <p>🌡️ Temperature: ${data.main.temp} °C</p>
          <p>☁️ Weather: ${data.weather[0].description}</p>
          <p>💨 Wind Speed: ${data.wind.speed} m/s</p>`

          input.value='';
        } catch (error) {
          list.innerHTML='Not found';
          list.style.color='red';
        
        }
    
      
    }

    button.addEventListener('click',getWeather);
  