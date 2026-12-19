# ZAP1 Protocole d’attestation

ZAP1 permet à une application de prouver qu’un événement a eu lieu, comme un déploiement, un paiement ou un transfert, sans en publier les détails. Les événements sont hachés dans un arbre de Merkle, et seule la racine de l’arbre est inscrite sur Zcash, dans un mémo protégé. Toute personne disposant d’une preuve peut la vérifier par rapport à la chaîne. Les données des événements restent privées.

> **Statut :** ZAP1 est un projet tiers open source, et non une norme Zcash acceptée. Son brouillon ZIP, [PR #1243](https://github.com/zcash/zips/pull/1243), était toujours en cours d’examen en novembre 2026.

## Fonctionnement

1. **Enregistrer les types d’événements.** Un opérateur définit les événements qui l’intéressent (déploiements, paiements, transferts) et les envoie à sa propre instance ZAP1.
2. **Hacher chaque événement.** Chaque événement devient une feuille, hachée avec BLAKE2b-256 à séparation de domaine, et les feuilles sont ajoutées à un arbre de Merkle.
3. **Ancrer la racine.** Lorsqu’un seuil est atteint, la racine est encodée dans un mémo `ZAP1:09` et envoyée dans une transaction Orchard protégée.
4. **Vérifier.** Toute personne disposant du hachage d’une feuille peut suivre le chemin de la feuille à la racine, puis à l’ancrage on-chain, sans faire confiance à l’opérateur.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Chaque opérateur exécute sa propre instance, avec ses propres clés, son arbre et ses ancrages. Rien n’est partagé entre les opérateurs.

## Propriétés clés

- **Indépendant de l’application :** tout opérateur Zcash peut définir ses propres types d’événements et chaînes de personnalisation.
- **Respectueux de la confidentialité :** les charges utiles des événements sont d’abord hachées, de sorte que seuls les hachages atteignent la chaîne.
- **Vérifiable de manière indépendante :** la vérification d’une preuve nécessite le dossier de preuve et l’accès à la chaîne, et rien d’autre de la part de l’opérateur.
- **En route vers ZIP 302 :** le mémo `ZAP1:09` actuel est un format transitoire. L’objectif déclaré est d’enregistrer l’attestation comme type de charge utile [ZIP 302](https://zips.z.cash/zip-0302) une fois que cette ZIP sera définitive.

## Éléments existants

| Élément | Détails |
|---|---|
| Implémentation de référence | Rust, sous licence MIT |
| SDK de vérification | crate Rust sur crates.io, avec une version WASM |
| SDK JavaScript | Publié sur npm |
| Décodeur de mémo | Identifie les mémos ZAP1, ZIP 302 TVLV, textuels, binaires et vides |
| Kit de conformité | 29 tests API et 14 tests du protocole |
| Ancrage multipartite | Conception de signature à seuil de 2 sur 3 FROST pour la diffusion des ancrages |

En mars 2026, le projet répertoriait 4 ancrages sur le réseau principal couvrant 14 feuilles. Ces chiffres correspondent à cette date. Consultez le dépôt du projet pour connaître les chiffres actuels.

## Ressources

- [Code source](https://github.com/Frontier-Compute/zap1)
- [Spécification du protocole](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Guide de l’opérateur](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [SDK de vérification (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [Décodeur de mémo (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [ZIP brouillon, PR #1243](https://github.com/zcash/zips/pull/1243)
