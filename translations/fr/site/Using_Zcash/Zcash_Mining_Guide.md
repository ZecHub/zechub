<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Guide de minage Zcash : rejoindre un pool de minage avec du matériel personnel

Pointez votre ASIC Equihash (ou votre GPU de loisir) vers un pool, partagez le travail avec d'autres mineurs et recevez des paiements réguliers en ZEC au lieu d'attendre des années pour un bloc en solo.

> **Pour aller plus loin**  
> Pour un guide de terrain complémentaire axé sur la confidentialité et couvrant le minage à domicile (y compris l'alimentation en 240 V et la réutilisation de la chaleur), les pools sans compte / sans KYC, les paiements protégés, le minage hébergé et la location de puissance de hachage, consultez [minezec.org](https://minezec.org/). Il s'agit d'une ressource communautaire indépendante.

## En bref

* Zcash utilise la preuve de travail [Equihash](/zcash-tech/equihash). Les ASIC dominent le réseau, donc les GPU servent principalement aux amateurs et aux tests.
* Le minage en solo trouve rarement un bloc pour les petites installations. Un pool combine la puissance de hachage et vous verse une part de chaque bloc qu'il trouve.
* Il vous faut trois choses : une adresse de portefeuille Zcash pour les paiements, du matériel de minage et un logiciel de minage (ou le tableau de bord intégré de l'ASIC).
* Préférez les adresses unifiées (`u1…`) pour les paiements protégés lorsque le pool les prend en charge. Protégez rapidement les paiements transparents.
* Les pools diffèrent par leurs frais (généralement 0–3 %), leur méthode de paiement (PPLNS, PPS+, TIDES, etc.), le paiement minimum, la prise en charge des paiements protégés et l'emplacement du serveur.
* Vérifiez d'abord la rentabilité : le prix de l'électricité, le coût du matériel et le prix du ZEC déterminent si le minage est rentable ou non.
* Voie avancée : faites tourner votre propre nœud Zebra et minez contre son RPC `getblocktemplate`.

## Explication essentielle

Le minage est le processus par lequel les nouveaux blocs Zcash sont créés. Les mineurs font la course pour résoudre un puzzle Equihash ; la première solution valide ajoute le bloc suivant et rapporte la récompense de bloc. Plus vous apportez de la puissance de hachage, plus vous gagnez souvent, mais face au réseau actuel, une seule machine à domicile ne gagnerait presque jamais toute seule.

Un pool de minage résout ce problème. Le pool confie à chaque mineur des morceaux de travail plus petits appelés parts. Chaque part acceptée prouve que vous avez apporté de la puissance de hachage. Lorsque quelqu'un dans le pool trouve un bloc, la récompense est répartie selon les parts, et vous êtes payé automatiquement dès que votre solde dépasse le minimum du pool.

L'installation comporte cinq parties, détaillées étape par étape ci-dessous :

1. Une adresse de portefeuille pour recevoir les paiements.
2. Le matériel : principalement un ASIC Equihash (les GPU uniquement pour le loisir/les tests).
3. Un pool (il existe des options avec ou sans compte).
4. Un logiciel de minage pointé vers le serveur stratum du pool, avec `YOUR_ADDRESS.WORKER_NAME` comme nom d'utilisateur.
5. La surveillance : les parts acceptées, la puissance de hachage, la température et le solde impayé.

## Introduction

Zcash (ZEC) est une cryptomonnaie axée sur la confidentialité qui utilise l'algorithme de preuve de travail Equihash pour le minage. Miner Zcash consiste à utiliser de la puissance de calcul pour résoudre des problèmes mathématiques complexes, valider des transactions et sécuriser le réseau en échange de récompenses en ZEC. En raison de la difficulté élevée du réseau, le minage en solo n'est pas recommandé pour la plupart des utilisateurs. Rejoindre un pool de minage est la meilleure façon d'obtenir des récompenses régulières en combinant votre puissance de hachage avec celle des autres.

Ce guide se concentre sur le minage de Zcash avec du matériel personnel. Les ASIC sont bien plus efficaces que les GPU. Vérifiez la rentabilité avec un outil tel que [WhatToMine](https://whattomine.com/) ou le [calculateur minezec.org](https://minezec.org/calculator/), car les coûts d'électricité, les prix du matériel et le prix du ZEC changent tous le résultat. Le minage peut ne pas être rentable pour tout le monde ; renseignez-vous sur les réglementations locales et les tarifs de l'énergie.

### Temps de bloc et récompenses

NU7 a activé ZIP 218, ce qui réduit le temps de bloc cible de 75 secondes à 25 secondes (3 456 blocs par jour) et fixe la subvention de bloc à 0,52083333 ZEC. Sur chaque subvention, 80 % reviennent au mineur (~0,4167 ZEC), 12 % à un fonds contrôlé par les détenteurs de jetons et 8 % à Zcash Community Grants. L'émission quotidienne reste à peu près la même qu'avant NU7 parce que les blocs arrivent trois fois plus souvent. L'intervalle de halving est de 5 040 000 blocs. Consultez la politique monétaire [Zcash](/zcash-tech/zcash-monetary-policy) pour le calendrier complet.

Pour un mineur, cela signifie que les blocs et les parts du pool arrivent plus souvent, avec une récompense plus petite chaque fois. Votre part attendue de la récompense quotidienne dépend toujours de votre puissance de hachage par rapport à l'ensemble du réseau.

## Prérequis

### Matériel

**Minage par ASIC (recommandé) :**

- Des ASIC compatibles Equihash tels que le Bitmain Antminer Z15 Pro (~840 kSol/s, ~2 780 W) ou les unités antérieures de la série Z15.
- Les ASIC Equihash pleine grandeur actuels nécessitent généralement un circuit dédié de 200–240 V (semblable à une prise de sécheuse). Prévoyez une charge continue et une installation électrique adéquate.
- Ces machines sont bruyantes (~75 dB) et produisent beaucoup de chaleur. Elles conviennent à des espaces dédiés comme un garage, un atelier ou l'extérieur. La chaleur peut être réutilisée pour le chauffage des locaux pendant les mois les plus frais.
- Achetez auprès de sources fiables. De nouvelles unités domestiques plus petites et moins énergivores sont en développement ; vérifiez les spécifications avant l'achat.

**Minage par GPU (loisir / tests uniquement) :**

- Des GPU NVIDIA ou AMD avec au moins 4 Go de VRAM (par exemple, RTX 3060 ou similaire).
- Beaucoup moins efficaces que les ASIC. Les machines multi-GPU peuvent atteindre des puissances de hachage modestes, mais elles ne sont pas compétitives en matière de rentabilité.
- Nécessite une carte mère adaptée, une alimentation suffisante et un bon refroidissement.

**Général :** une connexion internet stable et un ordinateur pour la configuration et la surveillance. Les ASIC dominent le réseau.

### Logiciels

- **Système d'exploitation :** Windows 10/11 ou Linux (Ubuntu recommandé pour la stabilité).
- **Logiciel de minage :**
  - Pour les ASIC : utilisez le micrologiciel/tableau de bord intégré du fabricant (par exemple, l'interface web de Bitmain).
  - Pour les GPU : lolMiner (prend en charge AMD/NVIDIA), GMiner ou miniZ (axé NVIDIA). Téléchargez depuis les dépôts GitHub officiels (par exemple, github.com/Lolliedieb/lolMiner-releases).
- **Portefeuille :** un portefeuille Zcash pour recevoir les paiements. Recommandés :
  - Protégés / unifiés : portefeuille ZODL, Zingo (mobile/bureau), Zkool (mobile/bureau).
  - Préférez une adresse unifiée (`u1…`) pour les paiements protégés lorsque le pool les prend en charge.
  - Les adresses transparentes (`t1…`) sont plus simples mais moins privées — protégez rapidement.
  - Téléchargez-les depuis [portefeuilles](/using-zcash/wallets). Sauvegardez votre phrase de récupération en lieu sûr.

### Autres

- **Électricité :** calculez soigneusement les coûts. Un Z15 Pro consomme environ 2,8 kW en continu.
- **Antivirus :** désactivez-le pendant la configuration, car il peut signaler les mineurs comme des menaces.
- **Notes de confidentialité :** les pièces fraîchement minées n'ont pas d'historique d'achat on-chain. Des signaux hors chaîne (reçus d'achat de matériel, factures d'électricité, adresse IP vers le pool) peuvent malgré tout exister. Préférez les pools sans compte et les paiements protégés lorsque c'est possible.

## Guide étape par étape pour rejoindre un pool de minage

### Étape 1 : configurer votre portefeuille Zcash

1. Téléchargez et installez un portefeuille depuis le site officiel Zcash [portefeuilles](/using-zcash/wallets).
2. Créez un nouveau portefeuille et sauvegardez votre phrase de récupération en lieu sûr.
3. Générez une adresse de réception. Préférez une adresse unifiée (`u1…`) pour les paiements protégés si le pool la prend en charge. Notez-la.
4. Si vous utilisez une adresse transparente (`t1…`), ne l'utilisez que pour le minage et protégez rapidement les fonds.

### Étape 2 : préparer votre matériel

**Pour les ASIC :**

1. Connectez l'ASIC à un circuit d'alimentation adapté de 200–240 V et à Ethernet.
2. Trouvez son adresse IP à l'aide d'un scanner réseau ou de l'outil du fabricant.
3. Accédez au tableau de bord web (les identifiants par défaut sont souvent root/root — changez-les).

**Pour les GPU (loisir uniquement) :**

1. Installez les GPU dans votre PC et mettez à jour les pilotes (NVIDIA : GeForce Experience ; AMD : Radeon Software).
2. Faites de l'overclocking si vous avez de l'expérience (utilisez MSI Afterburner pour la stabilité ; visez +100-200 sur la fréquence du cœur, -500 sur la mémoire pour l'efficacité).

> **Avertissement :** assurez une ventilation adéquate. Le minage génère beaucoup de chaleur. Commencez petit pour tester.

### Étape 3 : choisir et rejoindre un pool de minage

Les pools de minage distribuent le travail et partagent les récompenses en fonction de la puissance de hachage que vous apportez. Choisissez selon les frais (généralement 0–3 %), la méthode de paiement, le paiement minimum, la prise en charge des paiements protégés/unifiés, l'emplacement du serveur (faible latence), la fiabilité et la nécessité ou non d'un compte ou d'un KYC.

**Pools utilisés par la communauté.** Les frais, les minimums de paiement et les règles changent — vérifiez-les sur le site de chaque pool :

- **2Miners** (zec.2miners.com) : frais d'environ 1 %, PPLNS (option solo disponible), aucune inscription requise.
- **F2Pool** (zec.f2pool.com) : type PPS+, prise en charge de plusieurs cryptomonnaies.
- **ViaBTC** (zec.viabtc.com) : options PPS+/PPLNS, serveurs mondiaux.
- **AntPool** (zec.antpool.com) : associé à Bitmain, adapté aux ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/) : pool de minage Zcash professionnel de Foundry Digital. Utilise des paiements PPLNS, offre un suivi transparent des récompenses et un support de niveau entreprise. Idéal pour les mineurs ASIC institutionnels et à grande échelle ; nécessite une vérification de compte.
- **Luxor** : pool établi avec options FPPS.
- **Sovright** (mining.sovright.com) : un pool Zcash construit sur Stratum V2, exploité comme testnet public. Pas encore de paiements ZEC en direct, alors considérez-le comme un moyen de tester votre configuration plutôt qu'une source de revenus. Consultez la section dédiée ci-dessous pour plus de détails.
- Autres : Kryptex Pool, Sluicey et des options plus petites sans compte.

Pour un annuaire axé sur la confidentialité qui répertorie en premier les pools sans compte / sans KYC (y compris les options avec coinbase protégée ou paiements en `u1`), consultez [minezec.org/pools](https://minezec.org/pools/). Préférez les petits pools lorsque c'est possible afin de soutenir la décentralisation. Vérifiez toujours les points de terminaison stratum actuels, les frais et les règles de paiement sur le site du pool lui-même.

1. Visitez le site web du pool (ou notez l'adresse stratum pour les pools sans compte).
2. Créez un compte si nécessaire, ou utilisez simplement votre adresse de portefeuille.
3. Ajoutez votre adresse de portefeuille Zcash pour les paiements.
4. Notez le serveur stratum et le port du pool pour votre région.

### Étape 4 : installer et configurer le logiciel de minage

**Pour les ASIC (exemple : Bitmain Antminer) :**

1. Connectez-vous au tableau de bord web.
2. Allez dans la configuration du mineur.
3. Ajoutez les détails du pool :
   - URL : `stratum+tcp://zec.2miners.com:1010` (ou le point de terminaison recommandé par le pool)
   - Nom d'utilisateur : `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Mot de passe : `x` (ou selon les indications du pool)
4. Enregistrez et redémarrez le mineur.

**Pour les GPU (exemple : lolMiner) :**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Remplacez `YOUR_WALLET_ADDRESS` par votre adresse ZEC et définissez un nom de worker. Utilisez les serveurs régionaux lorsqu'ils sont disponibles (par exemple, `eu.zec.2miners.com:1010`).

**Pour d'autres logiciels (par exemple, GMiner) :**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test :** lancez-le pendant 10–15 minutes ; vérifiez dans la console les parts acceptées et la puissance de hachage.

### Étape 5 : lancer le minage et surveiller

1. Lancez le mineur : il se connectera au pool et commencera à soumettre des parts.
2. Surveillez via :
   - le tableau de bord du pool (recherchez par adresse de portefeuille pour les pools sans compte) : puissance de hachage, solde impayé et statistiques.
   - la console du logiciel ou le tableau de bord de l'ASIC : erreurs, température (restez dans les limites du fabricant).
   - les outils : utilisez HiveOS ou SimpleMining OS pour la gestion à distance des machines.
3. Paiements : la plupart des pools paient automatiquement lorsque vous atteignez le minimum (par exemple, 0,05 ZEC). Vérifiez les règles du pool.

### Surveillance du pool Foundry Zcash

Pour les utilisateurs du pool Foundry Zcash :

- Surveillez les performances du mineur via le tableau de bord du pool Foundry.
- Vérifiez :
  - les workers actifs
  - la puissance de hachage signalée
  - les parts acceptées
  - les récompenses estimées
  - le statut des paiements

Comme Foundry utilise un modèle de récompense PPLNS, les récompenses de minage dépendent des parts apportées sur la fenêtre de récompense du pool plutôt que de la puissance de hachage instantanée seule.

Pratiques de surveillance recommandées :

- Comparez la puissance de hachage du tableau de bord de l'ASIC avec celle signalée par Foundry.
- Examinez les parts rejetées, les parts périmées ou l'instabilité de la connexion.
- Maintenez une connectivité réseau stable, car les interruptions réduisent les parts soumises et les récompenses potentielles.

## Autres façons d'obtenir de la puissance de hachage

- **Minage hébergé :** vous possédez la machine ; une installation gère l'alimentation, le refroidissement et souvent les réparations. Vous choisissez toujours le pool et l'adresse de paiement. Consultez le [minage hébergé sur minezec.org](https://minezec.org/hosting/).
- **Location de puissance de hachage :** louez de la puissance de hachage Equihash sur une place de marché et pointez-la vers un pool. Aucun matériel à héberger, mais les coûts peuvent dépasser les gains et les prix fluctuent. Consultez la [location de puissance de hachage sur minezec.org](https://minezec.org/rental/).

## Sovright : pool de testnet et réseau de relais

Sovright (sovright.com) exploite un pool de minage Stratum V2 et un réseau de relais de blocs distinct. Ils remplissent des fonctions différentes, ils sont donc traités séparément ci-dessous.

### Pool de minage (mining.sovright.com)

Le pool de Sovright tourne sur un testnet Zcash public (NU6, Stratum V2), pas sur le mainnet. Le testnet ne verse pas de vrais ZEC. Utilisez-le pour tester la configuration de votre mineur, pas pour gagner.

- Aucun compte n'est requis pour commencer. Pointez un mineur CPU ou ASIC Equihash vers le pool et vos parts apparaissent sur un tableau de bord en direct.
- Sovright publie aussi un proxy Stratum V2 open source pour les mineurs qui veulent choisir leurs propres modèles de bloc au lieu de simplement accepter les tâches du pool :

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Pointez votre mineur vers le proxy plutôt que directement vers le pool :

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  en utilisant un nom de worker comme `yourname.rig1`.

- La page de transparence de Sovright énonce une politique « include all » pour les transactions protégées, contrairement à certains pools qui les filtrent. Chaque bloc reçoit une attestation signée afin que la politique puisse être vérifiée indépendamment.
- Créez un compte sur mining.sovright.com (connexion via Google ou par e-mail) pour suivre vos propres workers au lieu des données d'exemple du tableau de bord.

### Réseau de relais (relay.sovright.com)

Sovright exploite séparément un réseau public de relais de blocs sur le mainnet Zcash. Lorsqu'un pool trouve un bloc, la vitesse à laquelle ce bloc atteint le reste du réseau détermine la fréquence à laquelle il devient orphelin, c'est-à-dire qu'il perd la course à la propagation et que la récompense associée est perdue. Le relais transmet les blocs à travers quatre régions en utilisant le relais de blocs compacts avec correction d'erreur sans voie de retour.

Le tableau de bord public montre l'effet en direct : les régions connectées au relais voient les nouveaux blocs en bien moins de la moitié du temps que prend le simple gossip pair à pair, et le tableau de bord suit le taux d'orphelins en direct du réseau.

Il s'agit d'une infrastructure destinée aux opérateurs de pools, pas aux mineurs individuels. Le dépôt open source d'infrastructure de minage de Sovright documente une passerelle de relais submitblock pour diffuser les blocs trouvés dans le maillage plus rapidement que le P2P natif. Pour vous connecter, contactez directement Sovright (support@sovright.com) pour obtenir les adresses des pairs du relais et une clé d'authentification.

## Minage sur votre propre nœud Zebra

Tout ce qui précède oriente votre mineur vers le pool de quelqu'un d'autre. L'autre voie consiste à exécuter vous-même un nœud et à faire en sorte que votre logiciel de minage lui demande du travail. Depuis l'arrêt de zcashd le 18 juillet 2026, cela signifie [Zebra](/zcash-tech/zebra-full-node), le nœud dont traite cette section.

Le rôle de Zebra est limité et précis : il construit des modèles de bloc et accepte les blocs résolus via son interface RPC. Le hachage est effectué par le logiciel de minage, et le partage des récompenses entre plusieurs mineurs relève du logiciel de pool. Le fait que le minage en solitaire trouve un jour un bloc dépend de votre part du taux de hachage du réseau, que cette section ne cherche pas à estimer. C'est pourquoi l'introduction de cette page ne recommande pas le minage en solitaire à la plupart des utilisateurs.

Les étapes suivent deux pages du Zebra Book, [Minage Zcash avec Zebra](https://zebra.zfnd.org/user/mining.html) et [Minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html), telles qu'elles se présentaient le 8 octobre 2026. Les noms de clés et les valeurs par défaut changent d'une version à l'autre, alors consultez le Book avant de vous fier à l'un d'eux.

### Définir l'adresse qui reçoit la récompense

Créez un fichier de configuration avec les paramètres par défaut, puis modifiez-le :

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Une adresse de mineur est requise ([Book : Adresse de mineur](https://zebra.zfnd.org/user/mining.html#miner-address)) :

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra accepte une adresse transparente P2PKH ou P2SH, une adresse Sapling, ou une adresse unifiée. Pour une adresse unifiée avec plus d'un destinataire, le Book indique que Zebra paie un seul destinataire, « en préférant Orchard, puis Sapling, puis transparent ».

Deux clés facultatives vont dans la même section `[mining]` :

| Clé | Ce qu'elle fait | Limite |
|---|---|---|
| `extra_coinbase_data` | Ajoute une étiquette publique, comme un nom de pool, à l'entrée coinbase de chaque bloc que vous minez, après le marqueur propre de Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 octets. Au-delà, « Zebra refuse de démarrer » |
| `miner_memo` | Attache un mémo protégé à la sortie de la récompense. Contrairement à `extra_coinbase_data`, il n'est pas public : seul quelqu'un disposant d'une clé pour lecture seule pour l'adresse de réception peut le lire ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 octets. Il ne fonctionne que lorsque la récompense va à un destinataire protégé. Avec une adresse transparente, il « reste silencieusement sans effet » |

### Ouvrir le port RPC

Le logiciel de minage communique avec Zebra via JSON-RPC, qui reste désactivé jusqu'à ce que vous lui donniez une adresse d'écoute ([Book : section RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)) :

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 est le port RPC standard sur Mainnet. `127.0.0.1` garde le port accessible uniquement depuis la même machine.

Depuis Zebra 2.0.0, un cookie protège le port RPC, une méthode similaire à celle qu'utilisait zcashd. Zebra écrit le cookie au démarrage du point de terminaison RPC et le supprime à l'arrêt. Par défaut, le fichier se trouve dans le répertoire de cache de Zebra, par exemple `/home/user/.cache/zebra/.cookie` sur Linux, et contient une seule ligne :

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` déplace le fichier. `rpc.enable_cookie_auth = false` désactive la vérification, et avec elle la seule authentification dont dispose le port RPC : tout ce qui peut atteindre le port peut alors l'appeler.

### Démarrer Zebra et le laisser se synchroniser

```bash
zebrad
```

Zebra lit la configuration à l'emplacement par défaut. Passez `-c /path/to/zebrad.toml` pour utiliser un autre fichier. Attendez la fin de la synchronisation. Le journal affiche `sync_percent=100.000%` une fois celle-ci terminée ([Book : Exécuter zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra nœud complet](/zcash-tech/zebra-full-node) traite du matériel et de l'espace disque.

### Vérifier avec getblocktemplate

`getblocktemplate` est l'appel que le logiciel de minage effectue pour obtenir du travail, c'est donc aussi le test le plus rapide ([Book : Tester la configuration](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Placez le contenu de votre fichier cookie à la place de `__cookie__:PASSWORD` :

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Une configuration fonctionnelle renvoie un objet `result` avec les champs dont un mineur a besoin, parmi lesquels `previousblockhash`, `coinbasetxn`, `target` et `height`. Si vous définissez `extra_coinbase_data`, le Book explique comment trouver votre étiquette dans `coinbasetxn.data`.

### Pointer votre logiciel de minage vers lui

Fournissez à votre logiciel de minage ou de pool le point de terminaison RPC, `127.0.0.1:8232`, ainsi que le nom d'utilisateur et le mot de passe issus du cookie. Le Book indique que Zebra « prend en charge les méthodes RPC nécessaires pour exécuter la plupart des logiciels de pool de minage » ([Book : Exécuter un pool de minage](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Deux remarques du Book avant de choisir un logiciel :

- **s-nomp est réservé aux tests.** Le Book qualifie sa configuration s-nomp d'« expérimentale » et indique que s-nomp « n'est pas compatible avec NU5, de sorte que certaines fonctions de minage sont désactivées ». Son [guide Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ajoute que s-nomp « n'a pas été officiellement mis à jour pour NU5 ni pour les mises à niveau du réseau ultérieures » et oriente les mineurs de production vers un logiciel de pool qui prend en charge les mises à niveau actuelles.
- **Zebra fournit une pile prête à l'emploi.** Le dépôt Zebra contient une configuration Compose Docker dans [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) qui démarre Zebra avec un pool de minage et, si vous le demandez, un mineur CPU. Le pool qu'il contient est s-nomp et il démarre sur Testnet à moins que vous ne le changiez, alors considérez-le comme un moyen d'apprendre les rouages.

### La méthode Docker

Le chemin le plus court du Book est l'image `zfnd/zebra` Docker, avec l'adresse et le port RPC transmis sous forme de variables d'environnement ([Book : Minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html)). La commande ci-dessous est celle du Book avec une modification : elle publie le port RPC uniquement sur l'adresse de bouclage de l'hôte, de sorte que les autres machines ne peuvent pas l'atteindre.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Cela démarre un nœud Mainnet, publie le port P2P (8233) sur l'hôte Docker, et rend le port RPC (8232) accessible uniquement depuis l'hôte lui-même. Affichez le cookie avec :

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Conservez `0.0.0.0` dans `ZEBRA_RPC__LISTEN_ADDR`.** C'est l'adresse sur laquelle Zebra écoute à l'intérieur du conteneur. Docker transfère un port publié vers l'interface réseau propre du conteneur, de sorte qu'un Zebra écoutant sur `127.0.0.1` à l'intérieur du conteneur ne recevrait pas la connexion, même depuis l'hôte. Le `127.0.0.1:` devant `-p` est ce qui garde le port hors du réseau.
- **La commande du Book** publie le port RPC avec `-p 8232:8232`, ce qui l'ouvre sur toutes les interfaces réseau de l'hôte.
- **Pour vous exercer sur Testnet**, ajoutez `-e ZEBRA_NETWORK__NETWORK="Testnet"`, définissez `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publiez `-p 18233:18233` et `-p 127.0.0.1:18232:18232`, et fournissez une adresse Testnet. Une adresse Mainnet empêche Zebra de démarrer sur Testnet, et inversement.

Le paiement des mineurs et la gestion du portefeuille sortent du cadre de cette section. Pour le volet portefeuille, consultez [Zallet](/zcash-tech/zallet).

## Conseils et bonnes pratiques

- **Rentabilité :** Utilisez des calculateurs (WhatToMine, [calculateur minezec.org](https://minezec.org/calculator/)). Les chiffres changent avec le cours de ZEC, le taux de hachage du réseau et les tarifs de l'électricité. Un Z15 Pro est la machine de référence actuelle pour les estimations.
- **Confidentialité :** Préférez les adresses unifiées (`u1…`) et les pools sans compte. Protégez rapidement les paiements transparents. Évitez la réutilisation d'adresses.
- **Sécurité :** Utilisez des mots de passe robustes ; activez la 2FA sur les pools et les portefeuilles. Ne partagez jamais vos clés privées. Changez les identifiants ASIC par défaut.
- **Dépannage :** Si vous n'obtenez aucune part, vérifiez le pare-feu, l'antivirus ou une configuration erronée. Rejoignez des forums comme [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ou Reddit r/zec.
- **Surveillance :** Comparez le taux de hachage du tableau de bord de l'ASIC avec le taux de hachage rapporté par le pool. Examinez les parts rejetées ou obsolètes. Maintenez une connectivité stable.
- **Environnement :** Le minage consomme de l'énergie ; utilisez des sources renouvelables si possible. La réutilisation de la chaleur peut compenser une partie des coûts dans les climats froids.
- **Mises à jour :** Zcash continue d'évoluer. Consultez les sources officielles pour les changements de réseau.

## Pages connexes

- [Zcash Pools de minage](/using-zcash/zcash-mining-pools) — listes et comparaisons de pools
- [Zcash Politique monétaire](/zcash-tech/zcash-monetary-policy) — récompenses de bloc et émission
- [Portefeuilles](/using-zcash/wallets) — choisir un portefeuille pour les paiements
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) — exécuter votre propre nœud
- [minezec.org](https://minezec.org/) — guide pratique de minage axé sur la confidentialité (à domicile, hébergé, en location, pools sans compte)
