<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Guide du minage : rejoindre un pool de minage avec votre matériel personnel

Dirigez votre Equihash ASIC (ou votre GPU de loisir) vers un pool, partagez le travail avec d’autres mineurs et recevez des versements réguliers ZEC au lieu d’attendre des années qu’un bloc soit trouvé en solo.

> **Pour aller plus loin**  
> Pour consulter un guide pratique complémentaire axé sur la confidentialité et consacré au minage à domicile (notamment à l’alimentation en 240 V et à la réutilisation de la chaleur), aux pools sans compte ni KYC, aux versements protégés, au minage hébergé et à la location de hashrate, rendez-vous sur [minezec.org](https://minezec.org/). Il s’agit d’une ressource communautaire indépendante.

## En bref

* Zcash utilise [Equihash](/zcash-tech/equihash) la preuve de travail. Les ASIC dominent le réseau ; les GPU sont donc surtout utilisés par les amateurs et pour les tests.
* Le minage en solo permet rarement aux petites installations de trouver un bloc. Un pool combine le hashrate et vous verse une part de chaque bloc qu’il trouve.
* Vous avez besoin de trois choses : une adresse de portefeuille Zcash pour recevoir les versements, du matériel de minage et un logiciel de minage (ou le tableau de bord intégré de l’ASIC).
* Privilégiez les adresses unifiées (`u1…`) pour les versements protégés lorsque le pool les prend en charge. Protégez rapidement les versements transparents.
* Les pools varient selon leurs frais (généralement de 0 à 3 %), leur méthode de versement (PPLNS, PPS+, TIDES, etc.), le montant minimal du versement, la prise en charge des versements protégés et l’emplacement de leurs serveurs.
* Vérifiez d’abord la rentabilité : le prix de l’électricité, le coût du matériel et le cours de ZEC déterminent si le minage est rentable.
* Option avancée : exécutez votre propre nœud Zebra et minez en utilisant son RPC `getblocktemplate`.

## Explication générale

Le minage permet de créer de nouveaux blocs Zcash. Les mineurs s’affrontent pour résoudre un problème Equihash ; la première solution valide ajoute le bloc suivant et rapporte la récompense de bloc. Plus vous apportez de hashrate, plus vous avez de chances de gagner, mais face au réseau actuel, une seule installation à domicile ne gagnerait pratiquement jamais à elle seule.

Un pool de minage résout ce problème. Le pool distribue à chaque mineur de petites tâches appelées parts. Chaque part acceptée prouve que vous avez contribué du hashrate. Lorsqu’un membre du pool trouve un bloc, la récompense est répartie en fonction des parts, et vous êtes payé automatiquement dès que votre solde dépasse le montant minimal fixé par le pool.

La configuration comprend cinq éléments, présentés étape par étape ci-dessous :

1. Une adresse de portefeuille pour recevoir les versements.
2. Du matériel : principalement un ASIC Equihash (des GPU uniquement pour les loisirs et les tests).
3. Un pool (des options avec ou sans compte existent).
4. Un logiciel de minage configuré pour utiliser le serveur stratum du pool, avec `YOUR_ADDRESS.WORKER_NAME` comme nom d’utilisateur.
5. La surveillance : parts acceptées, hashrate, température et solde impayé.

## Introduction

Zcash (ZEC) est une cryptomonnaie axée sur la confidentialité qui utilise l’algorithme de preuve de travail Equihash pour le minage. Le minage de Zcash consiste à utiliser de la puissance de calcul pour résoudre des problèmes mathématiques complexes, valider des transactions et sécuriser le réseau en échange de récompenses ZEC. En raison de la difficulté élevée du réseau, le minage en solo n’est pas recommandé à la plupart des utilisateurs. Rejoindre un pool de minage est le meilleur moyen d’obtenir des récompenses régulières en combinant votre puissance de hachage avec celle d’autres mineurs.

Ce guide porte sur le minage de Zcash avec du matériel personnel. Les ASIC sont bien plus efficaces que les GPU. Vérifiez la rentabilité à l’aide d’un outil tel que [WhatToMine](https://whattomine.com/) ou de la calculatrice de [minezec.org](https://minezec.org/calculator/), car les coûts d’électricité, le prix du matériel et le cours de ZEC influent tous sur le résultat. Le minage n’est pas forcément rentable pour tout le monde ; renseignez-vous sur la réglementation locale et les tarifs de l’énergie.

### Temps de bloc et récompenses

NU7 a activé ZIP 218, qui réduit le temps de bloc cible de 75 à 25 secondes (3 456 blocs par jour) et fixe la subvention de bloc à 0,52083333 ZEC. Sur chaque subvention, 80 % reviennent au mineur (~0,4167 ZEC), 12 % à un fonds contrôlé par les détenteurs de monnaie et 8 % à Zcash Community Grants. L’émission quotidienne reste à peu près identique à celle d’avant NU7, car les blocs sont produits trois fois plus souvent. L’intervalle entre les halvings est de 5 040 000 blocs. Consultez [Zcash la politique monétaire](/zcash-tech/zcash-monetary-policy) pour connaître le calendrier complet.

Pour un mineur, cela signifie que les blocs et les parts du pool arrivent plus souvent, mais que chacune rapporte une récompense moindre. La part quotidienne que vous pouvez espérer recevoir dépend toujours de votre hashrate par rapport à celui de l’ensemble du réseau.

## Prérequis

### Matériel

**Minage par ASIC (recommandé) :**

- Des ASIC compatibles avec Equihash, tels que l’Bitmain Antminer Z15 Pro (~840 kSol/s, ~2 780 W) ou les modèles antérieurs de la série Z15.
- Les ASIC Equihash de taille standard nécessitent généralement un circuit dédié de 200 à 240 V (semblable à une prise pour sèche-linge). Prévoyez une charge continue et une installation électrique adaptée.
- Ces machines sont bruyantes (~75 dB) et dégagent beaucoup de chaleur. Elles conviennent aux espaces dédiés comme un garage, un atelier ou l’extérieur. Pendant les mois les plus frais, vous pouvez réutiliser la chaleur pour chauffer une pièce.
- Achetez auprès de fournisseurs réputés. Des appareils domestiques plus petits et moins énergivores sont en cours de développement ; vérifiez les caractéristiques avant tout achat.

**Minage par GPU (loisirs et tests uniquement) :**

- Des GPU NVIDIA ou AMD avec au moins 4 Go de VRAM (p. ex. RTX 3060 ou modèle similaire).
- Ils sont beaucoup moins efficaces que les ASIC. Les installations équipées de plusieurs GPU peuvent atteindre un hashrate modeste, mais ne sont pas compétitives en matière de rentabilité.
- Il vous faut une carte mère adaptée, une alimentation suffisamment puissante et un bon système de refroidissement.

**Généralités :** Une connexion Internet stable et un ordinateur pour la configuration et la surveillance. Les ASIC dominent le réseau.

### Logiciels

- **Système d’exploitation :** Windows 10/11 ou Linux (Ubuntu recommandé pour sa stabilité).
- **Logiciel de minage :**
  - Pour les ASIC : utilisez le micrologiciel ou le tableau de bord intégré du fabricant (p. ex. l’interface Web de Bitmain).
  - Pour les GPU : lolMiner (compatible avec AMD/NVIDIA), GMiner ou miniZ (axé sur NVIDIA). Téléchargez-les depuis les dépôts officiels GitHub (p. ex. github.com/Lolliedieb/lolMiner-releases).
- **Portefeuille :** Un portefeuille Zcash pour recevoir les versements. Options recommandées :
  - Protégé / unifié : ZODL Wallet, Zingo (mobile et ordinateur), Zkool (mobile et ordinateur).
  - Privilégiez une adresse unifiée (`u1…`) pour les versements protégés lorsque le pool la prend en charge.
  - Les adresses transparentes (`t1…`) sont plus simples, mais moins confidentielles — protégez rapidement les fonds.
  - Téléchargez depuis [wallets](/using-zcash/wallets). Sauvegardez votre phrase de récupération en lieu sûr.

### Autres éléments

- **Électricité :** Calculez soigneusement les coûts. Un Z15 Pro consomme ~2,8 kW en continu.
- **Antivirus :** Désactivez-le pendant la configuration, car il pourrait signaler les logiciels de minage comme des menaces.
- **Remarques sur la confidentialité :** Les pièces nouvellement minées n’ont pas d’historique d’achat on-chain. Des traces hors chaîne (reçus d’achat du matériel, factures d’électricité, adresse IP communiquée au pool) peuvent toutefois subsister. Dans la mesure du possible, privilégiez les pools sans compte et les versements protégés.

## Guide étape par étape pour rejoindre un pool de minage

### Étape 1 : Configurez votre portefeuille Zcash

1. Téléchargez et installez un portefeuille depuis le site officiel Zcash [wallets](/using-zcash/wallets).
2. Créez un nouveau portefeuille et sauvegardez votre phrase de récupération en lieu sûr.
3. Générez une adresse de réception. Pour recevoir des versements protégés, privilégiez une adresse unifiée (`u1…`) si le pool la prend en charge. Notez-la.
4. Si vous utilisez une adresse transparente (`t1…`), réservez-la au minage et protégez rapidement les fonds.

### Étape 2 : Préparez votre matériel

**Pour les ASIC :**

1. Branchez l’ASIC à un circuit électrique adapté de 200 à 240 V et à Ethernet.
2. Repérez son adresse IP à l’aide d’un scanner réseau ou de l’outil du fabricant.
3. Accédez au tableau de bord Web (les identifiants par défaut sont souvent root/root ; modifiez-les).

**Pour les GPU (loisirs uniquement) :**

1. Installez les GPU dans votre PC et mettez à jour les pilotes (NVIDIA : GeForce Experience ; AMD : Radeon Software).
2. Si vous avez de l’expérience, augmentez la fréquence (utilisez MSI Afterburner pour assurer la stabilité ; visez +100-200 pour la fréquence du cœur et -500 pour celle de la mémoire afin d’améliorer l’efficacité).

> **Avertissement :** Assurez-vous que la ventilation est adéquate. Le minage produit beaucoup de chaleur. Commencez avec une petite installation pour faire un essai.

### Étape 3 : Choisissez un pool de minage et rejoignez-le

Les pools de minage distribuent le travail et partagent les récompenses en fonction du hashrate que vous apportez. Faites votre choix en tenant compte des frais (généralement de 0 à 3 %), de la méthode de versement, du montant minimal du versement, de la prise en charge des adresses protégées ou unifiées, de l’emplacement des serveurs (pour réduire la latence), de la fiabilité et de l’obligation de créer un compte ou de fournir des informations dans le cadre d’une procédure KYC.

**Pools utilisés par la communauté.** Les frais, les montants minimaux des versements et les règles peuvent changer : vérifiez-les sur le site de chaque pool.

- **2Miners** (zec.2miners.com) : frais d’environ 1 %, PPLNS (option solo disponible), aucune inscription requise.
- **F2Pool** (zec.f2pool.com) : méthode de type PPS+, prise en charge de plusieurs monnaies.
- **ViaBTC** (zec.viabtc.com) : options PPS+/PPLNS, serveurs répartis dans le monde entier.
- **AntPool** (zec.antpool.com) : associé à Bitmain, adapté aux ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/) : pool de minage Zcash professionnel de Foundry Digital. Utilise les versements PPLNS, propose un suivi transparent des récompenses et une assistance de niveau entreprise. Il convient surtout aux mineurs institutionnels et aux grandes installations ASIC ; la vérification du compte est obligatoire.
- **Luxor** : pool établi proposant des options FPPS.
- **Sovright** (mining.sovright.com) : pool Zcash reposant sur Stratum V2 et fonctionnant sur un testnet public. Aucun versement ZEC réel n’est encore effectué ; considérez-le comme un moyen de tester votre configuration, pas comme une source de revenus. Consultez la section dédiée ci-dessous pour en savoir plus.
- Autres options : Kryptex Pool, Sluicey et des pools plus petits sans compte.

Pour consulter un répertoire axé sur la confidentialité qui présente d’abord les pools sans compte ni KYC (y compris ceux proposant une coinbase protégée ou des versements `u1`), rendez-vous sur [minezec.org/pools](https://minezec.org/pools/). Dans la mesure du possible, privilégiez les pools plus petits pour soutenir la décentralisation. Vérifiez toujours les adresses des serveurs stratum, les frais et les règles de versement en vigueur sur le site du pool.

1. Visitez le site du pool (ou notez l’adresse stratum pour les pools sans compte).
2. Créez un compte si nécessaire, ou utilisez simplement votre adresse de portefeuille.
3. Ajoutez votre adresse de portefeuille Zcash pour recevoir les versements.
4. Notez l’adresse du serveur stratum du pool et le port correspondant à votre région.

### Étape 4 : Installez et configurez le logiciel de minage

**Pour les ASIC (exemple : Bitmain Antminer) :**

1. Connectez-vous au tableau de bord Web.
2. Accédez à Miner Configuration.
3. Ajoutez les paramètres du pool :
   - URL : `stratum+tcp://zec.2miners.com:1010` (ou l’adresse recommandée par le pool)
   - Nom d’utilisateur : `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Mot de passe : `x` (ou celui indiqué par le pool)
4. Enregistrez et redémarrez le mineur.

**Pour les GPU (exemple : lolMiner) :**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Remplacez `YOUR_WALLET_ADDRESS` par votre adresse ZEC et définissez un nom de travailleur. Utilisez les serveurs régionaux lorsqu’ils sont disponibles (p. ex. `eu.zec.2miners.com:1010`).

**Pour d’autres logiciels (p. ex. GMiner) :**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test :** Faites tourner le logiciel pendant 10 à 15 minutes ; vérifiez dans la console que des parts sont acceptées et que le hashrate est correct.

### Étape 5 : Lancez le minage et surveillez-le

1. Lancez le logiciel de minage : il se connectera au pool et commencera à soumettre des parts.
2. Surveillez les éléments suivants :
   - Tableau de bord du pool (recherchez l’adresse de portefeuille pour les pools sans compte) : hashrate, solde impayé et statistiques.
   - Console du logiciel ou tableau de bord de l’ASIC : erreurs, température (respectez les limites indiquées par le fabricant).
   - Outils : utilisez HiveOS ou le système d’exploitation SimpleMining pour gérer votre installation à distance.
3. Versements : la plupart des pools effectuent automatiquement les paiements lorsque vous atteignez le montant minimal (p. ex. 0,05 ZEC). Vérifiez les règles du pool.

### Surveillance du pool Foundry Zcash

Pour les utilisateurs du pool Foundry Zcash :

- Surveillez les performances des mineurs dans le tableau de bord du pool Foundry.
- Vérifiez les éléments suivants :
  - Les travailleurs actifs
  - Le hashrate indiqué
  - Les parts acceptées
  - Les récompenses estimées
  - L’état des versements

Comme Foundry utilise un modèle de récompense PPLNS, les récompenses de minage dépendent des parts apportées pendant la période de calcul du pool, et non du seul hashrate instantané.

Bonnes pratiques de surveillance :

- Comparez le hashrate indiqué par le tableau de bord de l’ASIC à celui rapporté par Foundry.
- Examinez les parts rejetées ou périmées et les problèmes de connexion.
- Maintenez une connexion réseau stable, car les interruptions réduisent le nombre de parts soumises et les récompenses potentielles.

## Autres moyens d’obtenir du hashrate

- **Minage hébergé :** Vous possédez la machine ; un centre prend en charge l’alimentation électrique, le refroidissement et souvent les réparations. Vous choisissez toujours le pool et l’adresse de versement. Consultez [le minage hébergé sur minezec.org](https://minezec.org/hosting/).
- **Location de hashrate :** Louez du hashrate Equihash sur une place de marché et dirigez-le vers un pool. Vous n’avez aucun matériel à héberger, mais les coûts peuvent dépasser les revenus et les prix fluctuent. Consultez [la location de hashrate sur minezec.org](https://minezec.org/rental/).

## Sovright : pool de testnet et réseau de relais

Sovright (sovright.com) exploite un pool de minage Stratum V2 et un réseau de relais de blocs distinct. Ces deux services remplissent des fonctions différentes ; ils sont donc présentés séparément ci-dessous.

### Pool de minage (mining.sovright.com)

Le pool de Sovright fonctionne sur un testnet public Zcash (NU6, Stratum V2), et non sur le réseau principal. Le testnet ne verse pas de vrais ZEC. Utilisez-le pour tester la configuration de votre mineur, pas pour gagner de l’argent.

- Aucun compte n’est nécessaire pour commencer. Dirigez un mineur Equihash, qu’il utilise un CPU ou un ASIC, vers le pool ; vos parts apparaîtront sur un tableau de bord en direct.
- Sovright publie également un proxy Stratum V2 open source destiné aux mineurs qui souhaitent choisir leurs propres modèles de bloc au lieu de simplement utiliser les tâches du pool :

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

- La page de transparence de Sovright indique que sa politique consiste à « tout inclure » pour les transactions protégées, contrairement à certains pools qui les excluent. Chaque bloc est accompagné d’une attestation signée, ce qui permet de vérifier la politique de manière indépendante.
- Créez un compte sur mining.sovright.com (Google ou connectez-vous par e-mail) pour suivre vos propres travailleurs au lieu des données d’exemple du tableau de bord.

### Réseau de relais (relay.sovright.com)

Sovright exploite séparément un réseau public de relais de blocs sur le réseau principal Zcash. Lorsqu’un pool trouve un bloc, la vitesse à laquelle celui-ci atteint le reste du réseau détermine la fréquence à laquelle il est orphelin : il perd alors la course à la propagation et sa récompense est perdue. Le relais transmet les blocs dans quatre régions grâce à un relais compact des blocs avec correction d’erreurs par anticipation.

Le tableau de bord public montre l’effet en direct : dans les régions connectées au relais, les nouveaux blocs arrivent en bien moins de temps qu’avec la simple propagation pair à pair, et le tableau de bord suit le taux d’orphelins en temps réel.

Cette infrastructure est destinée aux opérateurs de pool, pas aux mineurs individuels. Le dépôt open source d’infrastructure de minage de Sovright décrit une passerelle de relais submitblock, qui permet de transmettre plus rapidement les blocs trouvés dans le maillage que par le protocole P2P natif. Pour vous connecter, contactez directement Sovright (support@sovright.com) afin d’obtenir les adresses des pairs du relais et une clé d’authentification.

## Minage avec votre propre nœud Zebra

Tout ce qui précède dirige votre mineur vers le pool de quelqu’un d’autre. L’autre possibilité consiste à exécuter vous-même un nœud et à demander du travail à votre logiciel de minage. Depuis l’arrêt de zcashd le 18 juillet 2026, cela signifie [Zebra](/zcash-tech/zebra-full-node), le nœud traité dans cette section.

Le rôle de Zebra est limité et précis : il crée des modèles de blocs et accepte les blocs résolus via son interface RPC. Le hachage est effectué par le logiciel de minage, et le partage des récompenses entre plusieurs mineurs relève du logiciel de pool. La possibilité de trouver un bloc en minant seul dépend de votre part du taux de hachage du réseau ; cette section ne cherche pas à l’estimer. C’est pourquoi l’introduction de cette page ne recommande pas le minage en solo à la plupart des utilisateurs.

Les étapes s’appuient sur deux pages du Book de Zebra, [Minage Zcash avec Zebra](https://zebra.zfnd.org/user/mining.html) et [Minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html), telles qu’elles se présentaient le 8 octobre 2026. Les noms des paramètres et leurs valeurs par défaut changent d’une version à l’autre ; consultez donc le Book avant de vous y fier.

### Définir l’adresse qui reçoit la récompense

Créez un fichier de configuration avec les paramètres par défaut, puis modifiez-le :

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Une adresse de mineur est obligatoire ([Book : adresse du mineur](https://zebra.zfnd.org/user/mining.html#miner-address)) :

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra accepte une adresse transparente P2PKH ou P2SH, une adresse Sapling ou une adresse unifiée. Pour une adresse unifiée comportant plusieurs récepteurs, le Book indique que Zebra paie un seul récepteur, « en privilégiant Orchard, puis Sapling, puis le récepteur transparent ».

Deux paramètres facultatifs se trouvent dans la même section `[mining]` :

| Paramètre | Fonction | Limite |
|---|---|---|
| `extra_coinbase_data` | Ajoute une étiquette publique, comme le nom d’un pool, à l’entrée coinbase de chaque bloc que vous minez, après le marqueur propre à Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 octets. Au-delà, « Zebra refuse de démarrer » |
| `miner_memo` | Attache un mémo protégé à la sortie de récompense. Contrairement à `extra_coinbase_data`, il n’est pas public : seule une personne disposant d’une clé pour lecture seule de l’adresse de réception peut le lire ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 octets. Cela ne fonctionne que si la récompense est envoyée à un récepteur protégé. Avec une adresse transparente, « cela n’a aucun effet sans avertissement » |

### Ouvrir le port RPC

Le logiciel de minage communique avec Zebra via JSON-RPC. Celui-ci reste désactivé tant que vous ne lui indiquez pas une adresse d’écoute ([Book : section RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)) :

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 est le port RPC standard du Mainnet. `127.0.0.1` limite l’accès au port à la même machine.

Depuis Zebra 2.0.0, un cookie protège le port RPC, selon une méthode similaire à celle utilisée par zcashd. Zebra écrit le cookie au démarrage du point de terminaison RPC et le supprime à l’arrêt. Par défaut, le fichier se trouve dans le répertoire de cache de Zebra, par exemple `/home/user/.cache/zebra/.cookie` sur Linux, et contient une ligne :

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` déplace le fichier. `rpc.enable_cookie_auth = false` désactive la vérification et, avec elle, le seul mécanisme d’authentification du port RPC : tout ce qui peut accéder au port peut alors l’appeler.

### Démarrer Zebra et le laisser se synchroniser

```bash
zebrad
```

Zebra lit la configuration à l’emplacement par défaut. Indiquez `-c /path/to/zebrad.toml` pour utiliser un autre fichier. Attendez la fin de la synchronisation. Le journal affiche `sync_percent=100.000%` une fois celle-ci terminée ([Book : exécuter zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nœud complet](/zcash-tech/zebra-full-node) traite du matériel et de l’espace disque.

### Vérifier avec getblocktemplate

`getblocktemplate` est l’appel qu’effectue le logiciel de minage pour obtenir du travail ; c’est donc aussi le test le plus rapide ([Book : tester la configuration](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Remplacez `__cookie__:PASSWORD` par le contenu de votre fichier cookie :

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Une configuration fonctionnelle renvoie un objet `result` contenant les champs nécessaires au mineur, notamment `previousblockhash`, `coinbasetxn`, `target` et `height`. Si vous avez défini `extra_coinbase_data`, le Book explique comment retrouver votre étiquette dans `coinbasetxn.data`.

### Configurer votre logiciel de minage

Indiquez à votre logiciel de minage ou de pool le point de terminaison RPC, `127.0.0.1:8232`, ainsi que le nom d’utilisateur et le mot de passe du cookie. Selon le Book, Zebra « prend en charge les méthodes RPC nécessaires à l’exécution de la plupart des logiciels de pool de minage » ([Book : exécuter un pool de minage](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Voici deux remarques du Book à prendre en compte avant de choisir un logiciel :

- **s-nomp est réservé aux tests.** Le Book qualifie sa configuration s-nomp d’« expérimentale » et indique que s-nomp « n’est pas compatible avec NU5 ; certaines fonctions de minage sont donc désactivées ». Son [guide de Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ajoute que s-nomp « n’a pas été officiellement mis à jour pour NU5 ni pour les mises à niveau du réseau ultérieures » et recommande aux mineurs en production d’utiliser un logiciel de pool compatible avec les mises à niveau actuelles.
- **Zebra fournit une pile prête à l’emploi.** Le dépôt Zebra propose une configuration Compose Docker dans [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) qui démarre Zebra avec un pool de minage et, si vous le demandez, un mineur CPU. Le pool utilisé est s-nomp, et il démarre sur Testnet par défaut. Considérez donc cette configuration comme un moyen de découvrir les différents éléments.

### La méthode avec Docker

Le chemin le plus court du Book consiste à utiliser l’image `zfnd/zebra` Docker, en transmettant l’adresse et le port RPC sous forme de variables d’environnement ([Book : minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html)). La commande ci-dessous est celle du Book, avec une modification : elle publie le port RPC uniquement sur l’adresse de bouclage de l’hôte, afin que les autres machines ne puissent pas y accéder.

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

- **Gardez `0.0.0.0` dans `ZEBRA_RPC__LISTEN_ADDR`.** Il s’agit de l’adresse sur laquelle Zebra écoute dans le conteneur. Docker redirige un port publié vers l’interface réseau propre au conteneur ; un Zebra qui écoute sur `127.0.0.1` dans le conteneur ne recevrait donc pas la connexion, même depuis l’hôte. C’est le `127.0.0.1:` placé devant `-p` qui empêche le port d’être accessible sur le réseau.
- **La commande du Book** publie le port RPC avec `-p 8232:8232`, ce qui l’ouvre sur toutes les interfaces réseau de l’hôte.
- **Pour vous exercer sur Testnet**, ajoutez `-e ZEBRA_NETWORK__NETWORK="Testnet"`, définissez `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publiez `-p 18233:18233` et `-p 127.0.0.1:18232:18232`, puis indiquez une adresse Testnet. Une adresse Mainnet empêche Zebra de démarrer sur Testnet, et inversement.

Le paiement des mineurs et la gestion du portefeuille ne sont pas abordés dans cette section. Pour la partie consacrée au portefeuille, consultez [Zallet](/zcash-tech/zallet).

## Conseils et bonnes pratiques

- **Rentabilité :** Utilisez des calculateurs (WhatToMine, [calculateur minezec.org](https://minezec.org/calculator/)). Les chiffres évoluent en fonction du cours du ZEC, du taux de hachage du réseau et du prix de l’électricité. Un Z15 Pro est actuellement la machine de référence pour les estimations.
- **Confidentialité :** Privilégiez les adresses unifiées (`u1…`) et les pools sans compte. Protégez rapidement les paiements transparents. Évitez de réutiliser les adresses.
- **Sécurité :** Utilisez des mots de passe robustes ; activez l’authentification à 2 facteurs sur les pools et les portefeuilles. Ne partagez jamais vos clés privées. Modifiez les identifiants par défaut de votre ASIC.
- **Dépannage :** Si vous ne recevez aucune part, vérifiez le pare-feu, l’antivirus et la configuration. Rejoignez des forums comme [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ou Reddit r/zec.
- **Surveillance :** Comparez le taux de hachage affiché par le tableau de bord de l’ASIC avec celui indiqué par le pool. Examinez les parts rejetées ou périmées. Maintenez une connexion stable.
- **Environnement :** Le minage consomme de l’énergie ; utilisez des sources renouvelables si possible. La récupération de la chaleur peut compenser une partie des coûts dans les régions froides.
- **Mises à jour :** Zcash continue d’évoluer. Consultez les sources officielles pour connaître les changements apportés au réseau.

## Pages connexes

- [Zcash Pools de minage](/using-zcash/zcash-mining-pools) — liste et comparaison des pools
- [Zcash Politique monétaire](/zcash-tech/zcash-monetary-policy) — récompenses de bloc et émission
- [Portefeuilles](/using-zcash/wallets) — choisir un portefeuille pour recevoir les paiements
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) — exécuter votre propre nœud
- [minezec.org](https://minezec.org/) — guide pratique du minage axé sur la confidentialité (à domicile, hébergé, en location, pools sans compte)
