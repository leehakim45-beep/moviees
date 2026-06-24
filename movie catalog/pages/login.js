import { navigateTo } from '../main.js';

export function renderLogin(root) {
    root.innerHTML = `
        <div class="login-container">
            <h1>Connexion</h1>
            <input type="text" id="prenom" placeholder="Prénom">
            <input type="text" id="nom" placeholder="Nom">
            <button id="login-btn" class="btn-watch">Entrer</button>
        </div>
    `;
    document.getElementById('login-btn').onclick = () => {
        const p = document.getElementById('prenom').value;
        const n = document.getElementById('nom').value;
        if(p && n) {
            localStorage.setItem('utilisateur', JSON.stringify({prenom: p, nom: n}));
            navigateTo('home');
        }
    };
}