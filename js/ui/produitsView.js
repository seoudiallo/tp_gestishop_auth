import {
    creerProduit,
    listerProduits,
    modifierProduit,
    supprimerProduit
} from "../services/produits.js";
import { listerCategories } from "../services/categorie.js";
import { validerProduit } from "../utils/validators.js";
import { escapeHtml, formatPrix, toast } from "../utils/helpers.js";

const afficherErreurs = (form, erreurs) => {
    form.querySelectorAll("[data-erreur]").forEach((element) => {
        element.textContent = erreurs[element.dataset.erreur] ?? "";
    });
};

const afficherLignes = (tbody, produits, categories, peutModifier) => {
    const categoriesParCode = new Map(
        categories.map(({ code, libelle }) => [code, libelle])
    );

    tbody.innerHTML = produits.length
        ? produits.map((produit) => `
            <tr>
                <td>${escapeHtml(produit.nom)}</td>
                <td>${escapeHtml(categoriesParCode.get(produit.categorie) ?? produit.categorie)}</td>
                <td class="num">${formatPrix(produit.prix)}</td>
                <td class="num">${produit.stock === 0
                    ? '<span class="badge badge--danger">Rupture</span>'
                    : produit.stock}</td>
                <td class="num">★ ${Number(produit.note).toFixed(1)}</td>
                ${peutModifier ? `
                    <td class="actions">
                        <button class="btn-icone" type="button" data-action="modifier" data-id="${produit.id}">Modifier</button>
                        <button class="btn-icone btn-icone--danger" type="button" data-action="supprimer" data-id="${produit.id}">Supprimer</button>
                    </td>
                ` : ""}
            </tr>
        `).join("")
        : `<tr><td colspan="${peutModifier ? 6 : 5}" class="texte-vide">Aucun produit trouvé.</td></tr>`;
};

