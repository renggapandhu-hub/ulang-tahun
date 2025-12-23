// ==========================
// SLIDER FOTO OTOMATIS
// ==========================
const slides = document.querySelectorAll('.slider img');
let index = 0;

if (slides.length > 0) {
  setInterval(() => {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }, 3000);
}

// ==========================
// CONFETTI WARNA-WARNI
// ==========================
const colors = ["#ff9a9e", "#fad0c4", "#fbc2eb", "#a1c4fd"];
const confettiCount = 30;
const confettiElements = [];

for (let i = 0; i < confettiCount; i++) {
  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";
  confetti.style.background =
    colors[Math.floor(Math.random() * colors.length)];

  document.body.appendChild(confetti);
  confettiElements.push(confetti);
}

// FADE & HAPUS CONFETTI
setTimeout(() => {
  confettiElements.forEach(c => c.style.opacity = 0);
}, 4000);

setTimeout(() => {
  confettiElements.forEach(c => c.remove());
}, 5000);

// ==========================
// SCROLL FADE-IN
// ==========================
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => observer.observe(el));

// ==========================
// MUSIK (ANTI DIBLOK)
// ==========================
const music = document.getElementById("bg-music");

document.addEventListener("click", () => {
  if (music) {
    music.volume = 0.3;
    music.play().catch(() => {});
  }
}, { once: true });