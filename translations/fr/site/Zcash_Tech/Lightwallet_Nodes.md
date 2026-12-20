<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>


# Zcash Nœuds pour clients légers

## En bref

* La plupart des gens utilisent Zcash avec un portefeuille léger, qui ne télécharge pas toute la blockchain. À la place, il communique avec un serveur qui a déjà effectué ce travail.
* Plusieurs serveurs open source implémentent le protocole des portefeuilles légers (`CompactTxStreamer` / ZIP-307) :
  - **lightwalletd** (original, Go) — le plus long historique ; la version v0.7.0 (décembre 2026) ajoute la prise en charge des adresses transparentes NU8 / post-quantiques.
  - **Zaino** (`zainod`, Rust) — indexeur conçu pour le monde post-zcashd ; remplacement direct de lightwalletd, désormais maintenu par Umbriel Systems Ltd.
  - ztreamer (Rust, Zcash Labs) — indexeur hautes performances qui alimente le réseau public [fastz.cash](https://fastz.cash) ; prend en charge les nœuds Zakura intégrés ou distants.
  - zingod (Zingo Labs) — indexeur de production à haut débit ; point de terminaison public à `zec.global`.
  - **Zinder** (Zcash Foundation, alpha) — indexeur auto-hébergé avec un adaptateur compatible lightwalletd et sa propre API plus riche.
  - **zero-indexer** (Shielded Labs) — interface spécialisée attestée qui regroupe et mélange les transactions aux frontières des pools (sas comptable) pour renforcer la confidentialité.
  - Autres options (expérimentales ou à leurs débuts) : zebrad natif CompactTxStreamer, lightwalletd-rs.
* Vos clés ne quittent jamais votre appareil, et le serveur ne peut ni dépenser vos fonds ni lire les montants et les mémos contenus dans les transactions entièrement protégées.
* Ce que le serveur peut facilement apprendre, c’est votre adresse IP et le moment où vous êtes actif : les transactions protégées préservent ce qui est inscrit sur la blockchain, mais pas votre connexion au serveur.
* Tor supprime l’identifiant IP ; cette fonctionnalité est disponible dans les portefeuilles basés sur `zcash_client_backend` et, dans ZODL, sous forme d’un réglage dans les paramètres avancés.
* ZODL pour Android (version 3.20.0 et ultérieure) masque aussi votre adresse IP par défaut grâce à une connexion privée via [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) : un relais voit votre adresse IP, mais pas vos requêtes, tandis que la passerelle de ZODL voit vos requêtes, mais pas votre adresse IP.
* Vous pouvez changer le serveur utilisé par votre portefeuille ou lancer le vôtre. Tous les serveurs ci-dessus sont open source et lisent les données depuis un nœud complet (Zebra ou Zakura).

## Explication détaillée

La plupart des gens utilisent Zcash avec un portefeuille léger, qui ne télécharge pas toute la blockchain. À la place, il communique avec un serveur qui a déjà effectué ce travail. Cette page explique ce que sont ces serveurs, ce qu’ils peuvent ou ne peuvent pas voir à votre sujet, comment faire passer votre connexion par Tor et comment changer le serveur utilisé par votre portefeuille.

Plusieurs logiciels servent couramment les portefeuilles légers aujourd’hui. **lightwalletd** est le service d’origine, écrit en Go. **Zaino** est un indexeur plus récent, écrit en Rust et créé dans le cadre des travaux de dépréciation de zcashd. **ztreamer** est un indexeur Rust hautes performances de Zcash Labs, qui alimente le réseau public fastz.cash. **zingod** est un indexeur de production de Zingo Labs. **Zinder** est l’indexeur auto-hébergé (alpha) de Zcash Foundation. **zero-indexer** est une interface spécialisée pour la confidentialité, développée par Shielded Labs pour les transactions aux frontières des pools. Il existe aussi des options expérimentales ou à leurs débuts (zebrad natif CompactTxStreamer, lightwalletd-rs).

### Rôle d’un serveur pour portefeuille léger

Un serveur pour portefeuille léger se place entre votre portefeuille et la blockchain Zcash et lui fournit une vue de la chaîne qui consomme peu de bande passante. Il remplit trois fonctions pour vous.

Il fournit des blocs compacts. Au lieu de blocs entiers, il envoie une forme compacte qui ne contient que les données dont un portefeuille a besoin pour détecter un paiement à son adresse protégée, repérer une dépense de ses notes et mettre à jour ses témoins.

Il relaie vos transactions. Lorsque vous envoyez des fonds, votre portefeuille transmet la transaction finalisée au serveur, qui la diffuse au réseau.

Il répond aux requêtes sur la chaîne, comme la hauteur actuelle et les informations sur les frais dont votre portefeuille a besoin.

Votre portefeuille effectue toujours localement les opérations privées. Il conserve vos clés, déchiffre les blocs à l’essai pour trouver vos notes et construit et signe les transactions sur votre appareil.

### Ce que le serveur peut et ne peut pas voir

C’est ici qu’il est facile de se tromper. Vos clés ne quittent jamais votre appareil, mais cela ne signifie pas que le serveur n’apprend rien à votre sujet.

La référence utilisée ici est le modèle de menace de l’application de portefeuille [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), qu’il vaut la peine de lire en entier si le sujet vous intéresse. Il décrit plusieurs types d’adversaires. Celui qui compte pour cette page peut observer le trafic entre votre portefeuille et Internet, ainsi qu’entre le serveur et Internet. L’exploitant du serveur se trouve nécessairement en partie dans cette position, puisque votre portefeuille s’y connecte directement.

Commençons par ce qui est protégé. Contre tous les adversaires du modèle, y compris celui qui a compromis le serveur, celui-ci « ne peut apprendre aucun des éléments cryptographiques de l’utilisateur (clés de dépense, clés pour lecture seule, phrase de récupération, etc.) », ne peut pas voler vos fonds et ne peut pas vous faire envoyer des fonds que vous n’aviez pas l’intention d’envoyer. Les montants et les mémos contenus dans les transactions entièrement protégées restent chiffrés.

Voyons ensuite ce qui n’est pas protégé. Le modèle de menace répertorie les faiblesses suivantes face à un adversaire qui observe le trafic :

| Faiblesse | Comment |
|:--|:--|
| Vous identifier | « L’adversaire connaît l’adresse IP de l’utilisateur, ce qui pourrait le mener à son identité réelle » |
| Déterminer approximativement où vous vous trouvez | Rechercher votre adresse IP « dans une base de données de géolocalisation pour estimer votre emplacement » |
| Savoir que vous avez envoyé ou reçu une transaction protégée, et à quel moment | L’envoi « consomme plus de bande passante, ce qui est visible même si la connexion est chiffrée ». Le modèle indique que le serveur lui-même peut voir que vous envoyez et recevez des transactions |
| Compter le nombre de transactions effectuées au fil du temps | Les mêmes schémas de consommation de bande passante, observés sur une plus longue période |
| Repérer des habitudes de paiement récurrentes | Observer les moments où l’activité se produit |
| Déterminer si une adresse vous appartient | Un adversaire qui connaît déjà une adresse « pourrait envoyer des fonds à cette adresse et surveiller les pics de consommation de bande passante » lorsque votre portefeuille la récupère |

Le modèle précise également que le cas courant suppose « une relation de confiance entre l’utilisateur et l’exploitant du serveur lightwalletd ».

En résumé, un serveur pour portefeuille léger ne peut pas dépenser votre argent ni lire les montants ou les mémos de vos transactions protégées. Ce qu’il peut facilement apprendre, c’est votre adresse IP et le moment où vous êtes actif ; ces deux éléments réunis peuvent en révéler beaucoup sur une personne. Les transactions protégées préservent ce qui est inscrit sur la blockchain. À elles seules, elles ne masquent pas votre connexion au serveur.

## Illustration / Analogie

Imaginez une bibliothèque publique qui conserve tous les journaux jamais imprimés. Un nœud complet est un lecteur qui emporte chez lui l’intégralité des archives. Un portefeuille léger est un lecteur qui demande au bibliothécaire un résumé quotidien : une feuille mince contenant juste assez d’informations pour repérer ce qui le concerne.

Le résumé est scellé : le bibliothécaire le prépare sans pouvoir lire quels éléments vous intéressent, et vous l’ouvrez chez vous avec votre propre clé. C’est le bloc compact ; son ouverture correspond au déchiffrement à l’essai sur votre appareil.

Mais le bibliothécaire voit toujours quel lecteur est entré, à quelle heure et l’épaisseur du paquet qu’il a emporté. Voilà ce que révèlent l’adresse IP et le moment de votre activité : c’est visible depuis le bureau, quelle que soit la qualité du scellement de l’enveloppe. Tor équivaut à envoyer un coursier anonyme : le bibliothécaire remet toujours le même paquet, mais ne sait plus à quelle adresse il est destiné.

## Approfondissement

### Faire passer votre connexion par Tor

Tor rompt le lien entre votre adresse IP et le trafic de votre portefeuille, supprimant ainsi l’identifiant le plus révélateur du tableau ci-dessus.

Cette fonctionnalité est disponible dans les bibliothèques Rust sur lesquelles reposent de nombreux portefeuilles Zcash. zcash_client_backend comprend un module Tor basé sur [Arti](https://tpo.pages.torproject.net/core/arti/), l’implémentation Rust de Tor ; un portefeuille peut ainsi faire passer la synchronisation, la diffusion des transactions et les recherches de prix par Tor sans intégrer de client Tor séparé.

Les développeurs de Zaino avancent le même argument et citent directement le modèle de menace : il existe « un besoin d’utiliser des protocoles de transport anonymes (comme Nym ou Tor) pour masquer l’identité des clients aux serveurs d’indexation de Zcash ».

Dans **ZODL**, Tor est un réglage dans les paramètres avancés. Les notes de version du portefeuille indiquent aux utilisateurs de choisir le mode de connexion manuel « et d’activer Tor dans les paramètres avancés » s’ils « préfèrent réduire l’exposition des métadonnées ». L’application propose aussi d’activer Tor avant la restauration d’un portefeuille, étape à laquelle une nouvelle adresse IP serait autrement associée à tout l’historique du portefeuille.

Deux réserves. Tor masque votre adresse IP au serveur, mais ne change pas ce que celui-ci apprend grâce à vos requêtes. Le routage en oignon ajoute aussi de la latence, ce qui ralentit la synchronisation. Lancer votre propre serveur répond autrement à la question de confiance, puisque vous en êtes alors l’exploitant.

### Connexion privée via OHTTP

Depuis la version 3.20.0 (novembre 2026), ZODL pour Android se connecte par défaut à ses serveurs via [Oblivious HTTP](/zcash-tech/oblivious-http). Le portefeuille chiffre chaque requête à destination de la passerelle OHTTP de ZODL et l’envoie par l’intermédiaire d’un relais géré par un opérateur indépendant. Le relais voit votre adresse IP, mais pas la requête ; la passerelle et le lightwalletd qui se trouve derrière voient la requête, mais seulement l’adresse du relais. Cette protection ne fonctionne que si les opérateurs du relais et de la passerelle ne recoupent pas leurs données, et elle couvre les propres serveurs de ZODL, pas le serveur personnalisé que vous choisissez.

### Serveurs actuels pour portefeuilles légers

Tous ces serveurs implémentent (ou visent à implémenter) le même service gRPC défini dans le dépôt [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), ou se placent devant celui-ci. Un portefeuille compatible avec l’un d’eux fonctionne généralement avec les autres ; les différences portent sur les performances, les fonctionnalités, la maturité, les options de confidentialité supplémentaires et les méthodes d’accès aux données de la chaîne.

| Serveur | État (déc. 2026) | Backend | Remarques |
|:--|:--|:--|:--|
| **lightwalletd** | Production | JSON-RPC → Zebra / Zakura | Implémentation Go d’origine. La version v0.7.0 (décembre 2026) ajoute la prise en charge de NU8 (adresses transparentes post-quantiques, analyse de ZIP 248 v7). Port par défaut : `:9067`. |
| **Zaino** (`zainod`) | Prêt pour la production | JSON-RPC ou état Zebra sur le même hôte | Indexeur Rust de l’équipe Zingo. Versions récentes autour de la 0.11.0. Prise en charge de NU7 disponible sur la branche `feat/nu7`. TLS imposé par défaut. Remplacement direct de lightwalletd. |
| **ztreamer** | Production (fastz.cash) | Zakura intégré ou distant | Indexeur Rust hautes performances de Zcash Labs. La version v0.2+ ajoute le mode distant (synchronisation depuis un instantané, un pair ou un Zakura distant) et la prise en charge de CompactTxStreamer P2P. Alimente le réseau régional [fastz.cash](https://fastz.cash). |
| **zingod** | Production | Validateurs + index locaux | Indexeur Zingo Labs. Haut débit, prêt pour NU7. Point de terminaison public : `zec.global`. Même protocole que lightwalletd. |
| **Zinder** | Premiers stades / alpha | Index propre + adaptateur | Indexeur auto-hébergé Zcash Foundation. Parle CompactTxStreamer via un adaptateur de compatibilité (et dispose de sa propre API WalletQuery plus riche). Lit les données depuis Zebra ou Zakura. Points de terminaison TLS publics disponibles. |
| **zero-indexer** | Production spécialisée | Intercalaire devant un serveur existant pour portefeuille léger | Interface attestée Shielded Labs. Regroupe et mélange les transactions aux frontières des pools (sas comptable) (migrations Orchard et Sapling) pour empêcher l’exploitant d’associer facilement une adresse IP à un montant révélé. Adresse de serveur prête à l’emploi pour les portefeuilles compatibles. |
| **zebrad natif** | Expérimental | En processus | CompactTxStreamer dans Zebra même (fusionné à la mi-2026). Texte en clair uniquement, sans TLS. Convient à la boucle locale et au développement, mais pas à une exposition publique. |
| **lightwalletd-rs** | Bêta | JSON-RPC zebrad ou état sur le même hôte | Réécriture Rust. TLS par défaut. Non audité ; hébergement public limité. |

**Remarque sur NU8 (activé le 17 décembre 2026 au bloc 3 685 000) :** les serveurs et les portefeuilles doivent être mis à jour pour gérer les adresses transparentes post-quantiques et le nouveau format de transaction. La version 0.7.0 de lightwalletd constitue la mise à niveau de référence ; les autres serveurs travaillent à son intégration.

### Zaino, l’indexeur Rust

[Zaino](/zcash-tech/zaino) est un indexeur écrit en Rust par l’équipe Zingo. Il a été créé pour remplacer lightwalletd dans le cadre des travaux de dépréciation de zcashd. Il sert les clients légers, les clients complets et les explorateurs de blocs, en lisant les données de la chaîne stockées par un validateur complet Zebra ou Zakura.

Son développement est actif. Les versions récentes (autour de la 0.11.0) améliorent la concurrence et ajoutent des fonctionnalités telles que `GetStandardFee`. La prise en charge de NU7 est disponible sur la branche `feat/nu7`. L’indexeur vise à rester compatible avec lightwalletd lorsque c’est possible, afin que les portefeuilles puissent l’utiliser sans être réécrits. TLS est imposé par défaut, sauf désactivation explicite.

Zaino possède sa propre page avec des schémas d’architecture ; cette page se limite donc à son rôle de serveur pour portefeuille léger.

### ztreamer et fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) est un indexeur Zcash hautes performances et un serveur pour portefeuilles légers, écrit en Rust par Zcash Labs. Il est conçu pour offrir une faible latence et un débit élevé, et alimente le réseau public d’indexeurs [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) (annoncé le 19 novembre 2026).

fastz.cash exploite des serveurs périphériques régionaux (actuellement à Francfort, Londres, en Virginie, dans l’Oregon, à São Paulo, Singapour et Osaka). Chaque région possède son propre nœud complet et son index ztreamer local. TLS se termine au niveau du nœud. Le temps médian mesuré avant la première réponse à un appel GetLatestBlock était d’environ 35 ms dans le monde entier. La synchronisation par plage de blocs serait jusqu’à environ 3 fois plus rapide qu’avec les versions récentes de lightwalletd ; l’index occupe peu d’espace (~18 Go), ce qui facilite l’ajout de nouveaux emplacements périphériques.

État et point de terminaison le plus proche : [status.fastz.cash](https://status.fastz.cash).

**Remarque sur la confidentialité :** fastz.cash exploite également le service wallet-pir de Valar Group. Les utilisateurs de Vizor peuvent l’utiliser dès maintenant pour effectuer des requêtes de synchronisation privées, ce qui réduit les métadonnées apprises par le serveur sur les notes ou les plages demandées. Cette couche de confidentialité supplémentaire complète le modèle de menace habituel des portefeuilles légers décrit ci-dessus ; elle ne remplace ni Tor ni le choix de l’exploitant.

ztreamer est open source et peut être exécuté indépendamment (nœud Zakura intégré ou mode distant — synchronisation depuis un instantané, un autre pair ztreamer ou un nœud Zakura distant). Comme lightwalletd et Zaino, il sert le protocole des portefeuilles légers sur gRPC. Son développement est actif ; il est conçu à la fois comme une infrastructure de production et comme un terrain d’expérimentation pour les améliorations futures du protocole des portefeuilles légers. La version v0.2+ a ajouté le mode distant et la prise en charge de CompactTxStreamer P2P.

### zingod

[zingod](https://zingolabs.org/zingod/) est un indexeur de production de Zingo Labs. Il suit un ou plusieurs validateurs de confiance (Zebra ou Zakura), crée ses propres index et fournit le service gRPC standard CompactTxStreamer. Il offre un débit élevé et est prêt pour NU7. Le point de terminaison public est `zec.global` (état sur [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) est un indexeur Zcash auto-hébergé, écrit en Rust et publié par la Zcash Foundation. Il lit une seule fois la chaîne à partir d’un nœud complet Zebra ou Zakura, en stocke une vue cohérente (figée à une « époque ») et fournit cette vue à plusieurs portefeuilles, applications et explorateurs en même temps.

Deux façons de se connecter :

- Un adaptateur compatible avec lightwalletd qui parle `CompactTxStreamer`, pour que les portefeuilles légers existants puissent s’y connecter sans modification du code.
- La propre API gRPC `WalletQuery` plus riche de Zinder, destinée aux clients qui souhaitent davantage de fonctionnalités.

Le projet est actuellement en alpha. L’API native, la disposition du stockage et la topologie de déploiement évoluent encore. La Foundation exploite des points de terminaison TLS publics pour l’adaptateur comme pour l’API native. Les clés et l’analyse des données protégées restent dans le portefeuille.

Consultez la page dédiée [Zinder](/zcash-tech/zinder) pour découvrir l’architecture, les exigences (nœud d’archive, versions précises de Zebra/Zakura) et la procédure de configuration.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) est une interface spécialisée attestée, créée par [Shielded Labs](https://shieldedlabs.net). Ce n’est pas un remplacement généraliste des serveurs pour portefeuilles légers. Elle se place devant un serveur existant et répond au problème de confidentialité spécifique des transactions aux frontières des pools (« sas comptable »).

Lorsqu’une note protégée passe d’un pool à un autre (par exemple, lors d’une migration hors de Orchard ou de Sapling), le montant devient visible on-chain par conception, afin de permettre la vérification du sas comptable. L’exploitant d’un serveur ordinaire pour portefeuille léger peut donc associer l’adresse IP ayant envoyé la transaction au montant ainsi révélé. zero-indexer réduit ce lien :

- Un petit **intercalaire** (exécuté dans une enclave attestée) se place devant un serveur ordinaire pour portefeuille léger.
- L’intercalaire transmet les transactions aux frontières des pools à un **hub**.
- Tous les ~60 blocs (~25 minutes), le hub vérifie et publie le lot après l’avoir mélangé.
- Les recherches de transactions passent également par le hub, afin que l’exploitant ne puisse pas facilement observer un portefeuille récupérer la transaction qu’il vient d’envoyer.

Un intercalaire zero-indexer implémente le même protocole pour portefeuilles légers (ZIP-307) ; les portefeuilles compatibles n’ont donc qu’à utiliser une autre adresse de serveur. Parmi les exemples publics, citons `zero.zec.rocks:443` et `shield.fastz.cash:443`. L’état de l’attestation est publié sur [ZecBlock](https://zecblock.com/network/attestations).

Cette solution est particulièrement utile si vous migrez des fonds entre des pools et souhaitez empêcher davantage l’exploitant d’associer votre adresse IP au montant révélé. Elle est facultative pour la synchronisation et l’envoi ordinaires de transactions protégées.

### Exécuter votre propre serveur

La meilleure option consiste à devenir votre propre exploitant, ce qui élimine entièrement la question de confiance. Les principaux serveurs open source sont :

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, interface spécialisée)

Ils lisent les données depuis un validateur complet ; il vous faudra donc aussi [Zebra](/zcash-tech/zebra-full-node) ou Zakura. Exemples d’architectures :

- Zebra ou Zakura + lightwalletd
- Zebra ou Zakura + Zaino
- Zakura (intégré ou distant) + ztreamer
- Zebra ou Zakura + zingod
- Zebra ou Zakura + Zinder (avec son adaptateur lightwalletd)
- Serveur existant pour portefeuille léger + intercalaire zero-indexer (pour la confidentialité du sas comptable)

Les serveurs zec.rocks sont déployés avec [Zcash Stack](/guides/zcash-stack), un graphique Helm open source et un kit Compose Docker qui lance ensemble Zebra et lightwalletd (ou Zaino).

## Implications pratiques

### Liste des serveurs

Le tableau de bord [hosh.zec.rocks](https://hosh.zec.rocks/zec) suit les serveurs publics et leur état de santé. C’est là que vous pouvez vérifier lesquels sont réellement opérationnels. [status.zec.rocks](https://status.zec.rocks/) affiche l’état des services. Pour le réseau fastz.cash, consultez [status.fastz.cash](https://status.fastz.cash). Pour zingod, consultez [status.zec.global](https://status.zec.global).

Serveurs répertoriés sur les tableaux de bord publics au moment de la rédaction :

| Serveur | Remarques |
|:--|:--|
| zec.rocks:443 | Les points de terminaison régionaux sont indiqués à côté : na.zec.rocks, eu.zec.rocks, ap.zec.rocks et sa.zec.rocks |
| zec-node.cakewallet.com:443 | Sur le domaine de Cake Wallet |
<<<<<<< Updated upstream
| zec.0xrpc.io:443 | Géré par 0xRPC, qui propose des points de terminaison publics gratuits pour plusieurs chaînes et sollicite des dons pour couvrir les coûts de capacité |
| zaino.unsafe.zec.rocks:443 | Une instance Zaino. Notez le nom d’hôte et considérez-la comme expérimentale |
| testnet.zec.rocks:443 | Testnet, avec une instance testnet Zaino répertoriée à zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Réseau ztreamer public de Zcash Labs. Consultez status.fastz.cash pour connaître les points de terminaison régionaux et leur état de santé. |
| zec.global | Point de terminaison public de zingod, géré par Zingo Labs. Consultez status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Synchronisez comme d’habitude ; les transactions de migration via le sas comptable Orchard/Sapling sont envoyées vers un hub partagé qui les publie regroupées et mélangées. État de l’attestation sur [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Serveur zero-indexer de Zcash Labs, de même conception que zero.zec.rocks. |
=======
| zec.0xrpc.io:443 | Géré par 0xRPC, qui propose des points de terminaison publics gratuits pour plusieurs chaînes et demande des dons pour couvrir sa capacité |
| zaino.unsafe.zec.rocks:443 | Une instance de Zaino. Notez le nom d’hôte et considérez-la comme expérimentale |
| testnet.zec.rocks:443 | Testnet, avec une instance de testnet Zaino répertoriée à zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Réseau ztreamer public géré par Zcash Labs. Consultez status.fastz.cash pour connaître les points de terminaison régionaux et l’état du réseau. |
| zero.zec.rocks:443 | [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) s’exécute : synchronisez comme d’habitude ; les transactions Orchard sont envoyées vers un hub partagé qui les publie. Statut de l’attestation : [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Serveur zero-indexer de Zcash Labs, selon la même conception que zero.zec.rocks |
>>>>>>> Stashed changes

Consultez les tableaux de bord plutôt que de vous fier à cette liste. Les opérateurs vont et viennent, et une page comme celle-ci vieillit.

### Changer de serveur dans votre portefeuille

C’est utile si vous souhaitez choisir un opérateur de confiance, répartir votre activité entre plusieurs opérateurs ou vous connecter à votre propre serveur.

Les chemins de menu ci-dessous étaient corrects lors de la mise à jour de cette page, mais les interfaces des portefeuilles évoluent. Considérez-les comme des indications plutôt que comme un itinéraire exact. Cherchez les paramètres avancés ou une option de serveur.

#### ZODL

Anciennement Zashi. Appuyez sur la roue dentée en haut à droite, puis sur Paramètres avancés. Tor se trouve sur le même écran. ZODL propose aussi un raccourci permettant de changer de serveur lorsqu’un échec de synchronisation est dû à un serveur obsolète.

Depuis la version 3.20.0 de Android, l’écran du serveur propose trois modes de connexion : **Privé** (les serveurs de ZODL via OHTTP, option par défaut), **Public** (le serveur public le plus rapide, sélectionné automatiquement) et **Manuel** (un serveur que vous choisissez, y compris un serveur personnalisé). Un serveur personnalisé configuré avant la mise à jour reste inchangé.

#### Zkool

Le successeur de Ywallet, créé par le même développeur (Ywallet n’est plus maintenu et ne peut pas suivre le réseau après Ironwood). Appuyez sur l’icône en forme d’engrenage (Ouvrir les paramètres) en haut de l’écran des comptes, puis sur le champ Serveur de nœud léger. Le bouton de liste situé à côté permet de choisir parmi les serveurs connus, et le sélecteur Direct / Tor / Nym / Proxy en dessous définit la manière dont le portefeuille se connecte.

#### Zingo

Appuyez sur le menu hamburger en haut à gauche, puis sur Paramètres et faites défiler vers le bas.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Appuyez sur le menu hamburger en haut à gauche, puis sur Paramètres et enfin sur Avancé.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Ces captures d’écran datent de mars 2025. Depuis, des versions des applications ont été publiées ; les boutons ont donc peut-être changé de place.

## Erreurs fréquentes

**Penser que le serveur peut lire vos transactions**. Ce n’est pas le cas. Vos clés restent sur votre appareil, et les montants ainsi que les mémos contenus dans les transactions entièrement protégées restent chiffrés, même si un adversaire a compromis le serveur.

**Interpréter « protégé » comme « connexion anonyme »**. Les transactions protégées préservent la confidentialité de ce qui est inscrit sur la blockchain. Votre adresse IP et le moment de votre activité relèvent d’une autre couche, précisément celle que le serveur peut observer.

**Supposer que Tor efface toute trace**. Tor masque votre adresse IP au serveur, mais ne change pas ce que le serveur apprend des requêtes que vous effectuez et ajoute de la latence à la synchronisation.

**Faire confiance à une liste de serveurs sur une page wiki**. Les opérateurs vont et viennent. Consultez [hosh.zec.rocks](https://hosh.zec.rocks/zec) et [status.fastz.cash](https://status.fastz.cash) pour vérifier ce qui fonctionne réellement avant de connecter votre portefeuille à un serveur.

## Résumé

Les portefeuilles légers vous donnent accès au pool protégé sans nécessiter autant d’espace disque, ce qui constitue un bon compromis. Sachez simplement ce que vous échangez. Le serveur ne peut pas prendre vos fonds ni lire vos montants protégés, mais il peut facilement voir votre adresse IP et le moment où vous effectuez vos transactions. Faites transiter votre connexion par Tor, choisissez délibérément votre opérateur ou exploitez votre propre serveur.

## Pages associées

- [Qui peut voir vos Zcash Payment](/start-here/who-can-see-your-zcash-payment) — une présentation de la même question destinée aux débutants.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — comment la connexion privée de ZODL masque votre adresse IP à ses serveurs, et comment elle se compare à Tor.
- [Ce qu’un explorateur de blocs peut voir](/zcash-tech/what-a-block-explorer-can-see) — ce qui est visible on-chain, par opposition à ce qui est visible par le serveur.
- [Zaino](/zcash-tech/zaino) — schémas d’architecture et rôle élargi de l’indexeur Rust.
- [Zinder](/zcash-tech/zinder) — l’indexeur alpha de Zcash Foundation, qui sert les portefeuilles légers via un adaptateur compatible lightwalletd.
- [ZebraNœud complet](/zcash-tech/zebra-full-node) — le validateur depuis lequel un serveur de portefeuille léger lit les données.
- [ZakuraNœud](/zcash-tech/zakura-node) — autre nœud complet (dérivé de Zebra, avec élagage et instantanés).
- [ZcashSynchronisation du portefeuille](/zcash-tech/zcash-wallet-syncing) — comment votre portefeuille traite les blocs compacts envoyés par un serveur.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — indexeur Rust haute performance utilisé par le réseau fastz.cash.
- [zingod](https://zingolabs.org/zingod/) — indexeur de production Zingo Labs.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — interface attestée de Shielded Labs pour les migrations privées à la frontière d’un pool.

**Dernière mise à jour :** décembre 2026
