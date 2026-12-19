<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom a fait arriver les blocs Zcash environ deux fois plus vite, sans modifier la quantité de ZEC que le réseau crée au fil du temps. Elle a été activée sur le réseau principal au bloc 653,600 le 11 décembre 2019 (UTC).

> **Historique.** Cette page décrit Blossom tel qu’il était lors de son activation le 11 décembre 2019. Des mises à niveau ultérieures du réseau ont peut-être modifié ces règles. Pour connaître l’état actuel, consultez [Mises à niveau du réseau](/start-here/network-upgrades).

## En bref

| | Avant Blossom | Après Blossom |
|---|---|---|
| **Temps cible entre les blocs** | 150 secondes | 75 secondes |
| **Récompense de bloc** | Récompense complète | Réduite de moitié |
| **Intervalle entre les halvings** | 840,000 blocs | 1,680,000 blocs |
| **ZEC créés par unité de temps** | Inchangés | Inchangés |

Blossom est une mise à niveau obligatoire Zcash [du réseau](../start-here/network-upgrades), déployée par [ZIP 206](https://zips.z.cash/zip-0206). Sa principale modification du consensus est définie dans [ZIP 208](https://zips.z.cash/zip-0208). Electric Coin Company l’a dirigée et annoncée.

## Pourquoi c’est important

Lorsque vous envoyez une ZEC, vous attendez qu’un bloc la confirme. Blossom a réduit de moitié le délai d’attente prévu avant cette première confirmation et a permis à la chaîne de traiter davantage de transactions dans le même laps de temps. Cette mise à niveau n’a pas créé plus de ZEC et n’a pas modifié le calendrier des halvings à venir.

## Des blocs plus rapides

L’intervalle cible entre les blocs correspond au temps que le réseau vise entre deux blocs consécutifs. Blossom l’a réduit de 150 à 75 secondes ([ZIP 208](https://zips.z.cash/zip-0208)). Les blocs sont trouvés par preuve de travail, donc l’intervalle réel varie, mais le réseau vise désormais un bloc environ toutes les 75 secondes.

Deux conséquences en découlent :

1. **Plus de capacité.** Les blocs arrivent environ deux fois plus souvent, donc la chaîne peut traiter à peu près deux fois plus de transactions par unité de temps.
2. **Une première confirmation plus rapide.** Vous attendez moins longtemps le bloc suivant.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Maintenir un rythme d’émission stable

Des blocs plus rapides soulèvent une question : si Zcash produisait deux fois plus de blocs et que chacun versait toujours la même récompense, le réseau créerait ZEC deux fois plus vite. Blossom évite ce résultat en deux étapes :

1. La récompense versée par bloc a été **réduite de moitié**.
2. L’intervalle entre les halvings a été **doublé**, passant de 840,000 à 1,680,000 blocs ([ZIP 208](https://zips.z.cash/zip-0208)).

Deux fois plus de blocs, chacun versant une récompense réduite de moitié, donnent la même quantité de ZEC par unité de temps. Le calendrier d’approvisionnement et le moment des halvings à venir n’ont pas changé en temps réel.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Une mise à niveau obligatoire

Blossom était une modification du consensus bilatérale : chaque nœud devait donc effectuer la mise à niveau pour continuer à suivre la chaîne ([ZIP 206](https://zips.z.cash/zip-0206)). Elle a été activée au bloc 653,600 et possède son propre identifiant de branche de consensus, une balise qui permet aux nœuds et aux transactions de confirmer qu’ils suivent les règles de Blossom. Elle a utilisé le mécanisme standard de mise à niveau du réseau de Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## La place de Blossom

Blossom était la troisième mise à niveau du réseau de Zcash, après Overwinter et Sapling, et avant Heartwood et Canopy. Sapling a remanié la cryptographie des transactions protégées. Blossom portait sur l’échelle et la vitesse, et n’a ajouté aucune nouvelle fonctionnalité de confidentialité.

## Glossaire

| Terme | Définition en langage courant |
|---|---|
| Intervalle cible entre les blocs | Le temps que le réseau vise entre deux blocs consécutifs |
| Récompense de bloc | Les nouveaux ZEC créés et distribués lors du minage de chaque bloc |
| Intervalle entre les halvings | Le nombre de blocs qui passent entre deux réductions de moitié de la récompense de bloc |
| Identifiant de branche de consensus | Une balise qui indique quel ensemble de règles du réseau un nœud ou une transaction suit |
| Modification du consensus bilatérale | Un changement de règle que chaque nœud doit adopter pour rester sur le réseau |
| Mise à niveau du réseau (NU) | Une modification coordonnée des règles de consensus de Zcash, activée à une hauteur de bloc définie |

## Questions fréquentes

<FaqItem q="Does Blossom change how much ZEC exists or when halvings happen?">

Non. La récompense par bloc a été réduite de moitié et l’intervalle entre les halvings a été doublé au même moment. La quantité de ZEC créée par unité de temps et le calendrier des halvings à venir sont donc restés les mêmes.

</FaqItem>

<FaqItem q="Does Blossom change my ZEC or my privacy?">

Non. Blossom a modifié le calendrier des blocs et le calcul des récompenses. Cette mise à niveau n’a pas touché à vos soldes ni à vos transactions protégées.

</FaqItem>

<FaqItem q="What does 75 seconds actually mean?">

Il s’agit d’un objectif, pas d’une garantie. Les blocs sont trouvés par preuve de travail, donc l’intervalle réel entre les blocs varie. Le réseau vise un bloc environ toutes les 75 secondes, au lieu de toutes les 150 secondes.

</FaqItem>

<FaqItem q="Did I have to do anything when Blossom activated?">

Si vous utilisiez un nœud complet, vous deviez le mettre à niveau, car Blossom était obligatoire. Si vous utilisiez un portefeuille, vous deviez disposer d’une version compatible avec les nouvelles règles.

</FaqItem>

<FaqItem q="Why halve the block reward at all?">

Parce que les blocs arrivent désormais deux fois plus vite. Réduire de moitié la récompense par bloc empêche le réseau de créer ZEC deux fois plus vite.

</FaqItem>

## Vérifiez votre compréhension

**Blossom a fait arriver les blocs Zcash environ deux fois plus souvent. Pourquoi cela n’a-t-il pas doublé le rythme de création de nouveaux ZEC ?**

Parce que Blossom a également réduit de moitié la récompense versée par bloc et doublé l’intervalle entre les halvings. Deux fois plus de blocs, chacun versant une récompense réduite de moitié, donnent la même quantité de ZEC par unité de temps.

## Ressources

- [ZIP 208 : Réduction de l’intervalle cible entre les blocs](https://zips.z.cash/zip-0208)
- [ZIP 206 : Déploiement de la mise à niveau du réseau Blossom](https://zips.z.cash/zip-0206)
- [Blossom Mise à niveau du réseau](https://z.cash/upgrade/blossom/)
- [Blossom La mise à niveau améliore la vitesse, l’évolutivité et la capacité (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## Voir aussi

- [Zcash Mises à niveau du réseau](../start-here/network-upgrades)
- [Zcash Politique monétaire](../start-here/zcash-monetary-policy)
- [Qu’est-ce que ZEC et Zcash](../start-here/what-is-zec-and-zcash)
- [Nœuds complets](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

Série : [Index des mises à niveau du réseau](../start-here/network-upgrades) · Précédent : [Sapling](../zcash-tech/sapling) · Suivant : [Heartwood](../zcash-tech/heartwood)
