let menu = [];

// Noms des catégories
const nomsCategories = {
    entree: "Entrée",
    plat: "Plat",
    boisson: "Boisson",
    dessert: "Dessert"
};

function ajouterPlat() {
    const nom = document.getElementById('nom-plat').value.trim();
    const prix = document.getElementById('prix-plat').value;
    const categorie = document.getElementById('categorie-plat').value;

    if (nom === '') {
        alert('Veuillez entrer le nom du plat.');
        return;
    }

    const plat = {
        id: Date.now(),
        nom: nom,
        prix: prix || '0€',
        categorie: categorie
    };

    menu.push(plat);
    document.getElementById('nom-plat').value = '';
    document.getElementById('prix-plat').value = '';
    afficherMenu();
}

function afficherMenu() {
    const container = document.getElementById('menu-container');

    if (menu.length === 0) {
        container.innerHTML = '<p>Aucun plat dans le menu</p>';
        return;
    }

    // Organiser les plats par catégorie
    const platsParCategorie = {
        entree: [],
        plat: [],
        boisson: [],
        dessert: []
    };i

    // Remplir chaque catégorie
    menu.forEach((plat) => {
        platsParCategorie[plat.categorie].push(plat);
    });

    // Générer le HTML pour chaque catégorie
    let html = '';

    for (let categorie in platsParCategorie) {
        const plats = platsParCategorie[categorie];

        if (plats.length > 0) {
            html += `
                <div class="section-categorie">
                    <h2>${nomsCategories[categorie]}</h2>
                    ${plats.map(plat => `
                        <div class="plat-item">
                            <div>
                                <strong>${plat.nom}</strong>
                                <span style="color: #666;"> - ${plat.prix}</span>
                                <span class="etiquette ${plat.categorie}">
                                    ${nomsCategories[plat.categorie]}
                                </span>
                            </div>
                            <button class="btn-supprimer" onclick="supprimerPlat(${plat.id})">
                                Supprimer
                            </button>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    }

    container.innerHTML = html;
}

function supprimerPlat(id) {
    menu = menu.filter(plat => plat.id !== id);
    afficherMenu();
}

document.getElementById('nom-plat')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        ajouterPlat();
    }
});
  














