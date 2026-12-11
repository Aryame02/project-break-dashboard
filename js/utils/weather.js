import { dragg } from './dragg.js';

const FORECAST_WEATHER_API = "https://api.weatherapi.com/v1/forecast.json";
const WEATHER_API_KEY = "1212eef5a62b4fc5afc221746260212";
const COMMONS_WIKIMEDIA_API = "https://commons.wikimedia.org/w/api.php";

const spinner = document.querySelector("#weatherSpinner");
const weatherWidget = document.querySelector("#weatherWidget");
const errorDiv = document.querySelector("#weatherError");

const obtenerUbicacion = () => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error("Geolocalización no soportada por tu navegador"));
            return;
        }
        const locationOptions = {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        }
        //Si todo va bien se devolverá la localización, si falla, se gestionará el error
        navigator.geolocation.getCurrentPosition(
            (position) => {resolve(position)},
            (error) => {
                let errorMessage = error.message;
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage  = "permiso denegado";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = "posición no disponible";
                        break;
                    case error.TIMEOUT:
                        errorMessage = "se ha agotado el tiempo de espera";
                        break;
                }
                console.log(`Error al obtener la ubicación: ${errorMessage}`)
                //Si falla, en lugar de lanzar un error se devolverán unas coordenadas por defecto, las de La Línea de la Concepción
                const position = {
                    coords: {
                        latitude: 36.1683,
                        longitude:-5.3495
                    }
                }
                resolve(position);
            },
            locationOptions);
    });
}

//Función para obtener una imagen dependiendo de la localización
const getImage = async (lat, long) => {
    try {        
        const params = new URLSearchParams({
            //Tipo consulta
            action: "query",
            //Modo de búsqueda por proximidad geográfica
            generator: "geosearch",
            //Coordenadas para la búsqueda(latitud y longitud)
            ggscoord: `${lat}|${long}`,
            //Radio de búsqueda en metros, partiendo de las coordenadas
            ggsradius: 10000,
            //En MediaWiki, 6 asegura devolver archivos de imagen/multimedia
            ggsnamespace: 6,
            //Cantidad máxima de resultados de búsqueda
            ggslimit: 25,
            //Obtener metadatos de imágenes (url, tamaño, autor...)
            prop: "imageinfo",
            //Datos necesarios, en nuestro caso url de la imagen y tamaño
            iiprop: "url|size",
            //Anchura a la que WikiMedia redimensionará la imagen manteniendo la proporción (píxeles)
            iiurlwidth: 1600,
            //Formato de la respuesta
            format: "json",
            //Evitar problemas de CORS
            origin: "*"
        });
        const response = await fetch(`${COMMONS_WIKIMEDIA_API}?${params}`);
        const data = await response.json();
        const pages = data?.query?.pages;
        let img = {
            url: "./assets/img/earth.jpg",
            title: "Imagen del planeta Tierra"
        };

        //Buscamos imágenes apaisadas o cuadradas, si no encuentra una, usamos una por defecto
        for (const index in pages) {
            if (pages[index].imageinfo[0].width >= pages[index].imageinfo[0].height) {
                img.url = pages[index].imageinfo[0].url;
                img.title = pages[index].title
                break;
            }
        }
        return img;
    } catch (error) {
        console.log(error);
    }
}

//Función para renderizar el amanecer y atardecer
const sunriseSunset = (sunrise, sunset) => {
    const sun = document.createElement("div");
    sun.className = "sunrise-sunset";

    const sunriseDiv = document.createElement("div");
    const sunriseIcon = document.createElement("img");
    sunriseIcon.src = "./assets/img/sunrise.svg";
    const sunriseText = document.createElement("p");
    sunriseText.textContent = sunrise;

    sunriseDiv.appendChild(sunriseIcon);
    sunriseDiv.appendChild(sunriseText);

    const sunsetDIV = document.createElement("div");
    const sunsetIcon = document.createElement("img");
    sunsetIcon.src = "./assets/img/sunset.svg";
    const sunsetText = document.createElement("p");
    sunsetText.textContent = sunset;

    sunsetDIV.appendChild(sunsetIcon);
    sunsetDIV.appendChild(sunsetText);

    sun.appendChild(sunriseDiv);
    sun.appendChild(sunsetDIV);

    return sun;
}

