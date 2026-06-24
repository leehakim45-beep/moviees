import { renderHome } from './figure.js';
import { renderDetails } from './pages/details.js';
import { renderLogin } from './pages/login.js';

const leroot = document.getElementById("root");

export function navigateTo(page, id = null) {
    leroot.innerHTML = "";
    if (!localStorage.getItem('utilisateur') && page !== 'login') {
        renderLogin(leroot);
        return;
    }
    if (page === 'login') renderLogin(leroot);
    else if (page === 'home') renderHome(leroot);
    else if (page === 'details') renderDetails(leroot, id);
}

const user = localStorage.getItem('utilisateur');
user ? navigateTo('login') : navigateTo('login');