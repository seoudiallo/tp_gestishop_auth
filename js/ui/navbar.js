import { escapeHtml } from "../utils/helpers.js";

const liens = [
    { href: "#/produits", libelle: "Produits", roles: ["visiteur", "user", "admin"] },
    { href: "#/categories", libelle: "Catégories", roles: ["visiteur", "user", "admin"] },
    { href: "#/utilisateurs", libelle: "Utilisateurs", roles: ["admin"] }
];

export const renderNavbar = (session) => {
    const role = session?.role ?? "visiteur";
    const navLiens = document.querySelector("#nav-liens");
    const navCompte = document.querySelector("#nav-compte");

    navLiens.innerHTML = liens
        .filter((lien) => lien.roles.includes(role))
        .map(({ href, libelle }) => `
            <a class="nav__lien${location.hash === href ? " nav__lien--actif" : ""}" href="${href}">
                ${libelle}
            </a>
        `).join("");

    navCompte.innerHTML = session
        ? `
            <span class="avatar" aria-hidden="true">${escapeHtml(session.prenom[0] + session.nom[0])}</span>
            <span class="nav__identite">${escapeHtml(session.prenom)} · ${role === "admin" ? "Admin" : "Utilisateur"}</span>
            <button class="btn btn--ghost" id="btn-deconnexion" type="button">Déconnexion</button>
        `
        : `
            <a class="btn btn--ghost" href="#/connexion">Se connecter</a>
            <a class="btn btn--primary" href="#/inscription">Créer un compte</a>
        `;
};