export const afficherProduits = (conteneur, session) => {
    const peutModifier = Boolean(session);
    const categories = listerCategories();
    conteneur.innerHTML = `
        <header class="page-entete">
            <div>
                <h1>Produits</h1>
                <p>Consultez et gérez le catalogue GestiShop.</p>
            </div>
        </header>
        ${peutModifier ? `
            <section class="carte">
                <h2 id="titre-formulaire-produit">Ajouter un produit</h2>
                ${categories.length ? "" : '<p class="alerte">Créez une catégorie avant d’ajouter un produit.</p>'}
                <form id="form-produit" class="form-grille">
                    <input type="hidden" name="id">
                    <div class="champ">
                        <label for="produit-nom">Nom</label>
                        <input id="produit-nom" name="nom" required minlength="2">
                        <p class="erreur" data-erreur="nom"></p>
                    </div>
                    <div class="champ">
                        <label for="produit-categorie">Catégorie</label>
                        <select id="produit-categorie" name="categorie" required>
                            <option value="">Choisir une catégorie</option>
                            ${categories.map(({ code, libelle }) => `
                                <option value="${escapeHtml(code)}">${escapeHtml(libelle)}</option>
                            `).join("")}
                        </select>
                        <p class="erreur" data-erreur="categorie"></p>
                    </div>
                    <div class="champ">
                        <label for="produit-prix">Prix (FCFA)</label>
                        <input id="produit-prix" name="prix" type="number" min="1" step="1" required>
                        <p class="erreur" data-erreur="prix"></p>
                    </div>
                    <div class="champ">
                        <label for="produit-stock">Stock</label>
                        <input id="produit-stock" name="stock" type="number" min="0" step="1" required>
                        <p class="erreur" data-erreur="stock"></p>
                    </div>
                    <div class="champ">
                        <label for="produit-note">Note (0 à 5)</label>
                        <input id="produit-note" name="note" type="number" min="0" max="5" step="0.1" required>
                        <p class="erreur" data-erreur="note"></p>
                    </div>
                    <div class="actions-formulaire">
                        <button class="btn btn--primary" type="submit">Enregistrer</button>
                        <button class="btn btn--ghost" type="button" data-action="annuler">Annuler</button>
                    </div>
                </form>
            </section>
        ` : '<p class="alerte">Mode consultation : connectez-vous pour modifier le catalogue.</p>'}
        <section class="carte">
            <div class="barre-filtres">
                <label class="sr-only" for="recherche-produit">Rechercher un produit</label>
                <input id="recherche-produit" type="search" placeholder="Rechercher un produit…">
                <label class="sr-only" for="filtre-categorie">Filtrer par catégorie</label>
                <select id="filtre-categorie">
                    <option value="">Toutes les catégories</option>
                    ${categories.map(({ code, libelle }) => `
                        <option value="${escapeHtml(code)}">${escapeHtml(libelle)}</option>
                    `).join("")}
                </select>
            </div>
            <div class="tableau-responsive">
                <table class="tableau">
                    <thead>
                        <tr>
                            <th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Note</th>
                            ${peutModifier ? "<th>Actions</th>" : ""}
                        </tr>
                    </thead>
                    <tbody id="lignes-produits"></tbody>
                </table>
            </div>
        </section>
    `;

    const tbody = conteneur.querySelector("#lignes-produits");
    const recherche = conteneur.querySelector("#recherche-produit");
    const filtre = conteneur.querySelector("#filtre-categorie");
    const actualiserLignes = () => {
        afficherLignes(
            tbody,
            listerProduits({ recherche: recherche.value.trim(), categorie: filtre.value }),
            categories,
            peutModifier
        );
    };

    recherche.addEventListener("input", actualiserLignes);
    filtre.addEventListener("change", actualiserLignes);
    actualiserLignes();

    if (!peutModifier) {
        return;
    }

    const form = conteneur.querySelector("#form-produit");
    const titreFormulaire = conteneur.querySelector("#titre-formulaire-produit");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const donnees = Object.fromEntries(new FormData(form));
        const produit = {
            nom: donnees.nom.trim(),
            categorie: donnees.categorie,
            prix: Number(donnees.prix),
            stock: Number(donnees.stock),
            note: Number(donnees.note)
        };
        const erreurs = validerProduit(produit);
        afficherErreurs(form, erreurs);
        if (Object.keys(erreurs).length) {
            return;
        }

        try {
            if (donnees.id) {
                modifierProduit(Number(donnees.id), produit);
                toast("Produit modifié.");
            } else {
                creerProduit(produit);
                toast("Produit ajouté.");
            }
            afficherProduits(conteneur, session);
        } catch (error) {
            toast(error.message, "erreur");
        }
    });

    form.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }
        if (!event.target.closest('[data-action="annuler"]')) {
            return;
        }

        form.reset();
        form.elements.namedItem("id").value = "";
        titreFormulaire.textContent = "Ajouter un produit";
        afficherErreurs(form, {});
    });

    tbody.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }
        const action = event.target.closest("button[data-action]");
        if (!action) {
            return;
        }

        const id = Number(action.dataset.id);
        if (action.dataset.action === "modifier") {
            const produit = listerProduits().find((element) => element.id === id);
            if (!produit) {
                toast("Produit introuvable.", "erreur");
                return;
            }
            form.elements.namedItem("id").value = produit.id;
            form.elements.namedItem("nom").value = produit.nom;
            form.elements.namedItem("categorie").value = produit.categorie;
            form.elements.namedItem("prix").value = produit.prix;
            form.elements.namedItem("stock").value = produit.stock;
            form.elements.namedItem("note").value = produit.note;
            titreFormulaire.textContent = "Modifier le produit";
            form.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
        }

        if (action.dataset.action === "supprimer" && window.confirm("Supprimer ce produit ?")) {
            try {
                supprimerProduit(id);
                toast("Produit supprimé.");
                afficherProduits(conteneur, session);
            } catch (error) {
                toast(error.message, "erreur");
            }
        }
    });
};
