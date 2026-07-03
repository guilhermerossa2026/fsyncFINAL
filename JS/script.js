document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const menuMobile = document.getElementById('menuMobile');
  const header = document.getElementById('header');

  menuToggle.addEventListener('click', () => {
    menuMobile.classList.toggle('ativo');
    const spans = menuToggle.querySelectorAll('span');
    spans.forEach((span, index) => {
      if (menuMobile.classList.contains('ativo')) {
        if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
        if (index === 1) span.style.opacity = '0';
        if (index === 2) span.style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        span.style.transform = 'none';
        span.style.opacity = '1';
      }
    });
  });

  document.querySelectorAll('.menu-mobile a').forEach(link => {
    link.addEventListener('click', () => {
      menuMobile.classList.remove('ativo');
      menuToggle.querySelectorAll('span').forEach(span => {
        span.style.transform = 'none';
        span.style.opacity = '1';
      });
    });
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  const grid = document.querySelector('.servicos-grid');
  const btnPrev = document.querySelector('.btn-prev');
  const btnNext = document.querySelector('.btn-next');

  if (grid && btnPrev && btnNext) {
    btnNext.addEventListener('click', () => {
      const card = grid.querySelector('.servico-card');
      const cardWidth = card ? card.offsetWidth : 350;
      grid.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
    });

    btnPrev.addEventListener('click', () => {
      const card = grid.querySelector('.servico-card');
      const cardWidth = card ? card.offsetWidth : 350;
      grid.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
    });

    const updateServiceArrows = () => {
      btnPrev.classList.toggle('hidden', grid.scrollLeft <= 15);
      btnNext.classList.toggle('hidden', grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 15);
    };

    grid.addEventListener('scroll', updateServiceArrows);
    setTimeout(updateServiceArrows, 100);
  }

  const track = document.querySelector('.portfolio-track');
  const arrowPrev = document.querySelector('.arrow-prev');
  const arrowNext = document.querySelector('.arrow-next');
  const dotsContainer = document.querySelector('.portfolio-dots');
  const filterButtons = document.querySelectorAll('.portfolio-filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  if (track && arrowPrev && arrowNext) {
    const getScrollAmount = () => {
      const card = track.querySelector('.portfolio-card:not(.hide)');
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.gap) || 24;
      const cardWidth = card ? card.offsetWidth : 400;
      return cardWidth + gap;
    };

    arrowNext.addEventListener('click', () => {
      track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });

    arrowPrev.addEventListener('click', () => {
      track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    const updatePortfolioArrows = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      arrowPrev.classList.toggle('hidden', track.scrollLeft <= 15);
      arrowNext.classList.toggle('hidden', track.scrollLeft >= maxScroll - 15);
    };

    const createDots = () => {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      const visibleCards = track.querySelectorAll('.portfolio-card:not(.hide)');

      visibleCards.forEach((card, index) => {
        const dot = document.createElement('div');
        dot.classList.add('portfolio-dot');
        if (index === 0) dot.classList.add('ativo');

        dot.addEventListener('click', () => {
          const style = window.getComputedStyle(track);
          const gap = parseFloat(style.gap) || 24;
          const cardWidth = card.offsetWidth;

          const targetScroll = index * (cardWidth + gap);
          track.scrollTo({ left: targetScroll, behavior: 'smooth' });
        });

        dotsContainer.appendChild(dot);
      });
      updateActiveDot();
    };

    const updateActiveDot = () => {
      if (!dotsContainer) return;
      const visibleCards = track.querySelectorAll('.portfolio-card:not(.hide)');
      if (visibleCards.length === 0) return;

      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.gap) || 24;
      const cardWidth = visibleCards[0].offsetWidth;
      const scrollPosition = track.scrollLeft;

      const activeIndex = Math.round(scrollPosition / (cardWidth + gap));

      const dots = dotsContainer.querySelectorAll('.portfolio-dot');
      dots.forEach((dot, index) => {
        dot.classList.toggle('ativo', index === activeIndex);
      });
    };

    track.addEventListener('scroll', () => {
      updatePortfolioArrows();
      updateActiveDot();
    });

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('ativo'));
        btn.classList.add('ativo');

        const filterValue = btn.getAttribute('data-filter');

        cards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.classList.remove('hide');
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            card.classList.add('hide');
          }
        });

        track.scrollTo({ left: 0, behavior: 'smooth' });
        setTimeout(() => {
          createDots();
          updatePortfolioArrows();
        }, 300);
      });
    });

    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      track.style.scrollSnapType = 'none';
      track.style.scrollBehavior = 'auto';
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      track.style.scrollSnapType = 'x mandatory';
      track.style.scrollBehavior = 'smooth';
      setTimeout(updateActiveDot, 100);
    };

    track.addEventListener('mouseleave', endDrag);
    track.addEventListener('mouseup', endDrag);

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) {
        menuMobile.classList.remove('ativo');
        menuToggle.querySelectorAll('span').forEach(span => {
          span.style.transform = 'none';
          span.style.opacity = '1';
        });
      }
      updatePortfolioArrows();
      createDots();
    });

    setTimeout(() => {
      createDots();
      updatePortfolioArrows();
    }, 100);
  }

  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));

  // Form submission redirection to WhatsApp
  const diagnosticoForm = document.getElementById('diagnosticoForm');
  if (diagnosticoForm) {
    diagnosticoForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const empresa = document.getElementById('empresa').value.trim();
      const email = document.getElementById('email').value.trim();
      const desafio = document.getElementById('desafio').value.trim();

      if (!empresa || !email || !desafio) {
        alert('Por favor, preencha todos os campos do formulário.');
        return;
      }

      // Format WhatsApp message
      const text = `Olá Fsync Studio! Gostaria de solicitar um diagnóstico corporativo.

*Nome/Empresa:* ${empresa}
*E-mail:* ${email}
*Desafio atual:* ${desafio}`;

      const whatsappNumber = '5548996043906';
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

      window.open(whatsappUrl, '_blank');
    });
  }
});