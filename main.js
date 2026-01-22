const track = document.getElementById("heroTrack");
const slides = Array.from(document.querySelectorAll(".hero__slide"));
const prevBtn = document.getElementById("heroPrev");
const nextBtn = document.getElementById("heroNext");

let index = 0;
const SLIDE_INTERVAL = 6500; // time between slides
const TEXT_DELAY = 2000;     // text appears after 2s

function clearTextStates() {
  slides.forEach(s => s.classList.remove("show-text", "is-active"));
}

function goTo(i) {
  index = (i + slides.length) % slides.length;

  // move slider
  track.style.transform = `translateX(-${index * 100}%)`;

  // reset text
  clearTextStates();
  slides[index].classList.add("is-active");

  // show text after 2 seconds
  setTimeout(() => {
    slides[index].classList.add("show-text");
  }, TEXT_DELAY);
}

function next() { goTo(index + 1); }
function prev() { goTo(index - 1); }

// init
goTo(0);

// autoplay
let timer = setInterval(next, SLIDE_INTERVAL);

// arrows
nextBtn.addEventListener("click", () => {
  clearInterval(timer);
  next();
  timer = setInterval(next, SLIDE_INTERVAL);
});

prevBtn.addEventListener("click", () => {
  clearInterval(timer);
  prev();
  timer = setInterval(next, SLIDE_INTERVAL);
});
