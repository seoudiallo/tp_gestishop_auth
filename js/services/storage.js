export const KEYS = Object.freeze({
  USERS: "gs_users",
  SESSION: "gs_session",
  CATEGORIES: "gs_categories",
  PRODUITS: "gs_produits",
});

// Lire : texte -> données (valeur par défaut si rien ou si abîmé)
export const lire = (cle, valeurParDefaut = []) => {
  const brut = localStorage.getItem(cle);
  if (brut === null) return valeurParDefaut;
  try {
    return JSON.parse(brut);
  } catch {
    console.warn(`Donnée corrompue pour ${cle} : valeur par défaut utilisée.`);
    return valeurParDefaut;
  }
};

// Écrire : données -> texte
export const ecrire = (cle, valeur) => localStorage.setItem(cle, JSON.stringify(valeur));

export const supprimer = (cle) => localStorage.removeItem(cle);