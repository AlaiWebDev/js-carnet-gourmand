const btnSupprimer = document.querySelectorAll("button");
btnSupprimer.forEach((button) => button.addEventListener("click", deleteComment));
document.querySelector("form").addEventListener("submit", formSubmited);

/**
 * Réalise un traitement lors de la soumission du formulaire.
 * 
 * @param {object} e - Propriétés de l'évènement déclencheur
 */
function formSubmited(e) {
    e.preventDefault();
    const errMessage = document.querySelector("form>span:last-of-type");
    errMessage.style.display = "none";
    checkInputs(errMessage);
}

/**
 * Vérifie la validité de la saisie.
 * 
 * @param {object} errorMessage - Noeud HTML du message d'erreur 
 * @returns 
 */
function checkInputs(errorMessage) {
    const autorName = document.querySelector("input[type='text']").value;
    if (autorName.length < 2) {
        errorMessage.textContent = "Le nom doit contenir au moins 2 caractères.";
        errorMessage.style.display = "block";
        return;
    }

    const autorMessage = document.querySelector("textarea").value;
    if (autorMessage.length < 10) {
        errorMessage.textContent = "Le message doit contenir au moins 10 caractères.";
        errorMessage.style.display = "block";
        return;
    }
    errorMessage.style.display = "none";
    createComment(autorName, autorMessage);
}

/**
 * Créé un nouveau commentaire.
 * 
 * @param {string} autor - Texte saisi via le champ "nom"
 * @param {string} message - Texte saisi via le champ "commentaire"
 */
function createComment(autor, message) {
    const lastComment = document.querySelector("main>section>section article:last-of-type");
    const newComment = lastComment.cloneNode(true);
    newComment.querySelector("span").textContent = autor;
    newComment.querySelector("p").textContent = message;

    document.querySelector("main>section>section").appendChild(newComment);
    putListenerOnNewComment();
}

/**
 * Réalise un traitement lors du click sur un bouton "Supprimer".
 * 
 * @param {object} e - Propriétés de l'évènement déclencheur
 */
function deleteComment(e) {
    const articleParent = e.target.closest("article");
    articleParent.remove();
}

/**
 * Ajoute un écouteur sur l'évènement "click" du bouton "Supprimer" d'un nouveau commentaire.
 */
function putListenerOnNewComment() {
    btnSupprimer.forEach((button) => button.removeEventListener("click", deleteComment));
    const newBtnSupprimer = document.querySelectorAll("button");
    newBtnSupprimer.forEach((button) => button.addEventListener("click", deleteComment));
}