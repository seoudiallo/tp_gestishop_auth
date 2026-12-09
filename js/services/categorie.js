import { KEYS, lire, ecrire } from "./storage.js";
import { exigerConnexion } from "./auth.js";
import { nextId, slugify } from "../utils/helpers.js";

export const listerCategories = () => lire(KEYS.CATEGORIES);

export const compterProduits = (code) =>
    lire(KEYS.PRODUITS).filter((produit) => produit.categorie === code).length;

export const creerCategorie = ({ libelle, description = "" }) => {
    exigerConnexion();

    const categories = listerCategories();
    const code = slugify(libelle);

    if (!code) {
        throw new Error("Le libellé est obligatoire.");
    }

    if (categories.some((categorie) => categorie.code === code)) {
        throw new Error("Cette catégorie existe déjà.");
    }

    const categorie = {
        id: nextId(categories),
        code,
        libelle: libelle.trim(),
        description
    };

    ecrire(KEYS.CATEGORIES, [...categories, categorie]);
    return categorie;
};

export const modifierCategorie = (id, { libelle, description }) => {
    exigerConnexion();

    const categories = listerCategories();
    const categorie = categories.find((element) => element.id === id);

    if (!categorie) {
        throw new Error("Catégorie introuvable.");
    }

    categorie.libelle = libelle.trim();
    categorie.description = description;
    ecrire(KEYS.CATEGORIES, categories);

    return categorie;
};

export const supprimerCategorie = (id) => {
    exigerConnexion();

    const categories = listerCategories();
    const categorie = categories.find((element) => element.id === id);

    if (!categorie) {
        throw new Error("Catégorie introuvable.");
    }

    if (compterProduits(categorie.code) > 0) {
        throw new Error(
            "Impossible de supprimer une catégorie qui contient des produits."
        );
    }

    ecrire(
        KEYS.CATEGORIES,
        categories.filter((element) => element.id !== id)
    );

    return true;
};
