// js/services/produits.js
import { KEYS, lire, ecrire }
    from
    "./storage.js"
    ;
import { exigerConnexion }
    from
    "./auth.js"
    ;
import { listerCategories }
    from
    "./categorie.js"
    ;
import { nextId }
    from
    "../utils/helpers.js"
    ;
// Paramètre DESTRUCTURÉ avec valeurs par défaut
export
    const
    listerProduits = ({ recherche =
        ""
        , categorie =
        ""
    } = {}) =>
        lire
            (KEYS.PRODUITS).
            filter
            (({ nom, categorie: cat }) => nom.
                toLowerCase
                ().
                includes
                (recherche.
                    toLowerCase
                    ()) && (categorie ===
                        ""
                        || cat === categorie));
export
    const
    creerProduit = (donnees) => {
        exigerConnexion
            ();
        const
            categories =
                listerCategories
                    ();
        if
            (categories.length ===
            0
        ) {
            throw new Error("Impossible : créez d'abord au moins une catégorie.");
            // RG11
        }
        if
            (!categories.
                some
                (({ code }) => code === donnees.categorie)) {
            throw new Error("La catégorie choisie n'existe pas.");
            // RG12
        }
        const
            produits =
                lire
                    (KEYS.PRODUITS);
        const
            produit = {
                id:
                    nextId
                        (produits), ...donnees
            };
        // SPREAD
        ecrire
            (KEYS.PRODUITS, [...produits, produit]);
        return produit;
    };
export
    const
    modifierProduit = (id, modifications) => {
        exigerConnexion
            ();
        const produits = lire(KEYS.PRODUITS);
        if (!produits.some((produit) => produit.id === id)) {
            throw new Error("Produit introuvable.");
        }
        if (!listerCategories().some(({ code }) => code === modifications.categorie)) {
            throw new Error("La catégorie choisie n'existe pas.");
        }

        const produitsModifies = produits.map((produit) =>
            produit.id === id ? { ...produit, ...modifications, id } : produit
        );
        ecrire(KEYS.PRODUITS, produitsModifies);
    };
export
    const
    supprimerProduit = (id) => {
        // TODO : exigerConnexion() puis filter() + ecrire()
        exigerConnexion();
        const produits = lire(KEYS.PRODUITS);
        if (!produits.some((p) => p.id === id)) {
            throw new Error("Produit introuvable.");
        }
        ecrire(KEYS.PRODUITS, produits.filter((p) => p.id !== id));
    };