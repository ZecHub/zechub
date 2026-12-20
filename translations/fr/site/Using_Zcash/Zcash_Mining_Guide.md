<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Guide du minage : rejoindre un pool avec votre matériel personnel

Dirigez votre Equihash ASIC (ou votre GPU de loisir) vers un pool, partagez le travail avec d’autres mineurs et recevez des ZEC paiements réguliers au lieu d’attendre des années qu’un bloc soit trouvé en solo.

> **Pour aller plus loin**  
> Pour un guide de terrain complémentaire axé sur la confidentialité et consacré au minage à domicile (y compris l’alimentation en 240 V et la récupération de chaleur), aux pools sans compte ni KYC, aux paiements protégés, au minage hébergé et à la location de hashrate, consultez [minezec.org](https://minezec.org/). Il s’agit d’une ressource communautaire indépendante.

## En bref

* Zcash utilise la preuve de travail [Equihash](/zcash-tech/equihash). Les ASIC dominent le réseau ; les GPU servent donc principalement aux amateurs et aux tests.
* Le minage en solo permet rarement aux petites installations de trouver un bloc. Un pool combine le hashrate et vous verse une part de chaque bloc qu’il trouve.
* Il vous faut trois choses : une adresse de portefeuille Zcash pour recevoir les paiements, du matériel de minage et un logiciel de minage (ou le tableau de bord intégré à l’ASIC).
* Préférez les adresses unifiées (`u1…`) pour les paiements protégés lorsque le pool les prend en charge. Protégez rapidement les paiements transparents.
* Les pools diffèrent par leurs frais (généralement de 0 à 3 %), leur méthode de paiement (PPLNS, PPS+, TIDES, etc.), le montant minimum de paiement, la prise en charge des paiements protégés et l’emplacement des serveurs.
* Vérifiez d’abord la rentabilité : le prix de l’électricité, le coût du matériel et le cours de ZEC déterminent si le minage est rentable.
* Option avancée : exécutez votre propre nœud Zebra et minez en utilisant son RPC `getblocktemplate`.

## Explication générale

Le minage permet de créer de nouveaux blocs Zcash. Les mineurs rivalisent pour résoudre un problème Equihash ; la première solution valide ajoute le bloc suivant et rapporte la récompense de bloc. Plus vous apportez de hashrate, plus vous avez de chances de gagner, mais face au réseau actuel, une seule installation à domicile ne gagnerait presque jamais à elle seule.

Un pool de minage résout ce problème. Le pool attribue à chaque mineur de petites tâches appelées parts. Chaque part acceptée prouve que vous avez apporté du hashrate. Lorsqu’un membre du pool trouve un bloc, la récompense est répartie en fonction des parts, et vous êtes payé automatiquement dès que votre solde dépasse le minimum fixé par le pool.

La configuration comprend cinq éléments, présentés étape par étape ci-dessous :

1. Une adresse de portefeuille pour recevoir les paiements.
2. Du matériel : principalement un ASIC Equihash (les GPU servent uniquement aux loisirs et aux tests).
3. Un pool (avec ou sans compte).
4. Un logiciel de minage dirigé vers le serveur Stratum du pool, avec `YOUR_ADDRESS.WORKER_NAME` comme nom d’utilisateur.
5. Le suivi des parts acceptées, du hashrate, de la température et du solde impayé.

## Introduction

Zcash (ZEC) est une cryptomonnaie axée sur la confidentialité qui utilise l’algorithme de preuve de travail Equihash pour le minage. Le minage de Zcash consiste à utiliser de la puissance de calcul pour résoudre des problèmes mathématiques complexes, valider les transactions et sécuriser le réseau en échange de récompenses ZEC. En raison de la difficulté élevée du réseau, le minage en solo n’est pas recommandé à la plupart des utilisateurs. Rejoindre un pool de minage est le meilleur moyen d’obtenir des récompenses régulières en combinant votre puissance de hachage à celle d’autres mineurs.

Ce guide porte sur le minage de Zcash avec du matériel personnel. Les ASIC sont bien plus efficaces que les GPU. Vérifiez la rentabilité à l’aide d’un outil tel que [WhatToMine](https://whattomine.com/) ou du calculateur de [minezec.org](https://minezec.org/calculator/), car les coûts de l’électricité, le prix du matériel et le cours de ZEC influent tous sur le résultat. Le minage n’est pas forcément rentable pour tout le monde ; renseignez-vous sur la réglementation locale et les tarifs de l’énergie.

### Temps de bloc et récompenses

NU7 a activé ZIP 218, qui réduit le temps de bloc cible de 75 secondes à 25 secondes (3 456 blocs par jour) et fixe la subvention de bloc à 0,52083333 ZEC. Sur chaque subvention, 80 % reviennent au mineur (~0,4167 ZEC), 12 % à un fonds contrôlé par les détenteurs de monnaie et 8 % à Zcash Community Grants. L’émission quotidienne reste à peu près la même qu’avant NU7, car les blocs sont produits trois fois plus souvent. L’intervalle entre deux halvings est de 5 040 000 blocs. Consultez [Zcash Politique monétaire](/zcash-tech/zcash-monetary-policy) pour connaître le calendrier complet.

Pour un mineur, cela signifie que les blocs et les parts du pool arrivent plus souvent, mais que chaque récompense est plus petite. La part quotidienne attendue dépend toujours de votre hashrate par rapport à celui de l’ensemble du réseau.

## Prérequis

### Matériel

**Minage par ASIC (recommandé) :**

- Des ASIC compatibles Equihash, tels que l’Bitmain Antminer Z15 Pro (~840 kSol/s, ~2 780 W) ou les modèles antérieurs de la série Z15.
- Les ASIC Equihash actuels de taille standard nécessitent généralement un circuit dédié de 200 à 240 V (semblable à une prise pour sèche-linge). Prévoyez une charge continue et une installation électrique adaptée.
- Ces machines sont bruyantes (~75 dB) et dégagent beaucoup de chaleur. Elles conviennent aux espaces dédiés, comme un garage, un atelier ou l’extérieur. Pendant les mois plus frais, la chaleur peut être récupérée pour chauffer une pièce.
- Achetez auprès de sources réputées. Des modèles domestiques plus petits et moins puissants sont en développement ; vérifiez leurs caractéristiques avant l’achat.

**Minage par GPU (loisirs et tests uniquement) :**

- Des GPU NVIDIA ou AMD avec au moins 4 Go de VRAM (par exemple, RTX 3060 ou équivalent).
- Ils sont bien moins efficaces que les ASIC. Les installations multi-GPU peuvent atteindre un hashrate modeste, mais ne sont pas compétitives en matière de rentabilité.
- Il vous faut une carte mère adaptée, une alimentation suffisamment puissante et un bon refroidissement.

**Généralités :** une connexion Internet stable et un ordinateur pour la configuration et le suivi. Les ASIC dominent le réseau.

### Logiciels

- **Système d’exploitation :** Windows 10/11 ou Linux (Ubuntu est recommandé pour sa stabilité).
- **Logiciel de minage :**
  - Pour les ASIC : utilisez le micrologiciel ou le tableau de bord intégré du fabricant (par exemple, l’interface Web de Bitmain).
  - Pour les GPU : lolMiner (compatible avec AMD/NVIDIA), GMiner ou miniZ (axé sur NVIDIA). Téléchargez ces logiciels depuis les dépôts officiels GitHub (par exemple, github.com/Lolliedieb/lolMiner-releases).
- **Portefeuille :** un portefeuille Zcash pour recevoir les paiements. Options recommandées :
  - Protégé / unifié : ZODL Wallet, Zingo (mobile/ordinateur), Zkool (mobile/ordinateur).
  - Préférez une adresse unifiée (`u1…`) pour les paiements protégés lorsque le pool la prend en charge.
  - Les adresses transparentes (`t1…`) sont plus simples, mais moins confidentielles : protégez rapidement les fonds.
  - Téléchargez un portefeuille depuis [wallets](/using-zcash/wallets). Sauvegardez votre phrase de récupération en lieu sûr.

### Autres éléments

- **Électricité :** calculez soigneusement les coûts. Un Z15 Pro consomme ~2,8 kW en continu.
- **Antivirus :** désactivez-le pendant la configuration, car il pourrait signaler les mineurs comme des menaces.
- **Confidentialité :** les pièces nouvellement minées n’ont pas d’historique d’achat on-chain. Des données hors chaîne (reçus d’achat du matériel, factures d’électricité, adresse IP communiquée au pool) peuvent néanmoins exister. Dans la mesure du possible, préférez les pools sans compte et les paiements protégés.

## Guide étape par étape pour rejoindre un pool de minage

### Étape 1 : Configurez votre portefeuille Zcash

1. Téléchargez et installez un portefeuille depuis le site Web officiel de Zcash [wallets](/using-zcash/wallets).
2. Créez un nouveau portefeuille et sauvegardez votre phrase de récupération en lieu sûr.
3. Générez une adresse de réception. Si le pool la prend en charge, préférez une adresse unifiée (`u1…`) pour recevoir les paiements protégés. Notez-la.
4. Si vous utilisez une adresse transparente (`t1…`), réservez-la au minage et protégez rapidement les fonds.

### Étape 2 : Préparez votre matériel

**Pour les ASIC :**

1. Branchez l’ASIC à un circuit électrique adapté de 200 à 240 V et à un câble Ethernet.
2. Trouvez son adresse IP à l’aide d’un scanner réseau ou de l’outil du fabricant.
3. Accédez au tableau de bord Web (les identifiants par défaut sont souvent root/root ; modifiez-les).

**Pour les GPU (loisirs uniquement) :**

1. Installez les GPU dans votre PC et mettez les pilotes à jour (NVIDIA : GeForce Experience ; AMD : Radeon Software).
2. Si vous avez de l’expérience, augmentez la fréquence (utilisez MSI Afterburner pour la stabilité ; visez +100 à 200 sur la fréquence du cœur et -500 sur celle de la mémoire pour gagner en efficacité).

> **Attention :** assurez-vous que la ventilation est adaptée. Le minage produit beaucoup de chaleur. Commencez avec une petite installation pour faire un essai.

### Étape 3 : Choisissez un pool de minage et rejoignez-le

Les pools de minage répartissent le travail et partagent les récompenses en fonction du hashrate que vous apportez. Faites votre choix selon les frais (généralement de 0 à 3 %), la méthode de paiement, le minimum de paiement, la prise en charge des paiements protégés et unifiés, l’emplacement des serveurs (pour réduire la latence), la fiabilité et l’obligation éventuelle de créer un compte ou de passer un KYC.

**Pools utilisés par la communauté.** Les frais, les minimums de paiement et les règles peuvent changer : vérifiez-les sur le site de chaque pool.

- **2Miners** (zec.2miners.com) : frais d’environ 1 %, PPLNS (option solo disponible), inscription non requise.
- **F2Pool** (zec.f2pool.com) : méthode de type PPS+, prise en charge de plusieurs monnaies.
- **ViaBTC** (zec.viabtc.com) : options PPS+/PPLNS, serveurs dans le monde entier.
- **AntPool** (zec.antpool.com) : associé à Bitmain, adapté aux ASIC.
- **Foundry Pool Zcash** (foundrydigital.com/foundry-zcash-pool/) : pool de minage Zcash professionnel de Foundry Digital. Utilise des paiements PPLNS, propose un suivi transparent des récompenses et une assistance de niveau entreprise. Convient surtout aux mineurs institutionnels et aux grandes installations ASIC ; la vérification du compte est obligatoire.
- **Luxor** : pool bien établi proposant des options FPPS.
- **Sovright** (mining.sovright.com) : pool Zcash basé sur Stratum V2, exploité comme réseau de test public. Aucun paiement ZEC réel n’est encore effectué ; utilisez-le donc pour tester votre configuration, et non pour gagner de l’argent. Consultez la section dédiée ci-dessous pour plus de détails.
- Autres options : Kryptex Pool, Sluicey et des pools plus petits sans compte.

Pour consulter un répertoire axé sur la confidentialité qui répertorie d’abord les pools sans compte ni KYC (y compris ceux qui proposent des paiements de coinbase protégés ou des paiements `u1`), consultez [minezec.org/pools](https://minezec.org/pools/). Lorsque c’est possible, préférez les pools plus petits pour soutenir la décentralisation. Vérifiez toujours les points d’accès Stratum, les frais et les règles de paiement en vigueur sur le site du pool.

1. Rendez-vous sur le site Web du pool (ou notez l’adresse Stratum pour les pools sans compte).
2. Créez un compte si nécessaire, ou utilisez simplement l’adresse de votre portefeuille.
3. Ajoutez l’adresse de votre portefeuille Zcash pour recevoir les paiements.
4. Notez le serveur Stratum et le port du pool correspondant à votre région.

### Étape 4 : Installez et configurez le logiciel de minage

**Pour les ASIC (exemple : Bitmain Antminer) :**

1. Connectez-vous au tableau de bord Web.
2. Accédez à la configuration du mineur.
3. Ajoutez les informations du pool :
   - URL : `stratum+tcp://zec.2miners.com:1010` (ou le point d’accès recommandé par le pool)
   - Nom d’utilisateur : `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Mot de passe : `x` (ou celui indiqué par le pool)
4. Enregistrez et redémarrez le mineur.

**Pour les GPU (exemple : lolMiner) :**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Remplacez `YOUR_WALLET_ADDRESS` par votre adresse ZEC et définissez un nom de travailleur. Utilisez les serveurs régionaux lorsqu’ils sont disponibles (par exemple, `eu.zec.2miners.com:1010`).

**Pour d’autres logiciels (par exemple, GMiner) :**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Essai :** laissez le logiciel fonctionner pendant 10 à 15 minutes ; vérifiez dans la console les parts acceptées et le hashrate.

### Étape 5 : Lancez le minage et suivez son évolution

1. Lancez le mineur : il se connectera au pool et commencera à soumettre des parts.
2. Suivez l’activité à l’aide des éléments suivants :
   - Le tableau de bord du pool (recherchez votre adresse de portefeuille pour les pools sans compte) : hashrate, solde impayé et statistiques.
   - La console du logiciel ou le tableau de bord de l’ASIC : erreurs et température (respectez les limites indiquées par le fabricant).
   - Des outils : utilisez HiveOS ou un système d’exploitation SimpleMining pour gérer vos installations à distance.
3. Paiements : la plupart des pools paient automatiquement lorsque vous atteignez le minimum (par exemple, 0,05 ZEC). Consultez les règles du pool.

### Suivi du pool Foundry Zcash

Pour les utilisateurs du pool Foundry Zcash :

- Suivez les performances du mineur dans le tableau de bord du pool Foundry.
- Vérifiez :
  - Les travailleurs actifs
  - Le hashrate déclaré
  - Les parts acceptées
  - Les récompenses estimées
  - L’état des paiements

Comme Foundry utilise un modèle de récompense PPLNS, les récompenses de minage dépendent des parts apportées pendant la période de calcul du pool, et pas seulement du hashrate instantané.

Bonnes pratiques de suivi :

- Comparez le hashrate affiché par le tableau de bord de l’ASIC à celui déclaré par Foundry.
- Examinez les parts rejetées ou périmées ainsi que les problèmes de connexion.
- Maintenez une connexion réseau stable, car les interruptions réduisent le nombre de parts soumises et les récompenses potentielles.

## Autres moyens d’obtenir du hashrate

- **Minage hébergé :** vous êtes propriétaire de la machine ; une installation s’occupe de l’alimentation électrique, du refroidissement et souvent des réparations. Vous choisissez toujours le pool et l’adresse de paiement. Consultez [le minage hébergé sur minezec.org](https://minezec.org/hosting/).
- **Location de hashrate :** louez du hashrate Equihash sur une place de marché et dirigez-le vers un pool. Vous n’avez pas de matériel à héberger, mais les coûts peuvent dépasser les gains et les prix fluctuent. Consultez [la location de hashrate sur minezec.org](https://minezec.org/rental/).

## Sovright : pool de testnet et réseau relais

Sovright (sovright.com) exploite un pool de minage Stratum V2 et un réseau relais de blocs distinct. Ces deux services remplissent des fonctions différentes et sont donc présentés séparément ci-dessous.

### Pool de minage (mining.sovright.com)

Le pool de Sovright fonctionne sur un testnet public Zcash (NU6, Stratum V2), et non sur le réseau principal. Le testnet ne verse pas de véritables ZEC. Utilisez-le pour tester la configuration de votre mineur, et non pour gagner de l’argent.

- Aucun compte n’est requis pour commencer. Dirigez un mineur CPU ou ASIC Equihash vers le pool, et vos parts apparaîtront sur un tableau de bord en direct.
- Sovright publie également un proxy Stratum V2 open source destiné aux mineurs qui souhaitent choisir leurs propres modèles de bloc au lieu d’utiliser uniquement les tâches du pool :

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Dirigez votre mineur vers le proxy plutôt que directement vers le pool :

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  en utilisant un nom de travailleur tel que `yourname.rig1`.

- La page de transparence de Sovright indique une politique d’inclusion de toutes les transactions protégées, contrairement à certains pools qui les filtrent. Chaque bloc est accompagné d’une attestation signée, ce qui permet de vérifier la politique de façon indépendante.
- Créez un compte sur mining.sovright.com (Google ou connexion par e-mail) pour suivre vos propres travailleurs au lieu des données d’exemple affichées sur le tableau de bord.

### Réseau relais (relay.sovright.com)

Sovright exploite séparément un réseau public de relais de blocs sur le réseau principal Zcash. Lorsqu’un pool trouve un bloc, la vitesse à laquelle celui-ci atteint le reste du réseau détermine la fréquence à laquelle il devient orphelin : il perd alors la course à la propagation et sa récompense est perdue. Le relais transmet les blocs entre quatre régions au moyen d’un relais de blocs compact avec correction d’erreurs en transmission.

Le tableau de bord public montre les effets en direct : les régions connectées au relais reçoivent les nouveaux blocs en bien moins de la moitié du temps qu’il faut au protocole de diffusion pair à pair classique, et le tableau de bord suit le taux d’orphelins actuel du réseau.

Cette infrastructure est destinée aux opérateurs de pool, et non aux mineurs individuels. Le dépôt open source d’infrastructure de minage de Sovright décrit une passerelle relais submitblock qui diffuse les blocs trouvés dans le réseau maillé plus rapidement que le protocole P2P natif. Pour vous connecter, contactez directement Sovright (support@sovright.com) afin d’obtenir les adresses des pairs relais et une clé d’authentification.

## Le minage avec votre propre nœud Zebra

Tout ce qui précède dirige votre mineur vers le pool de quelqu’un d’autre. L’autre option consiste à faire tourner vous-même un nœud et à demander du travail à votre logiciel de minage. Depuis l’arrêt de zcashd le 18 juillet 2026, il s’agit de [Zebra](/zcash-tech/zebra-full-node), le nœud présenté dans cette section.

Le rôle de Zebra est limité et précis : il construit des modèles de blocs et accepte les blocs résolus via son interface RPC. Le hachage est effectué par le logiciel de minage, et le partage des récompenses entre plusieurs mineurs relève du logiciel de pool. La possibilité de trouver un bloc en minant seul dépend de votre part du taux de hachage du réseau ; cette section ne cherche pas à l’estimer. C’est pourquoi l’introduction de cette page ne recommande pas le minage en solo à la plupart des utilisateurs.

Les étapes suivent deux pages du Livre Zebra, [de minage Zcash avec Zebra](https://zebra.zfnd.org/user/mining.html) et [de minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html), telles qu’elles étaient le 8 octobre 2026. Les noms des clés et les valeurs par défaut changent d’une version à l’autre ; consultez donc le Livre avant de vous y fier.

### Définissez l’adresse qui reçoit la récompense

Créez un fichier de configuration avec les paramètres par défaut, puis modifiez-le :

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Une adresse de mineur est obligatoire ([Livre : adresse du mineur](https://zebra.zfnd.org/user/mining.html#miner-address)) :

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra accepte une adresse transparente P2PKH ou P2SH, une adresse Sapling ou une adresse unifiée. Pour une adresse unifiée avec plusieurs récepteurs, le Livre indique que Zebra verse à un seul récepteur, « en privilégiant Orchard, puis Sapling, puis le récepteur transparent ».

Deux clés facultatives se trouvent dans la même section `[mining]` :

| Clé | Fonction | Limite |
|---|---|---|
| `extra_coinbase_data` | Ajoute une balise publique, par exemple le nom d’un pool, à l’entrée coinbase de chaque bloc que vous minez, après la marque propre à Zebra ([Livre](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 octets. Au-delà, « Zebra refuse de démarrer » |
| `miner_memo` | Joint un mémo protégé à la sortie de la récompense. Contrairement à `extra_coinbase_data`, il n’est pas public : seule une personne disposant d’une clé pour lecture seule de l’adresse destinataire peut le lire ([Livre](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 octets. Cela ne fonctionne que si la récompense est envoyée à un récepteur protégé. Avec une adresse transparente, « cela n’a aucun effet, sans avertissement » |

### Ouvrez le port RPC

Le logiciel de minage communique avec Zebra via JSON-RPC, qui reste désactivé tant que vous ne lui indiquez pas une adresse d’écoute ([Livre : section RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)) :

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 est le port RPC standard du Mainnet. `127.0.0.1` limite l’accès au port à la même machine.

Depuis Zebra 2.0.0, un cookie protège le port RPC, selon une méthode semblable à celle utilisée par zcashd. Zebra écrit le cookie au démarrage du point de terminaison RPC et le supprime à l’arrêt. Par défaut, le fichier se trouve dans le répertoire de cache de Zebra, par exemple `/home/user/.cache/zebra/.cookie` sur Linux, et contient une ligne :

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` déplace le fichier. `rpc.enable_cookie_auth = false` désactive la vérification, et donc le seul mécanisme d’authentification du port RPC : tout ce qui peut accéder au port peut alors l’appeler.

### Démarrez Zebra et laissez-le se synchroniser

```bash
zebrad
```

Zebra lit la configuration à l’emplacement par défaut. Indiquez `-c /path/to/zebrad.toml` pour utiliser un autre fichier. Attendez la fin de la synchronisation. Le journal affiche `sync_percent=100.000%` lorsque celle-ci est terminée ([Livre : exécuter Zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nœud complet](/zcash-tech/zebra-full-node) présente les besoins en matériel et en espace disque.

### Vérifiez avec getblocktemplate

`getblocktemplate` est l’appel que le logiciel de minage utilise pour obtenir du travail ; c’est donc aussi le test le plus rapide ([Livre : tester la configuration](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Remplacez `__cookie__:PASSWORD` par le contenu de votre fichier cookie :

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Une configuration fonctionnelle renvoie un objet `result` avec les champs dont le mineur a besoin, notamment `previousblockhash`, `coinbasetxn`, `target` et `height`. Si vous avez défini `extra_coinbase_data`, le Livre explique comment retrouver votre balise dans `coinbasetxn.data`.

### Configurez votre logiciel de minage pour qu’il s’y connecte

Fournissez à votre logiciel de minage ou de pool le point de terminaison RPC, `127.0.0.1:8232`, ainsi que le nom d’utilisateur et le mot de passe du cookie. Le Livre indique que Zebra « prend en charge les méthodes RPC nécessaires à l’exécution de la plupart des logiciels de pool de minage » ([Livre : exécuter un pool de minage](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Avant de choisir un logiciel, retenez ces deux remarques du Livre :

- **s-nomp est uniquement destiné aux tests.** Le Livre qualifie sa configuration s-nomp d’« expérimentale » et indique que s-nomp « n’est pas compatible avec NU5 ; certaines fonctions de minage sont donc désactivées ». Son [guide Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ajoute que s-nomp « n’a pas été officiellement mis à jour pour NU5 ni pour les mises à niveau du réseau ultérieures » et recommande aux mineurs en production des logiciels de pool compatibles avec les mises à niveau actuelles.
- **Zebra fournit une pile prête à l’emploi.** Le dépôt Zebra propose une configuration Compose Docker dans [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) qui démarre Zebra avec un pool de minage et, si vous le demandez, un mineur CPU. Le pool utilisé est s-nomp et il démarre sur Testnet, sauf si vous modifiez ce paramètre ; considérez donc cette configuration comme un moyen de comprendre les différents éléments.

### L’option Docker

Le chemin le plus court du Livre utilise l’image `zfnd/zebra` Docker, avec l’adresse et le port RPC transmis comme variables d’environnement ([Livre : miner avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html)). La commande ci-dessous reprend celle du Livre avec une modification : elle publie le port RPC sur l’adresse de bouclage de l’hôte uniquement, afin que les autres machines ne puissent pas y accéder.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Cette commande démarre un nœud Mainnet, publie le port P2P (8233) sur l’hôte Docker et rend le port RPC (8232) accessible uniquement depuis l’hôte lui-même. Affichez le cookie avec :

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Gardez `0.0.0.0` dans `ZEBRA_RPC__LISTEN_ADDR`.** C’est l’adresse sur laquelle Zebra écoute à l’intérieur du conteneur. Docker redirige un port publié vers l’interface réseau propre au conteneur ; un Zebra à l’écoute sur `127.0.0.1` dans le conteneur ne recevrait donc pas la connexion, même depuis l’hôte. C’est le `127.0.0.1:` devant `-p` qui empêche l’accès au port depuis le réseau.
- **La commande du Livre** publie le port RPC avec `-p 8232:8232`, ce qui l’ouvre sur toutes les interfaces réseau de l’hôte.
- **Pour vous entraîner sur Testnet**, ajoutez `-e ZEBRA_NETWORK__NETWORK="Testnet"`, définissez `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publiez `-p 18233:18233` et `-p 127.0.0.1:18232:18232`, puis indiquez une adresse Testnet. Une adresse Mainnet empêche Zebra de démarrer sur Testnet, et inversement.

Le versement aux mineurs et la gestion du portefeuille ne sont pas abordés dans cette section. Pour la partie portefeuille, consultez [Zallet](/zcash-tech/zallet).

## Conseils et bonnes pratiques

- **Rentabilité :** utilisez des calculateurs (WhatToMine, [calculateur minezec.org](https://minezec.org/calculator/)). Les chiffres varient selon le cours du ZEC, le taux de hachage du réseau et le prix de l’électricité. Un Z15 Pro est la machine de référence actuelle pour les estimations.
- **Confidentialité :** privilégiez les adresses unifiées (`u1…`) et les pools sans compte. Protégez rapidement les paiements transparents. Évitez de réutiliser les adresses.
- **Sécurité :** utilisez des mots de passe robustes ; activez l’authentification à deux facteurs sur les pools et les portefeuilles. Ne partagez jamais vos clés privées. Modifiez les identifiants par défaut des ASIC.
- **Dépannage :** si vous ne recevez aucune part, vérifiez le pare-feu, l’antivirus et la configuration. Rejoignez des forums comme [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ou Reddit r/zec.
- **Surveillance :** comparez le taux de hachage indiqué par le tableau de bord de l’ASIC à celui du pool. Examinez les parts rejetées ou périmées. Maintenez une connexion stable.
- **Environnement :** le minage consomme de l’énergie ; utilisez des sources renouvelables si possible. La réutilisation de la chaleur peut compenser une partie des coûts dans les régions froides.
- **Mises à jour :** Zcash continue d’évoluer. Consultez les sources officielles pour connaître les changements du réseau.

## Pages associées

- [Zcash Pools de minage](/using-zcash/zcash-mining-pools) — listes et comparaisons de pools
- [Zcash Politique monétaire](/zcash-tech/zcash-monetary-policy) — récompenses de bloc et émission
- [Portefeuilles](/using-zcash/wallets) — choisissez un portefeuille pour recevoir les paiements
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) — exécutez votre propre nœud
- [minezec.org](https://minezec.org/) — guide pratique du minage axé sur la confidentialité (domicile, hébergement, location, pools sans compte)
