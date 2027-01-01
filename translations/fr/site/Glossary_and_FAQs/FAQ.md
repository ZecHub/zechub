# Foire aux questions

Une liste des questions les plus courantes sur Zcash. Pour résoudre les problèmes du client Zcash, veuillez consulter le [guide officiel de dépannage](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Réponses rapides

<FaqGlance items='[{"label":"Acheter du ZEC","text":"Sur les exchanges, les DEX ou les plateformes d’échange.","href":"#how-can-i-acquire-zcash"},{"label":"Confidentialité","text":"Les transactions protégées masquent l’expéditeur, le montant et le destinataire.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retiré. Exécutez plutôt Zebra, Zaino et Zallet.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"En service depuis le 28 juillet 2026. Les fonds protégés devront peut-être être déplacés.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Les bases

<FaqItem q="Qu'est-ce que Zcash ?">

Zcash est une monnaie numérique offrant des transactions rapides et confidentielles ainsi que des frais réduits. La confidentialité est la caractéristique centrale de Zcash. Elle a été la première à utiliser des preuves à divulgation nulle de connaissance pour chiffrer toutes les transactions.

Plusieurs portefeuilles sont disponibles pour des paiements instantanés, mobiles, sécurisés et confidentiels : [Portefeuilles](/using-zcash/wallets)

</FaqItem>

<FaqItem q="Comment puis-je acquérir du Zcash ?">

Vous pouvez acheter du ZEC sur les [exchanges dépositaires](/using-zcash/custodial-exchanges), les [DEX](/using-zcash/dex) ou les [plateformes d'échange centralisées](/using-zcash/centralized-swaps).

Vous pouvez aussi acheter du Zcash en pair à pair ou l'acquérir par le minage.

</FaqItem>

<FaqItem q="Quelle est la différence entre Zcash et les autres cryptomonnaies ?">

Zcash est fondamentalement plus confidentielle que Bitcoin ou Ethereum. Elle offre des temps de bloc rapides (25 secondes depuis l'activation de NU7 en novembre 2026, contre 75 secondes auparavant), des frais réduits et des mises à niveau régulières.

Les utilisateurs peuvent choisir entre des transactions **transparentes** ou **protégées**. Pour plus d'informations, consultez [Un écosystème protégé](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Zcash est-elle vraiment confidentielle ?">

**Oui.** Zcash chiffre les données relatives à l'expéditeur, au montant et au destinataire pour les transactions protégées.

Ce que Zcash ne fait **pas** :

- Chiffrer les transactions multisignature (intégration de FROST à venir)
- Protéger contre les corrélations avec les transactions transparentes
- Masquer les adresses IP

Pour aller plus loin : [Un écosystème protégé](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="Comment le protocole Zcash est-il gouverné ?">

Le protocole est régi par le processus de **proposition d'amélioration Zcash (ZIP)**. N'importe qui peut soumettre un projet de ZIP. Les projets sont débattus par la communauté puis acceptés ou rejetés par les éditeurs de ZIP :

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Les décisions sont inscrites dans la spécification et ratifiées on-chain lorsque le réseau les adopte.

</FaqItem>

## Envoi et réception

<FaqItem q="Où est ma transaction ?">

Commencez par lire [notre guide des explorateurs de blocs](/guides/blockchain-explorers). Consultez ensuite l'[explorateur de blocs Zcash](https://mainnet.zcashexplorer.app).

Il n'existe pas de délai d'expiration fixe de 25 minutes ni de minuteur de remboursement automatique. Vérifiez la hauteur d'expiration enregistrée par votre portefeuille et si le paiement d'origine a été miné. S'il a expiré sans avoir été miné, il n'a pas été réglé on-chain ; l'expiration ne crée pas de transaction de remboursement. Laissez le portefeuille se synchroniser avant de suivre ses recommandations de nouvelle tentative. Consultez [le dépannage des transactions](/using-zcash/transactions#troubleshooting-stuck-transactions) et [ZIP 203](https://zips.z.cash/zip-0203).

**Raisons courantes pour lesquelles une transaction peut ne pas apparaître :**

- Perte de connectivité
- Frais de transaction trop faibles
- Surcharge du réseau
- Trop d'entrées transparentes (taille trop importante)

**Conseils pour réussir :**

- Utilisez une connexion stable
- Payez les frais standard (ou davantage pour la priorité)
- Attendez et réessayez plus tard
- Utilisez moins d'entrées pour garder la transaction petite

</FaqItem>

## Logiciels et mises à niveau

<FaqItem q="zcashd a cessé de fonctionner, que dois-je exécuter maintenant ?">

zcashd est retiré. La version 6.20.0 s'est arrêtée d'elle-même au bloc 3417100 le 18 juillet 2026, et il n'a jamais pris en charge Ironwood (NU6.3), il n'existe donc aucune version ultérieure vers laquelle effectuer une mise à niveau.

Exécutez plutôt la pile Z3. Trois programmes se partagent le travail que zcashd faisait à lui seul :

- **[Zebra](/zcash-tech/zebra-full-node)** valide la chaîne
- **[Zaino](/zcash-tech/zaino)** l'indexe et fournit les données des portefeuilles
- **[Zallet](/zcash-tech/zallet)** conserve vos fonds

[Zakura](/zcash-tech/zakura-node) est un nœud complet alternatif. Il exécute aussi zcashd par-dessus lui-même, ce qui aide si d'autres logiciels attendent encore l'ancienne interface.

Commencez par le [guide de migration](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="Comment déplacer mon portefeuille zcashd vers Zallet ?">

Zallet migre un portefeuille `wallet.dat` existant, vous conservez donc vos fonds et vos adresses.

Sauvegardez d'abord `wallet.dat`, puis suivez le [guide de migration](/guides/migration-guide-zcashd-to-zebrad-zallet). Conservez cette sauvegarde jusqu'à ce que vous ayez confirmé votre solde dans Zallet.

L'[aide-mémoire Zallet](/using-zcash/zallet-quick-reference-guide) couvre les commandes du quotidien une fois la migration effectuée.

</FaqItem>

<FaqItem q="Qu'est-ce que Ironwood, et dois-je faire quelque chose ?">

Ironwood est la mise à niveau du réseau NU6.3, active sur le réseau principal depuis le bloc 3428143 le 28 juillet 2026. Elle ajoute un pool protégé construit sur un circuit corrigé et scelle l'ancien pool [Orchard](/using-zcash/shielded-pools), afin que chacun puisse vérifier qu'aucun ZEC n'a été créé.

**Si vous détenez des fonds protégés, ils devront peut-être être déplacés.** La valeur ne quitte Orchard qu'en passant par [le sas comptable](/zcash-tech/the-turnstile), et les portefeuilles gèrent ce déplacement à des moments et de façons différentes. Demandez à votre fournisseur de portefeuille avant de déplacer quoi que ce soit à la main.

Lisez [Ironwood](/zcash-tech/ironwood) pour savoir ce qui a changé et pourquoi.

</FaqItem>

<FaqItem q="Quel nœud complet dois-je exécuter ?">

**[Zebra](/zcash-tech/zebra-full-node)** est le remplacement direct de zcashd et le nœud que suppose le guide de migration. Choisissez-le, sauf si vous avez une raison de ne pas le faire.

**[Zakura](/zcash-tech/zakura-node)** est une seconde implémentation pensée pour le passage à l'échelle, avec une synchronisation plus rapide et un élagage natif des blocs. Choisissez-la si vous en avez besoin, ou si vous dépendez de logiciels qui communiquent encore avec zcashd.

Les deux valident la même chaîne ; il s'agit donc d'un choix opérationnel plutôt que d'un choix de consensus.

</FaqItem>

<FaqItem q="Où puis-je rechercher un terme figurant dans une note de version ?">

Consultez la [bibliothèque Zcash](/glossary-and-faqs/zcash-library). Elle couvre les logiciels de nœud et de portefeuille, les pools protégés et les numéros de ZIP qui reviennent le plus souvent.

</FaqItem>

## Quelques idées fausses courantes

| Idée fausse | Réponse correcte |
| --- | --- |
| Zcash est-elle une monnaie centralisée ? | Non. Un accord de marque empêche la Zcash Foundation ou la ECC d'agir contre le consensus de la communauté. Il est prouvé que la gouvernance est décentralisée (voir le [rapport Messari](https://messari.io/report/decentralizing-zcash)). Les sondages communautaires, ZecHub et le Zcash Foundation A/V Club permettent tous une large participation. |
| Zcash a-t-elle une porte dérobée ? | Non. Ni Zcash ni aucun logiciel cryptographique que nous avons développé ne contient de porte dérobée, et il n'en contiendra jamais. |
| Zcash est-elle contrôlée par une entreprise ? | C'est faux. Bien que nous nous associons à des entreprises pour la recherche, Zcash reste attachée à la décentralisation. Plusieurs organisations autonomes travaillent ensemble en faveur de la conservation autonome des fonds et des droits à la confidentialité. |
| Zcash n'offre qu'une confidentialité limitée par rapport aux autres cryptomonnaies axées sur la confidentialité | Non. La confidentialité de type Monero/Grin repose sur des leurres (que l'on peut déjouer). Zcash chiffre toutes les données des transactions protégées, de sorte que chaque transaction du pool est indiscernable. Voir [Pas assez confidentiel ?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**Dernière mise à jour :** octobre 2026
**Vous voulez contribuer ?** [Modifiez cette page sur GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
