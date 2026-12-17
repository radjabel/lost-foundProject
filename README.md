# 🔍 Lost & Found — Université Tlemcen

Plateforme web de gestion des objets perdus et trouvés du campus.

---

## 📋 Stack technique

| Couche     | Technologie          |
|------------|----------------------|
| Backend    | Node.js + Express    |
| Base de données | SQLite (sqlite3)     |
| Auth       | JWT + cookies        |
| Upload     | Multer               |
| Frontend   | HTML / CSS / JS pur  |

---

## 🚀 Installation et lancement

### 1. Prérequis
- [Node.js](https://nodejs.org/) version 16 ou supérieure

### 2. Installer les dépendances
```bash
cd lost-and-found
npm install
```

### 3. Lancer le serveur
```bash
npm start
```

### 4. Ouvrir dans le navigateur
```
http://localhost:3000
```

---

## 👤 Comptes de test (créés automatiquement)

| Rôle      | Email                        | Mot de passe |
|-----------|------------------------------|--------------|
| Admin     | admin@univ-tlemcen.dz        | Admin123!    |
| Étudiant  | demo@univ-tlemcen.dz         | Demo123!     |

---

## 📁 Structure du projet

```
lost-and-found/
├── server.js              ← Serveur Express (point d'entrée)
├── database.js            ← Init SQLite + données de démo
├── package.json
├── lost_found.db          ← Base de données (créée au 1er lancement)
├── middleware/
│   └── auth.js            ← Vérification JWT
├── routes/
│   ├── auth.js            ← Login / Register / Logout / Profil
│   ├── annonces.js        ← CRUD annonces + validation admin
│   ├── messages.js        ← Conversations et messages
│   └── notifications.js   ← Notifications
├── uploads/               ← Images uploadées par les utilisateurs
└── public/                ← Pages HTML (frontend)
    ├── api.js             ← Helper JS partagé (appels API)
    ├── signup.html        ← Connexion / Inscription
    ├── accueil.html       ← Page principale (liste annonces)
    ├── detail_accueil.html← Détail d'une annonce + contact
    ├── ajouter_annonce.html← Publier une annonce
    ├── mes_annonces.html  ← Tableau de bord utilisateur
    ├── modifier_annonce.html← Modifier une annonce
    ├── profil.html        ← Profil utilisateur
    ├── conversations.html ← Liste des conversations
    ├── message.html       ← Chat avec un utilisateur
    ├── notifications.html ← Page notifications
    └── admin.html         ← Espace administrateur
```

---

## 🔌 API Endpoints

### Auth
| Méthode | Route              | Description              |
|---------|--------------------|--------------------------|
| POST    | /api/auth/register | Créer un compte          |
| POST    | /api/auth/login    | Se connecter             |
| POST    | /api/auth/logout   | Se déconnecter           |
| GET     | /api/auth/me       | Utilisateur connecté     |
| PUT     | /api/auth/me       | Modifier son profil      |

### Annonces
| Méthode | Route                        | Description                  |
|---------|------------------------------|------------------------------|
| GET     | /api/annonces                | Liste publique (approuvées)  |
| GET     | /api/annonces/admin          | Toutes (admin uniquement)    |
| GET     | /api/annonces/mes            | Mes annonces                 |
| GET     | /api/annonces/stats          | Stats (admin)                |
| GET     | /api/annonces/:id            | Détail d'une annonce         |
| POST    | /api/annonces                | Créer une annonce            |
| PUT     | /api/annonces/:id            | Modifier une annonce         |
| PATCH   | /api/annonces/:id/statut     | Valider/Rejeter (admin)      |
| DELETE  | /api/annonces/:id            | Supprimer une annonce        |

### Messages
| Méthode | Route                          | Description              |
|---------|--------------------------------|--------------------------|
| GET     | /api/messages/conversations    | Liste des conversations  |
| GET     | /api/messages/:userId          | Messages avec un user    |
| POST    | /api/messages                  | Envoyer un message       |

### Notifications
| Méthode | Route                          | Description              |
|---------|--------------------------------|--------------------------|
| GET     | /api/notifications             | Mes notifications        |
| GET     | /api/notifications/count       | Nombre non lues          |
| PATCH   | /api/notifications/:id/lu      | Marquer lue              |
| PATCH   | /api/notifications/lire-tout   | Tout marquer lu          |
| DELETE  | /api/notifications/:id         | Supprimer                |

---

## 🔒 Flux d'authentification

1. L'utilisateur s'inscrit ou se connecte → le serveur génère un **JWT** (7 jours)
2. Le token est stocké dans un **cookie HttpOnly** sécurisé
3. Chaque requête API vérifie le cookie automatiquement
4. Si le token expire → redirection vers `/signup.html`

---

## 📸 Flux de publication d'une annonce

1. L'étudiant remplit le formulaire et soumet → statut **"en_attente"**
2. L'admin reçoit une notification et peut **valider** ou **rejeter**
3. Si validée → annonce visible sur la page d'accueil
4. L'auteur reçoit une notification du résultat

---

## 🧑‍💻 Développé par

Projet universitaire — Faculté des Sciences, Université Abou Bakr Belkaid, Tlemcen
