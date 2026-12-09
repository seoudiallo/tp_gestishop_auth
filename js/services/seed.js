import { produits } from "../data.js";
import { KEYS, ecrire } from "./storage.js";

const categoriesInitiales = [
    { id: 1, code: "informatique", libelle: "Informatique", description: "Ordinateurs et périphériques" },
    { id: 2, code: "telephonie", libelle: "Téléphonie", description: "Téléphones et accessoires" },
    { id: 3, code: "bureautique", libelle: "Bureautique", description: "Impression et fournitures" }
];

const administrateurInitial = [{
    id: 1,
    prenom: "Admin",
    nom: "GestiShop",
    email: "admin@gestishop.local",
    motDePasse: "Admin1234",
    role: "admin",
    creeLe: new Date().toISOString()
}];

export const initialiserDonnees = () => {
    if (localStorage.getItem(KEYS.PRODUITS) === null) {
        ecrire(KEYS.PRODUITS, produits);
    }
    if (localStorage.getItem(KEYS.CATEGORIES) === null) {
        ecrire(KEYS.CATEGORIES, categoriesInitiales);
    }
    if (localStorage.getItem(KEYS.USERS) === null) {
        ecrire(KEYS.USERS, administrateurInitial);
    }
};
