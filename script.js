const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

// MUSIC PLAYER: add your own audio file in the project folder, e.g. music/first-single.mp3
const audio = document.getElementById("audioPlayer");
const playButton = document.getElementById("playButton");
const seekBar = document.getElementById("seekBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const formatTime = seconds => {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
};
playButton.addEventListener("click", async () => {
  if (!audio.src) {
    alert("Add your song file first. Open script.js and set the audio source shown in the setup notes.");
    return;
  }
  if (audio.paused) {
    try { await audio.play(); playButton.textContent = "Ⅱ"; }
    catch { alert("The audio file could not be played. Check the file path."); }
  } else { audio.pause(); playButton.textContent = "▶"; }
});
audio.addEventListener("loadedmetadata", () => duration.textContent = formatTime(audio.duration));
audio.addEventListener("timeupdate", () => {
  currentTime.textContent = formatTime(audio.currentTime);
  if (Number.isFinite(audio.duration) && audio.duration) seekBar.value = (audio.currentTime / audio.duration) * 100;
});
seekBar.addEventListener("input", () => {
  if (Number.isFinite(audio.duration) && audio.duration) audio.currentTime = (seekBar.value / 100) * audio.duration;
});
audio.addEventListener("ended", () => { playButton.textContent = "▶"; seekBar.value = 0; });
document.getElementById("muteButton").addEventListener("click", e => {
  audio.muted = !audio.muted;
  e.currentTarget.textContent = audio.muted ? "×" : "♪";
});

// GALLERY LIGHTBOX
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll(".gallery-item").forEach(item => item.addEventListener("click", () => {
  lightboxImage.src = item.dataset.image;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}));
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

// BOOKING FORM: opens the visitor's email app. Replace this with a form backend for direct submissions.
document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = encodeURIComponent(`Jai Jordon website enquiry — ${data.get("subject")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nEnquiry: ${data.get("subject")}\n\nMessage:\n${data.get("message")}`
  );
  window.location.href = `mailto:booking@jaijordon.com?subject=${subject}&body=${body}`;
});

// Placeholder external links are intentionally disabled until official URLs are added.
document.querySelectorAll("[data-placeholder]").forEach(link => link.addEventListener("click", e => {
  e.preventDefault();
  alert("Add the official link for this section before publishing the website.");
}));

// QUICK SETUP: uncomment and edit the next line when you add your song.
// audio.src = "music/your-song.mp3";
