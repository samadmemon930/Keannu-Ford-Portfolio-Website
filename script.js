const navbar = document.getElementById('navbar');
const homeSection = document.getElementById('home');

function updateNavbarBackground() {
  const windowWidth = window.innerWidth;

  if (windowWidth <= 991) {
    // Mobile: always show background
    navbar.classList.add('scrolled');
    navbar.classList.remove('bg-transparent');
  } else {
    // Desktop: show background after 50px scroll
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('bg-transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('bg-transparent');
    }
  }
}

// On scroll
window.addEventListener('scroll', updateNavbarBackground);
// On resize (to handle switching between mobile/desktop)
window.addEventListener('resize', updateNavbarBackground);

// Initial check
updateNavbarBackground();
