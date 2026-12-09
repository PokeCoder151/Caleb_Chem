const intro = document.getElementById("intro");
const reveal = document.getElementById("reveal");
const openButton = document.getElementById("openButton");
const againButton = document.getElementById("againButton");

function openNote() {
  intro.classList.add("hidden");
  reveal.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function replay() {
  reveal.classList.add("hidden");
  intro.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
openButton.addEventListener("click", openNote);
againButton.addEventListener("click", replay);
