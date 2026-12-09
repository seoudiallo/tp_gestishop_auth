import {
    compterProduits,
    creerCategorie,
    listerCategories,
    modifierCategorie,
    supprimerCategorie
} from "../services/categorie.js";
import { escapeHtml, toast } from "../utils/helpers.js";

export const afficherCategories = (conteneur, session) => {
    const peutModifier = Boolean(session);
    const categories = listerCategories();
    conteneur.innerHTML = `
        <header class="page-entete">
            <div>
                <h1>Catégories</h1>
                <p>Organisez les produits du catalogue.</p>
            </div>
        </header>
        ${peutModifier ? `
            <section class="carte">
                <h2 id="titre-formulaire-categorie">Ajouter une catégorie</h2>
                <form id="form-categorie" class="form-grille">
                    <input type="hidden" name="id">
                    <div class="champ">
                        <label for="categorie-libelle">Libellé</label>
                        <input id="categorie-libelle" name="libelle" required minlength="2">
                    </div>
                    <div class="champ">
                        <label for="categorie-description">Description</label>
                        <input id="categorie-description" name="description">
                    </div>
                    <div class="actions-formulaire">
                        <button class="btn btn--primary" type="submit">Ajouter</button>
                        <button class="btn btn--ghost" type="button" data-action="annuler">Annuler</button>
                    </div>
                </form>
            </section>
        ` : '<p class="alerte">Mode consultation : connectez-vous pour gérer les catégories.</p>'}
        <section class="carte">
            <div class="tableau-responsive">
                <table class="tableau">
                    <thead>
                        <tr><th>Code</th><th>Libellé</th><th>Description</th><th>Produits</th>
                        ${peutModifier ? "<th>Actions</th>" : ""}</tr>
                    </thead>
                    <tbody>
                        ${categories.length ? categories.map((categorie) => `
                            <tr>
                                <td>${escapeHtml(categorie.code)}</td>
                                <td>${escapeHtml(categorie.libelle)}</td>
                                <td>${escapeHtml(categorie.description)}</td>
                                <td>${compterProduits(categorie.code)}</td>
                                ${peutModifier ? `
                                    <td>
                                        <button class="btn-icone" type="button" data-action="modifier" data-id="${categorie.id}">Modifier</button>
                                        <button class="btn btn--danger" type="button" data-action="supprimer" data-id="${categorie.id}">Supprimer</button>
                                    </td>
                                ` : ""}
                            </tr>
                        `).join("") : `
                            <tr><td colspan="${peutModifier ? 5 : 4}" class="texte-vide">Aucune catégorie enregistrée.</td></tr>
                        `}
                    </tbody>
                </table>
            </div>
        </section>
    `;

    if (peutModifier) {
        const form = conteneur.querySelector("#form-categorie");
        const titreFormulaire = conteneur.querySelector("#titre-formulaire-categorie");
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const donnees = Object.fromEntries(new FormData(form));
            try {
                const categorie = {
                    libelle: donnees.libelle.trim(),
                    description: donnees.description.trim()
                };
                if (donnees.id) {
                    modifierCategorie(Number(donnees.id), categorie);
                    toast("Catégorie modifiée.");
                } else {
                    creerCategorie(categorie);
                    toast("Catégorie ajoutée.");
                }
                afficherCategories(conteneur, session);
            } catch (error) {
                toast(error.message, "erreur");
            }
        });

        form.addEventListener("click", (event) => {
            if (!(event.target instanceof Element) || !event.target.closest('[data-action="annuler"]')) {
                return;
            }
            form.reset();
            form.elements.namedItem("id").value = "";
            titreFormulaire.textContent = "Ajouter une catégorie";
            form.querySelector('button[type="submit"]').textContent = "Ajouter";
        });

        conteneur.querySelector("tbody").addEventListener("click", (event) => {
            if (!(event.target instanceof Element)) {
                return;
            }
            const bouton = event.target.closest("button[data-action]");
            if (!bouton) {
                return;
            }
            const id = Number(bouton.dataset.id);
            if (bouton.dataset.action === "modifier") {
                const categorie = listerCategories().find((element) => element.id === id);
                if (!categorie) {
                    toast("Catégorie introuvable.", "erreur");
                    return;
                }
                form.elements.namedItem("id").value = categorie.id;
                form.elements.namedItem("libelle").value = categorie.libelle;
                form.elements.namedItem("description").value = categorie.description;
                titreFormulaire.textContent = "Modifier la catégorie";
                form.querySelector('button[type="submit"]').textContent = "Enregistrer";
                form.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }
            if (bouton.dataset.action !== "supprimer" || !window.confirm("Supprimer cette catégorie ?")) {
                return;
            }
            try {
                supprimerCategorie(id);
                toast("Catégorie supprimée.");
                afficherCategories(conteneur, session);
            } catch (error) {
                toast(error.message, "erreur");
            }
        });
    }
};
