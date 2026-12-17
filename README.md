# Les Humanistes — site web

Site statique (HTML, CSS, JavaScript sans dépendance) **Les Humanistes**. Les Humanistes ne sont ni un parti, ni une association,
ni un mouvement : le projet n'existe que sur ce site.

## Structure

```
index.html       Accueil : écran d'ouverture, qui sommes-nous, valeurs, aperçu des propositions
valeurs.html     Nos valeurs : Liberté, Égalité, Solidarité et les engagements
propositions.html  Propositions : thèmes dépliables, filtres et recherche
css/style.css    Styles (grenat, rose, violet, noir)
js/main.js       Menu mobile, accordéons, filtres et recherche des propositions
assets/logo-original.png  Logo fourni (fond crème)
assets/logo-clair.png     Logo sur fond transparent, teinte claire (en-tête, pied de page)
assets/favicon-*.png      Icônes d'onglet générées à partir du logo
```

## Principes graphiques

- Palette : **grenat** (rouge très sombre, couleur des Humanistes), **rose**,
  **violet** et **noir**.
- Nom (écran d'accueil, en-tête, pied de page) : « Les » en bleu,
  « Humanistes » en rouge profond, en Anton légèrement incliné.
- Polices : Anton (grands titres), Bricolage Grotesque (sous-titres et
  interface), Source Serif 4 (texte).
- Les **symboles républicains et européens** (drapeau français entouré des
  douze étoiles de l'Union européenne, « Liberté, Égalité, Solidarité ») ont
  leur propre section. Ils ne sont jamais mélangés à
  l'identité des Humanistes.
- **Anonymat :** le site ne contient aucune photo, aucun nom ni aucun
  élément permettant d'identifier une personne.

## Rédiger le contenu

Les textes à écrire sont repérés par la classe `a-rediger` (texte entre crochets,
souligné en pointillés rouges). Remplacez le texte puis retirez la balise
`<span class="a-rediger">` qui l'entoure.

Pour ajouter un thème aux propositions, dupliquez un bloc `<section class="theme">`
dans `propositions.html`, changez son `id` et son `data-theme`, puis ajoutez le
bouton de filtre correspondant (`data-filtre`).

## Aperçu local

Ouvrez `index.html` dans un navigateur, ou lancez `python3 -m http.server`.
