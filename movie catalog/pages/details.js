import { navigateTo } from '../main.js';

export async function renderDetails(root, id) {
    const response = await fetch('./data.json');
    const films = await response.json();
    const film = films.find(f => f.id === parseInt(id));

    root.innerHTML = `
        <div class="details-container">
            <img src="${film.image}" style="width:200px">
            <h1>${film.titre}</h1>
            <p>Réalisateur : ${film.realisateur}</p>
            <p>Genre : ${film.genre}</p>
            <p>${film.description}</p>
            <button id="back-btn" class="btn-watch">Retour</button>
        </div>
    `;
    document.getElementById('back-btn').onclick = () => navigateTo('home');
}