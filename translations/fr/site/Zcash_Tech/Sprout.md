<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash a été lancé le 28 octobre 2016 avec le pool protégé Sprout.

> **Avertissement :** NU7 a été activé sur le réseau principal au bloc 3 543 405, le 6 novembre 2026 (UTC ; voir [ZIP 259](https://zips.z.cash/zip-0259)). Depuis, ZEC restant dans le pool Sprout ne peut plus être dépensé, car les transactions de version 4 ne sont plus valides (ZIP 2003). Pour en savoir plus sur les options de récupération, consultez [Récupérer des fonds](/using-zcash/recovering-funds).

## En bref

* Sprout a été lancé Zcash, actif depuis le bloc de genèse du 28 octobre 2016.
* Il a introduit les premières transactions protégées pratiques à zk-SNARK : l’expéditeur, le destinataire et le montant restent cachés, et le réseau peut vérifier la transaction.
* Ses paramètres publics proviennent de la Cérémonie, une configuration à six participants qui reste sûre si l’un d’eux détruit sa part secrète.
* Sprout sert de référence à toutes les mises à niveau ultérieures. ZIP 200 identifie ses règles comme l’ID de branche de consensus 0.
* Depuis NU7, ZEC restant dans le pool Sprout ne peut plus être dépensé. Les pièces n’ont pas été brûlées. Voir [Récupérer des fonds](/using-zcash/recovering-funds).

## Explication principale

Ce que vous allez apprendre : Sprout est le point de départ de Zcash, la première fois qu’une monnaie privée et vérifiable a fonctionné sur une blockchain en activité.

Sprout est le lancement initial du réseau Zcash, et non une [mise à niveau du réseau](/start-here/network-upgrades) ultérieure. Il est entré en service au bloc de genèse, le 28 octobre 2016. Aucun numéro de ZIP ne définit Sprout : le processus de ZIP a commencé plus tard avec Overwinter, si bien que Sprout est décrit dans la spécification originale du protocole Zcash et par la construction Zerocash sur laquelle il repose. [Electric Coin Company](/zcash-organizations/electric-coin-company) (alors le Electric Coin Company Zerocoin), dirigé par Zooko Wilcox, l’a conçu et lancé. Sprout a introduit les premières transactions protégées pratiques à zk-SNARK et le pool protégé d’origine, permettant d’envoyer des ZEC tout en gardant cachés l’expéditeur, le destinataire et le montant, et en permettant au réseau de vérifier que les soldes étaient équilibrés. Ce nom évoquait une jeune chaîne en plein essor que l’équipe s’attendait à voir grandir.

Pourquoi est-ce important ? Avant Sprout, toutes les blockchains publiques exposaient vos paiements : n’importe qui pouvait voir qui avait payé qui, et combien. Sprout a été le premier réseau sans permission en activité à cacher ces détails tout en prouvant que personne ne trichait. C’est important pour la confidentialité financière ordinaire, celle que vous attendez de l’argent liquide ou d’un relevé bancaire que personne d’autre ne peut lire. Cela a aussi prouvé que la confidentialité on-chain pouvait fonctionner en pratique, au-delà d’une simple conception théorique. La Cérémonie de configuration de confiance qui l’a rendu possible est devenue une référence pour les travaux cryptographiques ultérieurs, et le système de preuve lent et gourmand en mémoire livré avec Sprout est précisément ce qui a poussé l’équipe à créer Sapling deux ans plus tard.

### Premier pool protégé

Sprout a créé deux types d’adresses. Les adresses transparentes (adresses t) fonctionnent comme celles de Bitcoin, leurs détails étant visibles sur le registre public. Les adresses protégées (adresses z) envoient des fonds dans le Sprout [pool protégé](/using-zcash/shielded-pools), où l’expéditeur, le destinataire et le montant restent cachés. L’astuce repose sur [zk-SNARKs](/zcash-tech/zk-snarks), des preuves à divulgation nulle de connaissance qui permettent à une transaction de démontrer sa validité, l’absence de double dépense et l’équilibre des soldes, sans révéler aucun détail. Sprout a été la première mise en œuvre de cette technologie en production sur une cryptomonnaie en activité.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### La Cérémonie

zk-SNARKs de Sprout avait besoin d’un ensemble de paramètres publics, et leur génération sécurisée exigeait une configuration ponctuelle appelée la Cérémonie. Six participants installés dans des lieux éloignés les uns des autres ont chacun généré une part secrète, appelée déchets toxiques. Si quelqu’un parvenait un jour à réunir toutes les parts, il pourrait créer de toutes pièces des ZEC. La conception a transformé ce risque en une règle simple : tant qu’au moins un participant détruisait sa part, le secret complet ne pouvait jamais être reconstitué, rendant la contrefaçon impossible. Parmi les participants dont l’identité a été rendue publique figurent Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh et Derek Hinch de NCC Group. Un participant a choisi de rester anonyme.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### L’origine

Sprout est la base sur laquelle repose chaque changement ultérieur. Lorsque le mécanisme de mise à niveau du réseau a été introduit avec Overwinter, il a attribué aux règles d’origine l’ID de branche de consensus 0, ce qui signifie simplement qu’aucune mise à niveau n’a encore été appliquée. Tout ce qui a suivi (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 et les mises à niveau ultérieures) s’inscrit dans la chaîne lancée par Sprout. Le lancement a été annoncé en août 2016, avec un bloc de genèse prévu pour le 28 octobre ; la Cérémonie s’est tenue au cours des semaines précédentes, et l’horodatage codé en dur du bloc de genèse indique le 28 octobre 2016 à 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Illustration / analogie

Sprout fonctionne comme le premier bureau de poste aux murs de verre. Tout le monde peut regarder les lettres entrer et sortir, et vérifier que chaque timbre a été payé. Personne ne peut lire les noms sur les enveloppes ni voir ce qu’elles contiennent.

La Cérémonie ressemble à un moule à timbres maître découpé en six morceaux et remis à six personnes dans différentes villes. Chacune fait fondre sa pièce une fois le travail terminé. Si une seule pièce disparaît, personne ne peut reconstituer le moule ni imprimer de faux timbres.

## Erreurs fréquentes

- **Considérer Sprout comme une mise à niveau du réseau.** Sprout est le lancement lui-même. Il est actif depuis le bloc 0 et n’a donc aucune hauteur d’activation.
- **Chercher un numéro de Sprout ZIP.** Le processus de ZIP a commencé plus tard avec Overwinter. Sprout est décrit dans la spécification du protocole Zcash et par la construction Zerocash.
- **Penser qu’il fallait faire confiance aux six participants à la Cérémonie.** Un seul participant honnête ayant détruit sa part suffit à exclure la création de ZEC.
- **Supposer que votre portefeuille utilise le pool Sprout aujourd’hui.** La plupart des portefeuilles utilisent des pools protégés plus récents, à partir de Sapling.
- **S’attendre à pouvoir transférer ZEC hors de Sprout après NU7.** Les transactions de version 4 ne sont plus valides ; les fonds Sprout ne peuvent donc pas être dépensés sur le réseau actuel.

## Ce qui est arrivé à Sprout en 2026

Sprout n’a plus accepté de nouvelles valeurs après l’activation de [Canopy](/zcash-tech/canopy) en 2020. NU7 a ensuite supprimé le dernier moyen de dépenser ce qu’il en restait.

1. **Septembre 2026 :** lors du vote des détenteurs de pièces de NU7, les votants se sont prononcés en faveur de la désactivation des transactions Sprout. Consultez [Vote des détenteurs de pièces protégées](/zcash-tech/shielded-coinholder-voting).
2. **6 novembre 2026 :** NU7 a été activé au bloc 3 543 405. Il rejette les transactions de version 4, le seul format de transaction permettant de dépenser les fonds Sprout ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Par la suite :** environ 12 224 ZEC restaient dans le pool, selon ZecStats cité par [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze). Une semaine plus tôt, il en restait environ 22 263 ZEC, d’après [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool).

Selon les règles actuelles, ces pièces ne peuvent pas être dépensées, même par une personne détenant les bonnes clés. Elles ne sont pas brûlées et restent dans l’offre émise. ZIP 2003 laisse ouverte la possibilité de rétablir l’accès dans une future mise à niveau, mais avertit qu’il pourrait ne jamais être réactivé. Sean Bowe a proposé un système de récupération dans lequel les propriétaires prouvent qu’ils détiennent les fonds et les transfèrent vers un pool pris en charge ; aucun mécanisme de récupération n’a été approuvé. Les adresses Sprout commencent par « zc », ce qui peut aider lors de la vérification d’anciens relevés de portefeuille.

## Glossaire

| Terme | Signification en langage clair |
|---|---|
| zk-SNARK | Une preuve à divulgation nulle de connaissance qui démontre la validité d’une transaction sans révéler l’expéditeur, le destinataire ni le montant |
| Pool protégé | La partie privée de Zcash où les montants et les parties sont cachés. Le pool Sprout a été le premier |
| Adresse z et adresse t | Une adresse z est protégée et préserve la confidentialité des détails. Une adresse t est transparente et affiche les détails sur le registre public |
| La Cérémonie | La configuration multipartite de 2016 qui a généré les paramètres publics de Sprout avant d’éliminer les déchets toxiques |
| Déchets toxiques | Les parts de clé secrètes issues de la Cérémonie, qui devaient être détruites afin que ZEC ne puisse pas être contrefait |
| ID de branche de consensus 0 | L’identifiant des règles de Sprout, qui indique la version de base, avant toute mise à niveau du réseau |

## FAQ

Est-ce que Sprout modifie ZEC ou ma confidentialité aujourd’hui ? Seulement si vous détenez encore ZEC dans le pool Sprout. NU7 a rendu cette ZEC impossible à dépenser le 6 novembre 2026. Les ZEC dans les pools plus récents ne sont pas concernés, et votre confidentialité dépend du portefeuille et du pool que vous utilisez actuellement.

Puis-je encore récupérer les ZEC restés dans Sprout ? Pas pour le moment. Aucun mécanisme de récupération n’a été approuvé. ZIP 2003 laisse ouverte la possibilité de rétablir l’accès lors d’une future mise à niveau, tout en avertissant que cela pourrait ne jamais arriver ; Sean Bowe a proposé un système de récupération. Les pièces ne sont pas brûlées.

Pourquoi n’existe-t-il pas de numéro de ZIP pour Sprout ? Le processus de ZIP a commencé plus tard, avec la mise à niveau Overwinter. Sprout est le lancement initial, décrit dans la spécification du protocole Zcash et par la construction Zerocash sur laquelle il reposait. ZIP 200 ne mentionne Sprout qu’a posteriori, en tant qu’ID de branche de consensus 0, la version de base avant toute mise à niveau.

Devais-je faire confiance aux six personnes de la Cérémonie ? La configuration était conçue de sorte qu’une seule personne honnête suffisait. Chacune détenait une part secrète et, tant qu’un seul participant détruisait la sienne, le secret complet ne pouvait pas être reconstitué et personne ne pouvait contrefaire ZEC. Cinq participants ont été nommés publiquement, et un a choisi de rester anonyme.

Le pool Sprout est-il celui qu’utilise mon portefeuille actuellement ? Probablement pas. Sprout a été le premier pool protégé, mais des mises à niveau ultérieures comme Sapling ont introduit une conception protégée plus rapide, et la plupart des portefeuilles utilisent aujourd’hui des pools plus récents. Sprout reste important, car il a prouvé que des transactions privées et vérifiables pouvaient fonctionner sur un réseau en activité.

Qu’est-ce qui différencie Sprout de Bitcoin ? Bitcoin inscrit chaque paiement dans un registre public où les montants et les adresses sont visibles. Sprout a ajouté des transactions protégées qui cachent l’expéditeur, le destinataire et le montant, tout en permettant au réseau de confirmer la validité de la transaction. Il a également conservé les adresses transparentes, de sorte que les deux types coexistent sur la même chaîne.

## Vérifiez votre compréhension

On présente souvent Sprout comme une mise à niveau du réseau ayant une hauteur d’activation. Pourquoi cette description n’est-elle pas tout à fait juste ?

<details>
<summary>Réponse</summary>

Sprout est le lancement initial de Zcash, et non une mise à niveau ultérieure. Il est actif depuis le bloc de genèse (bloc 0) du 28 octobre 2016 ; il n’y a donc aucune hauteur d’activation à indiquer. Le mécanisme de mise à niveau du réseau est apparu plus tard et a attribué aux règles de Sprout l’ID de branche de consensus 0, la version de base avant toute mise à niveau.
</details>

### Ressources

[ZIP 200 : mécanisme de mise à niveau du réseau](https://zips.z.cash/zip-0200)

[Zcash mises à niveau du réseau](https://z.cash/upgrade/)

[Electric Coin Company : lancement de Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company : conception de la Cérémonie](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk : Zcash est sur le point de bloquer 16 millions de dollars dans son plus ancien pool de confidentialité](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Voir aussi

[Pools protégés](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcash mises à niveau du réseau](/start-here/network-upgrades)

[Qu’est-ce que ZEC et Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Pages connexes

- [Overwinter](/zcash-tech/overwinter) : la première mise à niveau du réseau après Sprout.
- [Sapling](/zcash-tech/sapling) : la conception protégée plus rapide qui a succédé à Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks) : les preuves qui rendent les transactions Sprout privées et vérifiables.
- [Pools protégés](/using-zcash/shielded-pools) : comparaison entre le pool Sprout et les pools utilisés aujourd’hui.
- [NU7](/zcash-tech/nu7) : la mise à niveau qui a mis fin aux dépenses depuis le pool Sprout.
- [Récupérer des fonds](/using-zcash/recovering-funds) : informations sur les options disponibles pour les anciens soldes.

---

Série : [Index des mises à niveau du réseau](/start-here/network-upgrades) · Suivant : [Overwinter](/zcash-tech/overwinter)
