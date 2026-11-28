# Contrat de qualité

Normes : ISO/IEC 25010:2023 et ISO/IEC 5055:2021. Toute modification d'un seuil passe par une PR dont le message de commit justifie le changement.

## Sécurité (responsable : Ikram)

Pourquoi : l'API gère des comptes, des jetons JWT et des fichiers envoyés par les utilisateurs. À l'état zéro, la sécurité est la caractéristique la plus faible (note E sur SonarQube Cloud, 2 vulnérabilités critiques dans les dépendances).

| Sous-caractéristique | Métrique | Outil | Valeur v0 | Seuil | Vérifié automatiquement par |
|---|---|---|---|---|---|
| Confidentialité | Secrets dans l'historique Git | Gitleaks | à mesurer | 0 | Job Gitleaks (bloquant) |
| Intégrité | Vulnérabilités critiques des dépendances | npm audit | 2 | 0 | Job npm audit (bloquant) |
| Intégrité | Vulnérabilités hautes des dépendances | npm audit | 9 | 0 | Job npm audit (bloquant) |
| Intégrité | Total des vulnérabilités des dépendances | npm audit | 13 | ≤ 2 (faibles ou moyennes sans correctif) | Rapport npm audit |
| Authenticité | Note de sécurité du code | SonarQube Cloud | E (27 problèmes) | A | Quality Gate (bloquant) |
| Authenticité | Security hotspots revus | SonarQube Cloud | 0 sur 0 | 100 % | Quality Gate (bloquant) |
| Résistance | Contrôles de sécurité automatiques bloquants | GitHub Actions | 0 | ≥ 2 | Revue du pipeline |

Justification :

- 0 critique et 0 haute : les 11 vulnérabilités concernées ont une correction disponible, donc le seuil est atteignable sans réécrire le code.
- ≤ 2 au total : une faille faible ou moyenne sans correctif publié peut rester ; elle est alors documentée.
- Note A : condition du Quality Gate sur le nouveau code ; elle a déjà bloqué une PR le 28/11/2026.
- ≥ 2 contrôles bloquants : minimum exigé par l'énoncé pour le DevSecOps.
