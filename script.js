const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("enquiryForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const data = new FormData(this);
  const message =
    "Hello! I would like to enquire about Icing Pod Bakery.\\n" +
    "Name: " + data.get("name") + "\\n" +
    "Phone: " + data.get("phone") + "\\n" +
    "Interested in: " + data.get("interest") + "\\n" +
    "Details: " + data.get("message");
  document.getElementById("formMessage").textContent =
    "WhatsApp will open with your enquiry ready to send.";
  // Publicly listed business number; confirm with owner before publishing.
  const whatsappNumber = "919905019817";
  window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener");
});