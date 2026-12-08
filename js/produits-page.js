const form = document.querySelector(".formulaire form");
const tbody = document.querySelector(".tableau tbody");
const recherche = document.querySelector("#recherche");
const filtre = document.querySelector("#filtre");
const message = document.querySelector("#message-formulaire");

const produits = [];

const afficherProduits = () => {
    const terme = recherche.value.trim().toLocaleLowerCase();
    const categorie = filtre.value;

    tbody.replaceChildren();

    produits
        .filter((produit) =>
            produit.nom.toLocaleLowerCase().includes(terme)
            && (!categorie || produit.categorie === categorie))
        .forEach((produit) => {
            const ligne = document.createElement("tr");
            const valeurs = [
                produit.id,
                produit.nom,
                produit.categorie,
                `${produit.prix.toLocaleString("fr-FR")} FCFA`,
                produit.quantite,
                produit.note.toFixed(1),
                `${(produit.prix * produit.quantite).toLocaleString("fr-FR")} FCFA`,
                ""
            ];

            valeurs.forEach((valeur, index) => {
                const cellule = document.createElement("td");
                cellule.textContent = valeur;
                if ([3, 4, 5, 6].includes(index)) {
                    cellule.classList.add("droite");
                }
                ligne.append(cellule);
            });

            tbody.append(ligne);
        });
};

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const donnees = new FormData(form);
    const produit = {
        id: produits.length + 1,
        nom: donnees.get("nom").trim(),
        categorie: donnees.get("categorie"),
        prix: Number(donnees.get("prix")),
        quantite: Number(donnees.get("quantite")),
        note: Number(donnees.get("note"))
    };

    produits.push(produit);
    afficherProduits();
    form.reset();
    message.textContent = `« ${produit.nom} » a été ajouté.`;
});

form.addEventListener("reset", () => {
    message.textContent = "";
});

recherche.addEventListener("input", afficherProduits);
filtre.addEventListener("change", afficherProduits);
