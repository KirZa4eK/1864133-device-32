(function () {
  const hero = document.querySelector('.hero');
  if (!hero) {
    return;
  }

  const slidesContainer = hero.querySelector('.hero__slides');
  const slides = Array.from(hero.querySelectorAll('.hero__slide'));
  const dots = Array.from(hero.querySelectorAll('.hero__dot'));
  let currentIndex = 0;
  let timerId;

  const moveToSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('is-active', dotIndex === currentIndex);
      dot.setAttribute('aria-selected', dotIndex === currentIndex ? 'true' : 'false');
      dot.setAttribute('tabindex', dotIndex === currentIndex ? '0' : '-1');
    });

    slides.forEach((slide, slideIndex) => {
      slide.setAttribute('aria-hidden', slideIndex === currentIndex ? 'false' : 'true');
    });
  };

  const startAutoplay = () => {
    timerId = window.setInterval(() => {
      moveToSlide(currentIndex + 1);
    }, 6000);
  };

  const stopAutoplay = () => {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  dots.forEach((dot, dotIndex) => {
    dot.setAttribute('role', 'tab');
    dot.addEventListener('click', () => {
      stopAutoplay();
      moveToSlide(dotIndex);
      startAutoplay();
    });
    dot.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        stopAutoplay();
        moveToSlide(dotIndex);
        startAutoplay();
      }
    });
  });

  hero.addEventListener('mouseenter', stopAutoplay);
  hero.addEventListener('mouseleave', startAutoplay);

  moveToSlide(0);
  startAutoplay();
})();

(function () {
  const tabs = document.querySelectorAll('.services__tab');
  const panels = document.querySelectorAll('.services__panel');

  if (!tabs.length) {
    return;
  }

  const activate = (index) => {
    tabs.forEach((tab, tabIndex) => {
      const isActive = tabIndex === index;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.setAttribute('tabindex', isActive ? '0' : '-1');

      const panel = panels[tabIndex];
      panel.classList.toggle('is-active', isActive);
      panel.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });
  };

  tabs.forEach((tab, index) => {
    tab.setAttribute('tabindex', '-1');
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate(index);
      }
    });
  });

  activate(0);
})();

(function () {
  const modal = document.querySelector('.modal');
  if (!modal) {
    return;
  }

  const openButtons = document.querySelectorAll('[data-modal="feedback"]');
  const closeButton = modal.querySelector('.modal__close');
  const form = modal.querySelector('form');

  const openModal = () => {
    modal.classList.add('is-visible');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const firstInput = modal.querySelector('input, textarea, button');
    if (firstInput) {
      firstInput.focus();
    }
  };

  const closeModal = () => {
    modal.classList.remove('is-visible');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      openModal();
    });
  });

  closeButton.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-visible')) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      closeModal();
      window.alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
    });
  }
})();
