import { navigateTo } from '../router.js';

export function renderLogin(container) {
    container.innerHTML = `
        <h1>Connexion</h1>
        <button id="login-btn">Entrer</button>
    `;
    document.getElementById('login-btn').onclick = () => navigateTo('home');
}