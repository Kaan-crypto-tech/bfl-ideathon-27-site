// Paste the published Google Forms URLs here when the forms are ready.
const GOOGLE_FORM_URLS = {
  team: "https://docs.google.com/forms/d/e/1FAIpQLSeP2Z5IRztmoPWwCLX0RogUxdgqzCQ9Dgb6Oo-SqVRwvFz6Mg/viewform?usp=publish-editor",
  individual: "https://docs.google.com/forms/d/e/1FAIpQLScR6jCHGV-32R0jXkFBdhrpUnixJ3hTtubbL8qB_XSJ1P8rbw/viewform?usp=dialog",
};

const eventStart = new Date("2027-04-10T09:00:00+03:00").getTime();
const timeNodes = {
  days: document.querySelector('[data-time="days"]'),
  hours: document.querySelector('[data-time="hours"]'),
  minutes: document.querySelector('[data-time="minutes"]'),
  seconds: document.querySelector('[data-time="seconds"]'),
};
const countdownMessage = document.querySelector("#countdown-message");

function updateCountdown() {
  const remaining = eventStart - Date.now();

  if (remaining <= 0) {
    Object.values(timeNodes).forEach((node) => {
      node.textContent = "00";
    });
    countdownMessage.textContent = "Etkinlik başladı!";
    return;
  }

  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1_000);

  timeNodes.days.textContent = String(days).padStart(3, "0");
  timeNodes.hours.textContent = String(hours).padStart(2, "0");
  timeNodes.minutes.textContent = String(minutes).padStart(2, "0");
  timeNodes.seconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const formNote = document.querySelector("#form-note");

document.querySelectorAll("[data-form]").forEach((link) => {
  const formType = link.dataset.form;
  const formUrl = GOOGLE_FORM_URLS[formType];
  const label = link.querySelector("[data-form-label]");

  if (formUrl) {
    link.href = formUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    label.firstChild.textContent = "Başvuru formunu aç ";
    return;
  }

  link.addEventListener("click", (event) => {
    event.preventDefault();
    formNote.textContent =
      "Bu başvuru formunun bağlantısı henüz eklenmedi. Google Forms bağlantısını script.js dosyasına ekleyebilirsin.";
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Menüyü aç" : "Menüyü kapat");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menüyü aç");
    navigation.classList.remove("is-open");
  });
});
