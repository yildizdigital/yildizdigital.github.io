// Loads the YouTube player only after the visitor presses play, so no YouTube cookies are set before that.
document.querySelectorAll(".play").forEach((button) => {
  button.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0`;
    frame.title = button.getAttribute("aria-label");
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    button.replaceWith(frame);
    frame.focus();
  });
});

// Phone menu: closes with the Escape key, a tap outside it, or when the screen gets wide.
const nav = document.querySelector(".nav");
if (nav) {
  const summary = nav.querySelector("summary");
  const sheet = nav.querySelector(".sheet");
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.open) { nav.open = false; summary.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (nav.open && !sheet.contains(e.target) && !summary.contains(e.target)) nav.open = false;
  });
  matchMedia("(min-width: 701px)").addEventListener("change", (e) => { if (e.matches) nav.open = false; });
}
