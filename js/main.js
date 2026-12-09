import { initialiserDonnees } from "./services/seed.js";
import { deconnecter, getSession } from "./services/auth.js";
import { renderNavbar } from "./ui/navbar.js";
import { afficherProduits } from "./ui/produitsView.js";
import { afficherCategories } from "./ui/categoriesView.js";
import { afficherConnexion, afficherInscription } from "./ui/authView.js";
import { afficherUtilisateurs } from "./ui/userView.js";

const routes = {
    "#/produits": afficherProduits,
    "#/categories": afficherCategories,
    "#/connexion": afficherConnexion,
    "#/inscription": afficherInscription,
    "#/utilisateurs": afficherUtilisateurs
};

const app = document.querySelector("#app");

const naviguer = () => {
    const session = getSession();
    const route = routes[location.hash] ? location.hash : "#/produits";

    if (location.hash !== route) {
        location.hash = route;
        return;
    }

    if (route === "#/utilisateurs" && session?.role !== "admin") {
        location.hash = "#/produits";
        return;
    }

    if (session && ["#/connexion", "#/inscription"].includes(route)) {
        location.hash = "#/produits";
        return;
    }

    renderNavbar(session);

    try {
        routes[route](app, session);
    } catch (error) {
        app.textContent = `Impossible d’afficher cette page : ${error.message}`;
        throw error;
    }
};

document.querySelector("#nav-compte").addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || !event.target.closest("#btn-deconnexion")) {
        return;
    }

    deconnecter();
    if (location.hash === "#/produits") {
        naviguer();
    } else {
        location.hash = "#/produits";
    }
});

window.addEventListener("hashchange", naviguer);

initialiserDonnees();
if (!location.hash) {
    location.hash = "#/produits";
}
naviguer();
