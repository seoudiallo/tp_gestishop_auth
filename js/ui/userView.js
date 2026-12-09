import { listerUtilisateurs } from "../services/auth.js";
import { escapeHtml } from "../utils/helpers.js";

export const afficherUtilisateurs = (conteneur) => {
    const utilisateurs = listerUtilisateurs();
    conteneur.innerHTML = `
        <header class="page-entete">
            <div>
                <h1>Utilisateurs</h1>
                <p>Comptes enregistrés dans GestiShop.</p>
            </div>
        </header>
        <div class="tableau-responsive">
            <table class="tableau">
                <thead>
                    <tr><th>Prénom</th><th>Nom</th><th>Email</th><th>Rôle</th></tr>
                </thead>
                <tbody>
                    ${utilisateurs.map((utilisateur) => `
                        <tr>
                            <td>${escapeHtml(utilisateur.prenom)}</td>
                            <td>${escapeHtml(utilisateur.nom)}</td>
                            <td>${escapeHtml(utilisateur.email)}</td>
                            <td>${utilisateur.role === "admin" ? "Administrateur" : "Utilisateur"}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
};
