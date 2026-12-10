const backgroundImages = [
    './assets/img/backgrounds/candles.jpg',
    './assets/img/backgrounds/eclipse1.jpg',
    './assets/img/backgrounds/eclipse2.jpg',
    './assets/img/backgrounds/egypt1.jpg',
    './assets/img/backgrounds/egypt2.jpg',
    './assets/img/backgrounds/egypt3.jpg',
    './assets/img/backgrounds/forest1.jpg',
    './assets/img/backgrounds/forest2.jpg',
    './assets/img/backgrounds/forest3.jpg',
    './assets/img/backgrounds/japan.jpg',
    './assets/img/backgrounds/lights.jpg',
    './assets/img/backgrounds/moon.jpg',
    './assets/img/backgrounds/sakura1.jpg',
    './assets/img/backgrounds/sakura2.jpg',
    './assets/img/backgrounds/sakura3.jpg',
    './assets/img/backgrounds/snowflake1.jpg',
    './assets/img/backgrounds/snowflake2.jpg',
    './assets/img/backgrounds/sun1.jpg',
    './assets/img/backgrounds/sun2.jpg',
    './assets/img/backgrounds/tori1.jpg',
    './assets/img/backgrounds/tori2.jpg',
    './assets/img/backgrounds/water.jpg',
    './assets/img/backgrounds/waterfall.jpg'
];

//Segundos para el intervalo de cambio de fondo
const interval = 15;
//Imagen precargada
let nextImg = "";

//Para evitar parpadeos y cargas lentas, se precargará la siguiente imagen
const preloadImage = () => {
    //Seleccionamos un número aleatorio entre 0 y la longitud del array de fondos
    const randomNumber = Math.floor(Math.random() * backgroundImages.length);
    //Ponemos la imagen que está en esa posición
    nextImg = backgroundImages[randomNumber];
    //Precargamos la imagen
    const img = new Image();
    img.src = nextImg;
};

const chooseBackground = () => {
    //Si hay una imagen ya preparada, se carga, si no
    if (nextImg) {
        document.body.style.backgroundImage = `url("${nextImg}")`;
    }
    //Precargamos la siguiente
    preloadImage();
};

//Método para cargar la primera imagen y establer el intervalo para las demás
const changeBackground = () => {
    preloadImage();
    chooseBackground();
    return setInterval(() => {
        chooseBackground();
    }, interval*1000);
}

export { changeBackground };