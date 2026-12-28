<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Conceptions post-quantiques

## En bref

- Le site [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) est une plateforme publique de recherche qui rassemble des conceptions candidates visant à rendre les protocoles protégés Zcash résistants aux attaques quantiques.
- Il documente et compare des systèmes de preuve et des schémas d’engagement (notamment des travaux liés à Ragu et au projet Tachyon).
- Les principales candidates sont Kishu, fondée sur les réseaux, et Hinoki et Tanuki, fondées sur le hachage. Hinoki dispose d’un prototype ; les autres sont actuellement des modèles de performance.
- Aucune décision d’adoption n’a été prise. Tout changement nécessiterait un consensus de la communauté, une ZIP et une mise à niveau du réseau.
- Ces travaux complètent les mesures déjà en cours : les notes récupérables après l’avènement de l’informatique quantique dans Ironwood (ZIP 2005) et les signatures transparentes post-quantiques via Bonsai (NU8).

## De quoi s’agit-il ?

[Post-Quantum Zcash](https://zcash.github.io/pqzcash/) a commencé par documenter une proposition de Daira-Emma Hopwood et est devenu une plateforme de recherche réunissant plusieurs organisations. Le document principal est le livre publié à partir du dépôt. Les modèles, données et notes associés y sont également disponibles.

Le site précise qu’il s’agit de recherche et d’analyse. Toutes les candidates ne sont pas déployables en pratique, et les compromis pourraient évoluer au gré des connaissances sur les vulnérabilités du logarithme discret. La vérification formelle des affirmations relatives aux conceptions est prévue pour une publication ultérieure.

Dépôt source : [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Principales candidates

Trois variantes de systèmes de preuve sont actuellement mises en avant :

- **Kishu** — fondée sur les réseaux
- **Hinoki** — fondée sur le hachage (une implémentation prototype existe)
- **Tanuki** — fondée sur le hachage (modèles de performance uniquement)

Le livre examine également des schémas d’engagement adaptés à des constructions telles que Ragu (le schéma de données à preuve intégrée associé au projet Tachyon), en comparant les options fondées sur les réseaux et sur le hachage à la référence préquantique actuelle.

## Comment cela s’inscrit dans la feuille de route

La transition post-quantique de Zcash se déroule par étapes :

1. **Déjà en place** — Ironwood (NU6.3) a introduit des notes récupérables après l’avènement de l’informatique quantique (ZIP 2005). Elles offrent aux détenteurs de notes dans le pool Ironwood une voie de récupération si les hypothèses sur les courbes elliptiques deviennent peu sûres. Il s’agit de récupérabilité, et non d’une sécurité post-quantique complète.
2. **Prochainement** — Bonsai fournit des signatures post-quantiques (fondées sur le hachage) pour les adresses transparentes, prévues pour NU8.
3. **À plus long terme** — Des constructions protégées entièrement post-quantiques (preuves, signatures et engagements résistant aux adversaires quantiques). Les conceptions documentées sur Post-Quantum Zcash répondent à cette étape.

Parmi les travaux connexes figurent le projet Tachyon (mise à l’échelle avec, comme effet secondaire, une confidentialité post-quantique) et Epoch (recherche sur la cryptographie post-quantique à haute assurance menée à Shielded Labs).

## Pages connexes

- [Sécurité post-quantique dans Zcash](/zcash-tech/post-quantum-security)
- [Zcash est-il post-quantique ?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Projet Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Liens externes

- [Livre Post-Quantum Zcash](https://zcash.github.io/pqzcash/)
- [Dépôt pqzcash](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (récupérabilité après l’avènement de l’informatique quantique)
- [Bonsai](https://bonsai.zakura.com/)
- [Projet Tachyon](https://tachyon.z.cash/)
