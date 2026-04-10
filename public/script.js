document.addEventListener("DOMContentLoaded", () => {

  // ---- 1. Intersection Observer for scroll animations ----
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.20 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  // ---- 2. Preloader & Hero Reveal ----
  const preloader = document.getElementById('preloader');
  const heroSection = document.querySelector('.hero');
  
  if (preloader) {
    // Disable scroll during preloader
    document.body.style.overflow = 'hidden';

    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('loaded');
        document.body.style.overflow = '';
        
        // Trigger hero reveal after preloader slides up
        if (heroSection) {
          setTimeout(() => heroSection.classList.add('is-visible'), 500);
        }
      }, 2000); // Show intro for 2 seconds
    });
  } else if (heroSection) {
    // Fallback if no preloader
    setTimeout(() => heroSection.classList.add('is-visible'), 100);
  }

  // ---- 3. Parallax on hero image + grid shift ----
  const heroImage = document.querySelector('.parallax-image');
  const heroGrid = document.getElementById('heroGrid');
  let scrollY = 0, ticking = false;

  const updateParallax = () => {
    if (scrollY < window.innerHeight * 1.3) {
      if (heroImage) heroImage.style.transform = `translate3d(0, ${scrollY * 0.06}px, 0)`;
      if (heroGrid) heroGrid.style.transform = `translate3d(${scrollY * 0.02}px, ${scrollY * 0.015}px, 0)`;
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    if (!ticking) { requestAnimationFrame(updateParallax); ticking = true; }
  }, { passive: true });

  // ---- 4. Nav shadow on scroll ----
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // ---- 5. Animated stat counters ----
  const statsBar = document.getElementById('statsBar');
  let statsCounted = false;

  const countUp = (el) => {
    const target = parseFloat(el.dataset.target);
    const isDecimal = el.dataset.decimal === 'true';
    const suffix = el.dataset.suffix || '+';
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      const current = eased * target;
      el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsCounted) {
        statsCounted = true;
        document.querySelectorAll('.stat-number').forEach(el => countUp(el));
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  if (statsBar) statsObserver.observe(statsBar);

  // ---- 6. Ink divider draw-in on scroll ----
  const inkObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('drawn');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.ink-divider').forEach(el => inkObserver.observe(el));

  // ---- 7. Contact Form Simulation ----
  const form = document.getElementById('contactForm');
  const btn = document.getElementById('submitBtn');
  const progressContainer = document.querySelector('.progress-container');
  const progressBar = document.querySelector('.progress-bar');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (btn.disabled) return;
      btn.disabled = true;
      btn.textContent = 'Sending...';

      progressContainer.style.opacity = '1';
      let progress = 0;

      const interval = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          progressBar.style.width = '100%';

          setTimeout(() => {
            form.style.display = 'none';
            successMsg.style.display = 'block';
            successMsg.style.opacity = '0';
            successMsg.style.transform = 'translateY(20px)';
            successMsg.style.transition = 'all 0.5s ease';
            requestAnimationFrame(() => {
              successMsg.style.opacity = '1';
              successMsg.style.transform = 'translateY(0)';
            });
          }, 400);
        } else {
          progressBar.style.width = `${progress}%`;
        }
      }, 150);
    });
  }

  // ---- 8. Custom Cursor ----
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  
  if (cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let cursorVisible = false;
    
    window.addEventListener('mousemove', (e) => {
      // Only show custom cursor once user actually moves a mouse
      if (!cursorVisible && window.innerWidth > 768) {
        document.body.classList.add('hide-cursor');
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
        cursorVisible = true;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });
    
    const render = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
    
    // Interactive hover states
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .work-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
  }
});
