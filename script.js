const modal = document.getElementById("letterModal");
const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");
const closeBackdrop = document.getElementById("closeBackdrop");
const musicToggle = document.getElementById("musicToggle");

function setLetterOpen(isOpen) {
  modal.classList.toggle("open", isOpen);
  modal.setAttribute("aria-hidden", String(!isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";

  if (isOpen) {
    closeLetter.focus();
  } else {
    openLetter.focus();
  }
}

openLetter.addEventListener("click", () => setLetterOpen(true));
closeLetter.addEventListener("click", () => setLetterOpen(false));
closeBackdrop.addEventListener("click", () => setLetterOpen(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    setLetterOpen(false);
  }
});

musicToggle.addEventListener("click", () => {
  const isPlaying = musicToggle.classList.toggle("playing");
  musicToggle.setAttribute("aria-label", isPlaying ? "Pause music animation" : "Play music animation");
  musicToggle.querySelector(".music-label").textContent = isPlaying ? "playing softly" : "a little song";
});
