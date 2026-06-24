import { renderLogin } from './pages/login.js';
import { renderHome } from './pages/home.js';
import { renderDetails } from './pages/details.js';

const root = document.getElementById("root");

export function navigateTo(page, id = null) {
    root.innerHTML = ""; 
    if (page === 'login') renderLogin(root);
    else if (page === 'home') renderHome(root);
    else if (page === 'details') renderDetails(root, id);
}