//Función para obtener los minutos dada una hora concreta con el formato "15:24"
const timeToMinutes = (time) => {
    const [h, m] = time.split(":");
    return Number(h) * 60 + Number(m);
}

//Método para obtener la frase según la hora
//Se usa el método timeToMinutes en el switch para que sea fácil entender las horas, con minutos sería más complicado
const getPhrase = (time) => {
    const currentTime = timeToMinutes(time);
    let message = "";
    switch(true) {
        case currentTime >= timeToMinutes("00:00") &&
             currentTime <= timeToMinutes("07:00"):
            message = "Es hora de descansar. Apaga y sigue mañana.";
            break;
        case currentTime >= timeToMinutes("07:01") &&
             currentTime <= timeToMinutes("12:00"):
            message = "Buenos días, desayuna fuerte y a darle al código.";
            break;
        case currentTime >= timeToMinutes("12:01") &&
             currentTime <= timeToMinutes("14:30"):
            message = "Recta final de la mañana pero no olvides comer.";
            break;
        case currentTime >= timeToMinutes("14:31") &&
             currentTime <= timeToMinutes("18:00"):
            message = "Buenas tardes, ¡a por el último empujón del día!";
            break;
        case currentTime >= timeToMinutes("18:01") &&
             currentTime <= timeToMinutes("22:00"):
            message = "Hora de volver a casa";
            break;
        case currentTime >= timeToMinutes("22:01") &&
             currentTime <= timeToMinutes("23:59"):
            message = "Buenas noches, desconecta por hoy y descansa";
            break;
    }
    return message;
}

//Método para renderizar el reloj
const renderClock = () => {
    const digitalClockDiv = document.querySelector("#digitalClock");
    const dateDiv = document.querySelector("#date");
    const datePhraseDiv = document.querySelector("#datePhrase");
    if (!digitalClockDiv || !dateDiv || !datePhraseDiv) {
        return;
    }

    //Extraemos los datos de fecha y hora y le damos formato
    const clock = new Date();
    const [day, month, year, hours, minutes, seconds] = [
        String(clock.getDate()).padStart(2, "0"),
        String(clock.getMonth()).padStart(2, "0"),
        String(clock.getFullYear()),
        String(clock.getHours()).padStart(2, "0"),
        String(clock.getMinutes()).padStart(2, "0"),
        String(clock.getSeconds()).padStart(2, "0")
    ];

    const time = `${hours}:${minutes}:${seconds}`;
    const date = `${day}/${month}/${year}`;

    //Rellenamos los elementos con la hora, la fecha y la frase
    digitalClockDiv.textContent = time;
    dateDiv.textContent = date;
    datePhraseDiv.textContent= getPhrase(`${hours}:${minutes}`);
}

//Método para llamar al renderizado y establecer el intervalo por segundo
const showClock = () => {
    renderClock();

    setInterval(() => {
        renderClock();
    }, 1000);
}

export { showClock };