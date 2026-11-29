// Tiny page entrance effect. Works offline; Google Fonts are optional.
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("ready");
  const panel = document.querySelector(".panel");
  if (panel) {
    panel.animate(
      [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
  }
});
