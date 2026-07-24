  const CONFIG = {
    WHATSAPP_NUMBER: '5537998663221'
  };

  // Preenche o número no rodapé (mantém 1 fonte de verdade)
  document.getElementById('footerPhoneDisplay').textContent = CONFIG.WHATSAPP_NUMBER === '5537998663221'
    ? '(37)99866-3221'
    : CONFIG.WHATSAPP_NUMBER;

  // Monta o link wa.me em todos os botões marcados com data-whatsapp
  document.querySelectorAll('[data-whatsapp]').forEach(function (el) {
    const msg = el.getAttribute('data-whatsapp-msg') || 'Olá! Quero um orçamento.';
    el.href = 'https://wa.me/' + CONFIG.WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    el.target = '_blank';
    el.rel = 'noopener';
  });

  // Menu mobile (hamburguer)
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  // Fecha o menu ao clicar em um link
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { navLinks.classList.remove('is-open'); });
  });

  // Lightbox da galeria de eventos
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox]').forEach(function (item) {
    item.addEventListener('click', function () {
      const img = item.querySelector('img');
      if (img) {
        // Se já houver uma foto real, mostra ela ampliada
        lightboxContent.innerHTML = '<img src="' + (img.getAttribute('data-full') || img.src) + '" alt="' + img.alt + '">';
      } else {
        // Ainda é placeholder — apenas informa
        lightboxContent.innerHTML = '<p style="color:#b0a696;text-align:center;">Adicione a foto real neste item da galeria para vê-la ampliada aqui.</p>';
      }
      lightbox.classList.add('is-open');
    });
  });
  function closeLightbox() { lightbox.classList.remove('is-open'); }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

  // Reveal ao rolar (fade + slide suave quando a seção entra na tela)
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(function (el) { observer.observe(el); });

  // Ano automático no rodapé
  document.getElementById('year').textContent = new Date().getFullYear();
