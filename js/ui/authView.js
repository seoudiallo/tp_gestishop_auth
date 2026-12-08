// js/ui/authView.js (extrait) — branchement du formulaire d'inscription
import { inscrire, connecter }
    from
    "../services/auth.js"
    ;
import { validerInscription }
    from
    "../utils/validators.js"
    ;
import { toast }
    from
    "../utils/helpers.js"
    ;
const
    afficherErreurs = (form, erreurs) => {
        form.
            querySelectorAll
            (
                "[data-erreur]"
            ).
            forEach
            ((p) => (p.textContent =
                ""
            )); Object.
                entries
                (erreurs).
                forEach
                (([champ, message]) => {
                    form.
                        querySelector
                        (`[data-erreur=
"${champ}"
]`).textContent = message;
                });
    };
const
    brancherInscription = (form) => {
        form.
            addEventListener
            (
                "submit"
                , (event) => {
                    event.
                        preventDefault
                        ();
                    const
                        donnees = Object.
                            fromEntries
                            (
                                new
                                    FormData
                                    (form));
                    const
                        { confirmation, ...compte } = donnees;
                    // REST : on écarte la confirmation
                    const
                        erreurs =
                            validerInscription
                                (donnees);
                    afficherErreurs
                        (form, erreurs);
                    if
                        (Object.
                            keys
                            (erreurs).length >
                        0
                    )
                        return
                            ;
                    try {
                        inscrire
                            (compte);
                        // rôle forcé à "user" côté service
                        connecter
                            (compte.email, compte.motDePasse);
                        // connexion automatique (UX)
                        toast
                            (`Bienvenue ${compte.prenom} !`); location.hash =
                                "#/produits"
                            ;
                    }
                    catch
                    ({ message }) {
                        // DESTRUCTURING de l'erreur
                        afficherErreurs
                            (form, { email: message });
                    }
                });
    };

export function afficherInscription(conteneur){
    conteneur.innerHTML = `
        <h2>Inscription</h2>
        <form id="form-inscription">
            <div class="form-group">
                <label for="prenom">Prénom</label>
                <input type="text" id="prenom" name="prenom" required>
                <p class="message-formulaire" data-erreur="prenom"></p>
            </div>
            <div class="form-group">
                <label for="nom">Nom</label>
                <input type="text" id="nom" name="nom" required>
                <p class="message-formulaire" data-erreur="nom"></p>
            </div>
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required>
                <p class="message-formulaire" data-erreur="email"></p>
            </div>
            <div class="form-group">
                <label for="motDePasse">Mot de passe</label>
                <input type="password" id="motDePasse" name="motDePasse" required>
                <p class="message-formulaire" data-erreur="motDePasse"></p>
            </div>
            <div class="form-group">
                <label for="confirmation">Confirmer le mot de passe</label>
                <input type="password" id="confirmation" name="confirmation" required>
                <p class="message-formulaire" data-erreur="confirmation"></p>
            </div>
            <button type "submit" class "btn btn--primary">S'inscrire</button>
        </form>
    `;
}

export function afficherConnexion(conteneur){
    conteneur.innerHTML = `
        <h2>Connexion</h2>
        <form id="form-connexion">
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required>
                <p class="message-formulaire" data-erreur="email"></p>
            </div>
            <div class="form-group">
                <label for="motDePasse">Mot de passe</label>
                <input type="password" id="motDePasse" name="motDePasse" required>
                <p class="message-formulaire" data-erreur="motDePasse"></p>
            </div>
            <button type="submit" class="btn btn--primary">Se connecter</button>
        </form>
    `;
}