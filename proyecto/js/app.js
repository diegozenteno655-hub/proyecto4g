const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});

const imagenes = [
    "img/producto1.jpg",
    "img/producto2.jpg",
    "img/producto3.jpg"
];

const galeriaImg = document.getElementById("galeria-img");

let index = 0;

setInterval(() => {

    index++;

    if(index >= imagenes.length){
        index = 0;
    }

    galeriaImg.src = imagenes[index];

}, 3000);

const instagram = document.getElementById("instagram");
const tiktok = document.getElementById("tiktok");
const whatsapp = document.getElementById("whatsapp");

instagram.addEventListener("mouseenter", () => {
    instagram.style.color = "#E1306C";
});

instagram.addEventListener("mouseleave", () => {
    instagram.style.color = "#333";
});

tiktok.addEventListener("mouseenter", () => {
    tiktok.style.color = "#000000";
});

tiktok.addEventListener("mouseleave", () => {
    tiktok.style.color = "#333";
});

whatsapp.addEventListener("mouseenter", () => {
    whatsapp.style.color = "#25D366";
});

whatsapp.addEventListener("mouseleave", () => {
    whatsapp.style.color = "#333";
});

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    Swal.fire({
        title: "Mensaje enviado",
        text: "Formulario enviado correctamente",
        icon: "success"
    });

});