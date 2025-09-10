 // FORMULAIRE DE RESERVATION
const form = document.getElementById("form");
const confirmation = document.getElementById("confirmation");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  confirmation.classList.remove("hidden");
  form.reset();
});

// FORMULAIRE DE COMMANDE EN LIGNE
const formDelivery = document.getElementById("form-delivery");
const confirmationDelivery = document.getElementById("confirmation-delivery");

formDelivery.addEventListener("submit", function (e) {
  e.preventDefault();
  confirmationDelivery.classList.remove("hidden");
  formDelivery.reset();
});