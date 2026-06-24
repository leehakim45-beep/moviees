import { films } from '../data.js';
import { navigateTo } from '../router.js';

export function renderHome(container) {
    container.innerHTML = `<h1>Catalogue</h1>` + 
        films.map(f => `
            <div class="film" id="film-${f.id}">
                <img src="${f.image}" alt="${f.titre}" style="width:100px;">
                <h3>${f.titre}</h3>
            </div>
        `).join('');

    // Ajout des événements après l'insertion dans le DOM
    films.forEach(f => {
        document.getElementById(`film-${f.id}`).onclick = () => navigateTo('details', f.id);
    });
}