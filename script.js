"use strict";

// ==========================
// INTRO
// ==========================

const introText = "Hello, My name is Nicholas.";

const typingText = document.getElementById("typingText");
const arrow = document.getElementById("enterArrow");
const intro = document.getElementById("intro");
const website = document.getElementById("website");
const skipBtn = document.getElementById("skipBtn");

let index = 0;

if (!localStorage.getItem("language")) {
    localStorage.setItem("language", "english");
}

function typeWriter() {
    if (index < introText.length) {
        typingText.textContent += introText[index];
        index++;
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(() => {
            arrow.classList.add("show");
        }, 800);
    }
}

typeWriter();


// ==========================
// MAP
// ==========================

const map = new maplibregl.Map({
    container: "map",
    style: "https://tiles.openfreemap.org/styles/bright",
    center: [0, 0],
    zoom: 1,
    attributionControl: false
});

new maplibregl.Marker()
    .setLngLat([114.1694, 22.3193])
    .addTo(map);

function enterSite() {
    intro.classList.add("map-open");

    setTimeout(() => {
        map.resize();
        map.flyTo({
            center: [114.1694, 22.3193],
            zoom: 11,
            duration: 2500
        });
    }, 300);

    setTimeout(() => {
        intro.classList.add("fade");
    }, 5000);

    setTimeout(() => {
        intro.style.display = "none";
        website.classList.add("show");
    }, 6000);
}

arrow.onclick = enterSite;

skipBtn.onclick = () => {
    intro.style.display = "none";
    website.classList.add("show");
};


// ==========================
// DETAILS TOGGLE
// ==========================

const toggleBtn = document.getElementById("toggleBtn");
const details = document.getElementById("details");

toggleBtn.onclick = () => {
    details.classList.toggle("show");

    toggleBtn.textContent =
        details.classList.contains("show")
            ? "Hide Details"
            : "Show Details";
};

// ==========================
// LANGUAGE SYSTEM
// ==========================

const languageBtn = document.getElementById("languageBtn");
const aboutText = document.querySelector(".text");
const hobbiesTitle = document.querySelector(".hobbies-title");
const hobbies = document.querySelectorAll(".hobby-card");

const contactBtn = document.getElementById("contactBtn");
const terminalBtn = document.getElementById("terminalBtn");
const docsBtn = document.querySelector(".docs-btn");

const journeyTitle = document.querySelector(".journey-title");
const journeyCards = document.querySelectorAll(".journey-card");

const projectTitle = document.querySelector(".project-title");
const projectName = document.querySelector(".project-info h2");
const projectText = document.querySelector(".project-info p");
const projectList = document.querySelectorAll(".project-info li");
const projectButton = document.querySelector(".project-btn");

let spanish = false;

