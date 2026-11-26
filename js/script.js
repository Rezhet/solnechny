// Форма обратной связи
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.classList.remove("d-none");
    contactForm.reset();
  });
}

// Бургер-меню: кнопка не перемещается при открытии меню
const menuToggle = document.getElementById("menuToggle");
const mainMenu = document.getElementById("mainMenu");

if (menuToggle && mainMenu) {
  menuToggle.addEventListener("click", function () {
    const isOpen = mainMenu.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  mainMenu.querySelectorAll("a[href^='#']").forEach(function (link) {
    link.addEventListener("click", function () {
      mainMenu.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
    });
  });

  document.addEventListener("click", function (event) {
    if (!mainMenu.contains(event.target) && !menuToggle.contains(event.target)) {
      mainMenu.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
    }
  });
}

// Самостоятельный слайдер без Bootstrap
const heroCarousel = document.getElementById("heroCarousel");

if (heroCarousel) {
  const slides = Array.from(heroCarousel.querySelectorAll(".carousel-item"));
  const indicators = Array.from(heroCarousel.querySelectorAll(".carousel-indicators button"));
  const prevButton = heroCarousel.querySelector(".carousel-control-prev");
  const nextButton = heroCarousel.querySelector(".carousel-control-next");
  let currentSlide = 0;
  let sliderTimer;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      slide.classList.toggle("active", i === currentSlide);
      slide.setAttribute("aria-hidden", String(i !== currentSlide));
    });

    indicators.forEach(function (indicator, i) {
      indicator.classList.toggle("active", i === currentSlide);
      if (i === currentSlide) {
        indicator.setAttribute("aria-current", "true");
      } else {
        indicator.removeAttribute("aria-current");
      }
    });
  }

  function startSlider() {
    stopSlider();
    sliderTimer = setInterval(function () {
      showSlide(currentSlide + 1);
    }, 5000);
  }

  function stopSlider() {
    if (sliderTimer) clearInterval(sliderTimer);
  }

  if (slides.length) {
    showSlide(0);
    startSlider();

    if (prevButton) {
      prevButton.addEventListener("click", function () {
        showSlide(currentSlide - 1);
        startSlider();
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", function () {
        showSlide(currentSlide + 1);
        startSlider();
      });
    }

    indicators.forEach(function (indicator, index) {
      indicator.addEventListener("click", function () {
        showSlide(index);
        startSlider();
      });
    });

    heroCarousel.addEventListener("mouseenter", stopSlider);
    heroCarousel.addEventListener("mouseleave", startSlider);
    heroCarousel.addEventListener("focusin", stopSlider);
    heroCarousel.addEventListener("focusout", startSlider);
  }
}
