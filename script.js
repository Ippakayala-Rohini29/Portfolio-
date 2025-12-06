// Smooth scroll for anchor links and active link highlighting
document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.sidebar-nav .nav-link');
  const sections = Array.from(document.querySelectorAll('main .section'));
  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  // Smooth scroll behavior
  links.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      links.forEach(l=>l.classList.remove('active'));
      this.classList.add('active');
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 20,
          behavior: 'smooth'
        });
      }
      // close mobile menu if needed (not using bootstrap collapse here)
    });
  });

  // Update active nav on scroll (intersection)
  const observerOptions = { root: null, rootMargin: '-40% 0px -40% 0px', threshold: 0 };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === id);
        });
      }
    });
  }, observerOptions);

  sections.forEach(s => observer.observe(s));

  // Simple contact form: open mailto with message
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:rohiniippakayala@gmail.com?subject=${subject}&body=${body}`;
  });
});