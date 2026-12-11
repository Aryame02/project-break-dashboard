const ACTIVE_TAB = "activeTab";

const menu = `
    <nav id="mainMenu" class="main-menu">
        <a class="menu-link" href="index.html" title="Inicio" id="menu-index" aria-pressed="false" aria-label="Inicio">
            <span class="menu-icon menu-icon--home" aria-hidden="true"></span>
        </a>
        <a class="menu-link" href="clock.html" title="Reloj digital" id="menu-clock" aria-pressed="false" aria-label="Reloj digital">
            <span class="menu-icon menu-icon--clock" aria-hidden="true"></span>
        </a>
        <a class="menu-link" href="weather.html" title="El tiempo" id="menu-weather" aria-pressed="false" aria-label="El tiempo">
            <span class="menu-icon menu-icon--weather" aria-hidden="true"></span>
        </a>
        <a class="menu-link" href="password.html" title="Generador de contraseñas seguras" id="menu-password" aria-pressed="false" aria-label="Generador de contraseñas seguras">
            <span class="menu-icon menu-icon--password" aria-hidden="true"></span>
        </a>
        <a class="menu-link" href="links.html" title="Enlaces guardados" id="menu-links" aria-pressed="false" aria-label="Enlaces guardados">
            <span class="menu-icon menu-icon--links" aria-hidden="true"></span>
        </a>
    </nav>
`;

//Método para marcar como activa o inactiva un botón del menú
const setActiveTab = (element, active) => {
    if (!element) {
        return;
    }

    if (active) {
        element.classList.add("active");
        element.setAttribute("aria-pressed", "true");
    } else {
        element.classList.remove("active");
        element.setAttribute("aria-pressed", "false");
    }
}

//Averiguamos la pestaña activa
const getAndSetActiveTab = () => {
    //Cogemos el path y le quitamos lo que sobra para que nos quede solo la palabra
    //Como el VS code usa file://.... y el navegador usa por ejemplo https, cogeremos la última parte del path final al separar por "/"
    const currentPathName = document.location.pathname.split("/").pop();
    //Nos quedamos solo con el nombre, eliminando los .html usando una expresión regular. Si no hay nada nos quedamos con "index" por defecto
    const path = currentPathName ? currentPathName.replace(/\.html$/i, "") : "index";
    //Seleccionamos el que será el ID de la tab activa para buscarlo en función del path
    //Todos son "menu-" + el nombre del .html
    const element = document.querySelector(`#menu-${path}`);
    //Marcamos la tab como activa
    setActiveTab(element, true);
}

//Método para cargar el menú principal, marcará también la tab activa
const mainMenu = () => {
    const header = document.querySelector("#mainHeader");
    if (!header) {
        return;
    }

    header.innerHTML = menu;
    getAndSetActiveTab();

    const mainMenuNav = document.querySelector("#mainMenu");
    if (!mainMenuNav) {
        return;
    }

    //Evento para marcar al activo y desmarcar los demás
    mainMenuNav.addEventListener("click", (event) => {
        //Si no es el <a> o el <span> salimos
        if (!event.target.classList.contains("menu-link") && !event.target.classList.contains("menu-icon")) {
            return;
        }

        //Cogemos el elemento <a> con clase "menu-link" más cercano
        const button = event.target.closest(".menu-link")
        const id = button.id;

        //Recorremos todos los menu-link, si el id coincide se marcará como tab activa, si no, será inactiva
        const menuLinks = document.querySelectorAll(".menu-link");
        menuLinks.forEach((link) => {
            if (link.id === id) {
                setActiveTab(link, true);
            } else {
                setActiveTab(link, false);
            }
        });
    });
}



export { mainMenu };