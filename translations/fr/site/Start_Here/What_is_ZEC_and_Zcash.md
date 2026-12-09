<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Notions de base

## Qu’est-ce que ZEC ?

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZEC est la monnaie numérique de la blockchain Zcash. Comme le Bitcoin, elle est détenue et envoyée sans banque ni autre intermédiaire. Contrairement au Bitcoin, un paiement n’a pas à être public : le réseau peut le vérifier sans savoir qui a payé qui ni quel montant a été payé.

#### Pourquoi une monnaie privée est-elle importante ?

Sur une blockchain publique comme Bitcoin, chaque paiement est visible de tous et les adresses peuvent souvent être associées à des personnes réelles. Toute personne qui connaît votre adresse peut consulter votre solde et votre historique. Les entreprises qui analysent les blockchains le font à grande échelle.

L’argent liquide ne fonctionne pas ainsi. Zcash vous permet de choisir quand divulguer des informations financières, et à qui.

#### Ressources

- [La raison d’être de Zcash et de la confidentialité](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [Un écosystème protégé](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Zcash Recommandations en matière de confidentialité](https://z.cash/support/security/privacy-security-recommendations/)

## Qu’est-ce que Zcash ?

Zcash est une blockchain open source qui met en œuvre le protocole Zerocash, lequel utilise des preuves à divulgation nulle de connaissance (zk-SNARKs) pour protéger les [métadonnées des transactions](https://nym.com/blog/what-is-metadata). Son premier logiciel de nœud était dérivé du code source de Bitcoin, et le réseau utilise toujours la preuve de travail et une limite de 21 millions de pièces. La confidentialité est la principale différence.

#### Ressources

- [Les notions de base](https://z.cash/the-basics/)
- [Son fonctionnement](https://z.cash/technology/)

## Adresses protégées et transparentes

Zcash comporte deux types d’adresses, et la différence détermine la quantité d’informations révélées par un paiement.

| | Transparentes | Protégées |
|--|--|--|
| Expéditeur | Public | Caché |
| Destinataire | Public | Caché |
| Montant | Public | Caché |
| Mémo | Aucun | Note chiffrée de 512 octets maximum |
| Fonctionne comme | Bitcoin | Espèces |

Les fonds sont répartis dans différents pools : le pool transparent et les pools protégés (Sprout, Sapling, Orchard et Ironwood). Le transfert de fonds entre le pool transparent et un pool protégé est public, tout comme le montant transféré. Seuls les transferts qui restent au sein des pools protégés sont entièrement confidentiels. La page [Pools protégés](/using-zcash/shielded-pools) explique chacun d’eux, et la page [Adresses unifiées](/zcash-tech/unified-addresses) montre comment une seule adresse peut couvrir plusieurs pools.

## Divulguer selon vos conditions

La confidentialité sur Zcash n’est pas synonyme de secret. Si un comptable, un auditeur ou une contrepartie doit consulter votre activité, vous pouvez partager une [clé pour lecture seule](/zcash-tech/viewing-keys). Elle donne un accès en lecture seule à un compte et ne permet pas de dépenser les fonds. Une fois communiquée, elle ne peut pas être révoquée : partagez donc la clé la plus limitée qui réponde à la demande.

## Ce que Zcash ne fait pas

- Il ne vous rend pas anonyme par défaut. L’utilisation d’une adresse transparente, ou les entrées et sorties des pools protégés de montants et à des moments reconnaissables, peuvent laisser une trace.
- Il ne cache pas qu’une transaction a eu lieu, mais seulement ce qu’elle contient.
- Il ne protège pas un appareil qui a été compromis. Gardez votre phrase de récupération hors ligne et confidentielle.

---

## Pages connexes

- [Guide pour les nouveaux utilisateurs](/start-here/new-user-guide) - un accompagnement étape par étape pour les nouveaux détenteurs de ZEC
- [Portefeuilles](/using-zcash/wallets) - choisissez un portefeuille protégé pour détenir vos ZEC
- [Acheter des ZEC](/using-zcash/buying-zec) - où et comment acquérir des ZEC
- [Pools protégés](/using-zcash/shielded-pools) - comment les pools Zcash protègent la confidentialité des transactions
- [Adresses unifiées](/zcash-tech/unified-addresses) - une adresse pour plusieurs pools
- [Clés pour lecture seule](/zcash-tech/viewing-keys) - divulgation sélective sans céder le contrôle des dépenses
- [zk-SNARKs](/zcash-tech/zk-snarks) - la cryptographie à l’origine de la confidentialité de Zcash
