// Mobile Menu Toggle
function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  const navAuth = document.querySelector('.nav-auth');
  const mobileToggle = document.querySelector('.mobile-toggle');
  
  navLinks.classList.toggle('active');
  navAuth.classList.toggle('active');
  mobileToggle.classList.toggle('active');
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(0, 0, 0, 0.9)';
  } else {
    navbar.style.background = 'rgba(0, 0, 0, 0.3)';
  }
});

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-item')) {
    document.querySelectorAll('.dropdown').forEach(dropdown => {
      dropdown.style.opacity = '0';
      dropdown.style.visibility = 'hidden';
    });
  }
});

// Image Error Handling
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    console.log('Failed to load:', this.src);
    this.style.display = 'none';
  });
});

// Logo Load Check
window.addEventListener('load', () => {
  const logo = document.querySelector('.logo img');
  if (logo) {
    console.log('Logo loaded successfully:', logo.src);
    logo.style.opacity = '1';
    logo.style.visibility = 'visible';
  }
});