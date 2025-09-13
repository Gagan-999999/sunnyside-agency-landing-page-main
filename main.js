const btn = document.querySelector(".hamburger-button");
const mobNav = document.querySelector(".mobile-nav");

btn.addEventListener("click", () => {
  btn.classList.toggle("open");
  mobNav.classList.toggle("hidden");

  const isOpen = btn.classList.contains("open");
  btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
});