languageBtn.onclick = () => {

    if (!spanish) {

        aboutText.innerHTML =
            "Hola, soy Nicholas Chen, un desarrollador de 13 años.<br><br>Bienvenido a mi portafolio. Me gusta crear sitios web con HTML, CSS y JavaScript.";

        toggleBtn.textContent = "Mostrar detalles";

        hobbiesTitle.textContent = "Mis Pasatiempos";

        hobbies[0].querySelector("h3").textContent = "Squash";
        hobbies[0].querySelector("p").textContent =
            "Me gusta jugar squash porque me mantiene activo, mejora mis reflejos y es divertido.";

        hobbies[1].querySelector("h3").textContent = "Ajedrez";
        hobbies[1].querySelector("p").textContent =
            "El ajedrez ayuda a mejorar la estrategia, concentración y resolución de problemas.";

        hobbies[2].querySelector("h3").textContent = "Programación";
        hobbies[2].querySelector("p").textContent =
            "La programación permite crear sitios web, proyectos y aprender tecnología.";

        contactBtn.textContent = "Contáctame";
        terminalBtn.textContent = "Terminal";

        if (docsBtn) docsBtn.textContent = "Aprender documentación";

        journeyTitle.textContent = "Mi Camino de Programación";

        journeyCards[0].querySelector("h3").textContent = "Empecé a Programar";
        journeyCards[0].querySelector("p").textContent =
            "Empecé a aprender HTML y CSS. Creé mis primeras páginas web simples.";

        journeyCards[1].querySelector("h3").textContent = "JavaScript";
        journeyCards[1].querySelector("p").textContent =
            "Aprendí JavaScript y cómo usarlo con HTML y CSS.";

        journeyCards[2].querySelector("h3").textContent = "Primeros Proyectos";
        journeyCards[2].querySelector("p").textContent =
            "Empecé a crear pequeños proyectos.";

        journeyCards[3].querySelector("h3").textContent = "Portafolio";
        journeyCards[3].querySelector("p").textContent =
            "Construí mi propio portafolio para mostrar mis trabajos.";

        projectTitle.textContent = "Mi Proyecto";
        projectName.textContent = "El Terapeuta Online";
        projectText.textContent =
            "Un juego interactivo basado en texto creado con HTML, CSS y JavaScript.";

        projectList[0].textContent = "Sistema de preguntas interactivo";
        projectList[1].textContent = "Personaje terapeuta";
        projectList[2].textContent = "Juego basado en decisiones";

        projectButton.textContent = "Abrir Proyecto";

        languageBtn.textContent = "English";

        spanish = true;

        localStorage.setItem("language", "spanish");

        alert("Todo funcionará, excepto la terminal.");

    } else {

        aboutText.innerHTML =
            "Hi, I'm Nicholas Chen, a 13-year-old developer.<br><br>Welcome to my portfolio website. I enjoy creating websites with HTML, CSS, and JavaScript.";

        toggleBtn.textContent = "Show Details";

        hobbiesTitle.textContent = "My Hobbies";

        hobbies[0].querySelector("h3").textContent = "Squash";
        hobbies[0].querySelector("p").textContent =
            "I enjoy playing squash because it keeps me active, improves my reflexes, and is fun.";

        hobbies[1].querySelector("h3").textContent = "Chess";
        hobbies[1].querySelector("p").textContent =
            "Chess helps me improve my strategy, focus, and problem-solving skills.";

        hobbies[2].querySelector("h3").textContent = "Coding";
        hobbies[2].querySelector("p").textContent =
            "Coding lets me build websites, create projects, and learn technology.";

        contactBtn.textContent = "Contact Me";
        terminalBtn.textContent = "Terminal";

        if (docsBtn) docsBtn.textContent = "Learn Documentation";

        journeyTitle.textContent = "My Coding Journey";

        journeyCards[0].querySelector("h3").textContent = "Started Coding";
        journeyCards[0].querySelector("p").textContent =
            "Started learning HTML and CSS. Built my first webpages.";

        journeyCards[1].querySelector("h3").textContent = "JavaScript";
        journeyCards[1].querySelector("p").textContent =
            "Learned JavaScript and how it works with HTML and CSS.";

        journeyCards[2].querySelector("h3").textContent = "First Projects";
        journeyCards[2].querySelector("p").textContent =
            "Started making small projects.";

        journeyCards[3].querySelector("h3").textContent = "Portfolio Website";
        journeyCards[3].querySelector("p").textContent =
            "Built my own portfolio to showcase my work.";

        projectTitle.textContent = "My Project";
        projectName.textContent = "The Online Therapist";
        projectText.textContent =
            "A text-based interactive therapist game built with HTML, CSS, and JavaScript.";

        projectList[0].textContent = "Interactive question system";
        projectList[1].textContent = "Stickman therapist character";
        projectList[2].textContent = "Choice-based gameplay";

        projectButton.textContent = "Open Project";

        languageBtn.textContent = "Español";

        spanish = false;

        localStorage.setItem("language", "english");
    }
};


// ==========================
// CONTACT PAGE
// ==========================

contactBtn.onclick = () => {
    window.location.href = "contact.html";
};

// ==========================
// TERMINAL POPUP
// ==========================

