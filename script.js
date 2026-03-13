const root = document.documentElement;
const body = document.body;

const themeToggle = document.getElementById("themeToggle");
const randomizeBtn = document.getElementById("randomizeBtn");
const fakeStartBtn = document.getElementById("fakeStartBtn");
const heroNote = document.getElementById("heroNote");
const sessionCount = document.getElementById("sessionCount");
const moodChip = document.getElementById("moodChip");
const previewTiles = document.querySelectorAll(".preview-tile");

const moods = ["Curious", "Inspired", "Playful", "Calm", "Experimental"];

function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function setAccentColors(h, s, l) {
  const primary = `hsl(${h}, ${s}%, ${l}%)`;
  const strong = `hsl(${(h + 32) % 360}, ${s + 6}%, ${Math.max(
    24,
    l - 8
  )}%)`;
  root.style.setProperty("--accent", primary);
  root.style.setProperty("--accent-strong", strong);
  root.style.setProperty("--accent-soft", `hsla(${h}, ${s}%, ${l}%, 0.23)`);
}

function randomizeColors() {
  const h = Math.floor(Math.random() * 360);
  const s = 70 + Math.floor(Math.random() * 15);
  const l = 52;
  setAccentColors(h, s, l);

  previewTiles.forEach((tile, i) => {
    const offset = i * 22;
    const localHue = (h + offset) % 360;
    tile.style.background = `linear-gradient(135deg, hsl(${localHue}, ${s}%, ${
      l - 6
    }%), hsl(${(localHue + 48) % 360}, ${s}%, ${l + 4}%))`;
  });

  heroNote.textContent = "Colors refreshed. Still just a test.";
}

function toggleTheme() {
  const isLight = body.classList.toggle("light");
  themeToggle.textContent = isLight ? "Use dark theme" : "Use light theme";
}

function simulateStart() {
  let count = parseInt(sessionCount.dataset.base || "1024", 10);
  count += 1 + Math.floor(Math.random() * 5);
  sessionCount.dataset.base = count.toString();
  sessionCount.textContent = formatNumber(count);

  const mood = moods[Math.floor(Math.random() * moods.length)];
  moodChip.textContent = mood;

  heroNote.textContent =
    "Nice. If this were real, we’d be creating your project now.";
}

if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}

if (randomizeBtn) {
  randomizeBtn.addEventListener("click", randomizeColors);
}

if (fakeStartBtn) {
  fakeStartBtn.addEventListener("click", simulateStart);
}

randomizeColors();