//Función para la creación de los datos extra por horas
const weatherExtraData = (element, hour) => {
    const extraData = document.createElement("table");
    extraData.className = "weather-extra-data";
    extraData.innerHTML = `
        <tbody>
            <tr class="weather-row">
                <td>
                    <p data-dayTemp></p>
                    <img src="./assets/img/temp.svg">
                </td>
                <td>
                    <p data-dayFeelsLike></p>
                    <img src="./assets/img/feels-like.svg">
                </td>
            </tr>
            <tr class="weather-row">
                <td>
                    <p data-dayPrecipitations></p>
                    <img src="./assets/img/precipitations.svg">
                </td>
                <td>
                    <p data-dayPrecipitationsMM></p>
                    <img src="./assets/img/precipitations-mm.svg">
                </td>
            </tr>
            <tr class="weather-row">
                <td>
                    <p data-daySnow></p>
                    <img src="./assets/img/snow.svg">
                </td>
                <td>
                    <p data-daySnowCM></p>
                    <img src="./assets/img/snow-cm.svg">
                </td>
            </tr>
            <tr class="weather-row">
                <td>
                    <p data-dayWind></p>
                    <img src="./assets/img/wind.svg">
                </td>
                <td>
                    <p data-dayHumidity></p>
                    <img src="./assets/img/humidity.svg">
                </td>
            </tr>
            <tr class="weather-row">
                <td>
                    <p data-dayUV></p>
                    <img src="./assets/img/uv.svg">
                </td>
                <td>
                    <p data-dayClouds></p>
                    <img src="./assets/img/clouds.svg">
                </td>
            </tr>
        </tbody>
    `;

    //Al igual que en renderWeather, daremos los valores correctos en el textContent
    extraData.querySelector("[data-dayTemp]").textContent = `${hour.temp_c}`;
    extraData.querySelector("[data-dayFeelsLike]").textContent = `${hour.feelslike_c}`;
    extraData.querySelector("[data-dayPrecipitations]").textContent = `${hour.chance_of_rain}%`;
    extraData.querySelector("[data-dayPrecipitationsMM]").textContent = `${hour.precip_mm}`;
    extraData.querySelector("[data-daySnow]").textContent = `${hour.chance_of_snow}%`;
    extraData.querySelector("[data-daySnowCM]").textContent = `${hour.snow_cm}`;
    extraData.querySelector("[data-dayWind]").textContent = `${hour.wind_kph}`;
    extraData.querySelector("[data-dayHumidity]").textContent = `${hour.humidity}%`;
    extraData.querySelector("[data-dayUV]").textContent = `${hour.uv}`;
    extraData.querySelector("[data-dayClouds]").textContent = `${hour.cloud}%`;

    //Adjuntamos extraData en el elemento
    element.appendChild(extraData);
}

//Función para renderizar la previsión por horas
const renderForecast = (forecast) => {
    try {
        //Se crea un "div" para guardar en él los 2 días
        const forecastCards = document.createElement("div");
        forecastCards.className = "weather-forecast-days";
        
        //Se recorrerán los 2 días pedidos y por cada uno se harán varias cosas
        for (const index in forecast) {
            //Creamos un "div" para el día que estamos recorriendo
            const forecastDay = document.createElement("div");
            forecastDay.className = "forecast-day-section";
            
            //Creamos la fecha, nos llega año-mes-día, le daremos la vuelta
            const date = document.createElement("p");
            date.textContent = forecast[index].date.split("-").reverse().join("/");

            //Creamos un "div" para adjuntarle todas las horas y su información que recorreremos en el siguiente bucle
            const dayHours = document.createElement("div");
            dayHours.className = "forecast-day"
            
            forecast[index].hour.map((hour) => {
                //Creamos la tarjeta
                const weatherCard = document.createElement("div");
                weatherCard.className = "forecast-card";
                //ID formato daydía-hora
                weatherCard.id = `day${date.textContent.split("/")[0]}-${hour.time.split(" ")[1].split(":")[0]}`;

                //Creamos la hora
                const weatherHour = document.createElement("h2");
                weatherHour.textContent = hour.time.split(" ")[1];

                //Creamos el icono del tiempo 
                const weatherIcon = document.createElement("img");
                weatherIcon.src = hour.condition.icon;
                weatherIcon.alt = hour.condition.text;

                //Añadimos a la tarjeta: hora, icono y temperatura
                weatherCard.appendChild(weatherHour);
                weatherCard.appendChild(weatherIcon);

                //Creamos en la función un div con los datos extra: temperatura, prob. de lluvia, precipitaciones por mm... y lo adjuntamos a la card
                weatherExtraData(weatherCard, hour);

                //Añadimos la nueva tarjeta a la que creamos para guardar las horas
                dayHours.appendChild(weatherCard);
            });

            //Creamos la cabecera (que será sticky) con el día, el amanecer y el atardecer
            const title = document.createElement("div");
            title.className = "day-title";
            title.appendChild(date);
            title.appendChild(sunriseSunset(forecast[index].astro.sunrise, forecast[index].astro.sunset));
            
            //Añadimos al "div" que creamos para guardar cada día: el "título" y las cards por horas
            forecastDay.appendChild(title);
            forecastDay.appendChild(dayHours);
            
            //Añadimos el día al "div" creado para almacenar los días 
            forecastCards.appendChild(forecastDay);
        };
        dragg(forecastCards);
        return forecastCards;
    } catch (error) {
        console.log(error);
    }
}

