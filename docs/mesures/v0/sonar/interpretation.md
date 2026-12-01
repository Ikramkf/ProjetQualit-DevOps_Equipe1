# Mesures SonarCloud v0 (ISO 5055)

## Méthode

- **Outil** : SonarCloud, analyse automatique (Automatic Analysis), configuration par défaut.
- **Famille de métriques** : ISO 5055 (fiabilité, sécurité, maintenabilité). La taille est une donnée de contexte.
- **Branche analysée** : `main` (état v0).
- **Commit analysé** : `7f9bdf0bfc540e5d1555a9a57967c50b27e26834` (« docs: README, guide de contribution »). Il ne diffère du commit d'import `0f4f6c5` que par la documentation (README, CONTRIBUTING).
- **Tag** : `v0-baseline`
- **Périmètre** : backend TypeScript seul (`src/`), état antérieur à la restructuration en `backend/` + `frontend/`.
- **Date de l'analyse** : 28/11/2026.
- **Clé du projet** : `maaliKachroudi24_ProjetQualit-DevOps_Equipe1`.
- **Lecture** : menu Measures de SonarCloud. Exports bruts : `mesures-v0.json`, `problemes-securite-v0.json`.

## Résultats

| Indicateur                | Valeur v0                                                                    | Où la lire                 | Capture      | Interprétation                                                                                                                                     |
| ------------------------- | ---------------------------------------------------------------------------- | -------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Taille                    | 8 497 lignes de code, 9 427 au total, 78 fichiers, 232 fonctions, 20 classes | Measures → Size            | sonar-06.png | Projet de taille moyenne, éligible à l'étude. Seulement 0,7 % de commentaires : code peu documenté.                                                |
| Bugs (Fiabilité)          | 2 issues, note C, 5 min de correction                                        | Measures → Reliability     | sonar-01.png | Peu de bugs détectés, correction rapide. Un défaut isolé suffit à donner la note C.                                                                |
| Vulnérabilités (Sécurité) | 27 issues, note E, 1 j 4 h de correction                                     | Measures → Security        | sonar-11.png | Défaut dominant : alimente la caractéristique Sécurité du modèle ISO 25010 et le plan d'action.                                                    |
| Security Hotspots         | 0                                                                            | Security Hotspots          | sonar-03.png | Rien à revoir manuellement.                                                                                                                        |
| Code smells               | 1, note A                                                                    | Measures → Maintainability | sonar-02.png | Très peu de défauts détectés par les règles standard.                                                                                              |
| Dette technique           | 5 min, ratio 0,0 %                                                           | Measures → Maintainability | sonar-02.png | Dette quasi nulle selon les règles par défaut de Sonar. À nuancer.                                                                                 |
| Complexité cyclomatique   | 574                                                                          | Measures → Complexity      | sonar-05.png | Environ 2,5 par fonction en moyenne : globalement basse.                                                                                           |
| Complexité cognitive      | 432                                                                          | Measures → Complexity      | sonar-05.png | Valeur modérée au total. La moyenne cache les fonctions très complexes, d'où l'analyse Lizard.                                                     |
| Duplication               | 16,1 % (1 515 lignes), 91 blocs, 17 fichiers                                 | Measures → Duplications    | sonar-07.png | Valeur élevée : principal défaut de maintenabilité détecté. Une correction doit être répétée à plusieurs endroits, ce qui nuit à la modifiabilité. |

## Conclusion

La note A en Maintenabilité est trompeuse : Sonar ne signale presque aucun code smell, mais 16,1 % du code est dupliqué et la complexité n'est visible qu'à l'échelle des fonctions. Les points chauds seront identifiés avec Lizard et dependency-cruiser, puis priorisés par le diagramme de Pareto en phase Analyze.

## Remarque

La taille annoncée dans la fiche de cadrage (environ 6 100 lignes) diffère de celle mesurée par Sonar (8 497 lignes de code). La valeur de référence est celle de Sonar, mesurée sur le commit analysé. La fiche est à corriger ou à justifier.


- **Tag** : `v0-baseline`, qui pointe sur `0f4f6c5` (import initial). Le commit analysé `7f9bdf0` n'en diffère que par `README.md` et `CONTRIBUTING.md` (vérifié avec `git diff --stat 0f4f6c5 7f9bdf0`).