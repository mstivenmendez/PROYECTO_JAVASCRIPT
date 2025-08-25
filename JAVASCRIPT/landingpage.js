function showLine(element) {
    // Quitar líneas de todos los enlaces
    const allLines = document.querySelectorAll(".line");
    allLines.forEach((line) => line.classList.remove("show"));

    // Mostrar línea del enlace clickeado
    const line = element.querySelector(".line");
    line.classList.add("show");
}


const images = document.querySelectorAll(".imagenes img");
        let current = 0;

        function changeImage() {
            images[current].classList.remove("activar");
            current = (current + 1) % images.length;
            images[current].classList.add("activar");
        }

        setInterval(changeImage, 4000);
