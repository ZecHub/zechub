<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Vote protégé des détenteurs de ZEC

> En août 2026, Zcash a organisé un vote des détenteurs de ZEC, dans lequel les bulletins sont restés chiffrés et seuls les résultats finaux ont été révélés, grâce à un protocole de vote protégé conçu par Valar Group.

Ce que vous allez découvrir : comment un vote peut être pondéré en fonction de la quantité de ZEC que vous détenez, rester privé et être tout de même comptabilisé correctement, sans que personne ne sache comment vous avez voté ni combien vous possédez.

Le vote protégé des détenteurs de ZEC permet aux détenteurs de Zcash de voter sur des questions concernant l’écosystème à l’aide de leurs ZEC protégées. Personne ne sait comment chaque personne a voté ni combien de ZEC elle détient, mais chacun peut vérifier que les résultats sont corrects. Le vote s’effectue sur une chaîne de vote dédiée, créée par Valar Group, distincte du réseau principal de Zcash, de sorte que vos fonds réels ne sont jamais déplacés. Pour savoir comment Zcash prend ses décisions de manière plus générale, consultez l’aperçu sur le financement et la gouvernance[Zcash](/zcash-community/zcash-governance). Cette page porte uniquement sur le protocole cryptographique de vote.

Vous découvrez Zcash ? Commencez par [Qu’est-ce que ZEC et Zcash](/start-here/what-is-zec-and-zcash), [les pools protégés](/using-zcash/shielded-pools) et [zk-SNARKs](/zcash-tech/zk-snarks), puis revenez ici.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## En bref

<FaqGlance items='[{"label":"What it is","text":"A private, stake-weighted poll of shielded ZEC holders"},{"label":"Weight","text":"One Ironwood ZEC at the snapshot block equals one vote"},{"label":"Built by","text":"Valar Group, on a separate voting chain"},{"label":"NU7 poll","text":"NU7 scope poll, results published in September 2026"}]' />

## Résultats du vote NU7

Le vote NU7 s’est terminé le 14 septembre 2026. Selon [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings), environ 2,4 millions de ZEC ont participé, soit près des deux tiers des 3,6 millions de ZEC admissibles au bloc de référence. Ce résultat dépasse largement le quorum de 1 000 000 de ZEC.

| Question | Résultat |
|---|---|
| Temps de bloc | 99,9 % ont soutenu sa réduction de 75 à 25 secondes |
| Halvings | 98,9 % ont voté pour conserver les halvings de type Bitcoin plutôt que d’adopter une courbe d’émission plus régulière |
| Réémission des frais (mécanisme de durabilité du réseau) | 96,6 % ont voté pour reporter la réémission des frais collectés jusqu’en février 2031 |
| Calendrier de NU7 | Environ 99,3 % ont voté pour lancer NU7 dès que possible, en abandonnant toute fonctionnalité qui ne serait pas prête avant la date limite du 30 septembre |
| Sprout | Les votants ont soutenu la désactivation des transactions Sprout (aucun pourcentage n’a été communiqué) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) rapporte les mêmes résultats et précise que les groupes consultatifs avaient privilégié un démarrage plus précoce de la réémission des frais. NU7 a été activé le 6 novembre 2026, avec des blocs cibles de 25 secondes et une répartition des frais de transaction alimentant une réserve à partir de février 2031 environ ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Consultez [NU7](/start-here/network-upgrades) pour en savoir plus sur la mise à niveau.

## Pourquoi le vote privé est difficile

Un bon vote des détenteurs de ZEC doit réunir quatre conditions à la fois, et les méthodes évidentes pour y parvenir sont incompatibles.

1. Pondérer le vote selon les avoirs, afin que détenir davantage de ZEC donne plus de poids.
2. Préserver le secret du choix, afin que personne ne sache comment vous avez voté.
3. Préserver la confidentialité du solde, afin que personne ne sache combien de ZEC vous détenez.
4. Garantir un décompte exact et vérifiable que chacun peut contrôler.

