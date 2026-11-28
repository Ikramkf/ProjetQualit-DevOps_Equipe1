# Guide de contribution

Bienvenue dans l'équipe ! Ce guide contient tout ce qu'il faut savoir avant votre premier commit.
Lecture estimée : 10 minutes.

## Sommaire

1. [Les règles d'or du projet](#1-les-règles-dor-du-projet)
2. [Premier démarrage](#2-premier-démarrage)
3. [Workflow Git](#3-workflow-git)
4. [Convention des messages de commit](#4-convention-des-messages-de-commit)
5. [Pull requests et revue de code](#5-pull-requests-et-revue-de-code)
6. [Conventions de code](#6-conventions-de-code)
7. [Secrets et sécurité](#7-secrets-et-sécurité)
8. [Aide-mémoire des commandes](#9-aide-mémoire-des-commandes)

---

## 1. Les règles d'or du projet

Ces règles viennent du sujet du projet. Les enfreindre coûte des points **dans les deux modules**.

1. **Aucune fonctionnalité métier nouvelle.** On refactore, on teste, on corrige des défauts et on
   outille. On n'ajoute pas d'endpoint ni de module métier.
2. **Ne jamais modifier le tag `v0-baseline`.** C'est la référence de toutes les mesures « avant ».
   Toutes les mesures de la phase *Measure* sont faites sur ce commit, avant toute correction.
3. **Aucun secret dans Git, jamais.** Un secret commité reste dans l'historique même si on le supprime
   ensuite (voir [section 7](#7-secrets-et-sécurité)).
4. **Chaque changement est relié au plan d'action.** Une branche correspond à une ligne du plan d'action
   (phase *Analyze*), qui correspond à un défaut mesuré.
5. **Commiter régulièrement, en son nom.** L'historique Git sert à la note individuelle : un membre absent
   de l'historique est considéré comme n'ayant pas participé. Évitez les 30 commits la veille du rendu.
6. **Chacun doit pouvoir expliquer tout le dépôt**, pas seulement sa partie.

## 2. Premier démarrage

```bash
# Configurer son identité Git (une seule fois par machine) — utilisez le même e-mail que sur GitHub
git config --global user.name "Prénom Nom"
git config --global user.email "votre-email@exemple.com"

# Cloner et se placer sur develop
git clone https://github.com/<organisation>/<nom-du-depot>.git
cd <nom-du-depot>
git checkout develop

# Installer les dépendances
npm ci

# Créer le fichier .env (voir section 5 du README), puis démarrer
npm start
```

Vérifiez que http://localhost:3000/api-docs s'affiche. Sinon, consultez la section *Prérequis* du
[README](README.md).

## 3. Workflow Git

### Les branches

```
main      ← stable, référence de production. Protégée : aucun push direct.
  ↑ PR (pipeline vert obligatoire)
develop   ← intégration. Toutes les branches de travail partent d'ici et y reviennent.
  ↑ PR (relue par un autre membre)
feature/* | refactor/* | test/* | ci/* | docs/* | fix/*   ← une branche par action du plan
```

| Préfixe | Usage | Exemple |
|---|---|---|
| `refactor/` | Refactoring guidé par une métrique | `refactor/decoupage-task-service` |
| `test/` | Ajout de tests | `test/unitaires-sprint-service` |
| `ci/` | Pipeline, Quality Gate | `ci/pipeline-build-test` |
| `fix/` | Correction d'un défaut | `fix/url-rapport-en-dur` |
| `docs/` | Documentation, rapport, mesures | `docs/contrat-qualite` |
| `chore/` | Outillage, dépendances, configuration | `chore/mise-a-jour-dependances` |
| `feature/` | Uniquement pour de l'outillage (pas de fonctionnalité métier) | `feature/endpoint-health` |

### Nommage des branches : `type/prénom/sujet`

- **type** : `chore`, `ci`, `test`, `refactor`, `fix` ou `docs`
- **prénom** : `ikram`, `maali`, `jihen` ou `fourat`
- **sujet** : ce que fait la branche, en 2 à 4 mots séparés par des tirets

Exemples : `ci/maali/pipeline`, `test/jihen/task-service`, `chore/fourat/dockerfile`, `fix/ikram/cookie-secure`.

Tout en minuscules, sans accent ni espace. Une branche par tâche, toujours créée depuis `develop`.

### Le cycle de travail

```bash
# 1. Partir d'un develop à jour
git checkout develop
git pull origin develop

# 2. Créer sa branche
git checkout -b refactor/decoupage-task-service

# 3. Travailler, commiter souvent (petits commits cohérents)
git add src/services/task.service.ts
git commit -m "refactor(tasks): extraire la logique de calcul de progression"

# 4. Avant de pousser : se remettre à jour avec develop
git fetch origin
git rebase origin/develop        # ou : git merge origin/develop

# 5. Pousser et ouvrir une pull request vers develop sur GitHub
git push -u origin refactor/decoupage-task-service
```

Après la fusion, supprimez la branche (bouton « Delete branch » sur GitHub, puis `git branch -d <nom>`).

## 4. Convention des messages de commit

Format ([Conventional Commits](https://www.conventionalcommits.org/fr/)) :

```
<type>(<portée optionnelle>): <description courte, à l'impératif, en minuscules>

<corps optionnel : pourquoi ce changement, quel défaut du plan d'action il traite>
```

| Type | Quand l'utiliser |
|---|---|
| `feat:` | Nouvel outillage (pas de fonctionnalité métier !) |
| `fix:` | Correction d'un défaut |
| `refactor:` | Restructuration du code sans changer son comportement |
| `test:` | Ajout ou modification de tests |
| `ci:` | Pipeline CI/CD, Quality Gate |
| `docs:` | Documentation, rapport, mesures |
| `chore:` | Dépendances, configuration, tâches diverses |

Exemples :

```
refactor(dashboard): découper getDashboardStats en fonctions de moins de 30 lignes
test(sprint): ajouter les tests unitaires de calcul de vélocité
fix(report): lire l'URL de base depuis la configuration au lieu de localhost
docs: compléter le README
```

> Toute modification d'un **seuil de qualité** doit être justifiée dans le message de commit.

## 5. Pull requests et revue de code

La revue de code est une **pratique qualité évaluée** : il faut au moins 4 PR fusionnées vers `develop`,
chacune relue et commentée par un autre membre.

**Pour l'auteur de la PR :**
- La PR cible `develop` (seule exception : la PR de livraison `develop → main`).
- Titre au format de commit, par exemple `refactor(tasks): découper task.service.ts`.
- Description :
  ```markdown
  ## Action du plan
  Ligne n° X du plan d'action — défaut : <...>, métrique témoin : <...> = <valeur v0>

  ## Changements
  - ...

  ## Comment vérifier
  - ...

  ## Effet attendu sur la métrique
  <valeur v0> → <valeur visée>
  ```
- Le pipeline doit être **vert** avant de demander une relecture (dès que le pipeline existe).
- Une PR = un sujet. Gardez-la petite (idéalement moins de 400 lignes modifiées).

**Pour le relecteur :**
- Laissez au moins un commentaire constructif, sur le fond, pas juste « LGTM ».
- Vérifiez :
  - le comportement est inchangé (aucune fonctionnalité ajoutée) ;
  - les tests vérifient vraiment quelque chose (pas de `expect(1 + 1).toBe(2)`) ;
  - aucun secret, mot de passe ou URL d'environnement en dur ;
  - les conventions de nommage et de commit sont respectées.
- Approuvez (« Approve ») seulement quand tout est bon. L'auteur fusionne ensuite.

**Fusion vers `main`** : uniquement par PR depuis `develop`, avec le pipeline vert.

## 6. Conventions de code

### Organisation de `src/`

| Dossier | Rôle | Nom de fichier |
|---|---|---|
| `routers/` | Définition des routes Express | `[nom].routes.ts` |
| `controllers/` | Gestion des requêtes et réponses | `[nom].controller.ts` |
| `services/` | Logique métier, accès aux données | `[nom].service.ts` |
| `models/` | Modèles Mongoose | `[nom].ts` |
| `schemas/` | Schémas de validation Zod | `[nom].schema.ts` |
| `middlewares/` | Auth, rôles, validation, upload | `[nom].middleware.ts` |
| `swagger/modules/` | Documentation OpenAPI | `[nom].swagger.ts` |
| `util/` | Erreurs, constantes, helpers | — |

Un contrôleur reste fin : la logique va dans le service.

### Erreurs

- Toute erreur métier est levée avec la classe `HttpError` (`src/util/httpError.ts`).
- Chaque erreur a un code et un message, définis dans `src/util/errorsContants.ts`.
- Le middleware d'erreur de `app.ts` formate la réponse.

### Format des réponses

```json
{ "data": ... }
```

En cas d'erreur :

```json
{ "error": { "id": "...", "code": "...", "message": "..." } }
```

### Style

- Le formatage est fait par **Prettier** (`.prettierrc` : pas de point-virgule, guillemets doubles,
  indentation de 2 espaces, virgules finales).
- Lancez-le avant de commiter : `npx prettier --write src/`
- Ne reformatez pas des fichiers que vous ne modifiez pas : cela pollue la PR et brouille les mesures.

## 7. Secrets et sécurité

- Le fichier `.env` est **local** et ignoré par Git. On ne le partage jamais sur GitHub, ni sur Discord,
  ni par capture d'écran.
- Toute nouvelle variable d'environnement doit être déclarée et validée dans `src/config/env.ts`, et
  documentée dans la section 5 du README.
- Avant chaque commit, vérifiez ce que vous ajoutez : `git status` puis `git diff --staged`.
- **Si un secret a été commité par erreur** : prévenez immédiatement le chef de projet et **changez
  le secret** (nouveau `JWT_SECRET`, nouveau mot de passe de base). Supprimer le fichier dans un commit
  suivant ne suffit pas, le secret reste dans l'historique.
- Quand des contrôles de sécurité automatiques bloquent votre PR, corrigez le problème : ne les
  désactivez pas.


## 8. Aide-mémoire des commandes

```bash
git status                          # que se passe-t-il ?
git diff --staged                   # que vais-je commiter ?
git log --oneline --graph --all     # visualiser l'historique
git checkout develop && git pull    # se remettre à jour
git checkout -b test/ma-branche     # nouvelle branche
git push -u origin test/ma-branche  # première publication de la branche
git stash / git stash pop           # mettre de côté des modifications en cours
git checkout v0-baseline            # revenir à l'état zéro, en lecture seule, pour rejouer une mesure
git checkout develop                # puis revenir
```
