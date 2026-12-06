<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Guide du minage : rejoindre un pool de minage avec votre matériel personnel

Dirigez votre Equihash ASIC (ou votre GPU de loisir) vers un pool, partagez le travail avec d’autres mineurs et recevez des ZEC paiements réguliers au lieu d’attendre des années pour trouver un bloc en solo.

> **Pour aller plus loin**  
> Pour consulter un guide pratique complémentaire axé sur la confidentialité et consacré au minage à domicile (notamment l’alimentation en 240 V et la réutilisation de la chaleur), aux pools sans compte ni KYC, aux paiements protégés, au minage hébergé et à la location de puissance de hachage, consultez [minezec.org](https://minezec.org/). Il s’agit d’une ressource communautaire indépendante.

## En bref

* Zcash utilise la preuve de travail [Equihash](/zcash-tech/equihash). Les ASIC dominent le réseau ; les GPU servent donc principalement aux amateurs et aux tests.
* Le minage en solo permet rarement aux petites installations de trouver un bloc. Un pool combine la puissance de hachage et vous verse une part de chaque bloc qu’il trouve.
* Vous avez besoin de trois éléments : une adresse de portefeuille Zcash pour recevoir les paiements, du matériel de minage et un logiciel de minage (ou le tableau de bord intégré à l’ASIC).
* Privilégiez les adresses unifiées (`u1…`) pour les paiements protégés lorsque le pool les prend en charge. Protégez rapidement les paiements transparents.
* Les pools se distinguent par leurs frais (généralement de 0 à 3 %), leur méthode de paiement (PPLNS, PPS+, TIDES, etc.), le paiement minimum, la prise en charge des paiements protégés et l’emplacement du serveur.
* Vérifiez d’abord la rentabilité : le prix de l’électricité, le coût du matériel et le cours de ZEC déterminent si le minage est rentable.
* Pour aller plus loin : exécutez votre propre nœud Zebra et minez en utilisant son RPC `getblocktemplate`.

## Explication essentielle

Le minage permet de créer de nouveaux blocs Zcash. Les mineurs rivalisent pour résoudre un problème Equihash ; la première solution valide ajoute le bloc suivant et rapporte la récompense du bloc. Plus vous fournissez de puissance de hachage, plus vous avez de chances de gagner, mais face au réseau actuel, une seule installation domestique aurait presque toujours perdu en solo.

Un pool de minage résout ce problème. Il attribue à chaque mineur de petites tâches appelées parts. Chaque part acceptée prouve que vous avez contribué de la puissance de hachage. Lorsqu’un membre du pool trouve un bloc, la récompense est répartie en fonction des parts, et vous êtes payé automatiquement dès que votre solde dépasse le minimum du pool.

La configuration comporte cinq éléments, présentés étape par étape ci-dessous :

1. Une adresse de portefeuille pour recevoir les paiements.
2. Du matériel : principalement un ASIC Equihash (les GPU sont réservés aux amateurs et aux tests).
3. Un pool (des options avec ou sans compte existent).
4. Un logiciel de minage dirigé vers le serveur Stratum du pool, avec `YOUR_ADDRESS.WORKER_NAME` comme nom d’utilisateur.
5. Le suivi des parts acceptées, de la puissance de hachage, de la température et du solde impayé.

## Introduction

Zcash (ZEC) est une cryptomonnaie axée sur la confidentialité qui utilise l’algorithme de preuve de travail Equihash pour le minage. Le minage de Zcash consiste à utiliser de la puissance de calcul pour résoudre des problèmes mathématiques complexes, valider des transactions et sécuriser le réseau en échange de récompenses ZEC. En raison de la difficulté élevée du réseau, le minage en solo n’est pas recommandé à la plupart des utilisateurs. Rejoindre un pool de minage est le meilleur moyen d’obtenir des récompenses régulières en combinant votre puissance de hachage avec celle d’autres mineurs.

Ce guide porte sur le minage de Zcash avec du matériel personnel. Les ASIC sont bien plus efficaces que les GPU. Vérifiez la rentabilité à l’aide d’un outil tel que [WhatToMine](https://whattomine.com/) ou du calculateur de [minezec.org](https://minezec.org/calculator/), car les coûts de l’électricité, les prix du matériel et le cours de ZEC influent tous sur le résultat. Le minage n’est pas forcément rentable pour tout le monde ; renseignez-vous sur la réglementation locale et les tarifs de l’énergie.

### Temps de bloc et récompenses

NU7 a activé ZIP 218, qui réduit le temps de bloc visé de 75 à 25 secondes (3 456 blocs par jour) et fixe la subvention de bloc à 0,52083333 ZEC. Sur chaque subvention, 80 % vont au mineur (environ 0,4167 ZEC), 12 % à un fonds contrôlé par les détenteurs de monnaie et 8 % à Zcash Community Grants. L’émission quotidienne reste à peu près la même qu’avant NU7, car les blocs arrivent trois fois plus souvent. L’intervalle de halving est de 5 040 000 blocs. Consultez [Zcash Politique monétaire](/zcash-tech/zcash-monetary-policy) pour connaître le calendrier complet.

Pour un mineur, cela signifie que les blocs et les parts du pool arrivent plus souvent, mais que la récompense de chacune est plus faible. La part quotidienne attendue dépend toujours de votre puissance de hachage par rapport à celle de l’ensemble du réseau.

## Prérequis

### Matériel

**Minage par ASIC (recommandé) :**

- Des ASIC compatibles avec Equihash, tels que l’Bitmain Antminer Z15 Pro (environ 840 kSol/s, environ 2 780 W) ou des modèles antérieurs de la série Z15.
- Les ASIC Equihash de taille standard actuels nécessitent généralement un circuit dédié de 200 à 240 V (similaire à une prise de sèche-linge). Prévoyez une charge continue et une installation électrique adaptée.
- Ces machines sont bruyantes (environ 75 dB) et produisent beaucoup de chaleur. Elles conviennent aux espaces dédiés comme un garage, un atelier ou l’extérieur. Pendant les mois les plus froids, la chaleur peut être réutilisée pour chauffer les pièces.
- Achetez auprès de sources réputées. Des appareils domestiques plus petits et moins énergivores sont en cours de développement ; vérifiez leurs caractéristiques avant tout achat.

**Minage par GPU (réservé aux amateurs et aux tests) :**

- Des GPU NVIDIA ou AMD avec au moins 4 Go de VRAM (p. ex., RTX 3060 ou équivalent).
- Bien moins efficaces que les ASIC. Les installations équipées de plusieurs GPU peuvent atteindre une puissance de hachage modeste, mais ne sont pas compétitives en matière de rentabilité.
- Une carte mère adaptée, une alimentation suffisante et un bon refroidissement sont nécessaires.

**Généralités :** Une connexion Internet stable et un ordinateur pour la configuration et le suivi. Les ASIC dominent le réseau.

### Logiciels

- **Système d’exploitation :** Windows 10/11 ou Linux (Ubuntu est recommandé pour sa stabilité).
- **Logiciel de minage :**
  - Pour les ASIC : utilisez le micrologiciel et le tableau de bord intégrés du fabricant (p. ex., l’interface Web de Bitmain).
  - Pour les GPU : lolMiner (compatible avec AMD/NVIDIA), GMiner ou miniZ (spécialisé dans NVIDIA). Téléchargez-les depuis les dépôts officiels GitHub (p. ex., github.com/Lolliedieb/lolMiner-releases).
- **Portefeuille :** Un portefeuille Zcash pour recevoir les paiements. Options recommandées :
  - Protégé / unifié : ZODL Wallet, Zingo (mobile/ordinateur), Zkool (mobile/ordinateur).
  - Privilégiez une adresse unifiée (`u1…`) pour les paiements protégés lorsque le pool la prend en charge.
  - Les adresses transparentes (`t1…`) sont plus simples, mais moins confidentielles — protégez rapidement les fonds.
  - Téléchargez votre portefeuille depuis [wallets](/using-zcash/wallets). Sauvegardez votre phrase de récupération en lieu sûr.

### Autres éléments

- **Électricité :** Calculez soigneusement les coûts. Un Z15 Pro consomme environ 2,8 kW en continu.
- **Antivirus :** Désactivez-le pendant la configuration ; il pourrait signaler les mineurs comme des menaces.
- **Remarques sur la confidentialité :** Les pièces nouvellement minées n’ont pas d’historique d’achat on-chain. Des signaux hors chaîne peuvent tout de même exister (dossiers d’achat du matériel, factures d’électricité, adresse IP communiquée au pool). Privilégiez les pools sans compte et les paiements protégés lorsque c’est possible.

## Guide étape par étape pour rejoindre un pool de minage

### Étape 1 : Configurez votre portefeuille Zcash

1. Téléchargez et installez un portefeuille depuis le site officiel Zcash[wallets](/using-zcash/wallets).
2. Créez un nouveau portefeuille et sauvegardez votre phrase de récupération en lieu sûr.
3. Générez une adresse de réception. Privilégiez une adresse unifiée (`u1…`) pour les paiements protégés si le pool la prend en charge. Notez-la.
4. Si vous utilisez une adresse transparente (`t1…`), réservez-la au minage et protégez rapidement les fonds.

### Étape 2 : Préparez votre matériel

**Pour les ASIC :**

1. Branchez l’ASIC sur un circuit électrique adapté de 200 à 240 V et connectez-le par Ethernet.
2. Trouvez son adresse IP à l’aide d’un scanner réseau ou de l’outil du fabricant.
3. Accédez au tableau de bord Web (les identifiants par défaut sont souvent root/root — modifiez-les).

**Pour les GPU (amateurs uniquement) :**

1. Installez les GPU dans votre PC et mettez à jour les pilotes (NVIDIA : GeForce Experience ; AMD : Radeon Software).
2. Si vous avez de l’expérience, procédez à un surcadençage (utilisez MSI Afterburner pour garantir la stabilité ; visez une fréquence du cœur de +100 à 200, et une fréquence mémoire de -500 pour améliorer l’efficacité).

> **Avertissement :** Assurez une ventilation adéquate. Le minage génère beaucoup de chaleur. Commencez à petite échelle pour tester.

### Étape 3 : Choisissez un pool de minage et rejoignez-le

Les pools de minage répartissent le travail et partagent les récompenses selon la puissance de hachage que vous fournissez. Choisissez en fonction des frais (généralement de 0 à 3 %), de la méthode de paiement, du paiement minimum, de la prise en charge des adresses protégées/unifiées, de l’emplacement du serveur (faible latence), de la fiabilité et de la nécessité ou non d’un compte ou d’un KYC.

**Pools utilisés par la communauté.** Les frais, les seuils de paiement et les règles changent — vérifiez-les sur le site de chaque pool :

- **2Miners** (zec.2miners.com) : frais d’environ 1 %, PPLNS (option solo disponible), inscription non requise.
- **F2Pool** (zec.f2pool.com) : méthode de type PPS+, prise en charge de plusieurs monnaies.
- **ViaBTC** (zec.viabtc.com) : options PPS+/PPLNS, serveurs dans le monde entier.
- **AntPool** (zec.antpool.com) : associé à Bitmain, compatible avec les ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/) : pool de minage Zcash professionnel proposé par Foundry Digital. Il utilise des paiements PPLNS, permet le suivi transparent des récompenses et offre un service d’assistance de niveau entreprise. Il convient surtout aux mineurs institutionnels et aux grandes installations ASIC ; la vérification du compte est requise.
- **Luxor** : pool établi proposant des options FPPS.
- **Sovright** (mining.sovright.com) : pool Zcash reposant sur Stratum V2, actuellement exploité sur un réseau de test public. Aucun paiement ZEC réel n’est encore effectué ; considérez-le donc comme un moyen de tester votre configuration plutôt que comme une source de revenus. Consultez la section qui lui est consacrée ci-dessous pour en savoir plus.
- Autres options : Kryptex Pool, Sluicey et des pools plus petits sans compte.

Pour consulter un répertoire axé sur la confidentialité qui répertorie en priorité les pools sans compte ni KYC (y compris ceux proposant une coinbase protégée ou des paiements `u1`), consultez [minezec.org/pools](https://minezec.org/pools/). Dans la mesure du possible, privilégiez les petits pools pour soutenir la décentralisation. Vérifiez toujours les adresses des serveurs Stratum, les frais et les règles de paiement en vigueur sur le site du pool.

1. Consultez le site du pool (ou notez l’adresse Stratum pour les pools sans compte).
2. Créez un compte si nécessaire, ou utilisez simplement votre adresse de portefeuille.
3. Ajoutez votre adresse de portefeuille Zcash pour recevoir les paiements.
4. Notez le serveur Stratum et le port du pool correspondant à votre région.

### Étape 4 : Installez et configurez le logiciel de minage

**Pour les ASIC (exemple : Bitmain Antminer) :**

1. Connectez-vous au tableau de bord Web.
2. Accédez à Miner Configuration.
3. Ajoutez les détails du pool :
   - URL : `stratum+tcp://zec.2miners.com:1010` (ou l’adresse recommandée par le pool)
   - Nom d’utilisateur : `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Mot de passe : `x` (ou celui indiqué par le pool)
4. Enregistrez les paramètres et redémarrez le mineur.

**Pour les GPU (exemple : lolMiner) :**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Remplacez `YOUR_WALLET_ADDRESS` par votre adresse ZEC et définissez un nom de machine. Utilisez les serveurs régionaux lorsqu’ils sont disponibles (p. ex., `eu.zec.2miners.com:1010`).

**Pour d’autres logiciels (p. ex., GMiner) :**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test :** Faites tourner le logiciel pendant 10 à 15 minutes ; vérifiez dans la console les parts acceptées et la puissance de hachage.

### Étape 5 : Lancez le minage et effectuez le suivi

1. Lancez le mineur : il se connectera au pool et commencera à soumettre des parts.
2. Effectuez le suivi à l’aide des éléments suivants :
   - Tableau de bord du pool (recherchez l’adresse de portefeuille pour les pools sans compte) : puissance de hachage, solde impayé et statistiques.
   - Console du logiciel ou tableau de bord de l’ASIC : erreurs et température (respectez les limites du fabricant).
   - Outils : utilisez HiveOS ou SimpleMining OS pour gérer vos installations à distance.
3. Paiements : la plupart des pools paient automatiquement lorsque vous atteignez le minimum (p. ex., 0,05 ZEC). Vérifiez les règles du pool.

### Suivi du pool Foundry Zcash

Pour les utilisateurs du pool Foundry Zcash :

- Suivez les performances du mineur dans le tableau de bord du pool Foundry.
- Vérifiez :
  - Les machines actives
  - La puissance de hachage déclarée
  - Les parts acceptées
  - Les récompenses estimées
  - Le statut des paiements

Comme Foundry utilise un modèle de récompense PPLNS, les récompenses du minage dépendent des parts fournies pendant la fenêtre de récompense du pool, et pas uniquement de la puissance de hachage instantanée.

Bonnes pratiques de suivi :

- Comparez la puissance de hachage indiquée par le tableau de bord de l’ASIC à celle déclarée par Foundry.
- Recherchez la cause des parts rejetées ou périmées et des problèmes de connexion.
- Maintenez une connexion réseau stable, car les interruptions réduisent le nombre de parts soumises et les récompenses potentielles.

## Autres façons d’obtenir de la puissance de hachage

- **Minage hébergé :** Vous êtes propriétaire de la machine ; une installation prend en charge l’alimentation électrique, le refroidissement et souvent les réparations. Vous choisissez toujours le pool et l’adresse de paiement. Consultez [minezec.org](https://minezec.org/hosting/) sur le minage hébergé.
- **Location de puissance de hachage :** Louez de la puissance de hachage Equihash sur une plateforme et dirigez-la vers un pool. Vous n’avez aucun matériel à héberger, mais les coûts peuvent dépasser les revenus et les prix varient. Consultez [minezec.org](https://minezec.org/rental/) sur la location de puissance de hachage.

## Sovright : pool de testnet et réseau de relais

Sovright (sovright.com) exploite un pool de minage Stratum V2 et un réseau de relais de blocs distinct. Ces deux services ont des fonctions différentes et sont donc présentés séparément ci-dessous.

### Pool de minage (mining.sovright.com)

Le pool de Sovright fonctionne sur un testnet public Zcash (NU6, Stratum V2), et non sur le mainnet. Le testnet ne verse pas de vrais ZEC. Utilisez-le pour tester la configuration de votre mineur, pas pour gagner de l’argent.

- Aucun compte n’est nécessaire pour commencer. Dirigez un mineur CPU ou ASIC Equihash vers le pool ; vos parts s’afficheront sur un tableau de bord en direct.
- Sovright publie également un proxy Stratum V2 libre d’accès pour les mineurs qui souhaitent choisir leurs propres modèles de blocs au lieu d’utiliser simplement les tâches du pool :

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Dirigez votre mineur vers le proxy au lieu de le connecter directement au pool :

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  en utilisant un nom de machine tel que `yourname.rig1`.

- La page de transparence de Sovright indique que toutes les transactions protégées sont incluses, contrairement à certains pools qui les filtrent. Chaque bloc est accompagné d’une attestation signée afin que cette politique puisse être vérifiée indépendamment.
- Créez un compte sur mining.sovright.com (connexion avec Google ou par courriel) pour suivre vos propres machines au lieu des données d’exemple du tableau de bord.

### Réseau de relais (relay.sovright.com)

Sovright exploite séparément un réseau public de relais de blocs sur le mainnet Zcash. Lorsqu’un pool trouve un bloc, la vitesse à laquelle ce bloc atteint le reste du réseau détermine le risque qu’il soit orphelin : il perd alors la course à la propagation et la récompense correspondante est perdue. Le relais transmet les blocs entre quatre régions à l’aide d’un relais de blocs compacts avec correction d’erreurs.

Le tableau de bord public montre les effets en direct : les régions connectées au relais reçoivent les nouveaux blocs bien en moins de la moitié du temps que prend la propagation pair à pair classique, et le tableau de bord suit le taux d’orphelins du réseau en temps réel.

Il s’agit d’une infrastructure destinée aux opérateurs de pool, et non aux mineurs individuels. Le dépôt open source de minage et d’infrastructure de Sovright décrit une passerelle de relais submitblock qui transmet plus rapidement les blocs trouvés au réseau maillé que le protocole P2P natif. Pour vous connecter, contactez directement Sovright (support@sovright.com) afin d’obtenir les adresses des pairs de relais et une clé d’authentification.

## Miner avec votre propre nœud Zebra

Tout ce qui précède dirige votre mineur vers le pool de quelqu’un d’autre. L’autre possibilité consiste à exécuter vous-même un nœud et à demander du travail à votre logiciel de minage. Depuis l’arrêt de zcashd le 18 juillet 2026, cela signifie [Zebra](/zcash-tech/zebra-full-node), le nœud traité dans cette section.

Le rôle de Zebra est limité et précis : il crée des modèles de blocs et accepte les blocs résolus via son interface RPC. Le calcul du hachage est effectué par le logiciel de minage, et le partage des récompenses entre plusieurs mineurs relève du logiciel de pool. La possibilité de trouver un bloc en minant seul dépend de votre part du taux de hachage du réseau ; cette section ne cherche pas à l’estimer. C’est pourquoi l’introduction de cette page ne recommande pas le minage en solo à la plupart des utilisateurs.

Les étapes suivent deux pages du Book de Zebra, [Minage Zcash avec Zebra](https://zebra.zfnd.org/user/mining.html) et [Minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html), telles qu’elles se présentaient le 8 octobre 2026. Les noms de paramètres et leurs valeurs par défaut changent d’une version à l’autre ; consultez donc le Book avant de vous y fier.

### Définir l’adresse qui reçoit la récompense

Créez un fichier de configuration avec les paramètres par défaut, puis modifiez-le :

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Une adresse de mineur est requise ([Book : adresse du mineur](https://zebra.zfnd.org/user/mining.html#miner-address)) :

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra accepte une adresse transparente P2PKH ou P2SH, une adresse Sapling ou une adresse unifiée. Pour une adresse unifiée comportant plusieurs récepteurs, le Book indique que Zebra en paie un seul, « en privilégiant Orchard, puis Sapling, puis le récepteur transparent ».

Deux paramètres facultatifs se trouvent dans la même section `[mining]` :

| Paramètre | Fonction | Limite |
|---|---|---|
| `extra_coinbase_data` | Ajoute une étiquette publique, comme le nom d’un pool, à l’entrée coinbase de chaque bloc que vous minez, après le marqueur propre à Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 octets. Au-delà, « Zebra refuse de démarrer » |
| `miner_memo` | Joint un mémo protégé à la sortie de récompense. Contrairement à `extra_coinbase_data`, il n’est pas public : seule une personne qui possède une clé pour lecture seule associée à l’adresse de réception peut le lire ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 octets. Fonctionne uniquement si la récompense est versée à un récepteur protégé. Avec une adresse transparente, « n’a aucun effet, sans avertissement » |

### Ouvrir le port RPC

Le logiciel de minage communique avec Zebra via JSON-RPC, qui reste désactivé tant que vous ne lui indiquez pas une adresse d’écoute ([Book : section RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)) :

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 est le port RPC standard du Mainnet. `127.0.0.1` limite l’accès au port à la même machine.

Depuis la version 2.0.0 de Zebra, un cookie protège le port RPC, selon une méthode semblable à celle utilisée par zcashd. Zebra écrit le cookie au démarrage du point de terminaison RPC et le supprime à l’arrêt. Par défaut, le fichier se trouve dans le répertoire de cache de Zebra, par exemple `/home/user/.cache/zebra/.cookie` sur Linux, et contient une ligne :

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` déplace le fichier. `rpc.enable_cookie_auth = false` désactive la vérification, et avec elle le seul mécanisme d’authentification du port RPC : tout ce qui peut accéder au port peut alors l’appeler.

### Démarrer Zebra et le laisser se synchroniser

```bash
zebrad
```

Zebra lit la configuration à l’emplacement par défaut. Indiquez `-c /path/to/zebrad.toml` pour utiliser un autre fichier. Attendez la fin de la synchronisation. Le journal affiche `sync_percent=100.000%` lorsqu’elle est terminée ([Book : exécuter zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). La section [Zebra Nœud complet](/zcash-tech/zebra-full-node) traite du matériel et de l’espace disque.

### Vérifier avec getblocktemplate

`getblocktemplate` est l’appel utilisé par le logiciel de minage pour obtenir du travail ; c’est donc aussi le test le plus rapide ([Book : tester la configuration](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Remplacez `__cookie__:PASSWORD` par le contenu de votre fichier cookie :

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Une configuration fonctionnelle renvoie un objet `result` contenant les champs dont un mineur a besoin, notamment `previousblockhash`, `coinbasetxn`, `target` et `height`. Si vous avez défini `extra_coinbase_data`, le Book explique comment retrouver votre étiquette dans `coinbasetxn.data`.

### Configurer votre logiciel de minage

Indiquez à votre logiciel de minage ou de pool le point de terminaison RPC, `127.0.0.1:8232`, ainsi que le nom d’utilisateur et le mot de passe du cookie. Le Book indique que Zebra « prend en charge les méthodes RPC nécessaires à l’exécution de la plupart des logiciels de pool de minage » ([Book : exécuter un pool de minage](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Deux remarques du Book à prendre en compte avant de choisir un logiciel :

- **s-nomp est réservé aux tests.** Le Book qualifie sa configuration s-nomp d’« expérimentale » et précise que s-nomp « n’est pas compatible avec NU5 ; certaines fonctions de minage sont donc désactivées ». Son [guide Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ajoute que s-nomp « n’a pas été officiellement mis à jour pour NU5 ni pour les mises à niveau du réseau ultérieures » et recommande aux mineurs en production un logiciel de pool compatible avec les mises à niveau actuelles.
- **Zebra fournit une pile prête à l’emploi.** Le dépôt Zebra contient une configuration Compose Docker dans [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), qui démarre Zebra avec un pool de minage et, si vous le demandez, un mineur pour CPU. Le pool utilisé est s-nomp et il démarre sur Testnet, sauf si vous modifiez ce paramètre ; utilisez donc cette configuration pour découvrir les différents éléments.

### La méthode Docker

Le chemin le plus court présenté dans le Book utilise l’image `zfnd/zebra` Docker, à laquelle l’adresse et le port RPC sont transmis sous forme de variables d’environnement ([Book : minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html)). La commande ci-dessous est celle du Book avec une modification : elle publie le port RPC uniquement sur l’adresse de bouclage de l’hôte, afin que les autres machines ne puissent pas y accéder.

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

- **Gardez `0.0.0.0` dans `ZEBRA_RPC__LISTEN_ADDR`.** C’est l’adresse sur laquelle Zebra écoute à l’intérieur du conteneur. Docker redirige un port publié vers l’interface réseau propre au conteneur ; ainsi, un Zebra qui écoute sur `127.0.0.1` dans le conteneur ne recevrait pas la connexion, même depuis l’hôte. C’est le `127.0.0.1:` placé devant `-p` qui empêche l’accès au port depuis le réseau.
- **La commande du Book** publie le port RPC avec `-p 8232:8232`, ce qui l’ouvre sur toutes les interfaces réseau de l’hôte.
- **Pour vous entraîner sur Testnet**, ajoutez `-e ZEBRA_NETWORK__NETWORK="Testnet"`, définissez `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publiez `-p 18233:18233` et `-p 127.0.0.1:18232:18232`, puis indiquez une adresse Testnet. Une adresse Mainnet empêche Zebra de démarrer sur Testnet, et inversement.

Le paiement des mineurs et la gestion du portefeuille ne sont pas traités dans cette section. Pour la partie portefeuille, consultez [Zallet](/zcash-tech/zallet).

## Conseils et bonnes pratiques

- **Rentabilité :** Utilisez des calculateurs (WhatToMine, calculateur de [minezec.org](https://minezec.org/calculator/)). Les chiffres varient selon le cours du ZEC, le taux de hachage du réseau et le prix de l’électricité. Le Z15 Pro est actuellement la machine de référence pour les estimations.
- **Confidentialité :** Privilégiez les adresses unifiées (`u1…`) et les pools sans compte. Protégez rapidement les paiements transparents. Évitez de réutiliser les adresses.
- **Sécurité :** Utilisez des mots de passe robustes ; activez l’authentification à deux facteurs sur les pools et les portefeuilles. Ne partagez jamais vos clés privées. Modifiez les identifiants par défaut des ASIC.
- **Dépannage :** Si vous ne recevez aucune part, vérifiez le pare-feu, l’antivirus ou la configuration. Rejoignez des forums comme [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ou Reddit r/zec.
- **Surveillance :** Comparez le taux de hachage indiqué par le tableau de bord de l’ASIC à celui communiqué par le pool. Recherchez la cause des parts rejetées ou périmées. Veillez à maintenir une connexion stable.
- **Environnement :** Le minage consomme de l’énergie ; utilisez des sources renouvelables si possible. La récupération de chaleur peut compenser une partie des coûts dans les régions froides.
- **Mises à jour :** Zcash continue d’évoluer. Consultez les sources officielles pour connaître les changements du réseau.

## Pages associées

- [Zcash Pools de minage](/using-zcash/zcash-mining-pools) — listes et comparaisons de pools
- [Zcash Politique monétaire](/zcash-tech/zcash-monetary-policy) — récompenses de bloc et émission
- [Portefeuilles](/using-zcash/wallets) — choisir un portefeuille pour recevoir les paiements
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) — exécuter votre propre nœud
- [minezec.org](https://minezec.org/) — guide pratique du minage axé sur la confidentialité (à domicile, hébergé, en location, pools sans compte)
