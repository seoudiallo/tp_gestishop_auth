export const KEYS = {
    PRODUITS: "gestishop.produits",
    CATEGORIES: "gestishop.categories",
    USERS: "gestishop.users",
    SESSION: "gestishop.session"
};

export const lire = (cle, valeurParDefaut = []) => {
    const valeur = localStorage.getItem(cle);
    if (valeur === null) {
        return valeurParDefaut;
    }

    try {
        return JSON.parse(valeur);
    } catch {
        throw new Error(`Les données locales « ${cle} » sont illisibles.`);
    }
};

export const ecrire = (cle, valeur) => {
    localStorage.setItem(cle, JSON.stringify(valeur));
};

export const supprimer = (cle) => {
    localStorage.removeItem(cle);
};
