<<<<<<< HEAD
import { produits } from "../data.js";
import { KEYS, lire, ecrire } from "./storage.js";

const LIBELLES = { informatique: "Informatique", telephonie: "Téléphonie", bureautique: "Bureautique" };

export const initialiserDonnees = () => {
  // 1. Les catégories
  if (lire(KEYS.CATEGORIES, null) === null) {
    // TON EXPLICATION ICI
    const codes = [...new Set(produits.map(({ categorie }) => categorie))];
    const categories = codes.map((code, index) => ({
      id: index + 1,
      code,
      libelle: LIBELLES[code] ?? code,
      description: "",
    }));
    ecrire(KEYS.CATEGORIES, categories);
  }

  // 2. Les produits (une copie)
  if (lire(KEYS.PRODUITS, null) === null) {
    ecrire(KEYS.PRODUITS, produits.map((produit) => ({ ...produit })));
  }

  // 3. Le premier administrateur
  if (lire(KEYS.USERS, null) === null) {
    ecrire(KEYS.USERS, [{
      id: 1, prenom: "Admin", nom: "GestiShop", email: "admin@gestishop.sn",
      motDePasse: "Admin@2026", role: "admin", creeLe: new Date().toISOString(),
    }]);
  }
};
=======
// js/services/seed.js — FOURNI
import { produits }
    from
    "../data.js"
    ;
import { KEYS, lire, ecrire }
    from
    "./storage.js"
    ;
const
    LIBELLES = {
        informatique:
            "Informatique"
        , telephonie:
            "Téléphonie"
        , bureautique:
            "Bureautique"
    };
export
    const
    initialiserDonnees = () => {
        // 1. Catégories déduites des produits : SPREAD d'un Set => codes uniques
        if
            (
            lire
                (KEYS.CATEGORIES,
                    null
                ) ===
            null
        ) {
            const
                // produits.map(({ categorie }) => categorie)  -> tableau de tous les codes (avec doublons)
                // new Set(...)                                -> supprime les doublons
                // [...new Set(...)]                           -> spread : transforme le Set en tableau
                codes = [...
                    new
                        Set
                        (produits.
                            map
                            (({ categorie }) => categorie))];
            const
                categories = codes.
                    map
                    ((code, index) => ({
                        id: index +
                            1
                        , code, libelle: LIBELLES[code] ?? code, description:
                            ""
                        ,
                    }));
            ecrire
                (KEYS.CATEGORIES, categories);
        }
        // 2. Produits : copie de chaque objet (on ne modifie jamais data.js)
        if
            (
            lire
                (KEYS.PRODUITS,
                    null
                ) ===
            null
        ) {
            ecrire
                (KEYS.PRODUITS, produits.
                    map
                    ((produit) => ({ ...produit })));
        }
        // 3. Premier administrateur (sinon personne ne pourrait en créer)
        if
            (
            lire
                (KEYS.USERS,
                    null
                ) ===
            null
        ) {
            ecrire
                (KEYS.USERS, [{
                    id:
                        1
                    , prenom:
                        "Admin"
                    , nom:
                        "GestiShop"
                    , email:
                        "admin@gestishop.sn"
                    , motDePasse:
                        "Admin@2026"
                    , role:
                        "admin"
                    , creeLe:
                        new
                            Date
                            ().
                            toISOString
                            (),
                }]);
        }
    };
>>>>>>> 6a1831a (etape 1 avec seed.js)
