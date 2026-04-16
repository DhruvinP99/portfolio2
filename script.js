const bootSequence = document.getElementById("boot-sequence");
const bootProgressBar = document.getElementById("boot-progress-bar");
const bootPercent = document.getElementById("boot-percent");
const yearNode = document.getElementById("year");
const menuButton = document.querySelector(".menu-btn");
const topNav = document.querySelector(".topnav");
const topNavLinks = document.querySelectorAll(".topnav a");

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
