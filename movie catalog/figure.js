import { navigateTo } from './main.js';

export async function renderHome(root) {
    const response = await fetch('./data.json');
    const films = await response.json();
    root.innerHTML = "<h1>Catalogue Cinéma</h1><div id='grid' style='display:contents' ></div>";
    const grid = document.getElementById('grid');

    films.forEach(film => {
        const card = document.createElement('div');
        card.className = "movie-card";
        card.innerHTML = `
            <img src="${film.image}" alt="Affiche">
            <h3>${film.titre}</h3>
            <button class="btn-watch" id="btn-${film.id}">Regarder</button>
        `;
        grid.appendChild(card);
        document.getElementById(`btn-${film.id}`).onclick = () => {
            const watched = JSON.parse(localStorage.getItem('watched') || "[]");
            watched.push({ film: film.titre, date: new Date().toLocaleString() });
            localStorage.setItem('watched', JSON.stringify(watched));
            navigateTo('details', film.id);
        };
    });
}