const renderWeather = (current, location, forecast, img) => {
    //Hay que crear una estructura compleja que se haría muy larga con createElement
    //Por seguridad al usar una API y por la complejidad de la estructura, se crearán elementos pero luego se usará el textContent
    weatherWidget.innerHTML = `
        <div class="weather-container">
            <div class="current-info" data-currentInfo>
                <div class="weather-information">
                    <div class="weather-location">
                        <h2 data-weatherLocation></h2>
                        <p data-weatherInfo></p>
                    </div>
                    <div class="current-weather">
                        <img data-weatherIcon>
                        <div class="weather-temp">
                            <p data-weatherTemp></p>
                            <img src="./assets/img/temp.svg">
                        </div>
                        <div class="current-weather-info">
                            <div class="weather-precipitation">
                                <p data-weatherPrecipitation></p>
                                <img src="./assets/img/precipitations.svg">
                            </div>
                            <div class="weather-humidity">
                                <p data-weatherHumidity></p>
                                <img src="./assets/img/humidity.svg">
                            </div>
                            <div class="weather-wind">
                                <p data-weatherWind></p>
                                <img src="./assets/img/wind.svg">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="weather-forecast" data-weatherCards></div>
        </div>
    `;
    
    //Rellenamos los datos necesarios de la plantilla anterior
    weatherWidget.querySelector("[data-currentInfo]").style.backgroundImage = `url(${img.url})`;
    weatherWidget.querySelector("[data-weatherLocation]").textContent = `${location.name} | ${location.region ? location.region + " |" : ""} ${location.country}`;
    weatherWidget.querySelector("[data-weatherInfo]").textContent = `${current.condition.text}`;
    weatherWidget.querySelector("[data-weatherIcon]").src = current.condition.icon;
    weatherWidget.querySelector("[data-weatherTemp]").textContent = `${current.temp_c}`;
    weatherWidget.querySelector("[data-weatherPrecipitation]").textContent = `${forecast.forecastday[0].day.daily_chance_of_rain} %`;
    weatherWidget.querySelector("[data-weatherHumidity]").textContent = `${current.humidity} %`;
    weatherWidget.querySelector("[data-weatherWind]").textContent = `${current.wind_kph} Km/h`;
    weatherWidget.querySelector("[data-weatherCards]").appendChild(renderForecast(forecast.forecastday));

    return weatherWidget;
}

//Función que pintará el tiempo
const getWeather = async () => {    
    if (!weatherWidget) {
        return;
    }

    try {
        //Activamos el Spinner y ocultamos el widget
        spinner?.classList.remove("hidden");
        weatherWidget?.classList.add("hidden");
        errorDiv?.classList.add("hidden");

        //Obtenemos la ubicación y llamamos a la api con forecast (que incluye los datos actuales también), se pedirán 2 días
        const ubicacion = await obtenerUbicacion();
        const { latitude, longitude } = ubicacion.coords;
        const params = new URLSearchParams({
            key: WEATHER_API_KEY,
            q: `${latitude},${longitude}`,
            days: 2,
            lang: "es"
        });
        const response = await fetch(`${FORECAST_WEATHER_API}?${params}`);
        if (!response.ok) {
            const errorMessage = response.statusText ? response.statusText : "no se ha podido obtener los datos de la API";
            throw new Error(`Error ${response.status}: ${errorMessage}`);
        }
        const data = await response.json();
        const { current, location, forecast } = data;

        //Obtenemos la imagen del sitio dependiendo de las cordenadas
        const img = await getImage(latitude, longitude);

        //Renderizamos todo lo necesario para pintar el tiempo
        renderWeather(current, location, forecast, img);

        //Mostramos el widget
        weatherWidget?.classList.remove("hidden");

        //Hacemos scroll a la hora actual
        const hour = new Date().getHours();
        const day = new Date().getDate();
        const hourDiv = document.querySelector(`#day${String(day).padStart(2, "0")}-${String(hour).padStart(2, "0")}`);
        const forecastScroller = weatherWidget.querySelector(".weather-forecast-days");
        if (hourDiv && forecastScroller) {
            //Calculamos el offset izquierdo para saber cuánto tenemos que scrollear
            const leftOffset = hourDiv.getBoundingClientRect().left - forecastScroller.getBoundingClientRect().left;
            //Hacemos scroll en el contenedor de los días hasta llegar al que nos interesa, calculado antes
            forecastScroller.scrollTo({
                left: forecastScroller.scrollLeft + leftOffset,
                behavior: "smooth" //Animación suave para llegar al elemento
            });
        }
    } catch (error) {
        console.log(error);
        errorDiv?.classList.remove("hidden");
    } finally {
        //Desactivamos el Spinner
        spinner?.classList.add("hidden");
    }
}

export { getWeather };