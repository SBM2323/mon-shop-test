// ===== PRODUITS =====
const produits = [
    { id: 1, nom: "Cahier A5", prix: 12.50, disponible: true, image: "https://placehold.co/300x150/3b82f6/ffffff?text=Cahier" },
    { id: 2, nom: "Stylo plume", prix: 8.90, disponible: true, image: "https://placehold.co/300x150/22c55e/ffffff?text=Stylo" },
    { id: 3, nom: "Sac à dos", prix: 45.00, disponible: false, image: "https://placehold.co/300x150/f59e0b/ffffff?text=Sac" }
];

// ===== PANIER =====
let panier = [];
let compteur = 0;

// ===== AFFICHAGE =====
const grille = document.getElementById('grille');

function afficherProduits() {
    grille.innerHTML = '';
    produits.forEach(p => {
        const carte = document.createElement('div');
        carte.className = 'carte';
        carte.innerHTML = `
            <img src="${p.image}" alt="${p.nom}">
            <div class="infos">
                <h3>${p.nom}</h3>
                <div class="prix">${p.prix.toFixed(2)} TND</div>
                <span class="statut ${p.disponible ? 'dispo' : 'rupture'}">
                    ${p.disponible ? '✅ Disponible' : '❌ Rupture'}
                </span>
                <button class="btn-ajout" onclick="ajouterPanier(${p.id})" ${!p.disponible ? 'disabled' : ''}>
                    ${p.disponible ? '🛒 Ajouter' : '⛔ Non dispo'}
                </button>
            </div>
        `;
        grille.appendChild(carte);
    });
}

// ===== AJOUTER AU PANIER =====
function ajouterPanier(id) {
    const produit = produits.find(p => p.id === id);
    if (!produit || !produit.disponible) return;

    const existant = panier.find(p => p.id === id);
    if (existant) {
        existant.quantite++;
    } else {
        panier.push({ ...produit, quantite: 1 });
    }

    compteur = panier.reduce((s, p) => s + p.quantite, 0);
    document.getElementById('compteur').textContent = compteur;
}

// ===== OUVRIRE / FERMER PANIER =====
function ouvrirPanier() {
    document.getElementById('modal').classList.add('ouvert');
    afficherPanier();
}

function fermerPanier() {
    document.getElementById('modal').classList.remove('ouvert');
}

// ===== AFFICHER PANIER =====
function afficherPanier() {
    const liste = document.getElementById('liste-panier');
    const totalEl = document.getElementById('total-panier');

    if (panier.length === 0) {
        liste.innerHTML = '<p style="color:#94a3b8;">Panier vide</p>';
        totalEl.textContent = 'Total: 0.00 TND';
        return;
    }

    let total = 0;
    liste.innerHTML = '';
    panier.forEach(p => {
        total += p.prix * p.quantite;
        const div = document.createElement('div');
        div.className = 'item-panier';
        div.innerHTML = `
            <span>${p.nom} x${p.quantite}</span>
            <span>${(p.prix * p.quantite).toFixed(2)} TND</span>
        `;
        liste.appendChild(div);
    });

    totalEl.textContent = `Total: ${total.toFixed(2)} TND`;
}

// ===== VALIDER =====
function validerPanier() {
    if (panier.length === 0) {
        alert('Panier vide !');
        return;
    }
    alert('✅ Commande validée !');
    panier = [];
    compteur = 0;
    document.getElementById('compteur').textContent = '0';
    fermerPanier();
    afficherPanier();
}

// ===== FERMER EN CLIQUANT À CÔTÉ =====
document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) fermerPanier();
});

// ===== LANCEMENT =====
afficherProduits();