Pour pondérer le vote selon les avoirs, il semble nécessaire de connaître le solde de chacun. Pour compter les bulletins, il semble nécessaire de les ouvrir. Procéder de manière naïve révélerait précisément les informations privées qu’un [pool protégé](/using-zcash/shielded-pools) vise à protéger, et les votes précédents des détenteurs de ZEC ont effectivement révélé des informations sur les soldes pour cette raison. Le vote protégé résout ce dilemme grâce aux mêmes outils que ceux utilisés pour les paiements protégés : les [preuves à divulgation nulle de connaissance](/zcash-tech/zk-snarks), les nullifiers et le chiffrement.

## L’idée générale : une urne qui compte elle-même

> Un sas comptable permet de compter ce qui passe par un coffre bancaire sans voir ce qu’il contient. Une urne protégée va encore plus loin : elle additionne les votes scellés sans jamais les ouvrir.

Imaginez une urne dotée de trois pouvoirs inhabituels. Elle peut ajouter une enveloppe scellée au total en cours sans l’ouvrir. Un groupe de responsables, dont aucun ne détient seul la clé, ne révèle ensuite que les résultats finaux. Et avant de pouvoir déposer une enveloppe, vous prouvez discrètement que vous déteniez des ZEC à un moment précis dans le passé et que vous n’avez pas déjà voté, sans montrer quelles pièces vous appartiennent. La suite explique comment cette urne est réellement construite.

## Admissibilité et bloc de référence

Pour chaque tour de vote, une hauteur de référence est fixée : un seul bloc du réseau principal de Zcash. Votre poids correspond au solde protégé disponible dans le pool [Ironwood](/zcash-tech/ironwood) à ce bloc. La règle est simple : un Ironwood ZEC au bloc de référence équivaut à un vote. Pour le vote sur le périmètre de NU7, le bloc de référence était le bloc 3 459 350 du réseau principal, atteint vers le 24 août 2026 à 19 h 00 UTC. Le vote était ouvert jusqu’au 14 septembre 2026 à 19 h 00 UTC. Seuls les fonds protégés disponibles sont pris en compte : les ZEC transparentes ne participent donc pas.

1. Vos fonds ne sont jamais déplacés ni bloqués. L’admissibilité est fixée au bloc de référence. Vous pouvez donc dépenser ou déplacer vos ZEC immédiatement après sans que cela ait d’incidence sur votre vote.
2. Aucune inscription n’est nécessaire. Il suffit de fixer une hauteur de référence, ce qui simplifie le processus et évite de révéler qui a l’intention de voter.

## Prouver votre solde sans le révéler

Lorsque vous votez, votre portefeuille produit une preuve à divulgation nulle de connaissance attestant qu’au bloc de référence, vous contrôliez une ZEC protégée non dépensée. Cette preuve établit auprès du système de décompte privé que le solde est valide et en indique le montant, sans révéler aucune note ni produire de transaction sur le réseau principal de Zcash.

Cette preuve crée un crédit de vote sur la chaîne de vote, d’un montant égal à votre solde au bloc de référence. Ce crédit est détenu par une nouvelle clé de vote générée par votre portefeuille pour ce seul tour. Comme cette clé est nouvelle et n’est pas associée à vos adresses Zcash, rien sur la chaîne de vote ne permet de remonter jusqu’à vos véritables notes. Par conception, votre identité on-chain et votre bulletin sont impossibles à relier.

## Empêcher le double vote en préservant la confidentialité

Pour empêcher quiconque de voter deux fois avec les mêmes pièces, le système doit confirmer que les notes correspondant à votre solde n’avaient pas été dépensées au bloc de référence. Sur le réseau principal, cela se fait en révélant le nullifier d’une note, son marqueur unique de dépense, que les nœuds complets vérifient pour éviter toute réutilisation. Mais révéler votre nullifier ici relierait directement votre bulletin à vos notes.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Le protocole prouve donc le contraire en privé. Il établit une liste de tous les nullifiers déjà utilisés au bloc de référence, puis votre portefeuille prouve à divulgation nulle de connaissance que le nullifier de votre note ne figure pas dans cette liste. Il démontre ainsi que la note n’a pas été dépensée sans révéler de quelle note il s’agit.

