// Testimonial slider (guarded so the page still works if the Swiper CDN fails to load)
if (typeof Swiper !== 'undefined') {
  new Swiper('.swiper', {
    loop: true,
    observer: true,
    observeParents: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
  });
}

// Highlight the nav link for the section currently in view
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

function navHighlighter() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const top = section.getBoundingClientRect().top + scrollY - 120;
    const link = document.querySelector('nav a[href="#' + section.id + '"]');
    if (!link) return; // sections without a nav link (was crashing here)
    link.classList.toggle('active', scrollY > top && scrollY <= top + section.offsetHeight);
  });
}

window.addEventListener('scroll', navHighlighter, { passive: true });
navHighlighter();

// Mobile menu
const toggle = document.querySelector('.nav_toggle');
const menu = document.getElementById('nav_menu');

toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
navLinks.forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Subscribe form (no backend yet: validates and confirms instead of reloading the page)
const form = document.getElementById('subscribe_form');
const msg = document.getElementById('form_msg');

form.addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('subscribe_email');
  if (email.checkValidity() && email.value.trim()) {
    msg.textContent = 'Thanks for subscribing!';
    form.reset();
  } else {
    msg.textContent = 'Please enter a valid email address.';
  }
});
