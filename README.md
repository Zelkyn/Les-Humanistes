# Les Humanistes — site web

Site statique (HTML, CSS, JavaScript sans dépendance) du parti **Les Humanistes**.

## Structure

```
index.html       Accueil : bannière, piliers, aperçu du programme
valeurs.html     Nos valeurs : les quatre piliers et les engagements
programme.html   Programme : thèmes dépliables, filtres et recherche
css/style.css    Styles (style chaleureux : crème, rouge du parti, bleu républicain)
js/main.js       Menu mobile, accordéons, filtres et recherche du programme
assets/favicon.svg  Icône d'onglet provisoire
```

## Principes graphiques

- Le **rouge** est la couleur du parti et porte son identité socialiste.
- Les **symboles républicains** (bande tricolore, devise « Liberté, Égalité,
  Fraternité ») ont leur propre section, sur fond bleu. Ils ne sont jamais
  mélangés à l'identité du parti.
- Le logo est pour l'instant un simple mot-symbole typographique.

## Rédiger le contenu

Les textes et photos à fournir sont repérés par la classe `a-rediger` (texte entre crochets,
souligné en pointillés rouges). Remplacez le texte puis retirez la balise
`<span class="a-rediger">` qui l'entoure.

Pour ajouter un thème au programme, dupliquez un bloc `<section class="theme">`
dans `programme.html`, changez son `id` et son `data-theme`, puis ajoutez le
bouton de filtre correspondant (`data-filtre`).

## Aperçu local

Ouvrez `index.html` dans un navigateur, ou lancez `python3 -m http.server`.
