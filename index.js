const container = document.querySelector(".container");
const nav = document.querySelector("nav");
const americanVenom = document.getElementById("americanVenom");
const playButton = document.getElementById("playButton");
const switchButton = document.querySelector(".switchButton");
const arthur = document.querySelector(".arthur");
const john = document.querySelector(".john");

switchButton.addEventListener("click", () => {
  container.classList.toggle("swapped");
});

playButton.addEventListener("click", () => {
  if (playButton.textContent === "Play") {
    americanVenom.play();
    playButton.textContent = "Pause";
  } else {
    americanVenom.pause();
    playButton.textContent = "Play";
  }
})

const handleMouseMove = (e) => {
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const padding = 20;

  if (x < padding || x > rect.width - padding || y < padding || y > rect.height - padding) {
    container.style.setProperty("--x", "0");
    container.style.setProperty("--y", "-100%");
  } else {
    container.style.setProperty("--x", x + "px");
    container.style.setProperty("--y", y + "px");
  }
}

container.addEventListener("mouseenter", () => {
  container.addEventListener("mousemove", handleMouseMove);
})

container.addEventListener("mouseleave", () => {
  container.removeEventListener("mousemove", handleMouseMove);
  container.style.setProperty("--x", "-100%");
  container.style.setProperty("--y", "-100%");
  container.style.setProperty("--size", "15%");
})

container.addEventListener("mousedown", () => {
  container.style.setProperty("--size", "25%");
});

container.addEventListener("mouseup", () => {
  container.style.setProperty("--size", "15%");
});
