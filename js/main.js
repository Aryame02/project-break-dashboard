import { changeBackground } from "./utils/backgroundImages.js";
import { showClock } from "./utils/clock.js";
import { getWeather } from "./utils/weather.js";
import { mainMenu } from "./utils/menu.js";

//Cargamos el cambio de fondo según el intervalo
changeBackground();

//Cargamos el menú principal
mainMenu();

//Cargamos el reloj
showClock();

//Cargamos el tiempo
getWeather();