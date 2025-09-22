// Select header element
const header = document.querySelector("header");

// Add event listener for scroll
window.addEventListener("scroll", function () {
  header.classList.toggle("sticky", this.window.scrollY > 0);
});

// Select menu icon and nav list elements
let menu = document.querySelector('#menu-icon');
let navList = document.querySelector('.navlist');

// Toggle menu and nav list on click
menu.onclick = () => {
  menu.classList.toggle('bx-x');
  navList.classList.toggle('open');
};

// Remove menu and nav list classes on scroll
window.onscroll = () => {
  menu.classList.remove('bx-x');
  navList.classList.remove('open');
}

// Initialize ScrollReveal
const sr = ScrollReveal({
  distance: '30px',
  duration: 2600,
  reset: true
});

// Reveal elements with ScrollReveal
sr.reveal('.home-text', { delay: 280, origin: 'bottom' });
sr.reveal('.featured, .cta, .new, .brand, .contact', { delay: 200, origin: 'bottom' });