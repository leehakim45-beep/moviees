
       
       
       
    const tache = e.target.closest(".tache");
    if (!tache) return;

    const titre = tache.querySelector("h3").innerText;

    // supprimer anciennes projections
    function clearProjection() {
        document.querySelectorAll("#en-cours .tache, #terminee .tache").forEach(el => {
            if (el.querySelector("h3").innerText === titre) {
                el.remove();
            }
        });
    }

    // SUIVANT
    if (e.target.classList.contains("suivant")) {

        clearProjection();

        if (tache.parentElement.id === "initial") {
            projeter(tache, "encours");
        }
        else if (tache.parentElement.id === "en-cours") {
            projeter(tache, "terminee");
        }
    }

    // PRECEDENT
    if (e.target.classList.contains("precedent")) {

        clearProjection();

        if (tache.parentElement.id === "terminee") {
            projeter(tache, "encours");
        }
       
       
       
       
    
       
       
       else if (tache.parentElement.id === "en-cours") {
            projeter(tache, "terminee");
        }
    }

    // PRECEDENT
    if (e.target.classList.contains("precedent")) {

        clearProjection();

        if (tache.parentElement.id === "terminee") {
            projeter(tache, "encours");
        }
        else if (tache.parentElement.id === "en-cours") {
            projeter(tache, "initial");
        }
    }

;

// création projection
function projeter(tache, etat) {

    const clone = tache.cloneNode(true);

    clone.dataset.etat = etat;

    const actions = clone.querySelector(".actions");

    if (etat === "initial") {
        actions.innerHTML = `<button class="suivant">Suivant →</button>`;
    }

    if (etat === "encours") {
        actions.innerHTML = `
            <button class="precedent">← Précédent</button>
            <button class="suivant">Suivant →</button>
        `;
    }

    if (etat === "terminee") {
        actions.innerHTML = `<button class="precedent">← Précédent</button>`;
    }

    if (etat === "initial") initial.appendChild(clone);
    if (etat === "encours") enCours.appendChild(clone);
    if (etat === "terminee") terminee.appendChild(clone);
}
</script>