const terminalPopup = document.getElementById("terminalPopup");

if (terminalBtn) {
    terminalBtn.onclick = () => {
        terminalPopup.classList.toggle("show");
    };
}

terminalPopup.onclick = (e) => {
    if (e.target === terminalPopup) {
        terminalPopup.classList.remove("show");
    }
};


// ==========================
// DRAG TERMINAL
// ==========================

const terminalBox = document.querySelector(".terminal-container");
const dragBar = document.querySelector(".terminal-header");

let dragging = false;
let offsetX = 0;
let offsetY = 0;

if (dragBar && terminalBox) {

    dragBar.addEventListener("mousedown", (e) => {
        dragging = true;

        const rect = terminalBox.getBoundingClientRect();

        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        terminalBox.style.position = "fixed";
        terminalBox.style.margin = "0";
    });

    document.addEventListener("mousemove", (e) => {
        if (!dragging) return;

        terminalBox.style.left = (e.clientX - offsetX) + "px";
        terminalBox.style.top = (e.clientY - offsetY) + "px";
    });

    document.addEventListener("mouseup", () => {
        dragging = false;
    });
}


// ==========================
// CONTACT PAGE LANGUAGE
// ==========================

const contactTitle = document.getElementById("contactTitle");
const reasonTitle = document.getElementById("reasonTitle");
const submitBtn = document.getElementById("submitBtn");

if (contactTitle) {

    if (localStorage.getItem("language") === "spanish") {

        contactTitle.textContent = "Contáctame";
        reasonTitle.textContent = "Razón del contacto";
        submitBtn.textContent = "Enviar";

    } else {

        contactTitle.textContent = "Contact Me";
        reasonTitle.textContent = "Reason for contacting";
        submitBtn.textContent = "Submit";

    }
}


// ==========================
// LOAD SAVED LANGUAGE
// ==========================

if (localStorage.getItem("language") === "spanish") {

    spanish = true;

}



// ==========================
// SLIDESHOW (AUTO + HUMAN TAKEOVER FIXED)
// ==========================

let slideIndex = 0;

const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");

let userInteracted = false;
let autoSlideInterval = null;

function showSlide(index) {

    if (!track || slides.length === 0) return;

    if (index < 0) {
        slideIndex = slides.length - 1;
    } else if (index >= slides.length) {
        slideIndex = 0;
    } else {
        slideIndex = index;
    }

    track.style.transform = `translateX(-${slideIndex * 100}%)`;
}

function nextSlide() {
    showSlide(slideIndex + 1);
}

// FIX: prevents multiple intervals stacking
function startAutoSlide() {

    if (!track || slides.length === 0) return;

    clearInterval(autoSlideInterval);

    autoSlideInterval = setInterval(() => {

        if (!userInteracted) {
            nextSlide();
        }

    }, 4000);
}

// FIX: smoother takeover (doesn't instantly break everything)
function stopAutoSlide() {
    userInteracted = true;
    clearInterval(autoSlideInterval);
}

// Buttons
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

if (nextBtn) {
    nextBtn.addEventListener("click", () => {
        stopAutoSlide();
        nextSlide();
    });
}

if (prevBtn) {
    prevBtn.addEventListener("click", () => {
        stopAutoSlide();
        showSlide(slideIndex - 1);
    });
}

// FIX: safer interaction detection
const slider = document.querySelector(".project-slider");

if (slider) {

    let hoverTimeout;

    slider.addEventListener("mouseenter", () => {
        clearTimeout(hoverTimeout);
        stopAutoSlide();
    });

    slider.addEventListener("touchstart", stopAutoSlide);

    slider.addEventListener("wheel", () => {
        stopAutoSlide();

        // prevents instant permanent stop from one scroll
        clearTimeout(hoverTimeout);
        hoverTimeout = setTimeout(() => {
            userInteracted = false;
        }, 3000);
    });
}

// INIT SAFE
if (track && slides.length > 0) {
    showSlide(0);
    startAutoSlide();
}