Un problème subsiste. Si vous récupérez auprès d’un serveur la partie nécessaire de cette liste, vous lui révélez votre nullifier, et la liste complète est volumineuse. La [récupération privée d’informations](/zcash-tech/private-information-retrieval) (PIR) résout ces deux problèmes : votre portefeuille récupère exactement les données dont il a besoin tout en masquant cryptographiquement celles qu’il a demandées. Le résultat est vérifié par rapport à un résumé publié de la liste des nullifiers, de sorte qu’un serveur malhonnête ne peut pas falsifier le résultat.

## Soumettre un bulletin chiffré

Pour chaque question, votre portefeuille effectue trois opérations.

1. Il chiffre le poids de votre vote à l’intention du comité de décompte à l’aide du chiffrement homomorphe, une forme de chiffrement dont les textes chiffrés peuvent être additionnés sans être déchiffrés. C’est ce qui permet à l’urne de totaliser des votes qu’elle ne peut pas lire.
2. Il divise votre vote en 16 parts distinctes, afin que même un comité entièrement complice ait du mal à reconstituer le poids du vote d’une personne.
3. Il soumet ces parts à des moments choisis au hasard par l’intermédiaire de plusieurs serveurs, afin qu’un observateur ne puisse pas déterminer, à partir de leur heure d’arrivée, qu’elles appartiennent au même votant.

Chaque part est accompagnée de sa propre preuve à divulgation nulle de connaissance, attestant qu’elle constitue un élément valide d’un bulletin légitime. Personne ne peut donc ajouter des votes sans contrepartie. Les parts vérifiées sont additionnées de manière homomorphe au total chiffré en cours pour la réponse choisie.

## Compter sans ouvrir les bulletins

Le décompte est effectué par une autorité électorale distribuée : au moins 10 validateurs de la chaîne de vote, dont aucun ne peut déchiffrer quoi que ce soit à lui seul. Au début d’un tour, ils organisent ensemble une cérémonie de génération de clés qui produit une clé de chiffrement. La clé de déchiffrement correspondante est répartie entre eux et n’est jamais réunie en un seul endroit.

> Aucun responsable ne détient seul la clé. L’urne ne s’ouvre que lorsque les deux tiers d’entre eux utilisent leurs clés ensemble. Même alors, elle ne révèle que les résultats.

À la clôture du tour, les totaux chiffrés sont déjà établis grâce à l’addition homomorphe décrite ci-dessus. Chaque validateur publie un déchiffrement partiel accompagné d’une preuve attestant qu’il a été effectué correctement. Dès qu’au moins deux tiers des validateurs ont contribué, leurs parts sont combinées pour produire le décompte final en clair de chaque question, et rien d’autre n’est jamais déchiffré. N’importe quel nœud complet peut alors vérifier la preuve combinée d’exactitude, afin que le public puisse contrôler le décompte sans faire confiance aux validateurs.

## Qui l’exécute et ce que ces acteurs ne peuvent pas faire

La conception sépare deux rôles afin qu’aucun groupe ne dispose d’un pouvoir excessif.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Le groupe multisignature de coordination est composé de 2 membres sur 5, représentant Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs) et Valar Group. Il décide quelles questions sont soumises à la chaîne et atteste la clé de chiffrement de chaque tour, mais il ne peut ni voir, ni modifier, ni bloquer les votes individuels. Toute personne qui désapprouve les questions peut exécuter sa propre chaîne de vote, puisque le logiciel est ouvert et sans permission.

Les validateurs sont les 10 nœuds ou plus qui détiennent la clé de déchiffrement répartie et effectuent le déchiffrement à seuil. Ils ne peuvent ni déchiffrer les bulletins individuels ni fabriquer un faux décompte, car chaque déchiffrement est accompagné d’une preuve publique d’exactitude.

## À quoi sert le quorum

