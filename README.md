# API Gestion PFE — Projet DevOps & Qualité du Logiciel

> **Projet de fin de module DevOps & IaC × Qualité du Logiciel — ISAMM 3INLOG, 2026-2027**
>
> Ce dépôt contient l'application **backend « API Gestion PFE »** que l'équipe a retenue pour le projet.
> La version importée ici est **la référence officielle du projet** : elle est figée par le tag
> **`v0-baseline`** et toutes les mesures de l'état zéro (phase *Measure*) portent sur ce commit précis.
>
> ⚠️ Règle du projet : **aucune fonctionnalité métier nouvelle**. On industrialise, on mesure, on corrige,
> mais le périmètre fonctionnel reste identique à celui de `v0-baseline`.

---

## 1. Présentation de l'application

API REST de suivi des projets de fin d'études (PFE) : un étudiant, son encadrant universitaire et son
encadrant entreprise suivent ensemble le projet, ses sprints, user stories, tâches, réunions, rapports
et validations.

| Module | Préfixe d'URL | Description |
|---|---|---|
| Authentification | `/api/auth` | Inscription, connexion JWT, refresh token |
| Projets | `/api/projects` | Projets PFE |
| Sprints | `/api/sprints` | Sprints d'un projet |
| User stories | `/api/user-stories` | Backlog |
| Tâches | `/api/tasks` | Tâches et workflow |
| Historique des tâches | `/api/task-history` | Traçabilité des changements |
| Réunions | `/api/meetings` | Réunions d'encadrement |
| Rapports | `/api/reports` | Dépôt de versions du rapport (upload de fichiers) |
| Rapports HTML | `/api/html-reports` | Rapports rédigés en HTML |
| Validations | `/api/validation` | Validations par les encadrants |
| Tableau de bord | `/api/dashboard` | Indicateurs agrégés |

Toutes les routes sauf `/api/auth` et `/api-docs` exigent un jeton JWT.

