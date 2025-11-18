// Import our custom CSS
import '../scss/styles.scss'
// Import all of Bootstrap’s JS
import * as bootstrap from 'bootstrap'

import { User } from './usermodel/userModel.js';
import { createUserCard } from './usercard/userCard.js';

const users = [];

function updateStatus(message = null, type = null) {
    const status = document.getElementById('ex4_status');

    if (message !== null && type !== null) {
        status.textContent = message;
        status.className = `alert ${type} mb-3`;
        return;
    }

    if (users.length === 0) {
        status.textContent = "Nog geen gebruikers toegevoegd.";
        status.className = "alert alert-secondary mb-3";
    } else {
        status.textContent = `${users.length} gebruiker(s) toegevoegd.`;
        status.className = "alert alert-success mb-3";
    }
}

function userSkeleton() {
    // eenvoudige skeleton placeholder
    return `<li class="list-group-item">Laden...</li>`;
}

async function loadUsers() {
    const list = document.getElementById('ex4_list');

    // toon skeleton terwijl we 'laden' (simulatie)
    if (users.length === 0) {
        list.innerHTML = userSkeleton();
        // korte delay voor visueel effect (kan weg)
        await new Promise(res => setTimeout(res, 150));
    }

    // render users
    if (users.length === 0) {
        list.innerHTML = ''; // geen users
    } else {
        list.innerHTML = users.map((u, i) => createUserCard(u, i)).join('');
    }
}

function addUser(name, age) {
    users.push(new User(name, age));
    loadUsers();
    updateStatus();
}

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('ex4_btn');
    const naam = document.getElementById('ex4_name');
    const leeftijd = document.getElementById('ex4_age');

    updateStatus();
    loadUsers();

    btn.addEventListener('click', () => {
        const nm = naam.value.trim();
        const ag = parseInt(leeftijd.value.trim(), 10);

        if (!nm || Number.isNaN(ag) || ag <= 0) {
            updateStatus("Vul een geldige naam en positieve leeftijd in.", "alert alert-danger");
            return;
        }

        addUser(nm, ag);

        naam.value = "";
        leeftijd.value = "";
        // focus terug op naam
        naam.focus();
    });

    // Event delegation voor verwijderen
    document.body.addEventListener('click', (e) => {
        const el = e.target;
        if (el.classList.contains('remove_user_btn')) {
            const idx = parseInt(el.dataset.idx, 10);
            if (!Number.isNaN(idx) && idx >= 0 && idx < users.length) {
                users.splice(idx, 1);
                loadUsers();
                updateStatus();
            }
        }
    });
});

