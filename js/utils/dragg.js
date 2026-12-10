//Función para gestionar el dragg
const dragg = (element) => {
    let isDragging = false; //Está el cursor/puntero presionado?
    let startX = 0; //Para guardar la posición inicial horizontal
    let startScrollLeft = 0; //Guardar cuánto estaba desplazado
    const speed = 1.5; //Velocidad de desplazamiento con respecto al cursor/puntero

    element.addEventListener("pointerdown", (event) => {
        //Se permite el botón izquierdo y otros tipos de puntero (ejemplo: táctil)
        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        //Comenzamos el desplazamiento guardando las posiciones
        isDragging = true;
        startX = event.clientX;
        startScrollLeft = element.scrollLeft;
        element.classList.add("dragging");
        //Para seguir recibiendo los eventos aunque salgamos del elemento
        element.setPointerCapture(event.pointerId);
    });

    element.addEventListener("pointermove", (event) => {
        //Si no se está arrastrando no hace nada
        if (!isDragging) {
            return;
        }

        event.preventDefault();
        //Calculamos cuánto se movió el puntero/cursor
        element.scrollLeft = startScrollLeft - (event.clientX - startX) * speed;
    });

    const stopDragging = () => {
        isDragging = false;
        element.classList.remove("dragging");
    }

    //Al soltar o cancelar paramos el arrastre
    element.addEventListener("pointerup", stopDragging);
    element.addEventListener("pointercancel", stopDragging);
    //Quitamos el arrastre nativo del navegador para que no interfiera
    element.addEventListener("dragstart", (event) => {
        event.preventDefault();
    });
}

export { dragg };