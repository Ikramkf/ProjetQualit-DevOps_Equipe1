\# Métriques orientées objet v0 (Maintenabilité)



\## Méthode

\- Commit analysé : `7f9bdf0bfc540e5d1555a9a57967c50b27e26834` (branche main, état v0).

\- Date : 28/11/2026. Aucun fichier de `src/` modifié.

\- Complexité par fonction : Lizard 1.26.1.

&#x20; Commande : `python -m lizard src -l typescript`

&#x20; (sorties : `lizard.txt`, `lizard.html`, `lizard.csv`, `lizard-alertes.txt`).

&#x20; Seuil d'alerte : CCN > 15 ; fonctions à surveiller : CCN > 10.

\- Couplage entre modules : dependency-cruiser 18.9.0 avec TypeScript 5.

&#x20; Commande : `depcruise --no-config --ts-config tsconfig.json --include-only "^src" --metrics --output-type metrics src`

&#x20; (sorties : `depcruise-metrics.txt`, `depcruise.json`, `depcruise.mmd`).



\## Résultats Lizard



| Mesure | Valeur | Interprétation |

|---|---|---|

| Lignes de code | 8 497 | Identique à SonarCloud : les deux outils concordent. |

| Fonctions | 232 | Idem. |

| Complexité moyenne (CCN) | 2,7 | Très basse : la plupart des fonctions sont simples. |

| Taille moyenne d'une fonction | 16,6 lignes | Fonctions courtes en général. |

| Fonctions avec CCN > 15 | 2 sur 232 | Seuls points chauds de complexité. |



Fonctions critiques :



| Fonction | Fichier | CCN | Lignes |

|---|---|---|---|

| updateSprint | controllers/sprint.controller.ts | 26 | 82 |

| updateProject | controllers/project.controller.ts | 16 | 64 |



Fonctions à surveiller (CCN de 11 à 14) : buildGlobalReportData (14, 112 lignes,

8 paramètres), getProjectById (13), createSprint (13), scheduleMeeting (11).



Fonctions les plus longues : getProjectDetails (168 lignes), getTimelineData (138),

buildGlobalReportData (112), toutes dans `dashboard.service.ts` ou `htmlReport.service.ts`.



\## Constat par fichier

\- `dashboard.service.ts` : 678 lignes, CCN moyen 1,1. Le défaut est la longueur de quelques

&#x20; fonctions linéaires, pas la complexité. Piste : découper en fonctions d'aide.

\- `htmlReport.service.ts` : 601 lignes, 46 fonctions, une fonction de 112 lignes à

&#x20; 8 paramètres. Défaut de taille et de nombre de paramètres.

\- `project.controller.ts` : CCN moyen 9,0 (le plus élevé). `sprint.controller.ts` :

&#x20; updateSprint à 26. Défaut de complexité. Piste : extraire la validation et les cas particuliers.



\## Résultats dependency-cruiser



| Module | Ca | Ce | I | Interprétation |

|---|---|---|---|---|

| app.ts | 1 | 26 | 96 % | Point d'entrée qui branche les routeurs : couplage attendu. |

| htmlReport.service.ts | 1 | 11 | 92 % | Service le plus dépendant : point de couplage. |

| meeting.service.ts | 1 | 8 | 89 % | Couplage notable. |

| dashboard.service.ts | 1 | 8 | 89 % | Couplage notable. |

| task.service.ts | 3 | 8 | 73 % | Module le plus utilisé parmi ceux listés. |



Légende : Ca = modules qui dépendent de lui, Ce = modules dont il dépend,

I = instabilité = Ce / (Ca + Ce).



Dépendances circulaires : 1 cycle détecté (2 occurrences dans `depcruise.json`, une par sens) :

`src/services/task.service.ts` ↔ `src/services/taskHistory.service.ts`.

Les deux services s'importent mutuellement, ce qui nuit à la modifiabilité et à la testabilité.

Piste : extraire le code commun dans un module tiers pour casser le cycle.



\## Conclusion

La complexité moyenne est basse (2,7), mais elle masque quelques points chauds précis :

`updateSprint` et `updateProject` (complexité), `dashboard.service.ts` et

`htmlReport.service.ts` (longueur et couplage). Un cycle de dépendance

(`task.service` ↔ `taskHistory.service`) s'ajoute aux cibles de refactoring.

Ces éléments seront priorisés avec le diagramme de Pareto (tâche 33) puis traités

lors du refactoring (tâche 53).

