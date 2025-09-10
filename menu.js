// ============================
// 1️⃣ Sélection des éléments
// ============================

// Tous les boutons de filtre spécialité
const filterSpecialiteButtons = document.querySelectorAll('#filter-specialite .btn');
// Tous les boutons de filtre moment
const filterMomentButtons = document.querySelectorAll('#filter-moment .btn');
// Toutes les cartes du menu
const cards = document.querySelectorAll('.menu-grid .card');

// Variables pour stocker la sélection active
let selectedSpecialite = 'all';
let selectedMoment = 'all';

// ============================
// 2️⃣ Fonction pour filtrer les cartes
// ============================
function filterCards() {
    cards.forEach(card => {
        const specialite = card.dataset.specialite;
        const moment = card.dataset.moment;

        // Vérifie si la carte correspond aux filtres
        const matchSpecialite = selectedSpecialite === 'all' || specialite === selectedSpecialite;
        const matchMoment = selectedMoment === 'all' || moment === selectedMoment;

        // Affiche ou masque la carte selon le résultat
        card.style.display = (matchSpecialite && matchMoment) ? 'block' : 'none';
    });
}

// ============================
// 3️⃣ Fonction pour gérer l'état actif des boutons
// ============================
function setActive(buttons, selectedValue) {
    buttons.forEach(btn => {
        const isActive = btn.dataset.value === selectedValue;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive);
    });
}

// ============================
// 4️⃣ Événements des boutons spécialité
// ============================
filterSpecialiteButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        selectedSpecialite = btn.dataset.value;            // Met à jour la sélection
        setActive(filterSpecialiteButtons, selectedSpecialite); // Met à jour l'état visuel
        filterCards();                                     // Applique le filtre
    });
});

// ============================
// 5️⃣ Événements des boutons moment
// ============================
filterMomentButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        selectedMoment = btn.dataset.value;               // Met à jour la sélection
        setActive(filterMomentButtons, selectedMoment);   // Met à jour l'état visuel
        filterCards();                                     // Applique le filtre
    });
});

// ============================
// 6️⃣ Initialisation au chargement
// ============================
filterCards(); // Affiche toutes les cartes au départ


/* ----------------------------
   Carrousel boissons : variables
   ---------------------------- */
const track = document.querySelector(".carousel-track");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");
const drinkButtons = document.querySelectorAll("#drinkFilters button");
const drinkCards = document.querySelectorAll(".card.drink");

if (!track) {
    // si pas de carrousel dans la page, on stoppe
    console.warn("Carrousel boissons introuvable.");
} else {
    // calcule la largeur "utile" d'un pas (largeur d'une carte + gap)
    function getStepWidth() {
        const first = track.querySelector(".card.drink");
        if (!first) return 300;
        const style = window.getComputedStyle(track);
        const gap = parseInt(style.gap || "20", 10); // valeur de gap (fallback 20)
        const rect = first.getBoundingClientRect();
        return Math.round(rect.width + gap);
    }

    // navigation boutons : scrollBy smooth
    nextBtn?.addEventListener("click", () => {
        const step = getStepWidth();
        track.scrollBy({ left: step, top: 0, behavior: "smooth" });
    });

    prevBtn?.addEventListener("click", () => {
        const step = getStepWidth();
        track.scrollBy({ left: -step, top: 0, behavior: "smooth" });
    });

    // ----- swipe / drag support via pointer events -----
    let isDown = false, startX = 0, startScroll = 0;

    track.addEventListener("pointerdown", (e) => {
        isDown = true;
        startX = e.clientX;
        startScroll = track.scrollLeft;
        track.style.cursor = "grabbing";
        track.setPointerCapture(e.pointerId);
    });

    track.addEventListener("pointermove", (e) => {
        if (!isDown) return;
        const dx = e.clientX - startX;
        track.scrollLeft = startScroll - dx;
    });

    ["pointerup", "pointercancel", "pointerleave"].forEach(evt =>
        track.addEventListener(evt, (e) => {
            isDown = false;
            track.style.cursor = "grab";
            try { track.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        })
    );

    // ----- filtre des boissons (desktop + mobile) -----
    drinkButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // visuel bouton actif
            drinkButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter; // "all" | "local" | "international"

            // affiche/masque chaque carte
            drinkCards.forEach(card => {
                if (filter === "all" || card.classList.contains(filter)) {
                    card.style.display = ""; // hérite du CSS (flex item)
                } else {
                    card.style.display = "none";
                }
            });

            // remet le carrousel au début (utile après filtrage)
            track.scrollTo({ left: 0, behavior: "smooth" });
        });
    });

    // Si la fenêtre change de taille, on peut recentrer ou recalculer si besoin
    window.addEventListener("resize", () => {
        // on peut ajuster le scroll pour éviter un décalage trop grand
        // (optionnel, ici on ne fait rien de spécial)
    });
}



