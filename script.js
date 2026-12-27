const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      siteNav.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const heroGallery = document.querySelector(".hero-gallery");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heroGallery) {
  const galleryCards = Array.from(heroGallery.querySelectorAll(".gallery-card img"));
  const galleryImages = [
    "pics/hero-gallery/01-circuitry.jpg",
    "pics/hero-gallery/02-robotics.jpg",
    "pics/hero-gallery/03-digital-network.jpg",
    "pics/hero-gallery/04-night-sky.jpg",
    "pics/hero-gallery/05-research-robot.jpg",
    "pics/hero-gallery/06-shared-workspace.jpg",
    "pics/hero-gallery/07-touch-interface.jpg",
    "pics/hero-gallery/08-immersive-workspace.jpg",
    "pics/hero-gallery/09-mathematical-patterns.jpg",
    "pics/hero-gallery/10-neon-workstation.jpg",
    "pics/hero-gallery/11-neural-brain.jpg",
    "pics/hero-gallery/12-server-room.jpg",
    "pics/hero-gallery/13-iridescent-geometry.jpg",
    "pics/hero-gallery/14-tablet-collaboration.jpg",
    "pics/hero-gallery/15-coding-workstation.jpg",
  ];
  const shuffle = (items) => {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  };

  const visibleImages = galleryCards.map((image) => image.getAttribute("src"));
  let upcomingImages = shuffle(galleryImages.filter((src) => !visibleImages.includes(src)));
  let activeCardIndex = 0;
  let galleryTimer = null;

  const showNextImage = () => {
    if (upcomingImages.length === 0) {
      const currentImages = galleryCards.map((image) => image.getAttribute("src"));
      upcomingImages = shuffle(galleryImages.filter((src) => !currentImages.includes(src)));
    }

    const nextSrc = upcomingImages.pop();
    const card = galleryCards[activeCardIndex];
    activeCardIndex = (activeCardIndex + 1) % galleryCards.length;

    const nextImage = new Image();
    nextImage.onload = () => {
      card.parentElement.classList.add("is-changing");
      window.setTimeout(() => {
        card.src = nextSrc;
        card.parentElement.classList.remove("is-changing");
      }, 1100);
    };
    nextImage.onerror = () => {
      console.error(`Unable to load hero gallery image: ${nextSrc}`);
    };
    nextImage.src = nextSrc;
  };

  const startGallery = () => {
    if (!reducedMotion.matches && galleryTimer === null) {
      galleryTimer = window.setInterval(showNextImage, 5600);
    }
  };

  const stopGallery = () => {
    if (galleryTimer !== null) {
      window.clearInterval(galleryTimer);
      galleryTimer = null;
    }
  };

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      stopGallery();
    } else {
      startGallery();
    }
  });
  startGallery();
}