**Origine** : projet réalisé en 2ING (dépôt d'origine `2ING-PROJECT/backend`, nov. 2025 → mars 2026).

## 2. Technologies

| Rôle | Technologie |
|---|---|
| Langage | TypeScript 5.9 |
| Runtime | Node.js (≥ 20 recommandé) |
| Framework web | Express 5 |
| Base de données | MongoDB, via Mongoose 8 |
| Validation | Zod 4 |
| Authentification | JWT (`jsonwebtoken`), mots de passe hachés avec `bcrypt` |
| Upload de fichiers | Multer (dossier `uploads/`) |
| Documentation API | Swagger (`swagger-jsdoc`, `swagger-ui-express`) |
| Outil de build | npm + `tsc` |
| Formatage | Prettier |

**Taille (v0-baseline)** : 78 fichiers TypeScript, environ 6 100 lignes dans `src/`.

## 3. Prérequis

- [Node.js](https://nodejs.org/) 20 ou plus récent, avec npm
- [Git](https://git-scm.com/)
- MongoDB, au choix :
  - installé localement ([MongoDB Community](https://www.mongodb.com/try/download/community)), ou
  - via Docker : `docker run -d --name mongo-pfe -p 27017:27017 mongo:7`

## 4. Lancement en local

```bash
# 1. Cloner le dépôt
git clone https://github.com/<organisation>/<nom-du-depot>.git
cd <nom-du-depot>

# 2. Installer les dépendances EXACTES du package-lock.json
npm ci

# 3. Créer un fichier .env à la racine du projet (voir section 5)

# 4. (optionnel) Remplir la base avec des données de démonstration — une seule fois, sur une base vide
npm run seed

# 5. Démarrer le serveur en mode développement (rechargement automatique)
npm start
```

> Utilisez `npm ci` plutôt que `npm install` : il installe exactement les versions du `package-lock.json`.
> Une installation non verrouillée peut tirer une version plus récente de TypeScript qui ne compile pas
> le projet (option `moduleResolution: node` retirée).

Une fois le serveur lancé :

| URL | Contenu |
|---|---|
| http://localhost:3000/api-docs | Documentation Swagger interactive |
| http://localhost:3000/api-docs/json | Spécification OpenAPI au format JSON |
| http://localhost:3000/api-docs/modules | Liste des modules documentés |

**Comptes de démonstration** créés par `npm run seed` (mot de passe commun : `password123`) :

| Rôle | E-mail |
|---|---|
| Étudiant | `john@example.com` |
| Encadrant universitaire | `smith@univ.com` |
| Encadrant entreprise | `johnson@company.com` |

### Compiler pour la production

```bash
npm run build      # compile src/ vers dist/
node dist/server.js
```

## 5. Configuration (variables d'environnement)

Créez un fichier `.env` à la racine du projet avec le contenu suivant, adapté à votre poste :

```
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/gestion-pfe
JWT_SECRET=une-longue-chaine-aleatoire
```

La configuration est validée au démarrage par `src/config/env.ts` (Zod). Si une variable obligatoire
manque, le serveur s'arrête avec un message d'erreur.

| Variable | Obligatoire | Défaut | Description |
|---|---|---|---|
| `PORT` | non | `3000` | Port HTTP de l'API |
| `NODE_ENV` | non | `development` | `development` ou `production` (en production, la pile d'erreur n'est pas renvoyée) |
| `MONGODB_URI` | **oui** | — | URI de connexion MongoDB |
| `JWT_SECRET` | **oui** | — | Secret de signature des jetons JWT |

Pour générer un `JWT_SECRET` :
`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

🔒 **Le fichier `.env` ne doit jamais être commité** : il est déjà exclu par `.gitignore`.

## 6. Scripts npm

| Commande | Effet |
|---|---|
| `npm start` | Lance l'API avec `nodemon` + `ts-node` (rechargement à chaud) |
| `npm run build` | Compile TypeScript vers `dist/` |
| `npm run seed` | Insère les données de démonstration |

## 7. Structure du projet

```
src/
├── app.ts            # configuration Express, routes, gestion d'erreurs
├── server.ts         # connexion MongoDB + démarrage HTTP
├── config/           # lecture/validation des variables d'environnement
├── controllers/      # gestion des requêtes HTTP
├── services/         # logique métier
├── models/           # modèles Mongoose
├── routers/          # définition des routes
├── schemas/          # schémas Zod de validation
├── middlewares/      # auth JWT, rôles, validation, upload
├── swagger/          # documentation OpenAPI par module
├── types/            # types partagés
└── util/             # erreurs, helpers, seed
```

## 8. État DevOps initial (v0-baseline)

| Point | État à `v0-baseline` |
|---|---|
| Gestion de versions | Git/GitHub dans le projet d'origine, branches par fonctionnalité, pas de convention de commit stricte |
| Tests automatisés | Aucun |
| Conteneurisation | Aucune |
| CI/CD | Aucune |
| Supervision | Aucune (pas d'endpoint de santé) |
| Gestion des secrets | `.env` ignoré par Git |
| Documentation | README d'installation + Swagger |

**Limites connues, conservées volontairement dans `v0-baseline`** (elles seront mesurées puis traitées) :
- URL `http://localhost:3000` codée en dur dans `src/controllers/report.controller.ts` ;
- origine CORS `http://localhost:5173` codée en dur dans `src/app.ts` ;
- le script de seed ne vide pas la base : le relancer crée des doublons ;
- fichiers sources en fins de ligne CRLF.

## 9. Démarche du projet (DMAIC)

| Phase | Objectif |
|---|---|
| **Define** | Contrat de qualité ISO/IEC 25010, audit DevOps, questionnaire |
| **Measure** | Mesures de l'état zéro sur `v0-baseline` (ISO 5055, métriques OO, DORA) |
| **Analyze** | Pareto, Ishikawa, points chauds, plan d'action |
| **Improve** | Tests, CI, conteneurisation, CD, IaC, DevSecOps |
| **Control** | Quality Gate bloquant, re-mesure sur `v1-final`, supervision |

Ce README sera complété au fur et à mesure de l'avancement du projet.

## 10. Contribuer

Lisez **[CONTRIBUTING.md](CONTRIBUTING.md)** avant votre premier commit : workflow de branches,
convention de commits, pull requests et règles de sécurité.

## 11. Équipe

| Membre | Rôle |
|---|---|
| Ikram ELFESSI | Cheffe d'equipe'|
| Jihen Baccar | Membre|
| Maali kachroudi | Membre |
| Fourat Khelifi | Membre |