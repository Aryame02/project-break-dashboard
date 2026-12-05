const backgroundImages = [
    './assets/img/candles.jpg',
    './assets/img/eclipse1.jpg',
    './assets/img/eclipse2.jpg',
    './assets/img/egypt1.jpg',
    './assets/img/egypt2.jpg',
    './assets/img/egypt3.jpg',
    './assets/img/forest1.jpg',
    './assets/img/forest2.jpg',
    './assets/img/forest3.jpg',
    './assets/img/japan.jpg',
    './assets/img/lights.jpg',
    './assets/img/moon.jpg',
    './assets/img/sakura1.jpg',
    './assets/img/sakura2.jpg',
    './assets/img/sakura3.jpg',
    './assets/img/snowflake1.jpg',
    './assets/img/snowflake2.jpg',
    './assets/img/sun1.jpg',
    './assets/img/sun2.jpg',
    './assets/img/tori1.jpg',
    './assets/img/tori2.jpg',
    './assets/img/water.jpg',
    './assets/img/waterfall.jpg'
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