// =====================================================
//  BLUEPEAK – Main JavaScript
// =====================================================

document.addEventListener('DOMContentLoaded', function () {

  // ── Hamburger menu ──────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const btnConsultation = document.querySelector('.btn-consultation');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      if (btnConsultation) btnConsultation.classList.toggle('open');
      // animate bars
      const bars = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        bars[0].style.transform = 'translateY(8.75px) rotate(45deg)';
        bars[1].style.opacity   = '0';
        bars[2].style.transform = 'translateY(-8.75px) rotate(-45deg)';
      } else {
        bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      }
    });
  }

  // ── Navbar scroll shadow ────────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 24px rgba(13,27,53,0.18)';
      } else {
        navbar.style.boxShadow = '0 2px 16px rgba(13,27,53,0.10)';
      }
    });
  }

  // ── Hero background slideshow ───────────────────
  // CSS handles the fade-in/out animation via keyframes.
  // This JS is a fallback driver in case you want JS control.
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 0) {
    let current = 0;
    // The CSS animation already handles this automatically,
    // but we keep the "active" class in sync for any JS logic.
    function nextSlide() {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }
    // Sync every 6 seconds (matches CSS animation)
    setInterval(nextSlide, 6000);
  }

  // ── Consultation form ───────────────────────────
  const btnBook = document.querySelector('.btn-book');
  if (btnBook) {
    btnBook.addEventListener('click', function () {
      const nameInput  = document.querySelector('.consultation-card .form-input[placeholder="Name"]');
      const phoneInput = document.querySelector('.phone-input');
      const projectSel = document.querySelector('.consultation-card select:first-of-type');
      const locationSel = document.querySelector('.consultation-card select:last-of-type');

      let valid = true;

      [nameInput, phoneInput].forEach(input => {
        if (input && !input.value.trim()) {
          input.style.borderColor = '#ef4444';
          valid = false;
          setTimeout(() => input.style.borderColor = '', 2000);
        }
      });

      if (valid) {
        btnBook.textContent = '✓ Request Sent!';
        btnBook.style.background = '#10b981';
        btnBook.style.borderColor = '#10b981';
        setTimeout(() => {
          btnBook.innerHTML = 'Book Free Consultation <span class="btn-arrow">›</span>';
          btnBook.style.background = '';
          btnBook.style.borderColor = '';
        }, 3000);
      }
    });
  }

  // ── Service card entrance animation ────────────
  const serviceCards = document.querySelectorAll('.service-card');
  if ('IntersectionObserver' in window && serviceCards.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    serviceCards.forEach(card => {
      card.style.opacity   = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease, border-color 0.3s ease';
      observer.observe(card);
    });
  }

});