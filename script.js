const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

const pullCord = document.querySelector(".pull-cord");
const pullHandle = document.querySelector(".pull-cord-handle");
const pullPath = document.querySelector(".pull-cord-path");
const themeColor = document.querySelector('meta[name="theme-color"]');
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (pullCord && pullHandle instanceof HTMLButtonElement && pullPath instanceof SVGPathElement) {
  const restLength = 96;
  const maxPull = 140;
  const dragThreshold = 8;
  let pull = 0;
  let velocity = 0;
  let sway = 0;
  let swayVelocity = 0;
  let waveAmplitude = 0;
  let wavePhase = 0;
  let pointerStart = 0;
  let pullStart = 0;
  let activePointer = null;
  let animationFrame = null;
  let didDrag = false;

  const setTheme = (dark) => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    pullHandle.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
    if (themeColor) {
      themeColor.content = dark ? "#171b1a" : "#f5f3ee";
    }
  };

  const toggleTheme = () => {
    setTheme(document.documentElement.dataset.theme !== "dark");
  };

  const renderPull = () => {
    const endX = 36 + sway;
    const endY = restLength + pull;
    const segmentCount = Math.max(8, Math.ceil((endY - 8) / 9));
    let path = "M36 8";
    for (let segment = 1; segment <= segmentCount; segment += 1) {
      const progress = segment / segmentCount;
      const x = 36 + sway * progress
        + Math.sin(progress * Math.PI * 4 + wavePhase) * waveAmplitude * Math.sin(progress * Math.PI);
      const y = 8 + (endY - 8) * progress;
      path += ` L${x.toFixed(2)} ${y.toFixed(2)}`;
    }
    pullPath.setAttribute("d", path);
    pullHandle.style.left = `${endX}px`;
    pullHandle.style.top = `${endY}px`;
  };

  const animateSpring = () => {
    pull += velocity;
    velocity += (0 - pull) * 0.12;
    velocity *= 0.78;
    sway += swayVelocity;
    swayVelocity += (0 - sway) * 0.16;
    swayVelocity *= 0.76;
    wavePhase += 0.42;
    waveAmplitude *= 0.96;

    if (Math.abs(pull) < 0.08 && Math.abs(velocity) < 0.08) {
      pull = 0;
      velocity = 0;
    }
    if (Math.abs(sway) < 0.08 && Math.abs(swayVelocity) < 0.08) {
      sway = 0;
      swayVelocity = 0;
    }
    if (waveAmplitude < 0.02) {
      waveAmplitude = 0;
    }

    renderPull();
    if (Math.abs(pull) > 0 || Math.abs(velocity) > 0 || Math.abs(sway) > 0 || Math.abs(swayVelocity) > 0 || waveAmplitude > 0) {
      animationFrame = window.requestAnimationFrame(animateSpring);
    } else {
      animationFrame = null;
    }
  };

  const startSpring = () => {
    if (reducedMotion.matches) {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      pull = 0;
      velocity = 0;
      sway = 0;
      swayVelocity = 0;
      waveAmplitude = 0;
      wavePhase = 0;
      renderPull();
      return;
    }
    if (animationFrame === null) {
      animationFrame = window.requestAnimationFrame(animateSpring);
    }
  };

  const beginPull = () => {
    if (animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
    velocity = 0;
    pull = 52;
    velocity = 2.5;
    swayVelocity += 1.5;
    waveAmplitude = 2;
    wavePhase = 0;
    startSpring();
  };

  pullHandle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) {
      return;
    }
    activePointer = event.pointerId;
    pointerStart = event.clientY;
    pullStart = pull;
    didDrag = false;
    velocity = 0;
    if (animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
    pullHandle.setPointerCapture(event.pointerId);
  });

  pullHandle.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activePointer) {
      return;
    }
    const distance = event.clientY - pointerStart;
    if (Math.abs(distance) > dragThreshold) {
      didDrag = true;
    }
    pull = Math.max(0, Math.min(maxPull, pullStart + distance));
    renderPull();
  });

  const endPointerPull = (event) => {
    if (event.pointerId !== activePointer) {
      return;
    }
    activePointer = null;
    pullHandle.releasePointerCapture(event.pointerId);
    if (didDrag && pull > dragThreshold) {
      toggleTheme();
      velocity = Math.max(2.5, pull * 0.12);
      swayVelocity += velocity * 0.12;
      waveAmplitude = Math.min(4, Math.max(2, pull * 0.025));
      wavePhase = 0;
    } else if (!didDrag) {
      toggleTheme();
      beginPull();
    } else {
      velocity = 0;
    }
    startSpring();
  };

  pullHandle.addEventListener("pointerup", endPointerPull);
  pullHandle.addEventListener("pointercancel", (event) => {
    if (event.pointerId === activePointer) {
      activePointer = null;
      velocity = 0;
      startSpring();
    }
  });
  pullHandle.addEventListener("click", (event) => {
    if (event.detail === 0) {
      toggleTheme();
      beginPull();
    }
  });
  pullHandle.addEventListener("pointerenter", () => {
    swayVelocity += 0.55;
    startSpring();
  });
  pullHandle.addEventListener("pointerleave", () => {
    swayVelocity -= 0.55;
    startSpring();
  });
}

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
