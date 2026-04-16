const bootSequence = document.getElementById("boot-sequence");
const bootProgressBar = document.getElementById("boot-progress-bar");
const bootPercent = document.getElementById("boot-percent");
const yearNode = document.getElementById("year");
const menuButton = document.querySelector(".menu-btn");
const topNav = document.querySelector(".topnav");
const topNavLinks = document.querySelectorAll(".topnav a");
const sceneCanvas = document.getElementById("starfield");
const tiltTargets = document.querySelectorAll(".tilt-card");

if (menuButton && topNav) {
  menuButton.addEventListener("click", () => {
    topNav.classList.toggle("open");
  });

  topNavLinks.forEach((link) => {
    link.addEventListener("click", () => topNav.classList.remove("open"));
  });
}

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);
revealItems.forEach((item) => observer.observe(item));

let progress = 0;
const bootTimer = setInterval(() => {
  progress += Math.floor(Math.random() * 8) + 6;
  if (progress > 100) {
    progress = 100;
  }

  if (bootProgressBar) {
    bootProgressBar.style.width = `${progress}%`;
  }
  if (bootPercent) {
    bootPercent.textContent = `${progress}%`;
  }

  if (progress >= 100) {
    clearInterval(bootTimer);
    if (bootSequence) {
      setTimeout(() => bootSequence.classList.add("hidden"), 260);
    }
  }
}, 90);

// 3D-like starfield background with perspective projection.
function setupStarfield(canvas) {
  if (!canvas) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  const stars = [];
  const STAR_COUNT = 220;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let pointerX = 0;
  let pointerY = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pointerX = width * 0.5;
    pointerY = height * 0.5;
  }

  function createStar() {
    return {
      x: (Math.random() - 0.5) * 2200,
      y: (Math.random() - 0.5) * 2200,
      z: Math.random() * 1500 + 1,
      speed: 0.9 + Math.random() * 2.2,
      size: 0.6 + Math.random() * 1.6,
    };
  }

  function initStars() {
    stars.length = 0;
    for (let index = 0; index < STAR_COUNT; index += 1) {
      stars.push(createStar());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    const centerX = width * 0.5 + (pointerX - width * 0.5) * 0.018;
    const centerY = height * 0.5 + (pointerY - height * 0.5) * 0.018;
    const focalLength = 520;

    for (let index = 0; index < stars.length; index += 1) {
      const star = stars[index];
      star.z -= star.speed;

      if (star.z <= 1) {
        stars[index] = createStar();
        stars[index].z = 1500;
        continue;
      }

      const scale = focalLength / star.z;
      const screenX = star.x * scale + centerX;
      const screenY = star.y * scale + centerY;

      if (
        screenX < -50 ||
        screenX > width + 50 ||
        screenY < -50 ||
        screenY > height + 50
      ) {
        stars[index] = createStar();
        stars[index].z = 1500;
        continue;
      }

      const alpha = Math.max(0.08, 1 - star.z / 1500);
      const radius = Math.max(0.5, star.size * scale * 2.2);
      const previousScale = focalLength / (star.z + star.speed * 6);
      const previousX = star.x * previousScale + centerX;
      const previousY = star.y * previousScale + centerY;

      ctx.beginPath();
      ctx.strokeStyle = `rgba(86, 199, 255, ${alpha * 0.5})`;
      ctx.lineWidth = Math.max(0.4, radius * 0.55);
      ctx.moveTo(previousX, previousY);
      ctx.lineTo(screenX, screenY);
      ctx.stroke();

      ctx.beginPath();
      ctx.fillStyle = `rgba(128, 220, 255, ${alpha})`;
      ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
  });

  resize();
  initStars();
  animate();
}

// Apply a subtle 3D tilt effect to cards/panels.
function setupTilt(nodes) {
  if (!nodes.length) {
    return;
  }

  nodes.forEach((node) => {
    node.addEventListener("pointermove", (event) => {
      const rect = node.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const rotateY = (relX - 0.5) * 8;
      const rotateX = (0.5 - relY) * 8;
      node.style.transform = `perspective(850px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    node.addEventListener("pointerleave", () => {
      node.style.transform =
        "perspective(850px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });
}

setupStarfield(sceneCanvas);
setupTilt(tiltTargets);
