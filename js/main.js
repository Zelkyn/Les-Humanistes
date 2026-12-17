/* Les Humanistes — interactions du site */
(function () {
  "use strict";

  // Année courante dans le pied de page
  document.querySelectorAll("[data-annee]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Menu mobile
  var boutonMenu = document.querySelector(".nav__bouton");
  var menu = document.getElementById("menu");
  function fermerMenu() {
    if (!boutonMenu || !menu) return;
    boutonMenu.setAttribute("aria-expanded", "false");
    menu.classList.remove("est-ouverte");
  }
  if (boutonMenu && menu) {
    boutonMenu.addEventListener("click", function () {
      var ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
      boutonMenu.setAttribute("aria-expanded", String(!ouvert));
      menu.classList.toggle("est-ouverte", !ouvert);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) fermerMenu();
    });
  }

  // Navigation : le bouton de l'espace affiché à l'écran est mis en évidence
  var liensNav = Array.prototype.slice.call(document.querySelectorAll(".nav__lien"));
  var espaces = liensNav
    .map(function (lien) { return document.querySelector(lien.getAttribute("href")); })
    .filter(Boolean);
  function marquerEspaceActif() {
    var repere = window.innerHeight * 0.35;
    var actif = espaces[0];
    espaces.forEach(function (espace) {
      if (espace.getBoundingClientRect().top <= repere) actif = espace;
    });
    liensNav.forEach(function (lien) {
      if (lien.getAttribute("href") === "#" + actif.id) lien.setAttribute("aria-current", "true");
      else lien.removeAttribute("aria-current");
    });
  }
  if (espaces.length) {
    marquerEspaceActif();
    window.addEventListener("scroll", marquerEspaceActif, { passive: true });
    window.addEventListener("resize", marquerEspaceActif);
  }

  // Fiches des valeurs : une seule ouverte à la fois, sur place
  var cartes = Array.prototype.slice.call(document.querySelectorAll("button.trio__carte"));
  cartes.forEach(function (carte) {
    carte.addEventListener("click", function () {
      var ouvrir = carte.getAttribute("aria-expanded") !== "true";
      cartes.forEach(function (autre) {
        autre.setAttribute("aria-expanded", "false");
        autre.querySelector(".trio__lien").textContent = "Lire";
        document.getElementById(autre.getAttribute("aria-controls")).hidden = true;
      });
      if (ouvrir) {
        carte.setAttribute("aria-expanded", "true");
        carte.querySelector(".trio__lien").textContent = "Fermer";
        var detail = document.getElementById(carte.getAttribute("aria-controls"));
        detail.hidden = false;
        var bas = detail.getBoundingClientRect().bottom;
        if (bas > window.innerHeight) detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  // ---------- Propositions ----------
  var themes = Array.prototype.slice.call(document.querySelectorAll(".theme"));
  if (!themes.length) return;

  function basculer(theme, ouvrir) {
    var bouton = theme.querySelector(".theme__entete");
    var corps = theme.querySelector(".theme__corps");
    bouton.setAttribute("aria-expanded", String(ouvrir));
    corps.hidden = !ouvrir;
  }

  themes.forEach(function (theme) {
    theme.querySelector(".theme__entete").addEventListener("click", function () {
      basculer(theme, this.getAttribute("aria-expanded") !== "true");
    });
  });

  // Ouvre le thème ciblé par l'ancre (ex. #sante)
  function ouvrirDepuisAncre() {
    var cible = location.hash && document.getElementById(location.hash.slice(1));
    if (cible && cible.classList.contains("theme")) {
      basculer(cible, true);
      cible.scrollIntoView();
    }
  }
  ouvrirDepuisAncre();
  window.addEventListener("hashchange", ouvrirDepuisAncre);

  // Filtres par thème + recherche
  var filtres = Array.prototype.slice.call(document.querySelectorAll(".filtre"));
  var champ = document.getElementById("champ-recherche");
  var messageVide = document.querySelector(".aucun-resultat");
  var filtreActif = "tous";

  function normaliser(texte) {
    return texte.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function appliquer() {
    var requete = champ ? normaliser(champ.value.trim()) : "";
    var visibles = 0;
    themes.forEach(function (theme) {
      var okFiltre = filtreActif === "tous" || theme.dataset.theme === filtreActif;
      var okRecherche = !requete || normaliser(theme.textContent).indexOf(requete) !== -1;
      theme.hidden = !(okFiltre && okRecherche);
      if (!theme.hidden) visibles++;
      if (requete && !theme.hidden) basculer(theme, true);
    });
    if (messageVide) messageVide.hidden = visibles > 0;
  }

  filtres.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
      filtreActif = bouton.dataset.filtre;
      filtres.forEach(function (b) { b.setAttribute("aria-pressed", String(b === bouton)); });
      appliquer();
    });
  });
  if (champ) champ.addEventListener("input", appliquer);
})();
