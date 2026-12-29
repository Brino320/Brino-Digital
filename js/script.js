/* =========================================================
   BRINO DIGITAL — script.js
   JavaScript natif, simple et commenté en français
   ========================================================= */

/* ---------------------------------------------------------
   1. CONFIGURATION DU SITE (modifiez vos infos ici)
   --------------------------------------------------------- */
const CONFIG = {
  whatsapp: "22300000000", // numéro WhatsApp sans "+" ni espaces
  email: "contact@brinodigital.com",
  facebook: "#",
  instagram: "#",
};

/* ---------------------------------------------------------
   2. INITIALISATION DES ICÔNES LUCIDE
   --------------------------------------------------------- */
if (typeof lucide !== "undefined") {
  lucide.createIcons();
}

/* ---------------------------------------------------------
   3. MENU HAMBURGER (mobile)
   --------------------------------------------------------- */
const hamburger = document.getElementById("hamburger");
const navMobile = document.getElementById("navMobile");

if (hamburger && navMobile) {
  hamburger.addEventListener("click", function () {
    navMobile.classList.toggle("open");

    if (navMobile.classList.contains("open")) {
      hamburger.innerHTML = '<i data-lucide="x"></i>';
    } else {
      hamburger.innerHTML = '<i data-lucide="menu"></i>';
    }
    if (typeof lucide !== "undefined") lucide.createIcons();
  });

  const links = navMobile.querySelectorAll("a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      navMobile.classList.remove("open");
      hamburger.innerHTML = '<i data-lucide="menu"></i>';
      if (typeof lucide !== "undefined") lucide.createIcons();
    });
  });
}

/* ---------------------------------------------------------
   4. BOUTON RETOUR EN HAUT
   --------------------------------------------------------- */
const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------------------------------------------------
   5. PRÉ-SÉLECTION DU PACK DEPUIS L'URL
   --------------------------------------------------------- */
// La page contact n'a plus de formulaire, mais le paramètre
// ?pack=business est conservé dans l'URL pour information.
// Vous pouvez l'utiliser plus tard si vous ajoutez un formulaire.

/* ---------------------------------------------------------
   6. NAVIGATION ACTIVE DANS LA BARRE MOBILE
   --------------------------------------------------------- */
function setActiveBottomNav() {
  const currentPath = window.location.pathname;
  const bottomLinks = document.querySelectorAll(".bottom-nav a");

  bottomLinks.forEach(function (link) {
    const linkPath = link.getAttribute("href");
    if (currentPath.includes(linkPath.replace("../", ""))) {
      link.classList.add("active");
    }
  });
}
setActiveBottomNav();
