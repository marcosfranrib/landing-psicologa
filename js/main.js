/* Interactivity, scrollytelling and micro-interactions */
document.addEventListener('DOMContentLoaded', () => {
      // 1. Efeito de vidro sutil no header ao rolar
      const navbar = document.getElementById('navbar');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
          navbar.classList.add('bg-linen/85', 'backdrop-blur-md', 'border-b', 'border-sage/10', 'py-3.5');
          navbar.classList.remove('py-5');
        } else {
          navbar.classList.remove('bg-linen/85', 'backdrop-blur-md', 'border-b', 'border-sage/10', 'py-3.5');
          navbar.classList.add('py-5');
        }
      }, { passive: true });

      // 2. Scroll Reveal suave com IntersectionObserver
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

      // 3. Scrollytelling do Ciclo da TCC (atualiza o indicador sticky)
      const tccSteps = document.querySelectorAll('.tcc-step');
      const activeNum = document.getElementById('tcc-active-num');
      const activeLabel = document.getElementById('tcc-active-label');

      const tccObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            tccSteps.forEach(step => {
              step.classList.remove('active');
              step.classList.add('border-sage/20');
              step.classList.remove('border-terracotta');
            });
            entry.target.classList.add('active');
            entry.target.classList.remove('border-sage/20');
            entry.target.classList.add('border-terracotta');

            if (activeNum && activeLabel) {
              activeNum.textContent = entry.target.dataset.num;
              activeLabel.textContent = entry.target.dataset.label;
            }
          }
        });
      }, { threshold: 0.55, rootMargin: '-15% 0px -25% 0px' });

      tccSteps.forEach(step => tccObserver.observe(step));

      // 4. Parallax sutil nas formas de fundo
      const parallaxEls = document.querySelectorAll('.parallax-el');
      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.dataset.speed) || 0.05;
          el.style.transform = `translateY(${scrollY * speed}px)`;
        });
      }, { passive: true });

      // 5. Efeito magnético sutil nos botões principais
      document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          btn.style.transform = `translate(${x * 0.14}px, ${y * 0.18}px)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = 'translate(0px, 0px)';
        });
      });

      // 6. Accordion FAQ interativo
      const faqItems = document.querySelectorAll('.faq-item');
      faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        trigger.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');
          faqItems.forEach(other => other.classList.remove('open'));
          if (!isOpen) item.classList.add('open');
        });
      });

      // 7. Ano corrente no copyright do rodape
      const yearEl = document.getElementById('footer-year');
      if (yearEl) yearEl.textContent = new Date().getFullYear();
    });
