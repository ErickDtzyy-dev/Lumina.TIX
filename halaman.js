let slides = document.querySelectorAll(".slide");
let currentIndex = 0;

function showNextSlide() {
  slides[currentIndex].classList.remove("active");
  currentIndex = (currentIndex + 1) % slides.length;
  slides[currentIndex].classList.add("active");
}

setInterval(showNextSlide, 5000); // ganti slide tiap 5 detik

document.getElementById("getStartedBtn").addEventListener("click", () => {
  window.location.href = "luminatix.html";
});

const text = "Movies? Booked? Snacks? Your Ticket to Every Story!";
const heroText = document.getElementById("hero-text");
let index = 0;
const speed = 100;

let i = 0;
function typeEffect() {
  if (i < text.length) {
    heroText.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 100); // kecepatan ketik
  }
} 
typeEffect();
