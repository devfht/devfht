/* ============================================================
   contenu.js — LE CONTENU DU SITE
   ------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer le site.
   Utilise le backoffice (admin.html) pour l'éditer sans code,
   puis remplace ce fichier en ligne par celui que tu télécharges.
   ============================================================ */
window.SITE_CONTENT = {
  "brand": "Fht",

  "hero": {
    "path": "game.ReplicatedStorage.Fht",
    "titleTop": "Développeur",
    "titleAccent": "Roblox.",
    "role": "Full-stack programmer & builder — solo, la plupart du temps.",
    "bio": "Je code des systèmes, dessine des interfaces et livre des expériences complètes sur Roblox. Du concept au déploiement, avec du code propre et scalable.",
    "ctaPrimary": "Demander un devis",
    "ctaSecondary": "Voir les jeux"
  },

  "social": {
    "discord": "https://discord.com/users/",
    "roblox": "https://www.roblox.com/users/0/profile",
    "x": "https://twitter.com/"
  },

  "stats": [
    { "name": "Visits",       "value": 300, "suffix": "M+", "type": "number" },
    { "name": "GamesShipped", "value": 15,  "suffix": "+",  "type": "number" },
    { "name": "Members",      "value": 2,   "suffix": "M+", "type": "number" },
    { "name": "Concurrent",   "value": 15,  "suffix": "K",  "type": "number" }
  ],

  "games": [
    { "name": "Project A", "icon": "model",  "role": "Full-Stack Dev",      "desc": "Système de combat, inventaire et UI complète.", "visits": "45M",  "image": "" },
    { "name": "Project B", "icon": "script", "role": "UI Designer & Dev",   "desc": "Refonte de l'interface et systèmes backend.",   "visits": "80M",  "image": "" },
    { "name": "Project C", "icon": "model",  "role": "Core Programmer",     "desc": "Progression, économie et matchmaking.",         "visits": "120M", "image": "" },
    { "name": "Project D", "icon": "script", "role": "Gameplay Programmer", "desc": "Mouvement custom et systèmes réseau.",          "visits": "35M",  "image": "" },
    { "name": "Project E", "icon": "folder", "role": "Solo Developer",      "desc": "Du concept au déploiement, jeu complet.",       "visits": "20M",  "image": "" },
    { "name": "Project F", "icon": "script", "role": "UI / UX",             "desc": "Design system, composants réutilisables.",      "visits": "10M",  "image": "" }
  ],

  "clips": [
    { "title": "Système de combat",    "tags": ["UI", "Gameplay"], "images": ["https://placehold.co/1200x520/1b1e25/5aa0f2?text=Combat+01", "https://placehold.co/1200x520/1b1e25/5aa0f2?text=Combat+02", "https://placehold.co/1200x520/1b1e25/5aa0f2?text=Combat+03"] },
    { "title": "Interface inventaire", "tags": ["UI"],             "images": ["https://placehold.co/900x520/1b1e25/5aa0f2?text=Inventaire+01", "https://placehold.co/900x520/1b1e25/5aa0f2?text=Inventaire+02"] },
    { "title": "Menu principal",       "tags": ["UI", "Animation"],"images": ["https://placehold.co/900x520/1b1e25/5aa0f2?text=Menu+01", "https://placehold.co/900x520/1b1e25/5aa0f2?text=Menu+02", "https://placehold.co/900x520/1b1e25/5aa0f2?text=Menu+03"] },
    { "title": "Level design",         "tags": ["Build"],          "images": ["https://placehold.co/900x520/1b1e25/5aa0f2?text=Map+01"] },
    { "title": "Système d'économie",   "tags": ["Backend", "UI"],  "images": ["https://placehold.co/900x520/1b1e25/5aa0f2?text=Economie+01", "https://placehold.co/900x520/1b1e25/5aa0f2?text=Economie+02"] }
  ],

  "commissions": {
    "heading": "Comment ça marche",
    "paragraphs": [
      "Chaque commission est unique. Je prends en charge le système, l'interface, ou le jeu entier selon tes besoins.",
      "Je conserve les visites générées par le jeu et je reste libre de montrer les assets créés dans mon portfolio."
    ],
    "terms": [
      "Paiement avant livraison (split possible selon accord)",
      "Délais fixés à l'avance selon la complexité",
      "Support inclus après livraison",
      "Code propre, commenté et scalable",
      "UI responsive et optimisée"
    ],
    "formspreeId": "YOUR_FORM_ID"
  },

  "footer": {
    "online": true,
    "status": "En ligne — dispo pour commissions"
  }
};
