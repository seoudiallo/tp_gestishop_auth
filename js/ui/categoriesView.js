import {compterProduits} from "./utils.js";

function tableauCategories() {
        return `<table class="tableau-categories">
        <thead>
            <tr>
                <th>Code</th>
                <th>Libellé</th>
                <th>Description</th>
            </tr>
        </thead>
        <tbody>
            ${listerCategories().map(categorie => {
                const nbProduits = compterProduits(categorie.code);
                return `<tr>
                    <td>${categorie.code}</td>
                    <td>${categorie.libelle}</td>
                    <td>${categorie.description}</td>
                </tr>`;
            }).join("")}
        </tbody>
    </table>`};
