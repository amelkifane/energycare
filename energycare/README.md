# EnergyCare — Version 100% Frontend

Version front-only du projet EnergyCare : **aucun backend, aucun PHP, aucune base
SQL**. Toutes les données (utilisateurs, factures, relevés, réclamations, avis,
notifications, statut de service, positions) sont stockées dans le
**localStorage** du navigateur.

## Lancer le projet

Pas de serveur ni de build nécessaire. Deux options :

1. Ouvrir directement `index.html` dans le navigateur (double-clic).
2. Ou, mieux, servir le dossier avec un petit serveur statique (recommandé pour
   éviter certaines restrictions du navigateur sur `file://`) :
   ```
   npx serve .
   # ou
   python3 -m http.server 8080
   ```

## Comptes de démonstration

| Rôle  | E-mail                | Mot de passe |
|-------|------------------------|--------------|
| Admin | admin@energycare.dz    | admin123     |
| User  | user@energycare.dz     | user123      |

Vous pouvez aussi créer un nouveau compte via "Créer un compte" (rôle `user`
par défaut).

## Structure

```
index.html              → redirige vers login ou dashboard selon la session
login.html / register.html / forgot-password.html
user/                    → espace utilisateur (bills, complaints, feedback,
                            meter-reading, notifications, parametre,
                            service-status, index)
admin/                   → espace admin (mêmes thèmes + notification,
                            place-user)
assets/css/style.css     → design system original, conservé tel quel
assets/js/db.js          → "base de données" localStorage + données de seed
assets/js/auth.js        → login/register/logout/session + garde de page
assets/js/i18n.js        → dictionnaire AR/FR + gestion RTL/LTR
assets/js/app.js         → header/sidebar/footer injectés en JS + langue
```

## Comment fonctionne le stockage

Une seule clé localStorage `energycare_db_v1` contient un objet JSON avec les
tables `users`, `readings`, `bills`, `complaints`, `feedback`,
`notifications`, `userStates`, `locations`. `EC.db.load()` /
`EC.db.save(data)` lisent/écrivent cet objet ; `EC.db.nextId(data, table)`
gère l'auto-incrément.

La session courante (utilisateur connecté) est dans une clé séparée
`energycare_session_v1`, et la langue choisie dans `energycare_lang_v1` —
ainsi changer de langue ne déconnecte pas l'utilisateur et inversement.

Pour repartir de zéro : bouton **"Réinitialiser les données de démo"** dans
Paramètres du compte, ou dans la console :
```js
localStorage.clear();
```

## Ce qui a changé par rapport à la version PHP/MySQL

- Les requêtes SQL sont remplacées par des `Array.filter/find/sort` sur les
  tables en mémoire.
- L'OTP par e-mail (PHPMailer) est supprimé : l'inscription est immédiate, et
  "mot de passe oublié" permet de redéfinir directement le mot de passe (pas
  d'envoi d'e-mail possible sans backend).
- La géolocalisation (Leaflet + `navigator.geolocation`) est conservée
  telle quelle car elle était déjà 100% côté client — seule la sauvegarde de
  la position passe par le localStorage au lieu d'un `fetch` vers un script
  PHP.
- Le sélecteur de langue (AR/RTL ↔ FR/LTR) est un ajout : bouton "AR / FR" en
  haut de chaque page.
- Les mots de passe sont stockés en clair dans localStorage — c'est un
  choix assumé pour une démo 100% frontend sans backend ; **à ne jamais
  faire dans une vraie application**.

## Pour aller plus loin

Le code est en JavaScript "vanilla" (pas de framework) pour rester simple à
lire et à étendre. Chaque page suit le même schéma :
`EC.auth.requireAuth(role, "../")` → `EC.ui.renderHeader()` /
`renderFooter()` → `EC.i18n.init()` → logique spécifique à la page qui lit
et écrit dans `EC.db`.
