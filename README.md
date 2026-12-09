# GestiShop

Application de démonstration monopage : catalogue, catégories et comptes sont
stockés dans le `localStorage` du navigateur.

## Lancer l’application

Ouvrir `index.html` avec un serveur HTTP local (les modules JavaScript ES ne
fonctionnent pas correctement depuis une URL `file://`). Par exemple, depuis
ce dossier :

```sh
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Compte de démonstration

- Email : `admin@gestishop.local`
- Mot de passe : `Admin1234`

Les autres comptes peuvent être créés depuis « Créer un compte ». Cette
application est pédagogique : les données et mots de passe sont stockés
localement dans le navigateur et ne conviennent pas à un déploiement réel.