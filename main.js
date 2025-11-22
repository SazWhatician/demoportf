// THEME TOGGLE
const toggleTheme = () => {
  const current = document.documentElement.getAttribute("data-theme");
  document.documentElement.setAttribute("data-theme", current === "light" ? "dark" : "light");
};
document.querySelectorAll(".theme-toggle").forEach(btn => {
  btn.addEventListener("click", toggleTheme);
});

// GSAP PAGE FADE
function pageEnter() {
  return gsap.from(".page", {
    duration: 0.8,
    opacity: 0,
    y: 20,
    ease: "power2.out"
  });
}

function pageLeave() {
  return gsap.to(".page", {
    duration: 0.5,
    opacity: 0,
    y: -20,
    ease: "power2.in"
  });
}

// BARBA SETUP
barba.init({
  transitions: [
    {
      async leave(data) {
        await pageLeave();
        data.current.container.remove();
      },
      async enter() {
        await pageEnter();
      },
      async once() {
        await pageEnter();
      }
    }
  ]
});
