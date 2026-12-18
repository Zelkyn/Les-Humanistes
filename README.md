# Les Humanistes — site web

Site statique (HTML, CSS, JavaScript sans dépendance) de **Les Humanistes**. Les Humanistes ne sont ni un parti, ni une association,
ni un mouvement : le projet n'existe que sur ce site.

## Structure

Le site tient sur une seule page. Les boutons de l'en-tête et les flèches
font défiler la page jusqu'à l'espace voulu, sans changer de page.

```
index.html     Page unique : Accueil, Présentation, Valeurs, Propositions,
               espace républicain et européen
css/style.css  Styles
js/main.js     Menu mobile, bouton actif selon l'espace affiché, fiches des
               valeurs, thèmes dépliables, filtres et recherche des propositions
assets/        Logo et icônes d'onglet
```

## Principes graphiques

- Palette : **rouge profond** (couleur des Humanistes), **rose**,
  **violet** et **noir**.
- Nom (écran d'accueil, en-tête, pied de page) : « Les » en bleu,
  « Humanistes » en rouge profond, en Anton légèrement incliné.
- Polices : Anton (grands titres), Bricolage Grotesque (sous-titres et
  interface), Source Serif 4 (texte).
- Les **symboles républicains et européens** (drapeau français entouré des
  douze étoiles de l'Union européenne, « Liberté, Égalité, Fraternité ») ont
  leur propre section. Ils ne sont jamais mélangés à
  l'identité des Humanistes.
- **Anonymat :** le site ne contient aucune photo, aucun nom ni aucun
  élément permettant d'identifier une personne.

## Rédiger le contenu

Les textes à écrire sont repérés par la classe `a-rediger` (texte entre crochets,
souligné en pointillés rouges). Remplacez le texte puis retirez la balise
`<span class="a-rediger">` qui l'entoure.

Pour ajouter un thème aux propositions, dupliquez un bloc `<section class="theme">`
dans `index.html`, changez son `id` et son `data-theme`, puis ajoutez le
bouton de filtre correspondant (`data-filtre`).

## Aperçu local

Ouvrez `index.html` dans un navigateur, ou lancez `python3 -m http.server`.
