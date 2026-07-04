const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
});

// for slider

const leftBtn = document.querySelector(".left-btn");
const rightBtn = document.querySelector(".right-btn");
const track = document.querySelector(".review-track");
const cards = document.querySelectorAll(".review-card");

function getVisibleCards() {
  if (window.innerWidth <= 576) {
    return 1;
  } else if (window.innerWidth <= 992) {
    return 2;
  } else {
    return 4;
  }
}

let currentIndex = 0;
let visibleCards = getVisibleCards();

rightBtn.addEventListener("click", () => {
  if (currentIndex < cards.length - visibleCards) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  track.style.transform = `translateX(-${currentIndex * (100 / visibleCards)}%)`;
});

leftBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = cards.length - visibleCards;
  }
  track.style.transform = `translateX(-${currentIndex * (100 / visibleCards)}%)`;
});

window.addEventListener("resize", () => {
  visibleCards = getVisibleCards();
  currentIndex = 0;
  track.style.transform = `translateX(0%)`;
});
