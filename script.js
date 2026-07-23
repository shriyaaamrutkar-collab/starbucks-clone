// ============================================
// 1. MOBILE HAMBURGER MENU
// Toggles the .open class on the nav links list
// so CSS can show/hide it (see style.css).
// ============================================
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");

hamburgerBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburgerBtn.setAttribute("aria-expanded", isOpen);
});

// ============================================
// 2. PROMO CAROUSEL
// The cards sit in a horizontally-scrollable
// track. Buttons scroll it by one card width,
// and dots are generated to match card count +
// stay in sync with scroll position.
// ============================================
const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsWrap = document.getElementById("carouselDots");
const cards = track.querySelectorAll(".promo-card");

// build one dot per card
cards.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    cards[i].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  });
  dotsWrap.appendChild(dot);
});

const dots = dotsWrap.querySelectorAll(".dot");

function scrollByCard(direction) {
  const cardWidth = cards[0].getBoundingClientRect().width + 20; // + gap
  track.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
}

prevBtn.addEventListener("click", () => scrollByCard(-1));
nextBtn.addEventListener("click", () => scrollByCard(1));

// keep the active dot in sync when the user scrolls/swipes manually
track.addEventListener("scroll", () => {
  const scrollLeft = track.scrollLeft;
  let closestIndex = 0;
  let closestDistance = Infinity;

  cards.forEach((card, i) => {
    const distance = Math.abs(card.offsetLeft - scrollLeft);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = i;
    }
  });

  dots.forEach((dot, i) => dot.classList.toggle("active", i === closestIndex));
});
