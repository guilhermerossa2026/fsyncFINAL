document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const menuMobile = document.getElementById('menuMobile');
  const header = document.getElementById('header');

  // Menu Mobile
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

  // Fechar menu mobile ao clicar em link
  document.querySelectorAll('.menu-mobile a').forEach(link => {
    link.addEventListener('click', () => {
      menuMobile.classList.remove('ativo');
      menuToggle.querySelectorAll('span').forEach(span => {
        span.style.transform = 'none';
        span.style.opacity = '1';
      });
    });
  });

  // Header Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Scroll de Serviços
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
    // Inicialização
    setTimeout(updateServiceArrows, 100);
  }

  // Slider de Portfólio (Nosso Trabalho)
  const track = document.querySelector('.portfolio-track');
  const arrowPrev = document.querySelector('.arrow-prev');
  const arrowNext = document.querySelector('.arrow-next');

  if (track && arrowPrev && arrowNext) {
    const getScrollAmount = () => {
      const card = track.querySelector('.portfolio-card');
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

    track.addEventListener('scroll', updatePortfolioArrows);
    
    // Suporte a Mouse Drag (Arrastar com o mouse no Desktop)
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
    };

    track.addEventListener('mouseleave', endDrag);
    track.addEventListener('mouseup', endDrag);

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5; // Multiplicador de velocidade de arraste
      track.scrollLeft = scrollLeft - walk;
    });

    // Redimensionamento da tela recalcula setas
    window.addEventListener('resize', updatePortfolioArrows);

    // Inicialização
    setTimeout(updatePortfolioArrows, 100);
  }

  // Intersection Observer para Reveal
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));
});
