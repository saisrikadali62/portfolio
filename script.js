// ==========================
// TYPING EFFECT
// ==========================

const text = [
  "Python Developer",
  "Web Developer",
  "Frontend Developer",
  "UI Designer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];

    letter = currentText.slice(0, ++index);

    document.querySelector(".left h2").textContent = letter;

    if(letter.length === currentText.length){

        count++;

        index = 0;

        setTimeout(type,1000);

    }else{

        setTimeout(type,120);

    }

})();


// ==========================
// SCROLL REVEAL
// ==========================

const reveal=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

reveal.forEach(sec=>{

const top=sec.getBoundingClientRect().top;

const screen=window.innerHeight;

if(top<screen-120){

sec.classList.add("show");

}

});

});


// ==========================
// ACTIVE NAVBAR
// ==========================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(sec=>{

const top=window.scrollY;

const offset=sec.offsetTop-200;

const height=sec.offsetHeight;

if(top>=offset && top<offset+height){

current=sec.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
// ==========================
// 3D CARD TILT EFFECT
// ==========================

const cards = document.querySelectorAll(
  ".card, .project-card, .timeline-box, .certificate-card, .contact-card, .profile-card"
);

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -15;
        const rotateY = ((x / rect.width) - 0.5) * 15;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
        `;

    });

});


// ==========================
// BUTTON HOVER EFFECT
// ==========================

document.querySelectorAll(".buttons a").forEach(btn => {

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.08)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });

});


// ==========================
// PROFILE IMAGE ROTATE
// ==========================

const profile = document.querySelector(".profile-card img");

if(profile){

profile.addEventListener("mouseenter",()=>{

profile.style.transform="rotate(5deg) scale(1.08)";

});

profile.addEventListener("mouseleave",()=>{

profile.style.transform="rotate(0deg) scale(1)";

});

}


// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});


// ==========================
// CONSOLE MESSAGE
// ==========================

console.log("🚀 Portfolio Loaded Successfully!");