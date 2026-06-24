import { films } from '../data.js';
import { navigateTo } from '../router.js';

export function renderDetails(container, id) {
    const film = films.find(f => f.id == id);
    container.innerHTML = `
        <h1>${film.titre}</h1>
        <p>${film.description}</p>
        <button id="back-btn">Retour</button>
    `;
    document.getElementById('back-btn').onclick = () => navigateTo('home');
}