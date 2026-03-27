
(function () {
  const prefersFine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function initCursor() {
    if (!prefersFine) return;
    document.body.classList.add('cursor-enabled');
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let rafId = null;

    function render() {
      currentX += (mouseX - currentX) * 0.22;
      currentY += (mouseY - currentY) * 0.22;
      dot.style.left = currentX + 'px';
      dot.style.top = currentY + 'px';
      rafId = requestAnimationFrame(render);
    }
    rafId = requestAnimationFrame(render);

    function createTrail(x, y) {
      for (let i = 0; i < 6; i++) {
        const trail = document.createElement('span');
        trail.className = 'cursor-trail';
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.6;
        const distance = 18 + Math.random() * 24;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        trail.style.setProperty('--dx', `${dx}px`);
        trail.style.setProperty('--dy', `${dy}px`);
        document.body.appendChild(trail);
        trail.addEventListener('animationend', () => trail.remove(), { once: true });
      }
    }

    window.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.classList.add('is-visible');
    }, { passive: true });

    window.addEventListener('mousedown', (event) => {
      dot.classList.add('is-pressed');
      createTrail(event.clientX, event.clientY);
    });
    window.addEventListener('mouseup', () => dot.classList.remove('is-pressed'));
    document.addEventListener('mouseleave', () => dot.classList.remove('is-visible'));
    document.addEventListener('mouseenter', () => dot.classList.add('is-visible'));
  }

  function initReveal() {
    const revealItems = Array.from(document.querySelectorAll('.reveal-on-scroll'));
    if (!revealItems.length) return;
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
      revealItems.forEach((item, index) => {
        item.style.transitionDelay = `${Math.min(index * 0.08, 0.32)}s`;
        observer.observe(item);
      });
    } else {
      revealItems.forEach(item => item.classList.add('is-revealed'));
    }
  }

  function initFloatingTop() {
    const floatingTop = document.querySelector('.floating-top');
    if (!floatingTop) return;
    const lightTargets = Array.from(document.querySelectorAll('.contacts-section, .about-contacts'));
    function onScroll() {
      const visible = window.scrollY > 220;
      floatingTop.classList.toggle('is-visible', visible);
      let overLight = false;
      if (lightTargets.length) {
        const probeY = window.innerHeight - 90;
        overLight = lightTargets.some((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top < probeY && rect.bottom > probeY;
        });
      }
      floatingTop.classList.toggle('is-on-light', overLight);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  initCursor();
  initReveal();
  initFloatingTop();
})();
