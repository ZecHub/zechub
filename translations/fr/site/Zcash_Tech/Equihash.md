<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Equihash

> Equihash est le casse-tête de preuve de travail que Zcash les mineurs résolvent pour produire des blocs. Zcash l’utilise avec les paramètres n = 200 et k = 9 depuis le lancement de la chaîne en octobre 2016.

Ce que vous allez découvrir : quel casse-tête un mineur Equihash résout réellement, pourquoi sa résolution demande beaucoup de mémoire alors que sa vérification en demande presque aucune, où se trouve la solution dans un bloc, comment la difficulté permet de produire des blocs toutes les 25 secondes et comment s’est achevé le débat de 2018 sur le matériel de minage.

Equihash est une preuve de travail exigeant beaucoup de mémoire, conçue par Alex Biryukov et Dmitry Khovratovich de l’Université du Luxembourg et présentée au symposium NDSS en février 2016. Elle repose sur le problème généralisé des anniversaires : parmi une longue liste de chaînes pseudoaléatoires, il faut trouver un petit groupe dont le XOR est nul. Les développeurs de Zcash l’ont ajoutée à l’alpha du testnet en avril 2016, en remplacement de la preuve de travail SHA-256d utilisée par Bitcoin. La [spécification du protocole](https://zips.z.cash/protocol/protocol.pdf) résume l’objectif : Zcash « tenter de résoudre le problème de la centralisation du minage grâce à l’algorithme de preuve de travail exigeant beaucoup de mémoire Equihash ».

Pourquoi est-ce important ? La preuve de travail rend coûteuse la réécriture de l’historique de Zcash. Chaque bloc doit contenir une solution Equihash valide, et les nœuds suivent la chaîne valide ayant accumulé le plus de travail. Le choix du casse-tête détermine également quel matériel peut miner, raison pour laquelle Equihash a été au cœur de l’un des plus grands débats de la communauté.

## En bref

- **De quoi s’agit-il ?** Une preuve de travail exigeant beaucoup de mémoire, fondée sur le problème généralisé des anniversaires ([Biryukov et Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Version de Zcash :** n = 200 et k = 9 sur Mainnet et Testnet. Une solution contient 512 positions dans une liste de 2 097 152 chaînes de 200 bits chacune, générées avec BLAKE2b à partir de l’en-tête du bloc.
- **Asymétrique par conception :** les solveurs du défi de minage Zcash de 2016 avaient besoin d’au moins 144 Mio de mémoire vive pour trouver presque toutes les solutions ; une exécution trouve en moyenne environ 1,88 solution. Un nœud vérifie une solution en recalculant seulement 512 chaînes.
- **Vérification du bloc :** la solution de 1 344 octets est intégrée à l’en-tête du bloc, et le hachage SHA-256d de l’en-tête entier doit être inférieur ou égal à la cible encodée dans `nBits`.
- **Difficulté :** recalculée après chaque bloc. Depuis [NU7](./NU7.md), elle vise un bloc toutes les 25 secondes et se fonde sur la moyenne des 102 derniers blocs.
- **ASIC :** le matériel de minage Equihash est arrivé en 2018. Un panel communautaire organisé par Zcash Foundation a ensuite voté contre le fait de faire de la résistance aux ASIC une priorité, et Zcash n’a jamais modifié sa preuve de travail.
- **Perspectives :** [Crosslink](./Crosslink_Protocol.md), une proposition de Shielded Labs, ajouterait la finalité par preuve d’enjeu tout en conservant le minage par preuve de travail. Elle n’est pas active sur Mainnet.

## Analogie visuelle

Imaginez que l’on vous distribue environ deux millions de cartes, chacune imprimée d’un motif aléatoire de 200 symboles qui dépend du bloc que vous voulez miner. Votre tâche consiste à trouver 512 cartes dont les motifs s’annulent complètement lorsqu’on les empile. En pratique, on procède par tours : on associe les cartes dont les 20 premiers symboles correspondent, puis on associe ces paires selon les 20 symboles suivants, et ainsi de suite, pour un total de neuf tours. Il vous faut une très grande table pour étaler les cartes : cette table représente la mémoire. La personne qui vérifie votre réponse n’a besoin d’aucune table : vous lui donnez les numéros des 512 cartes, elle réimprime ces cartes et vérifie que les motifs s’annulent et que les paires ont été formées dans le bon ordre.

## Comment un mineur trouve une solution

Les règles figurent aux sections 7.7.1 et 5.4.1.11 de la [spécification du protocole](https://zips.z.cash/protocol/protocol.pdf).

1. **Prenez l’en-tête sans la solution.** L’entrée comprend la version du bloc, le hachage du bloc précédent, la racine Merkle, le hachage des engagements du bloc, l’heure, `nBits` et un nonce de 32 octets.
2. **Générez la liste.** BLAKE2b, personnalisé avec `ZcashPoW` et les valeurs de n et k, est appliqué à cette entrée accompagnée d’un compteur. Chaque appel produit 50 octets, soit deux chaînes de 200 bits ; 1 048 576 appels génèrent donc toute la liste des 2 097 152 chaînes.
3. **Parcourez la liste.** Trouvez 512 positions distinctes dans la liste dont les chaînes ont un XOR nul. Equihash ajoute des règles appelées « liaison à l’algorithme » : dans la solution, chaque groupe aligné de 2, 4, 8 chaînes, et ainsi de suite jusqu’à 256, doit déjà avoir un XOR commençant par 20, 40, 60 bits nuls, et ainsi de suite jusqu’à 160 bits ; les deux moitiés de chaque groupe doivent également suivre un ordre fixe. Les concepteurs ont ajouté ces règles pour empêcher d’autres méthodes de produire à peu de frais de nombreuses solutions supplémentaires à partir de la même liste et pour éviter qu’un même ensemble de positions soit soumis à nouveau dans un ordre différent.
4. **Encodez la solution.** Chaque position est écrite sous forme d’un nombre de 21 bits. 512 fois 21 bits représentent 1 344 octets.
5. **Vérifiez la difficulté.** Insérez la solution dans l’en-tête et hachez l’en-tête entier avec SHA-256d. Si le résultat est inférieur ou égal à la cible, le bloc passe la vérification de preuve de travail. Sinon, modifiez le nonce et recommencez. Chaque exécution trouve en moyenne environ 1,88 solution valide ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), et chacune est testée séparément par rapport à la cible.

## Où se trouve la solution dans un bloc

L’en-tête d’un bloc Zcash reprend la structure de Bitcoin, avec un champ d’engagement supplémentaire, un nonce plus long et l’ajout de la solution Equihash (spécification du protocole, section 7.6).

| Champ | Octets | Contenu |
|---|---|---|
| `nVersion` | 4 | Version du bloc, actuellement 4 |
| `hashPrevBlock` | 32 | Hachage SHA-256d de l’en-tête du bloc précédent |
| `hashMerkleRoot` | 32 | Racine Merkle des transactions du bloc |
| `hashBlockCommitments` | 32 | Depuis NU5, hachage de la racine de l’historique de la chaîne et de la racine des données d’autorisation des transactions ([ZIP 244](https://zips.z.cash/zip-0244)) ; les mises à niveau précédentes utilisaient ce champ pour d’autres racines |
| `nTime` | 4 | Horodatage, en temps Unix |
| `nBits` | 4 | Cible sous forme compacte, au même format que Bitcoin |
| `nNonce` | 32 | Champ libre que le mineur modifie entre les tentatives (4 octets dans Bitcoin) |
| `solutionSize` | 3 | Toujours 1 344 |
| `solution` | 1 344 | La solution Equihash |

Cela représente 1 487 octets par en-tête. Le champ de taille doit utiliser l’encodage le plus court possible. La spécification en explique la raison : sinon, un mineur pourrait tester plusieurs encodages d’une même solution par rapport à la cible, au lieu d’un seul.

## Pourquoi la résolution demande de la mémoire alors que la vérification n’en demande pas

- **Résolution.** La méthode par tour (l’algorithme de Wagner) conserve en mémoire la liste entière et les combinaisons qu’elle construit, puis les trie à chaque tour. Une [analyse publiée par Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) en novembre 2016, financée par la société Zcash, a établi que les solveurs soumis au Zcash[défi de minage open source](https://zodl.com/open-source-miner-winners/) devaient disposer d’au moins 144 MiB pour trouver efficacement presque toutes les solutions, et qu’une version limitée à 128 MiB pouvait tout de même en trouver 97 %.
- **Vérification.** Un nœud recalcule uniquement les 512 chaînes désignées dans la solution et vérifie les règles de XOR et d’ordre. L’article Equihash qualifie la vérification d’« instantanée », puisqu’elle ne nécessite qu’un hachage par chaîne dans la solution : 512 pour Zcash.
- **Davantage de mémoire n’accélère pas le calcul.** Au-delà du minimum, la mémoire supplémentaire n’apporte qu’un léger avantage, principalement en permettant à une machine d’exécuter plusieurs instances du solveur à la fois (Openwall).
- **Une heuristique, pas une preuve.** Les concepteurs de Equihash ont avancé que l’utilisation de moins de mémoire exige beaucoup plus de calculs. Une [note de 2017](https://doi.org/10.1145/3140649.3140652) de Leo Alcock et Ling Ren a souligné qu’aucune limite à ce compromis n’est connue, indiqué que ses résultats ne révèlent aucune menace immédiate et conclu que Equihash doit être considéré comme un schéma heuristique sans garanties de sécurité formellement démontrées.

## Difficulté et cadence des blocs

Contrairement à Bitcoin, Zcash recalcule la cible, et donc la difficulté, après chaque bloc. La règle se fonde sur DigiShield v3/v4, avec quelques simplifications (spécification du protocole, section 7.7.3) :

1. Calculez la cible moyenne des 102 derniers blocs (17 avant NU7).
2. Mesurez le temps pris par ces blocs en utilisant l’horodatage médian de 11 blocs à chaque extrémité de la fenêtre plutôt que des horodatages individuels.
3. Atténuez l’écart par rapport au temps attendu : seul un quart de cet écart est pris en compte.
4. Limitez le résultat à une valeur comprise entre 84 % et 132 % du temps attendu. La nouvelle cible peut donc être au maximum 16 % inférieure ou 32 % supérieure à la cible moyenne.
5. Ajustez la cible moyenne en fonction du rapport entre le temps mesuré et le temps attendu, sans jamais dépasser la cible la plus facile autorisée par les règles.

Le temps attendu entre deux blocs a changé deux fois :

| À partir de | Intervalle visé | Fenêtre de calcul |
|---|---|---|
| Lancement, octobre 2016 | 150 secondes | 17 blocs (2 550 secondes) |
| [Blossom](./Blossom.md), bloc 653 600, décembre 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | 75 secondes | 17 blocs (1 275 secondes) |
| [NU7](./NU7.md), bloc 3 543 405, novembre 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | 25 secondes | 102 blocs (2 550 secondes) |

[ZIP 218](https://zips.z.cash/zip-0218) a porté la fenêtre à 102 blocs afin que la difficulté soit de nouveau lissée sur 2 550 secondes réelles, comme au lancement. Deux raisons sont avancées : ne pas faciliter les attaques par manipulation de la difficulté et réduire les variations à court terme de la cadence des blocs.

Autres règles importantes pour les mineurs :

- **Horodatages :** l’heure d’un bloc doit être postérieure à l’heure médiane des 11 blocs précédents et ne pas la dépasser de plus de 90 minutes. Les nœuds refusent également les blocs dont l’horodatage dépasse de plus de deux heures leur propre horloge.
- **Testnet uniquement :** un bloc Testnet dont l’heure dépasse de plus de 450 secondes celle du bloc précédent peut être miné à la difficulté minimale. Mainnet n’a pas cette règle.
- **La meilleure chaîne :** chaque bloc compte comme une quantité de travail inversement proportionnelle à sa cible, et les nœuds suivent la chaîne valide qui totalise le plus de travail.

## Le minage en pratique

- **Les pools** communiquent avec les mineurs au moyen de la version Zcash du protocole Stratum, [ZIP 301](https://zips.z.cash/zip-0301). Le pool fixe la première partie du nonce de 32 octets pour chaque connexion, afin que les mineurs ne répètent pas le travail des autres, et le mineur fait varier le reste. Le pool envoie une cible avec `mining.set_target`, et le mineur soumet chaque solution qui l’atteint avec `mining.submit`. Ces soumissions sont les parts que le pool comptabilise lorsqu’il rémunère les mineurs.
- **Le hashrate** se mesure en solutions par seconde (Sol/s) et en multiples de cette unité, comme kSol/s. Il ne peut pas être comparé au nombre de hachages par seconde utilisé pour les cryptomonnaies fondées sur SHA-256.
- **Matériel :** les GPU et les CPU peuvent toujours exécuter des solveurs Equihash, mais ils sont en concurrence avec les ASIC Equihash sur le même réseau. Le guide du minage [Zcash](/using-zcash/zcash-mining-guide) traite du matériel, des pools et de la rentabilité.

## Les ASIC et le débat de 2018

- **Avril 2016 :** l’article de Zcash Company, [Pourquoi Equihash ?](https://zodl.com/why-equihash/), indiquait que l’entreprise jugeait peu probable l’apparition d’ASIC rentables « dans un avenir prévisible » et qu’elle pourrait changer de nouveau la preuve de travail si elle découvrait une faille dans Equihash.
- **Novembre 2016 :** l’analyse de [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) notait que Equihash exige beaucoup de mémoire, mais pas de mémoire séquentielle, et prévoyait l’apparition de matériel de minage spécialisé « si et quand les incitations seraient jugées suffisantes ».
- **Mai 2018 :** Bitmain [a annoncé](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) l’Antminer Z9 mini, un ASIC pour Equihash dont l’expédition était prévue en juin. Le [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) a déclaré qu’il étudierait la résistance aux ASIC et préparerait un ZIP s’il estimait cela nécessaire. Zcash Company [a indiqué](https://zodl.com/zcash-company-statement-on-asics/) qu’elle ne prenait pas position sur le plan technique pendant l’expédition de Overwinter et Sapling, mais qu’elle envisagerait une mise à niveau passant par le processus ZIP.
- **Juin 2018 :** à Zcon0, à Montréal, un panel de gouvernance communautaire organisé par Zcash Foundation a voté par 45 voix contre 19 contre la priorité à la résistance aux ASIC, et par 38 voix contre 26 en faveur de l’étude d’options à plus long terme ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Résultat :** aucun changement. La spécification actuelle du protocole définit toujours n = 200 et k = 9. D’autres cryptomonnaies ayant repris les paramètres de Zcash ont fait leurs propres choix : Bitcoin Gold, par exemple, [a annoncé en juin 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) son passage à Equihash avec n = 144 et k = 5.

## Equihash et l’avenir de Zcash

- **NU7 n’a pas touché au casse-tête.** Pour les mineurs, cette mise à niveau a modifié l’intervalle entre les blocs, la fenêtre de calcul, la récompense de bloc et le partage des frais. Les paramètres Equihash sont restés les mêmes.
- **Crosslink conserve le minage.** La FAQ [Crosslink de Shielded Labs](https://shieldedlabs.net/crosslink-faq/) indique que Zcash « reste une blockchain à preuve de travail » selon sa conception : les mineurs produisent toujours les blocs, tandis que des finaliseurs soutenus par des ZEC en staking ajoutent à leurs côtés une couche de finalité. Crosslink reste une proposition. Il faudrait un ZIP ainsi qu’un soutien important de la communauté et des détenteurs de cryptomonnaie pour qu’elle puisse faire partie d’une mise à niveau du réseau.

## Erreurs courantes

- **« Equihash est une fonction de hachage. »** C’est un casse-tête de preuve de travail. Il utilise BLAKE2b pour générer sa liste, et la vérification finale de difficulté utilise SHA-256d.
- **« Equihash ne peut pas être miné avec des ASIC. »** C’est possible. Des ASIC Equihash sont vendus depuis 2018.
- **« Plus de mémoire vive signifie un taux de hachage plus élevé. »** Seulement jusqu’à la quantité nécessaire au solveur. Ensuite, la mémoire supplémentaire permet surtout d’exécuter davantage d’instances du solveur.
- **« Sol/s, c’est la même chose que H/s. »** Non. Sol/s compte les solutions Equihash, et une exécution du solveur en trouve environ deux.
- **« NU7 a changé l’algorithme de minage. »** Non. L’ajustement de la difficulté a réduit le travail nécessaire par bloc pour atteindre des blocs espacés de 25 secondes, mais les mineurs résolvent le même casse-tête.
- **« Crosslink remplacera les mineurs. »** Pas selon ses concepteurs. Il ajoute une couche de finalité à la preuve de travail.

## Glossaire

| Terme | Signification en termes simples |
|---|---|
| Proof of work (PoW) | Casse-tête coûteux à résoudre et peu coûteux à vérifier, utilisé pour décider qui ajoute le prochain bloc |
| Equihash | Preuve de travail exigeant beaucoup de mémoire qu’utilise Zcash, avec n = 200 et k = 9 |
| Generalized birthday problem | Recherche de plusieurs chaînes dans une liste dont le XOR est nul ; le problème mathématique sur lequel Equihash repose |
| Wagner's algorithm | Méthode tour par tour pour résoudre le problème généralisé des anniversaires |
| Algorithm binding | Règles Equihash supplémentaires qui n’acceptent que les solutions conformes à la structure produite par la méthode tour par tour |
| Nonce | Champ de 32 octets de l’en-tête que le mineur modifie entre les tentatives |
| Target | Nombre que le hachage de l’en-tête ne doit pas dépasser ; une cible plus basse signifie une difficulté plus élevée |
| `nBits` | Encodage compact de la cible enregistré dans chaque en-tête de bloc |
| Block target spacing | Temps moyen entre les blocs visé par l’ajustement de difficulté : 25 secondes depuis NU7 |
| Sol/s | Solutions par seconde, l’unité du taux de hachage Equihash |
| Stratum | Protocole utilisé par les pools et les mineurs pour partager le travail ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Puce conçue pour une seule tâche, ici la résolution de Equihash |

## FAQ

**Zcash a-t-il déjà changé sa preuve de travail ?** Non. Les paramètres n = 200 et k = 9 sont utilisés depuis le lancement. Blossom et NU7 ont changé la fréquence d’arrivée des blocs, pas le casse-tête.

**Pourquoi l’en-tête d’un bloc Zcash est-il tellement plus volumineux que celui de Bitcoin ?** Principalement à cause de la solution Equihash de 1 344 octets et du nonce de 32 octets au lieu de 4.

**Pourquoi trouve-t-on parfois des blocs Testnet avec presque aucun travail ?** Testnet accepte un bloc à difficulté minimale si son horodatage dépasse de plus de 450 secondes celui du bloc précédent. Ce n’est pas le cas de Mainnet.

**Puis-je miner Zcash avec une carte graphique ?** Vous pouvez exécuter un solveur sur GPU, mais vous êtes en concurrence avec des ASIC sur le même réseau. Lisez d’abord le [Zcashguide de minage](/using-zcash/zcash-mining-guide) et vérifiez la rentabilité.

**Equihash a-t-il une incidence sur ma confidentialité ?** Non. La preuve de travail sécurise la production des blocs. Ce qu’une transaction révèle dépend des pools protégés et des types d’adresses qu’elle utilise ; consultez [Qui peut voir votre paiement Zcash ?](/start-here/who-can-see-your-zcash-payment) — en anglais, « Zcash payment ».

## Testez vos connaissances

1. Combien de positions dans la liste contient une solution Zcash Equihash, et pourquoi occupe-t-elle 1 344 octets ?
2. Quelles sont les deux vérifications auxquelles doit satisfaire la preuve de travail d’un bloc ?
3. Pourquoi NU7 a-t-il porté la fenêtre de calcul de 17 à 102 blocs ?
4. Qu’a décidé le panel communautaire de juin 2018 au sujet de la résistance aux ASIC ?

Réponses : (1) 512 positions de 21 bits chacune, soit 512 × 21 bits = 1 344 octets ; (2) la solution doit être une solution Equihash valide, et le hachage SHA-256d de l’en-tête entier doit être inférieur ou égal à la cible ; (3) pour lisser la difficulté sur 2 550 secondes réelles avec un intervalle de 25 secondes, afin de ne pas faciliter la manipulation de la difficulté et de réduire les variations de cadence des blocs ; (4) il a voté par 45 voix contre 19 contre la priorité à la résistance aux ASIC, et Zcash a conservé Equihash.

### Ressources

[Equihash : Preuve de travail asymétrique fondée sur le problème généralisé des anniversaires (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), version intégrale sur l’[Cryptology ePrint Archive](https://eprint.iacr.org/2015/946)

[Zcash Spécification du protocole, sections 7.6 et 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301 : ZcashProtocole Stratum](https://zips.z.cash/zip-0301)

[ZIP 208 : Intervalle cible réduit entre les blocs](https://zips.z.cash/zip-0208)

[ZIP 218 : Intervalle cible de 25 secondes entre les blocs](https://zips.z.cash/zip-0218)

[Nouvelle version alpha : Equihash et récompense des fondateurs (avril 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Pourquoi Equihash ? (avril 2016)](https://zodl.com/why-equihash/)

[Analyse de l’utilisation du schéma de preuve de travail Equihash par Zcash (Openwall, novembre 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Annonce des lauréats du défi de minage open source (décembre 2016)](https://zodl.com/open-source-miner-winners/)

[Note sur la sécurité de Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[Bitmain dernier ASIC pour cryptomonnaies peut miner Zcash (CoinDesk, mai 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Le rôle de Zcash Foundation dans le débat sur la résistance aux ASIC de Zcash (mai 2018, archivé)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Déclaration de Zcash Company sur les ASIC (mai 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash vote contre la résistance aux ASIC, au bénéfice des grands mineurs (CoinDesk, juin 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[FAQ de Crosslink (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Pages connexes

| Page | Raison du lien |
|---|---|
| [Zcashguide de minage](/using-zcash/zcash-mining-guide) | comment connecter du matériel de minage à un pool |
| [Zcashpools de minage](/using-zcash/zcash-mining-pools) | pools qui acceptent les mineurs Equihash |
| [NU7](./NU7.md) | la mise à niveau qui a ramené l’intervalle entre les blocs à 25 secondes |
| [Blossom](./Blossom.md) | la mise à niveau qui a réduit l’intervalle entre les blocs de 150 à 75 secondes |
| [Ce que changent vraiment les blocs de 25 secondes](/research/what-25-second-blocks-actually-change) | la fenêtre de calcul de la difficulté et les blocs périmés après NU7 |
| [Crosslink protocole](./Crosslink_Protocol.md) | la couche de finalité proposée qui viendrait compléter la preuve de travail |
| [Fonctions de hachage](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 et les autres fonctions de hachage sur lesquelles repose Zcash |

---
