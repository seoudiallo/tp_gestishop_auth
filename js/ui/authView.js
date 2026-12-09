import { connecter, inscrire } from "../services/auth.js";
import { validerInscription } from "../utils/validators.js";
import { toast } from "../utils/helpers.js";

const afficherErreurs = (form, erreurs) => {
    form.querySelectorAll("[data-erreur]").forEach((element) => {
        element.textContent = erreurs[element.dataset.erreur] ?? "";
    });
};

export const afficherInscription = (conteneur) => {
    conteneur.innerHTML = `
        <section class="carte carte-auth">
            <h1>Créer un compte</h1>
            <p>Inscrivez-vous pour gérer les produits et les catégories.</p>
            <form id="form-inscription" class="form-grille form-grille--verticale">
                <div class="champ">
                    <label for="inscription-prenom">Prénom</label>
                    <input id="inscription-prenom" name="prenom" autocomplete="given-name" required minlength="2">
                    <p class="erreur" data-erreur="prenom"></p>
                </div>
                <div class="champ">
                    <label for="inscription-nom">Nom</label>
                    <input id="inscription-nom" name="nom" autocomplete="family-name" required minlength="2">
                    <p class="erreur" data-erreur="nom"></p>
                </div>
                <div class="champ">
                    <label for="inscription-email">Email</label>
                    <input id="inscription-email" name="email" type="email" autocomplete="email" required>
                    <p class="erreur" data-erreur="email"></p>
                </div>
                <div class="champ">
                    <label for="inscription-mot-de-passe">Mot de passe</label>
                    <input id="inscription-mot-de-passe" name="motDePasse" type="password" autocomplete="new-password" required>
                    <p class="erreur" data-erreur="motDePasse"></p>
                </div>
                <div class="champ">
                    <label for="inscription-confirmation">Confirmer le mot de passe</label>
                    <input id="inscription-confirmation" name="confirmation" type="password" autocomplete="new-password" required>
                    <p class="erreur" data-erreur="confirmation"></p>
                </div>
                <button class="btn btn--primary" type="submit">Créer mon compte</button>
            </form>
            <p class="lien-formulaire">Déjà inscrit ? <a href="#/connexion">Se connecter</a></p>
        </section>
    `;

    const form = conteneur.querySelector("#form-inscription");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const donnees = Object.fromEntries(new FormData(form));
        const erreurs = validerInscription(donnees);
        afficherErreurs(form, erreurs);
        if (Object.keys(erreurs).length) {
            return;
        }

        try {
            inscrire(donnees);
            connecter(donnees.email, donnees.motDePasse);
            toast(`Bienvenue ${donnees.prenom.trim()} !`);
            location.hash = "#/produits";
        } catch (error) {
            afficherErreurs(form, { email: error.message });
        }
    });
};

export const afficherConnexion = (conteneur) => {
    conteneur.innerHTML = `
        <section class="carte carte-auth">
            <h1>Connexion</h1>
            <p>Connectez-vous pour gérer le catalogue.</p>
            <form id="form-connexion" class="form-grille form-grille--verticale">
                <div class="champ">
                    <label for="connexion-email">Email</label>
                    <input id="connexion-email" name="email" type="email" autocomplete="username" required>
                    <p class="erreur" data-erreur="email"></p>
                </div>
                <div class="champ">
                    <label for="connexion-mot-de-passe">Mot de passe</label>
                    <input id="connexion-mot-de-passe" name="motDePasse" type="password" autocomplete="current-password" required>
                    <p class="erreur" data-erreur="motDePasse"></p>
                </div>
                <button class="btn btn--primary" type="submit">Se connecter</button>
            </form>
            <p class="identifiants-demo">Compte démo : admin@gestishop.local / Admin1234</p>
            <p class="lien-formulaire">Pas encore de compte ? <a href="#/inscription">Créer un compte</a></p>
        </section>
    `;

    const form = conteneur.querySelector("#form-connexion");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const donnees = Object.fromEntries(new FormData(form));
        try {
            connecter(donnees.email, donnees.motDePasse);
            toast("Connexion réussie.");
            location.hash = "#/produits";
        } catch (error) {
            afficherErreurs(form, { email: error.message });
        }
    });
};
