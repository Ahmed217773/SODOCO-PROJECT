const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active");
});





 gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".project-box").forEach((box, i) => {
    const direction = box.classList.contains("from-left") ? -100 : 100;

    gsap.fromTo(box,
      { x: direction, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: box,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
  });

  gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.project-card').forEach((card, index) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    x: card.classList.contains('from-left') ? -200 : 200,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  });
});


gsap.from(".store-content", {
  scrollTrigger: {
    trigger: ".store-section",
    start: "top 80%",
  },
  opacity: 0,
  y: 100,
  duration: 1.5,
  ease: "power4.out"
});
gsap.registerPlugin(ScrollTrigger);

gsap.from(".contact-title", {
  scrollTrigger: ".contact-title",
  y: 80,
  opacity: 0,
  duration: 1,
  ease: "power4.out"
});

gsap.from(".contact-form .form-group", {
  scrollTrigger: ".contact-form",
  opacity: 0,
  y: 50,
  stagger: 0.2,
  duration: 0.8,
  ease: "power2.out"
});

const swiper = new Swiper('.product-slider', {
  loop: true,
  spaceBetween: 20,
  grabCursor: true,
  centeredSlides: false,
  slidesPerView: 1,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  breakpoints: {
    425: {
      slidesPerView: 1.4,
      spaceBetween: 15,
    },
    480: {
      slidesPerView: 1,
      spaceBetween: 15,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 25,
    },
    1440: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
});


// تبديل الصور عند الـ hover
document.querySelectorAll(".service").forEach(service => {
  const img = service.querySelector(".service-icon");
  const originalSrc = img.src;
  const hoverSrc = img.getAttribute("data-hover");

  service.addEventListener("mouseenter", () => {
    img.src = hoverSrc;
  });

  service.addEventListener("mouseleave", () => {
    img.src = originalSrc;
  });
});

document.addEventListener("scroll", function () {
  const form = document.querySelector(".contact-container");
  const rect = form.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if (rect.top < windowHeight - 100) {
    form.classList.add("show");
  }
});