Les organisateurs fixent un seuil de participation : les résultats du vote ne sont considérés comme représentatifs des détenteurs de ZEC que si au moins 1 000 000 de ZEC participent à au moins une question, abstentions comprises. Le quorum ne tranche aucune question et ne s’applique pas à chaque question séparément. Il s’agit d’une vérification unique portant sur l’ensemble du vote, afin de ne prendre un résultat au sérieux que lorsqu’un montant substantiel de ZEC est représenté. En dessous de ce seuil, le résultat n’est pas considéré comme un signal significatif.

## Ce que ce protocole ne protège pas

Comprendre la conception implique d’en connaître clairement les limites.

1. Il s’agit d’un signal, et non d’une décision contraignante. Le vote des détenteurs de ZEC mesure une opinion pondérée par les avoirs et alimente le Zcash processus normal de [gouvernance](/zcash-community/zcash-governance), au lieu de le remplacer.
2. Le vote est pondéré par les avoirs, de sorte que l’influence dépend des fonds détenus. Une participation plus facile peut augmenter le taux de participation, mais ne change pas la concentration des ZEC.
3. L’ordre du jour est défini par le groupe multisignature de coordination, qui choisit les questions proposées. Ce groupe ne peut pas intervenir sur les votes, et chacun peut exécuter une chaîne concurrente, mais le choix des questions reste un levier d’influence.
4. Le décompte nécessite que les validateurs soient en ligne. Pour produire les résultats, au moins les deux tiers d’entre eux doivent coopérer. Une panne importante ou un refus coordonné pourrait donc retarder la publication des résultats.
5. La confidentialité du solde en cas de collusion totale repose sur plusieurs couches de protection, et non sur une garantie formelle. Si l’ensemble du comité reconstituait secrètement la clé, la division en parts et leur soumission à des moments différents seraient les mécanismes qui protègent votre solde. Les concepteurs reconnaissent que ces protections sont plus faibles en cas de collusion. L’analyse sophistiquée du trafic représente un risque résiduel.
6. Le système comporte plus d’éléments mobiles que l’ancienne conception. Les serveurs PIR, les serveurs de soumission, une nouvelle clé de vote et les preuves en plusieurs étapes sont autant de points où des bogues ou une mauvaise configuration peuvent survenir. Le système est à code source ouvert et certaines parties ont fait l’objet d’audits indépendants, ce qui permet de gérer ce risque sans toutefois l’éliminer.

Ce qu’il protège, de manière robuste et vérifiable, ce sont les deux éléments les plus importants : votre bulletin ne peut pas être relié à votre identité, et seuls les résultats finaux sont révélés.

## Glossaire

| Terme | Explication simple |
|---|---|
| Chaîne de vote | Une blockchain distincte, créée par Valar Group, qui exécute le vote. Vos notes Zcash ne sont jamais déplacées sur cette chaîne |
| Hauteur de référence | Le bloc du réseau principal dont les soldes déterminent le poids des votes (bloc 3 459 350 pour le vote NU7) |
| Nullifier | Marqueur unique de dépense d’une note. Le révéler relierait un bulletin à une note ; le vote prouve donc plutôt que la note ne figure pas dans une liste |
| Récupération privée d’informations (PIR) | Récupération de données auprès d’un serveur tout en masquant celles que vous avez demandées |
| Chiffrement homomorphe | Chiffrement dont les textes chiffrés peuvent être additionnés sans être déchiffrés |
| Groupe multisignature de coordination | Le groupe composé de 2 membres sur 5 qui autorise les questions et la clé du tour, mais ne peut ni voir ni modifier les votes |
| Autorité électorale | Les 10 validateurs ou plus qui détiennent ensemble la clé de déchiffrement répartie et ne révèlent que les résultats finaux |
| Déchiffrement à seuil | Récupération d’un résultat uniquement lorsque suffisamment de détenteurs de parts de clé coopèrent, ici les deux tiers |
| Quorum | Participation minimale de 1 000 000 de ZEC pour que le vote soit considéré comme représentatif |

## Questions fréquentes

<FaqItem q="Do my coins move or get locked when I vote?">

Non. L’admissibilité est mesurée au bloc de référence : vos ZEC restent donc disponibles et ne sont pas déplacés. Le vote produit des preuves sur une chaîne distincte, et non une transaction Zcash.

