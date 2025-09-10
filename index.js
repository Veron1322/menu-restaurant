 const modal = document.getElementById("orderModal");//La fenetre modal
 const btn = document.getElementById("openModal")//Le boutton qui ouvre le modal
 const span = document.getElementsByClassName("close") [0];//le bouton X
 //===== Ouvrir la modal quand on clique sur le boutton =====
 btn.onclick= function() {
    modal.style.display = "block";
 }
 //===== Fermer l modal lorsqu'on clique sur le X =====
 span.onclick = function() {
    modal.style.display = "none";
 }
 //===== Fermer la modal si on clique en dehors du contenu ===== 
 window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
 }
 //Pour afficher la confirmation après envoi du formulaire
 const form = document.querySelector("#commandeForm"); //Fprmulaire
 const confirmationModal = document.getElementById("confirmationModal");
 const closeConfirmation = document.querySelector(".close-confirmation");
 form.addEventListener("submit", function (e) {
   e.preventDefault(); //empecher  le rechargement de la page
 confirmationModal.style.display = "block";/*afficher la modal*/ });
 // Fermer la confirmation quand on clique sur le X
 closeConfirmation.addEventListener("click", function() {
   confirmationModal.style.display = "none";
 });
 //Fermer la cnfirmation quand on clique en dehors 
 window.addEventListener("click", function(event){
   if (event.target === confirmationModal) {
      confirmationModal.style.display ="none"
   }
 });