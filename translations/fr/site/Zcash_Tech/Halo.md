<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo est une méthode permettant de prouver qu’un calcul a été effectué correctement sans révéler les données sous-jacentes et sans cérémonie secrète pour configurer le système. Sean Bowe l’a découvert à Electric Coin Company, et son implémentation en production, Halo 2, est le système de preuve du pool protégé Orchard de Zcash.

## En bref

- Halo est un système de preuve à divulgation nulle de connaissance (zk-SNARK) qui ne nécessite aucune configuration de confiance et prend en charge la récursivité.
- Sean Bowe l’a découvert ([Halo article](https://eprint.iacr.org/2019/1021.pdf)) ; Halo 2 en est l’implémentation Rust.
- Zcash utilise Halo 2 dans le pool Orchard, activé avec NU5 le 31 mai 2022 (utilisable uniquement pour les dépenses depuis Ironwood, NU6.3).
- Le code source est ouvert sous [MIT et Apache 2.0](https://github.com/zcash/halo2#readme).

## Ce qui s’est passé en 2026

Halo 2 a connu son premier incident de sécurité grave en 2026. Le 29 mai, des chercheurs ont découvert un bogue de solidité dans le circuit Orchard : une contrainte manquante dans le composant qui effectue la multiplication scalaire à base variable (CVE-2026-54496). En théorie, cela permettait à un prouveur malhonnête de fabriquer une preuve apparemment valide, ce qui aurait pu créer ou dérober de la valeur dans le pool Orchard. Le bogue était présent depuis l’activation de NU5 en 2022. Rien n’indique qu’il ait jamais été exploité.

- **2 juin :** un soft fork d’urgence a suspendu les transactions Orchard.
- **3 juin :** [NU6.2](/zcash-tech/nu6-2) a corrigé le circuit (`halo2_gadgets` 0.5.0 et `orchard` 0.14.0) et a réactivé Orchard.
- **28 juillet :** [Ironwood (NU6.3)](/zcash-tech/ironwood) a ajouté un nouveau pool, et Orchard est devenu utilisable uniquement pour les dépenses.

L’avis publié décrit une contrainte manquante dans un composant du circuit. Il précise également que les dommages étaient limités par le sas comptable, qui plafonne la valeur pouvant sortir d’un pool. En juillet 2026, zkSecurity a publié un [audit du code corrigé](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 et halo2_gadgets 0.5.0), commandité par la Tachyon Foundation. Son rapport indique que ses conclusions n’ont pas d’incidence sur la sécurité du protocole Orchard déployé.

## Pourquoi Halo est important

### Aucune configuration de confiance

Les anciens pools Zcash utilisaient des systèmes de preuve (BCTV14 pour Sprout, Groth16 pour Sapling) qui nécessitaient une cérémonie unique pour créer des paramètres publics. Si le secret associé à ces paramètres, les « déchets toxiques », avait été conservé, quelqu’un aurait pu fabriquer des preuves. Les cérémonies ont été menées avec soin, mais elles exigeaient tout de même que chacun fasse confiance à la destruction du secret.

Halo supprime cette étape. Il n’y a ni cérémonie ni secret : il n’y a donc rien à détruire et aucun risque à reproduire lors de la prochaine mise à niveau.

### Récursivité

La composition récursive de preuves signifie qu’une preuve peut attester d’autres preuves. Ainsi, une grande quantité de travail vérifié se réduit à une seule petite preuve, rapide à vérifier. Avant Halo, cela nécessitait une configuration de confiance ou beaucoup de calculs.

La technique clé de Halo est **l’amortissement imbriqué** : elle réduit de manière répétée plusieurs instances de problèmes difficiles au fil de cycles de courbes elliptiques, afin que les preuves puissent raisonner efficacement sur elles-mêmes.

Pour se le représenter : chaque nouveau tampon certifie la pile de tampons qui se trouve en dessous. Il suffit donc de vérifier le dernier pour faire confiance à toute la pile.

## Fonctionnement de Halo 2

Halo 2 transforme l’idée de Halo en une bibliothèque Rust pratique, composée de trois éléments :

1. **Un schéma d’engagement polynomial** (l’argument du produit scalaire). Il permet à un prouveur de s’engager sur un polynôme à l’aide d’une courte valeur, puis de prouver ultérieurement les valeurs du polynôme aux points choisis par le vérificateur.
2. **Un système de preuve de type PLONK.** Il offre aux concepteurs une grande liberté pour élaborer des implémentations efficaces adaptées aux besoins d’une application.
3. **Un schéma d’accumulation.** Chaque nouvelle preuve est ajoutée à un objet appelé accumulateur, et chaque ajout s’appuie sur l’état précédent. Vérifier l’accumulateur actuel revient alors à vérifier, par induction, toutes les preuves antérieures.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Où Halo est utilisé

**Zcash.** Le pool protégé Orchard utilise Halo 2. [Project Tachyon](/zcash-tech/project-tachyon) repose sur des données accompagnées de preuves, une technique rendue pratique par la récursivité de Halo, afin de mettre la vérification à l’échelle.

**Autres projets.** Halo 2 est un logiciel libre distribué sous MIT et Apache 2.0 : chacun peut donc s’appuyer dessus. En 2021, Electric Coin Company a annoncé un accord avec Protocol Labs, la Filecoin Foundation et l’Ethereum Foundation afin d’explorer la recherche et le développement de Halo ([annonce](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Cette page ne recense pas les projets qui l’utilisent actuellement.

## Erreurs fréquentes

| Idée reçue | Ce qu’il en est réellement |
| --- | --- |
| « Halo est une mise à niveau future qu’attend Zcash. » | Orchard fonctionne avec Halo 2 depuis NU5 en 2022. |
| « Le bogue Orchard de 2026 était une faille de Halo lui-même. » | L’avis décrit une contrainte manquante dans un composant du circuit Orchard. Le problème a été corrigé dans NU6.2, et rien n’indique qu’il ait été exploité. |
| « Halo 2 et l’article Halo désignent la même chose. » | L’article décrit l’amortissement imbriqué. Halo 2 est l’implémentation Rust, dotée d’un schéma d’accumulation et d’une arithmétique de type PLONK. |

## Pages associées

- [zk-SNARKs](/zcash-tech/zk-snarks) : la technologie générale à laquelle appartient Halo
- [NU6.2](/zcash-tech/nu6-2) et [Ironwood](/zcash-tech/ironwood) : le correctif et le nouveau pool après le bogue Orchard
- [Le sas comptable](/zcash-tech/the-turnstile) : comment la valeur circule entre les pools pendant un audit
- [Project Tachyon](/zcash-tech/project-tachyon) : travaux de mise à l’échelle reposant sur des données accompagnées de preuves
- [Zcash Actifs protégés](/zcash-tech/zcash-shielded-assets) : une extension de Orchard

## Pour approfondir

- [Explication technique : Halo sur Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Explication de Sean Bowe chez Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Introduction aux ZKP et à Halo 2, par Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 avec Daira et str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Présentation de PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Documentation**

- [Le livre de Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 sur GitHub](https://github.com/zcash/halo2)
- [Ressources sur Halo 2](https://github.com/mhchia/awesome-halo2)
- [Avis de sécurité GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), dans les notes de version d’orchard 0.14.0
- [Audit de Zcash : Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, juillet 2026
