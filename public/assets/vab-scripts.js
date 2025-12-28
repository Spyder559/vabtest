// ============================
// VAB SHARED SCRIPTS
// Veteran Alliance Bank Website
// ============================

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('active')) {
        if (!mobileMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
          mobileMenu.classList.remove('active');
        }
      }
    });
  }

  // Fade In Animation on Scroll
  const fadeElements = document.querySelectorAll('.fade-in');
  
  if (fadeElements.length > 0) {
    const fadeInObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => {
      fadeInObserver.observe(element);
    });
  }

  // Counter Animation
  const counters = document.querySelectorAll('.counter');
  
  if (counters.length > 0) {
    const animateCounter = (counter) => {
      const target = parseInt(counter.getAttribute('data-target'));
      const valueElement = counter.querySelector('.counter-value');
      const increment = target / 100;
      let current = 0;

      const updateCounter = () => {
        if (current < target) {
          current += increment;
          const displayValue = Math.ceil(current);
          if (counter.getAttribute('data-target') === '98') {
            valueElement.textContent = displayValue + '%';
          } else if (target >= 1000) {
            valueElement.textContent = displayValue.toLocaleString() + '+';
          } else {
            valueElement.textContent = displayValue.toLocaleString() + '+';
          }
          requestAnimationFrame(updateCounter);
        } else {
          if (counter.getAttribute('data-target') === '98') {
            valueElement.textContent = target + '%';
          } else {
            valueElement.textContent = target.toLocaleString() + '+';
          }
        }
      };

      updateCounter();
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  }

  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
});