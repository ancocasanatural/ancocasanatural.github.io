const carouselImages = [
  'assets/images/originales/anco-07.jpg',
  'assets/images/originales/anco-30.jpg',
  'assets/images/originales/anco-18.jpg',
  'assets/images/originales/anco-22.jpg',
  'assets/images/originales/anco-25.jpg',
  'assets/images/originales/anco-27.jpg',
  'assets/images/originales/anco-36.jpg'
];

const carouselImage = document.querySelector('.carousel-image');
const dots = document.querySelector('.carousel-dots');
let activeSlide = 0;
let carouselTimer;

function showSlide(index) {
  activeSlide = (index + carouselImages.length) % carouselImages.length;
  carouselImage.src = carouselImages[activeSlide];
  carouselImage.alt = `Artículo de AnCo Casa Natural ${activeSlide + 1}`;
  dots.querySelectorAll('button').forEach((dot, position) => {
    dot.classList.toggle('is-active', position === activeSlide);
    dot.setAttribute('aria-current', position === activeSlide ? 'true' : 'false');
  });
}

carouselImages.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Ver imagen ${index + 1}`);
  dot.addEventListener('click', () => {
    showSlide(index);
    restartCarousel();
  });
  dots.append(dot);
});

function restartCarousel() {
  window.clearInterval(carouselTimer);
  carouselTimer = window.setInterval(() => showSlide(activeSlide + 1), 4500);
}

document.querySelector('.previous').addEventListener('click', () => {
  showSlide(activeSlide - 1);
  restartCarousel();
});
document.querySelector('.next').addEventListener('click', () => {
  showSlide(activeSlide + 1);
  restartCarousel();
});

showSlide(0);
restartCarousel();
