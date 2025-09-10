document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const popup = document.getElementById("popup");
    const closePopup = document.getElementById("closePopup");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Empêche l'envoi réel

        // Affiche le popup
        popup.style.display = "flex";

        // Reset du formulaire
        form.reset();
    });

    closePopup.addEventListener("click", () => {
        popup.style.display = "none";
    });

    // Fermer si on clique en dehors
    window.addEventListener("click", (e) => {
        if (e.target === popup) {
            popup.style.display = "none";
        }
    });
});

