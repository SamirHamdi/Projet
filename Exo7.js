let tableau = [{
    nom : "Hamdi",
    prénom : "Samir",
    telephone : "0658789604",
    email : "mcoyeur@gmail.com"
}]

function ajouterContact(nom, prénom, telephone, email) {
}

function rechercherContact(nom) {   
}

function ajouterContact(nom, prénom, telephone, email) {
    let contact = {
        nom : nom,
        prénom : prénom,
        telephone : telephone,
        email : email
    };
    tableau.push(contact);
}