</FaqItem>

<FaqItem q="Can anyone tell how I voted or how much I hold?">

Non. Les bulletins sont chiffrés et seuls les résultats agrégés sont déchiffrés. Votre vote est impossible à relier à votre identité, et votre solde est réparti en 16 parts soumises à différents moments pour le protéger même contre un comité complice.

</FaqItem>

<FaqItem q="What stops someone voting twice, or voting with coins they do not have?">

Chaque bulletin comporte des preuves à divulgation nulle de connaissance attestant qu’il est adossé à un solde réel et non dépensé au bloc de référence. Une preuve de non-appartenance fondée sur la PIR démontre que la note sous-jacente n’a pas déjà été dépensée, sans révéler de quelle note il s’agit.

</FaqItem>

<FaqItem q="Who counts the votes?">

Un groupe distribué d’au moins 10 validateurs, dont aucun ne peut déchiffrer quoi que ce soit seul. Les deux tiers doivent coopérer pour révéler les résultats, et chaque déchiffrement est accompagné d’une preuve publique d’exactitude.

</FaqItem>

<FaqItem q="Is the result binding?">

Il s’agit d’un signal mesurant l’opinion des détenteurs de ZEC et pondéré par leurs avoirs. Il éclaire le processus de gouvernance normal de Zcash au lieu d’entraîner automatiquement un changement.

</FaqItem>

<FaqItem q="Can I run or audit this myself?">

Oui. Valar Group publie le logiciel de la chaîne de vote, les circuits, le système PIR et un outil d’audit des résultats. Chacun peut les examiner et les exécuter.

</FaqItem>

## Vérifiez votre compréhension

**Si chaque bulletin est chiffré et chaque votant anonyme, comment chacun peut-il s’assurer que les résultats publiés sont exacts et que personne n’a voté deux fois ?**

Trois preuves font le travail. Chaque bulletin comporte une preuve à divulgation nulle de connaissance attestant qu’il est adossé à un solde réel au bloc de référence, afin qu’aucun vote sans contrepartie ne soit comptabilisé. Une preuve de non-appartenance fondée sur la PIR démontre que la note correspondante n’avait pas été dépensée, ce qui empêche le double vote sans révéler la note. Enfin, lorsque les validateurs déchiffrent les résultats, chacun publie une preuve d’exactitude, afin que n’importe quel nœud complet puisse confirmer que les nombres finaux ont été honnêtement déchiffrés à partir des bulletins chiffrés.

## Ressources

- [NU7 Annonce du vote des détenteurs de ZEC (Valar Group et Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - la publication sur le forum qui définit le périmètre du vote, la hauteur de référence et le calendrier
- [La chaîne de vote des détenteurs de ZEC : conception technique](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - la description du protocole sur laquelle cette page s’appuie
- [Valar Group Documentation sur le vote protégé](https://valargroup.gitbook.io/shielded-vote-docs) - la référence à jour pour la chaîne de vote
- [Valar Group Code du vote et audits (GitHub)](https://github.com/valargroup/vote-sdk) - l’implémentation à code source ouvert et ses audits

## Pages associées

- [Récupération privée d’informations](/zcash-tech/private-information-retrieval) - la technique de preuve de non-appartenance qui permet d’empêcher le double vote tout en préservant la confidentialité
- [Ironwood](/zcash-tech/ironwood) - le pool protégé dont les soldes déterminent le poids des votes
- [zk-SNARKs](/zcash-tech/zk-snarks) - le système de preuve qui sous-tend les preuves de solde et d’admissibilité
- [Pools protégés](/using-zcash/shielded-pools) - ce qu’est un solde protégé et pourquoi il reste confidentiel
- [Zcash Aperçu du financement et de la gouvernance](/zcash-community/zcash-governance) - comment ce signal d’opinion s’inscrit dans le processus décisionnel plus large de Zcash
- [Shielded Labs](/zcash-organizations/shielded-labs) - l’un des cinq membres du groupe multisignature de coordination
