 /* FUNCIÓN PARA LOS BOTONES DEL HEADER */
function loadSection(id, file){
fetch(file)
.then(response => response.text())
.then(data =>{
document.getElementById(id).innerHTML = data
})
}

loadSection("home","sections/home.html")
loadSection("about","sections/about.html")
loadSection("services","sections/services.html")
loadSection("work","sections/work.html")
loadSection("contact","sections/contact.html")


window.addEventListener('scroll', ()=>{
let header = document.querySelector('header')
header.classList.toggle('sticky', window.scrollY > 0)
})

function toggleMenu(){
let menuToggle = document.querySelector('.toggle')
let menu = document.querySelector('.menu')
menuToggle.classList.toggle('active')
menu.classList.toggle('active')
}

/* FUNCIÓN PARA CREAR CARRUSEL DE IMÁGENES */

let currentSlide = 0;
function moveSlide(direction){
    const track = document.querySelector(".carousel-track");
    const slides = document.querySelectorAll(".slide");

    if(!track || slides.length ===0){
        return;
    }


currentSlide += direction;

if(currentSlide < 0){
    currentSlide = slides.length -1;
}

if(currentSlide >= slides.length){
    currentSlide = 0;
}

track.style.transform = "translateX(-" + currentSlide * 100 +"%)";
}

/* FUNCIÓN PARA RECOLECTAR LOS DATOS EN UNA HOJA DE GOOGLE SHEETS */

document.addEventListener("submit", function(e){
    if(e.target.id === "contactForm"){
        e.preventDefault(); //evita recargar la página

        const data = {
        nombre: document.getElementById("nombre").value,
        email: document.getElementById("email").value,
        mensaje: document.getElementById("mensaje").value
    };

      fetch("https://script.google.com/macros/s/AKfycbzqI2cpw-DJ-Xg-UcYHoH0hxUPFAZjM-027AUDmw47oCprWiuKN6P5Iq5w7Gqg7UDDx/exec",{
       //fetch reemplaza con la url del script de google (web app)
        method:"POST",
       body: JSON .stringify(data)
    })
       .then(res => res.json())
        .then(response => {

        alert("Mensaje enviado correctamente");
        document.getElementById("contactForm").reset();

    })
        .catch(error=> {console.log(error);
        alert("Error al enviar el mensaje");
    });

    }
})


