const slider = document.getElementById("heroSlider");
const slides = document.querySelectorAll(".slide");

let index = 0;
const totalSlides = slides.length; // Das sind bei dir 5 Slides

function nextSlide() {
  index++;
  
  // 1. Ganz normal zum nächsten Slide animieren
  slider.style.transition = "transform 1s ease";
  slider.style.transform = `translateX(-${index * 100}%)`;

  // 2. Wenn wir beim geklonten (letzten) Slide angekommen sind
  if (index === totalSlides - 1) {
    // Wir warten exakt, bis die 1-sekündige CSS-Transition vorbei ist
    setTimeout(() => {
      slider.style.transition = "none"; // Transition blitzschnell deaktivieren
      index = 0;                        // Index auf das echte erste Bild setzen
      slider.style.transform = `translateX(0%)`; // Unbemerkt zurückspringen
    }, 1000); // Entspricht den 1s (1000ms) der Transition
  }
}

// Intervall starten
setInterval(nextSlide, 5000);