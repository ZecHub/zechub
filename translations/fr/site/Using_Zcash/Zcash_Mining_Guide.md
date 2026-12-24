<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Guide de minage Zcash : rejoindre un pool de minage avec votre propre matériel

<<<<<<< HEAD
Connectez votre Equihash ASIC (ou GPU de loisir) à un pool, partagez le travail avec d’autres mineurs et recevez des ZEC paiements réguliers au lieu d’attendre des années pour trouver un bloc en solo.

> **Pour aller plus loin**  
> Pour un guide pratique complémentaire axé sur la confidentialité et consacré au minage à domicile (y compris l’alimentation électrique en 240 V et la réutilisation de la chaleur), aux pools sans compte et sans KYC, aux paiements protégés, au minage hébergé et à la location de puissance de calcul, consultez [minezec.org](https://minezec.org/). Il s’agit d’une ressource communautaire indépendante.

## En bref

* Zcash utilise la preuve de travail [Equihash](/zcash-tech/equihash). Les ASIC dominent le réseau ; les GPU servent donc principalement aux amateurs et aux tests.
* Le minage en solo trouve rarement un bloc avec une petite installation. Un pool combine la puissance de calcul et vous verse une part de chaque bloc qu’il trouve.
* Vous avez besoin de trois éléments : une adresse de portefeuille Zcash pour recevoir les paiements, du matériel de minage et un logiciel de minage (ou le tableau de bord intégré à l’ASIC).
* Privilégiez les adresses unifiées (`u1…`) pour les paiements protégés lorsque le pool les prend en charge. Protégez rapidement les paiements transparents.
* Les pools varient selon leurs frais (généralement de 0 à 3 %), leur méthode de paiement (PPLNS, PPS+, TIDES, etc.), le montant minimum de paiement, la prise en charge des paiements protégés et l’emplacement des serveurs.
* Vérifiez d’abord la rentabilité : le prix de l’électricité, le coût du matériel et le cours de ZEC déterminent si le minage est rentable.
* Option avancée : exécutez votre propre nœud Zebra ou [Zakura](/zcash-tech/zakura-node) et minez en utilisant son RPC `getblocktemplate`.
=======
Dirigez votre ASIC Equihash (ou votre GPU de loisir) vers un pool, partagez le travail avec d’autres mineurs et recevez des paiements réguliers en ZEC au lieu d’attendre des années pour obtenir un bloc en solo.

> **Pour aller plus loin**  
> Pour un guide pratique complémentaire axé sur la confidentialité couvrant le minage à domicile (y compris l’alimentation 240 V et la réutilisation de chaleur), les pools sans compte ni KYC, les paiements protégés, le minage hébergé et la location de hashrate, consultez [minezec.org](https://minezec.org/). Il s’agit d’une ressource communautaire indépendante.

## En bref

* Zcash utilise la preuve de travail [Equihash](/zcash-tech/equihash). Les ASICs dominent le réseau, les GPUs servent donc principalement aux amateurs et aux tests.
* Le minage en solo trouve rarement un bloc avec de petites installations. Un pool combine le hashrate et vous verse une part de chaque bloc qu’il trouve.
* Vous avez besoin de trois éléments : une adresse de portefeuille Zcash pour les paiements, du matériel de minage et un logiciel de minage (ou le tableau de bord intégré de l’ASIC).
* Préférez les adresses unifiées (`u1…`) pour les paiements protégés lorsque le pool les prend en charge. Protégez rapidement les paiements transparents.
* Les pools diffèrent par leurs frais (généralement 0–3 %), leur méthode de paiement (PPLNS, PPS+, TIDES, etc.), leur paiement minimum, la prise en charge protégée et l’emplacement de leurs serveurs.
* Vérifiez d’abord la rentabilité : le prix de l’électricité, le coût du matériel et le prix de ZEC déterminent si le minage est rentable.
* Option avancée : exécutez votre propre nœud Zebra ou nœud [Zakura](/zcash-tech/zakura-node) et minez via son RPC `getblocktemplate`.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Explication principale

<<<<<<< HEAD
Le minage permet de créer de nouveaux blocs Zcash. Les mineurs s’affrontent pour résoudre un problème Equihash ; la première solution valide ajoute le bloc suivant et rapporte la récompense de bloc. Plus vous apportez de puissance de calcul, plus vous avez de chances de gagner, mais avec le réseau actuel, une seule machine à domicile aurait presque aucune chance de gagner seule.

Un pool de minage résout ce problème. Le pool confie à chaque mineur des tâches plus petites, appelées parts. Chaque part acceptée prouve que vous avez apporté de la puissance de calcul. Lorsqu’un membre du pool trouve un bloc, la récompense est répartie en fonction des parts, et vous êtes payé automatiquement dès que votre solde dépasse le minimum fixé par le pool.
=======
Le minage est le moyen de créer de nouveaux blocs Zcash. Les mineurs rivalisent pour résoudre une énigme Equihash ; la première solution valide ajoute le bloc suivant et obtient la récompense de bloc. Plus vous apportez de hashrate, plus vous gagnez souvent, mais face au réseau actuel, une seule installation domestique ne gagnerait presque jamais seule.

Un pool de minage résout ce problème. Le pool attribue à chaque mineur de plus petites unités de travail appelées parts. Chaque part acceptée prouve que vous avez contribué du hashrate. Lorsqu’une personne du pool trouve un bloc, la récompense est répartie selon les parts et vous êtes payé automatiquement dès que votre solde dépasse le minimum du pool.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

La configuration comporte cinq parties, détaillées étape par étape ci-dessous :

1. Une adresse de portefeuille pour recevoir les paiements.
<<<<<<< HEAD
2. Du matériel : principalement un ASIC Equihash (les GPU sont réservés aux amateurs et aux tests).
3. Un pool (avec ou sans compte).
4. Un logiciel de minage relié au serveur stratum du pool, avec `YOUR_ADDRESS.WORKER_NAME` comme nom d’utilisateur.
5. Le suivi des parts acceptées, de la puissance de calcul, de la température et du solde impayé.

## Introduction

Zcash (ZEC) est une cryptomonnaie axée sur la confidentialité qui utilise l’algorithme de preuve de travail Equihash pour le minage. Le minage de Zcash consiste à utiliser de la puissance de calcul pour résoudre des problèmes mathématiques complexes, valider des transactions et sécuriser le réseau en échange de récompenses ZEC. En raison de la difficulté élevée du réseau, le minage en solo n’est pas recommandé à la plupart des utilisateurs. Rejoindre un pool de minage est le meilleur moyen d’obtenir des récompenses régulières en combinant votre puissance de calcul avec celle d’autres personnes.

Ce guide porte sur le minage de Zcash avec votre matériel personnel. Les ASIC sont bien plus efficaces que les GPU. Vérifiez la rentabilité à l’aide d’un outil tel que [WhatToMine](https://whattomine.com/) ou du calculateur [minezec.org](https://minezec.org/calculator/), car les coûts d’électricité, le prix du matériel et le cours de ZEC influent sur le résultat. Le minage n’est pas forcément rentable pour tout le monde ; renseignez-vous sur la réglementation locale et les tarifs de l’énergie.

### Temps de bloc et récompenses

NU7 a activé ZIP 218, qui réduit le temps de bloc cible de 75 secondes à 25 secondes (3 456 blocs par jour) et fixe la subvention de bloc à 0,52083333 ZEC. Sur chaque subvention, 80 % reviennent au mineur (environ 0,4167 ZEC), 12 % à un fonds contrôlé par les détenteurs de jetons et 8 % à Zcash Community Grants. L’émission quotidienne reste à peu près la même qu’avant NU7, car les blocs sont produits trois fois plus souvent. L’intervalle entre les halvings est de 5 040 000 blocs. Consultez [Zcash la politique monétaire](/start-here/zcash-monetary-policy) pour connaître le calendrier complet.

Pour un mineur, cela signifie que les blocs et les parts du pool arrivent plus souvent, mais que chacune rapporte moins. La part de la récompense quotidienne que vous pouvez espérer recevoir dépend toujours de votre puissance de calcul par rapport à celle de l’ensemble du réseau.
=======
2. Du matériel : principalement un ASIC Equihash (GPUs uniquement pour le loisir ou les tests).
3. Un pool (des options avec ou sans compte existent).
4. Un logiciel de minage pointé vers le serveur stratum du pool, avec `YOUR_ADDRESS.WORKER_NAME` comme nom d’utilisateur.
5. La surveillance : parts acceptées, hashrate, température et solde impayé.

## Introduction

Zcash (ZEC) est une cryptomonnaie axée sur la confidentialité qui utilise l’algorithme de preuve de travail Equihash pour le minage. Le minage de Zcash consiste à utiliser de la puissance de calcul pour résoudre des problèmes mathématiques complexes, valider les transactions et sécuriser le réseau en échange de récompenses en ZEC. En raison de la difficulté élevée du réseau, le minage en solo n’est pas recommandé pour la plupart des utilisateurs. Rejoindre un pool de minage est le meilleur moyen d’obtenir des récompenses régulières en combinant votre puissance de hachage avec celle d’autres personnes.

Ce guide se concentre sur le minage de Zcash avec votre propre matériel. Les ASICs sont bien plus efficaces que les GPUs. Vérifiez la rentabilité avec un outil tel que [WhatToMine](https://whattomine.com/) ou le calculateur [minezec.org](https://minezec.org/calculator/), car les coûts d’électricité, les prix du matériel et le prix de ZEC modifient tous le résultat. Le minage peut ne pas être rentable pour tout le monde ; renseignez-vous sur les réglementations locales et les tarifs énergétiques.

### Temps de bloc et récompenses

NU7 a activé ZIP 218, ce qui réduit le temps de bloc cible de 75 secondes à 25 secondes (3 456 blocs par jour) et fixe la subvention de bloc à 0,52083333 ZEC. De chaque subvention, 80 % vont au mineur (~0,4167 ZEC), 12 % à un fonds contrôlé par les détenteurs de pièces et 8 % à Zcash Community Grants. L’émission quotidienne reste approximativement la même qu’avant NU7, car les blocs arrivent trois fois plus souvent. L’intervalle de halving est de 5 040 000 blocs. Consultez [Zcash Politique monétaire](/start-here/zcash-monetary-policy) pour le calendrier complet.

Pour un mineur, cela signifie que les blocs et les parts du pool arrivent plus souvent, avec une récompense plus faible à chaque fois. Votre part attendue de la récompense quotidienne dépend toujours de votre hashrate comparé à celui de l’ensemble du réseau.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Prérequis

### Matériel

<<<<<<< HEAD
**Minage avec ASIC (recommandé) :**

- Des ASIC compatibles avec Equihash, tels que l’Bitmain Antminer Z15 Pro (environ 840 kSol/s, environ 2 780 W) ou des modèles antérieurs de la série Z15.
- Les ASIC Equihash grand format actuels nécessitent généralement un circuit dédié de 200 à 240 V (comme une prise pour sèche-linge). Prévoyez une charge continue et une installation électrique adaptée.
- Ces machines sont bruyantes (environ 75 dB) et dégagent beaucoup de chaleur. Elles conviennent aux espaces dédiés comme un garage, un atelier ou l’extérieur. Pendant les mois froids, la chaleur peut être réutilisée pour chauffer un espace.
- Achetez auprès de sources réputées. De nouvelles petites machines à faible consommation, adaptées à la maison, sont en cours de développement ; vérifiez leurs caractéristiques avant l’achat.

**Minage avec GPU (loisir ou tests uniquement) :**

- Des GPU NVIDIA ou AMD avec au moins 4 Go de VRAM (par exemple, une RTX 3060 ou un modèle similaire).
- Leur efficacité est bien inférieure à celle des ASIC. Les configurations à plusieurs GPU peuvent atteindre une puissance de calcul modeste, mais ne sont pas compétitives en matière de rentabilité.
- Il faut une carte mère adaptée, une alimentation suffisamment puissante et un bon refroidissement.

**Généralités :** une connexion Internet stable et un ordinateur pour la configuration et le suivi. Les ASIC dominent le réseau.

### Logiciels

- **Système d’exploitation :** Windows 10/11 ou Linux (Ubuntu est recommandé pour sa stabilité).
- **Logiciel de minage :**
  - Pour les ASIC : utilisez le micrologiciel ou le tableau de bord intégré du fabricant (par exemple, l’interface Web de Bitmain).
  - Pour les GPU : lolMiner (compatible avec AMD/NVIDIA), GMiner ou miniZ (spécialisé NVIDIA). Téléchargez-les depuis les dépôts officiels GitHub (par exemple, github.com/Lolliedieb/lolMiner-releases).
- **Portefeuille :** un portefeuille Zcash pour recevoir les paiements. Recommandations :
  - Protégé ou unifié : ZODL Wallet, Zingo (mobile et ordinateur), Zkool (mobile et ordinateur).
  - Privilégiez une adresse unifiée (`u1…`) pour les paiements protégés lorsque le pool la prend en charge.
  - Les adresses transparentes (`t1…`) sont plus simples, mais moins confidentielles : protégez rapidement les fonds.
  - Téléchargez un portefeuille depuis [wallets](/using-zcash/wallets). Sauvegardez votre phrase de récupération en lieu sûr.

### Autres

- **Électricité :** calculez soigneusement les coûts. Un Z15 Pro consomme environ 2,8 kW en continu.
- **Antivirus :** désactivez-le pendant la configuration, car il pourrait signaler les logiciels de minage comme des menaces.
- **Remarques sur la confidentialité :** les pièces fraîchement minées n’ont pas d’historique d’achat on-chain. Des traces hors chaîne (reçus d’achat du matériel, factures d’électricité, adresse IP communiquée au pool) peuvent toutefois exister. Dans la mesure du possible, privilégiez les pools sans compte et les paiements protégés.
=======
**Minage ASIC (recommandé) :**

- ASICs compatibles Equihash tels que l’Antminer Bitmain Z15 Pro (~840 kSol/s, ~2 780 W) ou les unités antérieures de la série Z15.
- Les ASICs Equihash actuels de taille standard nécessitent généralement un circuit dédié de 200–240 V (semblable à une prise de sèche-linge). Prévoyez une charge continue et une installation électrique appropriée.
- Ces machines sont bruyantes (~75 dB) et produisent une chaleur importante. Elles conviennent aux espaces dédiés comme un garage, un atelier ou l’extérieur. La chaleur peut être réutilisée pour le chauffage des espaces pendant les mois frais.
- Achetez auprès de sources fiables. De nouvelles unités domestiques plus petites et moins énergivores sont en développement ; vérifiez les spécifications avant l’achat.

**Minage GPU (loisir / tests uniquement) :**

- GPUs NVIDIA ou AMD avec au moins 4 Go de VRAM (p. ex., RTX 3060 ou équivalent).
- Beaucoup moins efficaces que les ASICs. Les installations multi-GPU peuvent atteindre des hashrates modestes, mais ne sont pas compétitives en matière de rentabilité.
- Nécessite une carte mère adaptée, une alimentation suffisante et un bon refroidissement.

**Général :** Connexion Internet stable et ordinateur pour la configuration et la surveillance. Les ASICs dominent le réseau.

### Logiciels

- **Système d’exploitation :** Windows 10/11 ou Linux (Ubuntu recommandé pour la stabilité).
- **Logiciel de minage :**
  - Pour les ASICs : utilisez le micrologiciel/tableau de bord intégré du fabricant (p. ex., l’interface web de Bitmain).
  - Pour les GPUs : lolMiner (prend en charge AMD/NVIDIA), GMiner ou miniZ (axé sur NVIDIA). Téléchargez depuis les dépôts officiels GitHub (p. ex., github.com/Lolliedieb/lolMiner-releases).
- **Portefeuille :** Un portefeuille Zcash pour recevoir les paiements. Recommandés :
  - Protégé / unifié : portefeuille ZODL, Zingo (mobile/ordinateur), Zkool (mobile/ordinateur).
  - Préférez une adresse unifiée (`u1…`) pour les paiements protégés lorsque le pool la prend en charge.
  - Les adresses transparentes (`t1…`) sont plus simples, mais moins privées — protégez-les rapidement.
  - Téléchargez depuis [wallets](/using-zcash/wallets). Sauvegardez votre phrase de récupération en toute sécurité.

### Autres

- **Électricité :** Calculez soigneusement les coûts. Un Z15 Pro consomme environ 2,8 kW en continu.
- **Antivirus :** Désactivez-le pendant la configuration, car il peut signaler les mineurs comme des menaces.
- **Notes sur la confidentialité :** Les pièces nouvellement minées n’ont aucun historique d’achat on-chain. Des signaux hors chaîne, tels que les enregistrements d’achat du matériel, les factures d’électricité et l’adresse IP transmise au pool, peuvent néanmoins exister. Préférez les pools sans compte et les paiements protégés lorsque cela est possible.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Guide étape par étape pour rejoindre un pool de minage

### Étape 1 : configurer votre portefeuille Zcash

1. Téléchargez et installez un portefeuille depuis le site officiel Zcash [wallets](/using-zcash/wallets).
<<<<<<< HEAD
2. Créez un nouveau portefeuille et sauvegardez votre phrase de récupération en lieu sûr.
3. Générez une adresse de réception. Privilégiez une adresse unifiée (`u1…`) pour les paiements protégés si le pool la prend en charge. Notez-la.
4. Si vous utilisez une adresse transparente (`t1…`), réservez-la au minage et protégez rapidement les fonds.
=======
2. Créez un nouveau portefeuille et sauvegardez votre phrase de récupération en toute sécurité.
3. Générez une adresse de réception. Préférez une adresse unifiée (`u1…`) pour les paiements protégés si le pool la prend en charge. Notez-la.
4. Si vous utilisez une adresse transparente (`t1…`), utilisez-la uniquement pour le minage et protégez rapidement les fonds.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Étape 2 : préparer votre matériel

**Pour les ASICs :**

<<<<<<< HEAD
1. Branchez l’ASIC à un circuit électrique adapté de 200 à 240 V et à un câble Ethernet.
2. Trouvez son adresse IP à l’aide d’un outil d’analyse du réseau ou de l’outil du fabricant.
3. Accédez au tableau de bord Web (les identifiants par défaut sont souvent root/root : modifiez-les).

**Pour les GPU (loisir uniquement) :**

1. Installez les GPU dans votre PC et mettez à jour les pilotes (NVIDIA : GeForce Experience ; AMD : Radeon Software).
2. Si vous avez de l’expérience, augmentez les fréquences (utilisez MSI Afterburner pour assurer la stabilité ; visez +100 à 200 pour la fréquence du cœur et -500 pour celle de la mémoire afin d’améliorer l’efficacité).

> **Avertissement :** assurez-vous que la ventilation est adaptée. Le minage génère beaucoup de chaleur. Commencez modestement pour faire un essai.

### Étape 3 : choisir un pool de minage et le rejoindre

Les pools de minage répartissent le travail et partagent les récompenses en fonction de la puissance de calcul que vous apportez. Choisissez en tenant compte des frais (généralement de 0 à 3 %), de la méthode de paiement, du montant minimum de paiement, de la prise en charge des paiements protégés ou unifiés, de l’emplacement des serveurs (faible latence), de la fiabilité et de l’obligation ou non de créer un compte ou de passer un contrôle KYC.

**Pools utilisés par la communauté.** Les frais, les montants minimums de paiement et les règles changent : vérifiez-les sur le site de chaque pool.

- **2Miners** (zec.2miners.com) : frais d’environ 1 %, PPLNS (option solo disponible), aucune inscription requise.
- **F2Pool** (zec.f2pool.com) : méthode de type PPS+, prise en charge de plusieurs cryptomonnaies.
- **ViaBTC** (zec.viabtc.com) : options PPS+/PPLNS, serveurs répartis dans le monde.
- **AntPool** (zec.antpool.com) : associé à Bitmain, adapté aux ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/) : pool de minage professionnel Zcash de Foundry Digital. Il utilise les paiements PPLNS, propose un suivi transparent des récompenses et un service d’assistance de niveau entreprise. Il convient surtout aux mineurs institutionnels et aux grandes installations ASIC ; la vérification du compte est obligatoire.
- **Luxor** : pool établi proposant des options FPPS.
- **Sovright** (mining.sovright.com) : pool Zcash basé sur Stratum V2, exploité comme réseau de test public. Il ne verse pas encore de paiements réels ZEC ; utilisez-le pour tester votre configuration plutôt que pour gagner de l’argent. Consultez la section dédiée ci-dessous pour plus de détails.
- Autres : Kryptex Pool, Sluicey et des pools plus petits sans compte.

Pour consulter un répertoire axé sur la confidentialité qui répertorie en premier les pools sans compte et sans KYC (y compris les options avec coinbase protégée ou paiements `u1`), consultez [minezec.org/pools](https://minezec.org/pools/). Dans la mesure du possible, privilégiez les pools plus petits afin de soutenir la décentralisation. Vérifiez toujours les adresses des serveurs stratum, les frais et les règles de paiement en vigueur sur le site du pool.

1. Consultez le site du pool (ou notez l’adresse stratum pour les pools sans compte).
2. Créez un compte si nécessaire, ou utilisez simplement votre adresse de portefeuille.
3. Ajoutez votre adresse de portefeuille Zcash pour recevoir les paiements.
4. Notez l’adresse du serveur stratum du pool et son port pour votre région.
=======
1. Connectez l’ASIC à un circuit électrique 200–240 V adapté et à Ethernet.
2. Trouvez son adresse IP à l’aide d’un scanner réseau ou de l’outil du fabricant.
3. Accédez au tableau de bord web (les identifiants par défaut sont souvent root/root — modifiez-les).

**Pour les GPUs (loisir uniquement) :**

1. Installez les GPUs dans votre ordinateur et mettez à jour les pilotes (NVIDIA : GeForce Experience ; AMD : Radeon Software).
2. Overclockez si vous avez de l’expérience (utilisez MSI Afterburner pour la stabilité ; visez +100-200 de fréquence du cœur, -500 de mémoire pour l’efficacité).

> **Avertissement :** Assurez une ventilation appropriée. Le minage génère une chaleur considérable. Commencez petit pour tester.

### Étape 3 : choisir et rejoindre un pool de minage

Les pools de minage distribuent le travail et partagent les récompenses selon le hashrate que vous apportez. Sélectionnez-les en fonction des frais (généralement 0–3 %), de la méthode de paiement, du paiement minimum, de la prise en charge protégée/unifiée, de l’emplacement du serveur (faible latence), de la fiabilité et de l’exigence éventuelle d’un compte ou du KYC.

**Pools utilisés par la communauté.** Les frais, minimums de paiement et règles changent — confirmez-les sur le site de chaque pool :

- **2Miners** (zec.2miners.com) : ~1 % de frais, PPLNS (option solo disponible), aucune inscription requise.
- **F2Pool** (zec.f2pool.com) : style PPS+, prise en charge de plusieurs pièces.
- **ViaBTC** (zec.viabtc.com) : options PPS+/PPLNS, serveurs mondiaux.
- **AntPool** (zec.antpool.com) : associé à Bitmain, adapté aux ASICs.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/) : pool de minage Zcash professionnel de Foundry Digital. Utilise des paiements PPLNS, offre un suivi transparent des récompenses et une assistance de niveau entreprise. Convient surtout aux mineurs ASICs institutionnels et à grande échelle ; nécessite la vérification d’un compte.
- **Luxor** : pool établi proposant des options FPPS.
- **Sovright** (mining.sovright.com) : un pool Zcash construit sur Stratum V2, géré comme testnet public. Aucun paiement réel en ZEC n’est encore effectué ; considérez-le donc comme un moyen de tester votre configuration plutôt que comme une source de revenus. Consultez la section dédiée ci-dessous pour plus de détails.
- Autres : Kryptex Pool, Sluicey et de plus petites options sans compte.

Pour un répertoire axé sur la confidentialité qui répertorie d’abord les pools sans compte ni KYC, y compris des options avec coinbase protégée ou paiements en `u1`, consultez [minezec.org/pools](https://minezec.org/pools/). Préférez les petits pools lorsque cela est possible afin de soutenir la décentralisation. Vérifiez toujours les points de terminaison stratum actuels, les frais et les règles de paiement sur le propre site du pool.

1. Visitez le site web du pool (ou notez l’adresse stratum pour les pools sans compte).
2. Créez un compte si nécessaire, ou utilisez simplement votre adresse de portefeuille.
3. Ajoutez votre adresse de portefeuille Zcash pour les paiements.
4. Notez le serveur stratum du pool et le port correspondant à votre région.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Étape 4 : installer et configurer le logiciel de minage

**Pour les ASICs (exemple : Antminer Bitmain) :**

1. Connectez-vous au tableau de bord web.
2. Accédez à Miner Configuration.
3. Ajoutez les détails du pool :
<<<<<<< HEAD
   - URL : `stratum+tcp://zec.2miners.com:1010` (ou l’adresse recommandée par le pool)
=======
   - URL : `stratum+tcp://zec.2miners.com:1010` (ou le point de terminaison recommandé par le pool)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
   - Nom d’utilisateur : `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Mot de passe : `x` (ou selon les indications du pool)
4. Enregistrez et redémarrez le mineur.

**Pour les GPUs (exemple : lolMiner) :**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
Remplacez `YOUR_WALLET_ADDRESS` par votre adresse ZEC et définissez un nom de machine. Utilisez les serveurs régionaux lorsqu’ils sont disponibles (par exemple, `eu.zec.2miners.com:1010`).

**Pour les autres logiciels (par exemple, GMiner) :**
=======
Remplacez `YOUR_WALLET_ADDRESS` par votre adresse ZEC et définissez un nom de worker. Utilisez des serveurs régionaux lorsqu’ils sont disponibles (p. ex., `eu.zec.2miners.com:1010`).

**Pour d’autres logiciels (p. ex., GMiner) :**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
**Essai :** faites fonctionner le logiciel pendant 10 à 15 minutes ; vérifiez dans la console les parts acceptées et la puissance de calcul.

### Étape 5 : commencer le minage et effectuer le suivi

1. Lancez le logiciel de minage : il se connectera au pool et commencera à soumettre des parts.
2. Effectuez le suivi à l’aide des outils suivants :
   - Tableau de bord du pool (recherchez votre adresse de portefeuille pour les pools sans compte) : puissance de calcul, solde impayé et statistiques.
   - Console du logiciel ou tableau de bord de l’ASIC : erreurs et température (respectez les limites du fabricant).
   - Outils : utilisez HiveOS ou le système d’exploitation SimpleMining pour gérer votre installation à distance.
3. Paiements : la plupart des pools paient automatiquement lorsque vous atteignez le minimum (par exemple, 0,05 ZEC). Consultez les règles du pool.
=======
**Test :** Exécutez pendant 10–15 minutes ; vérifiez la console pour les parts acceptées et le hashrate.

### Étape 5 : démarrer le minage et surveiller

1. Lancez le mineur : il se connectera au pool et commencera à soumettre des parts.
2. Surveillez via :
   - Le tableau de bord du pool (recherchez par adresse de portefeuille pour les pools sans compte) : hashrate, solde impayé et statistiques.
   - La console logicielle ou le tableau de bord ASIC : erreurs, température (maintenez-la dans les limites du fabricant).
   - Outils : utilisez HiveOS ou SimpleMining OS pour la gestion à distance des installations.
3. Paiements : la plupart des pools paient automatiquement lorsque vous atteignez le minimum (p. ex., 0,05 ZEC). Consultez les règles du pool.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Suivi du pool Foundry Zcash

Pour les utilisateurs du pool Foundry Zcash :

<<<<<<< HEAD
- Suivez les performances du mineur dans le tableau de bord du pool Foundry.
- Vérifiez les éléments suivants :
  - Les machines actives
  - La puissance de calcul déclarée
  - Les parts acceptées
  - Les récompenses estimées
  - L’état des paiements

Comme Foundry utilise un modèle de récompense PPLNS, les récompenses de minage dépendent des parts apportées pendant la période de calcul du pool, plutôt que de la seule puissance de calcul instantanée.

Pratiques recommandées pour le suivi :

- Comparez la puissance de calcul indiquée dans le tableau de bord de l’ASIC avec celle déclarée par Foundry.
- Examinez les parts rejetées ou périmées, ainsi que les instabilités de connexion.
- Maintenez une connexion réseau stable, car les interruptions réduisent le nombre de parts soumises et les récompenses potentielles.
=======
- Surveillez les performances du mineur via le tableau de bord du pool Foundry.
- Vérifiez :
  - Les workers actifs
  - Le hashrate signalé
  - Les parts acceptées
  - Les récompenses estimées
  - Le statut des paiements

Comme Foundry utilise un modèle de récompense PPLNS, les récompenses de minage dépendent des parts apportées sur la fenêtre de récompense du pool plutôt que du seul hashrate instantané.

Pratiques de surveillance recommandées :

- Comparez le hashrate du tableau de bord ASIC avec le hashrate rapporté par Foundry.
- Examinez les parts rejetées, les parts obsolètes ou l’instabilité de connexion.
- Maintenez une connexion réseau stable, car les interruptions réduisent les parts soumises et les récompenses potentielles.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Autres moyens d’obtenir de la puissance de calcul

<<<<<<< HEAD
- **Minage hébergé :** vous possédez la machine ; une installation prend en charge l’électricité, le refroidissement et souvent les réparations. Vous choisissez toujours le pool et l’adresse de paiement. Consultez [le minage hébergé sur minezec.org](https://minezec.org/hosting/).
- **Location de puissance de calcul :** louez de la puissance de calcul Equihash sur une place de marché et dirigez-la vers un pool. Vous n’avez pas de matériel à héberger, mais les coûts peuvent dépasser les gains et les prix varient. Consultez [la location de puissance de calcul sur minezec.org](https://minezec.org/rental/).
=======
- **Minage hébergé :** Vous possédez la machine ; une installation gère l’alimentation, le refroidissement et souvent les réparations. Vous choisissez toujours le pool et l’adresse de paiement. Consultez [minezec.org hosted mining](https://minezec.org/hosting/).
- **Location de hashrate :** Louez du hashrate Equihash sur une place de marché et dirigez-le vers un pool. Aucun matériel à héberger, mais les coûts peuvent dépasser les revenus et les prix fluctuent. Consultez [minezec.org hashrate rental](https://minezec.org/rental/).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Sovright : pool de testnet et réseau relais

<<<<<<< HEAD
Sovright (sovright.com) exploite un pool de minage Stratum V2 et un réseau de relais de blocs distinct. Ces deux services ont des fonctions différentes ; ils sont donc présentés séparément ci-dessous.

### Pool de minage (mining.sovright.com)

Le pool de Sovright fonctionne sur un testnet public Zcash (NU6, Stratum V2), et non sur le réseau principal. Le testnet ne verse pas de vrais ZEC. Utilisez-le pour tester la configuration de votre mineur, et non pour gagner de l’argent.

- Aucun compte n’est nécessaire pour commencer. Connectez un mineur CPU ou ASIC Equihash au pool : vos parts apparaîtront sur un tableau de bord en direct.
- Sovright publie également un proxy V2 Stratum open source destiné aux mineurs qui souhaitent choisir leurs propres modèles de blocs au lieu d’utiliser uniquement les tâches du pool :
=======
Sovright (sovright.com) gère un pool de minage Stratum V2 et un réseau relais de blocs distinct. Ils remplissent des rôles différents, ils sont donc présentés séparément ci-dessous.

### Pool de minage (mining.sovright.com)

Le pool de Sovright fonctionne sur un testnet public Zcash (NU6, Stratum V2), et non sur le mainnet. Le testnet ne verse pas de véritables ZEC. Utilisez-le pour tester la configuration de votre mineur, pas pour gagner de l’argent.

- Aucun compte n’est requis pour commencer. Dirigez un mineur CPU ou ASIC Equihash vers le pool et vos parts apparaîtront sur un tableau de bord en direct.
- Sovright publie également un proxy Stratum V2 open source pour les mineurs qui souhaitent choisir leurs propres modèles de blocs au lieu de simplement accepter les tâches du pool :
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Connectez votre mineur au proxy plutôt que directement au pool :

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

<<<<<<< HEAD
  en utilisant un nom de machine tel que `yourname.rig1`.

- La page de transparence de Sovright indique une politique d’« inclusion de toutes les transactions » pour les transactions protégées, contrairement à certains pools qui les filtrent. Chaque bloc reçoit une attestation signée, ce qui permet de vérifier la politique de manière indépendante.
- Créez un compte sur mining.sovright.com (Google ou connexion par e-mail) pour suivre vos propres machines au lieu des données de démonstration du tableau de bord.
=======
  en utilisant un nom de worker tel que `yourname.rig1`.

- La page de transparence de Sovright indique une politique « inclure toutes » pour les transactions protégées, contrairement à certains pools qui les filtrent. Chaque bloc reçoit une attestation signée afin que cette politique puisse être vérifiée indépendamment.
- Créez un compte sur mining.sovright.com (connexion avec Google ou par e-mail) pour suivre vos propres workers au lieu des données du tableau de bord d’exemple.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Réseau relais (relay.sovright.com)

<<<<<<< HEAD
Sovright exploite séparément un réseau public de relais de blocs sur le réseau principal Zcash. Lorsqu’un pool trouve un bloc, la vitesse à laquelle celui-ci atteint le reste du réseau détermine la probabilité qu’il soit orphelin : il perd alors la course à la propagation et la récompense associée est perdue. Le relais transmet les blocs dans quatre régions au moyen d’un relais compact de blocs avec correction d’erreurs.

Le tableau de bord public montre les effets en direct : les régions connectées au relais voient les nouveaux blocs arriver en bien moins de la moitié du temps qu’il faut à la propagation ordinaire de pair à pair, et le tableau de bord suit le taux d’orphelins du réseau en temps réel.

Cette infrastructure est destinée aux opérateurs de pools, et non aux mineurs individuels. Le dépôt open source d’infrastructure de minage de Sovright documente une passerelle de relais submitblock qui diffuse les blocs trouvés dans le réseau plus rapidement que le protocole P2P natif. Pour vous connecter, contactez directement Sovright (support@sovright.com) afin d’obtenir les adresses des pairs du relais et une clé d’authentification.
=======
Sovright gère séparément un réseau relais de blocs public sur le mainnet Zcash. Lorsqu’un pool trouve un bloc, la vitesse à laquelle ce bloc atteint le reste du réseau détermine à quelle fréquence il devient orphelin, c’est-à-dire qu’il perd la course à la propagation et que sa récompense est perdue. Le relais transmet les blocs à travers quatre régions en utilisant un relais compact de blocs avec correction d’erreurs directe.

Le tableau de bord public montre l’effet en direct : les régions connectées au relais voient les nouveaux blocs en bien moins de la moitié du temps nécessaire au bouche-à-oreille peer-to-peer classique, et le tableau de bord suit le taux d’orphelins en direct du réseau.

Il s’agit d’une infrastructure destinée aux opérateurs de pools, et non aux mineurs individuels. Le dépôt open source mining-infra de Sovright documente une passerelle relais submitblock permettant de diffuser les blocs trouvés dans le maillage plus rapidement que le P2P natif. Pour vous connecter, contactez directement Sovright (support@sovright.com) afin d’obtenir les adresses des pairs relais et une clé d’authentification.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Miner avec votre propre nœud Zebra

<<<<<<< HEAD
Tout ce qui précède dirige votre mineur vers le pool de quelqu’un d’autre. L’autre possibilité consiste à exécuter vous-même un nœud et à demander à votre logiciel de minage de lui fournir du travail. Depuis l’arrêt de zcashd le 18 juillet 2026, cela signifie [Zebra](/zcash-tech/zebra-full-node), le nœud présenté dans cette section.

Le rôle de Zebra est limité et précis : il construit des modèles de blocs et accepte les blocs résolus via son interface RPC. Le calcul des hachages est effectué par le logiciel de minage, et le partage des récompenses entre plusieurs mineurs relève du logiciel de pool. La possibilité de trouver un bloc en minant seul dépend de votre part du taux de hachage du réseau, que cette section ne cherche pas à estimer. C’est pourquoi l’introduction de cette page ne recommande pas le minage en solo à la plupart des utilisateurs.

Les étapes suivent deux pages du Book de Zebra : [Minage Zcash avec Zebra](https://zebra.zfnd.org/user/mining.html) et [Minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html), telles qu’elles se présentaient le 8 octobre 2026. Les noms des clés et leurs valeurs par défaut changent d’une version à l’autre ; consultez donc le Book avant de vous y fier.
=======
Tout ce qui précède dirige votre mineur vers le pool de quelqu’un d’autre. L’autre solution consiste à exploiter vous-même un nœud et à demander à votre logiciel de minage de lui demander du travail. Puisque zcashd s’est arrêté le 18 juillet 2026, cela signifie utiliser [Zebra](/zcash-tech/zebra-full-node), le nœud couvert par cette section.

Le rôle de Zebra est limité et précis : il crée des modèles de blocs et accepte les blocs résolus via son interface RPC. Le hachage est effectué par le logiciel de minage, et le partage des récompenses entre plusieurs mineurs relève du logiciel de pool. La possibilité de trouver seul un bloc dépend de votre part du taux de hachage du réseau, ce que cette section ne cherche pas à estimer. C’est pourquoi l’introduction de cette page ne recommande pas le minage en solo pour la plupart des utilisateurs.

Les étapes suivent deux pages du Book de Zebra, [Minage Zcash avec Zebra](https://zebra.zfnd.org/user/mining.html) et [Minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html), dans leur version du 8 octobre 2026. Les noms des clés et les valeurs par défaut changent selon les versions, vérifiez donc le Book avant de vous y fier.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Définir l’adresse qui reçoit la récompense

Créez un fichier de configuration avec les paramètres par défaut, puis modifiez-le :

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Une adresse de mineur est requise ([Book : Adresse du mineur](https://zebra.zfnd.org/user/mining.html#miner-address)) :

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

<<<<<<< HEAD
Zebra accepte une adresse P2PKH ou P2SH transparente, une adresse Sapling ou une adresse unifiée. Pour une adresse unifiée avec plusieurs récepteurs, le Book indique que Zebra paie un seul récepteur, « en privilégiant Orchard, puis Sapling, puis le récepteur transparent ».

Deux clés facultatives se trouvent dans la même section `[mining]` :

| Clé | Fonction | Limite |
|---|---|---|
| `extra_coinbase_data` | Ajoute une balise publique, comme le nom d’un pool, à l’entrée coinbase de chaque bloc que vous minez, après la propre balise de Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 octets. Au-delà, « Zebra refuse de démarrer » |
| `miner_memo` | Attache un mémo protégé à la sortie de récompense. Contrairement à `extra_coinbase_data`, il n’est pas public : seule une personne disposant d’une clé pour lecture seule de l’adresse de réception peut le lire ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 octets. Cela fonctionne uniquement lorsque la récompense est envoyée à un récepteur protégé. Avec une adresse transparente, « cela n’a silencieusement aucun effet » |

### Ouvrir le port RPC

Le logiciel de minage communique avec Zebra via JSON-RPC, qui reste désactivé tant que vous ne lui indiquez pas une adresse d’écoute ([Book : section RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)) :
=======
Zebra accepte une adresse transparente P2PKH ou P2SH, une adresse Sapling ou une adresse unifiée. Pour une adresse unifiée comprenant plus d’un récepteur, le Book indique que Zebra paie un seul récepteur, « en privilégiant Orchard, puis Sapling, puis transparent ».

Deux clés facultatives figurent dans la même section `[mining]` :

| Clé | Fonction | Limite |
|---|---|---|
| `extra_coinbase_data` | Ajoute une balise publique, telle qu’un nom de pool, à l’entrée coinbase de chaque bloc que vous minez, après le propre marqueur de Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 octets. Au-delà, « Zebra refuse de démarrer » |
| `miner_memo` | Joint un mémo protégé à la sortie de récompense. Contrairement à `extra_coinbase_data`, il n’est pas public : seule une personne disposant d’une clé pour lecture seule pour l’adresse destinataire peut le lire ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 octets. Cela ne fonctionne que lorsque la récompense est envoyée à un récepteur protégé. Avec une adresse transparente, cela « n’a silencieusement aucun effet » |

### Ouvrir le port RPC

Le logiciel de minage communique avec Zebra via JSON-RPC, qui reste désactivé jusqu’à ce que vous lui fournissiez une adresse d’écoute ([Book : Section RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)) :
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

<<<<<<< HEAD
8232 est le port RPC standard du Mainnet. `127.0.0.1` garde le port accessible uniquement depuis la même machine.

Depuis Zebra 2.0.0, un cookie protège le port RPC, selon une méthode similaire à celle utilisée par zcashd. Zebra écrit le cookie au démarrage du point de terminaison RPC et le supprime à l’arrêt. Par défaut, le fichier se trouve dans le répertoire de cache de Zebra, par exemple `/home/user/.cache/zebra/.cookie` sur Linux, et contient une seule ligne :
=======
8232 est le port RPC standard sur Mainnet. `127.0.0.1` maintient le port accessible uniquement depuis la même machine.

Depuis Zebra 2.0.0, un cookie protège le port RPC, selon une méthode semblable à celle utilisée par zcashd. Zebra écrit le cookie au démarrage du point de terminaison RPC et le supprime lors de l’arrêt. Par défaut, le fichier se trouve dans le répertoire de cache de Zebra, par exemple `/home/user/.cache/zebra/.cookie` sur Linux, et contient une ligne :
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```text
__cookie__:PASSWORD
```

<<<<<<< HEAD
`rpc.cookie_dir` déplace le fichier. `rpc.enable_cookie_auth = false` désactive la vérification, et donc la seule authentification du port RPC : tout ce qui peut atteindre le port peut alors l’appeler.
=======
`rpc.cookie_dir` déplace le fichier. `rpc.enable_cookie_auth = false` désactive la vérification et, avec elle, la seule authentification du port RPC : tout élément pouvant atteindre le port peut alors l’appeler.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Démarrer Zebra et le laisser se synchroniser

```bash
zebrad
```

<<<<<<< HEAD
Zebra lit la configuration à l’emplacement par défaut. Passez `-c /path/to/zebrad.toml` pour utiliser un autre fichier. Attendez la fin de la synchronisation. Le journal affiche `sync_percent=100.000%` lorsque celle-ci est terminée ([Book : exécuter zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nœud complet](/zcash-tech/zebra-full-node) présente les exigences matérielles et l’espace disque nécessaire.

### Vérifier avec getblocktemplate

`getblocktemplate` est l’appel effectué par le logiciel de minage pour obtenir du travail ; c’est donc aussi le test le plus rapide ([Book : tester la configuration](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Remplacez `__cookie__:PASSWORD` par le contenu de votre fichier cookie :
=======
Zebra lit la configuration depuis l’emplacement par défaut. Passez `-c /path/to/zebrad.toml` pour utiliser un autre fichier. Attendez la fin de la synchronisation. Le journal affiche `sync_percent=100.000%` lorsqu’elle est terminée ([Book : Exécuter zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nœud complet](/zcash-tech/zebra-full-node) traite du matériel et de l’espace disque.

### Vérifier avec getblocktemplate

`getblocktemplate` est l’appel que le logiciel de minage effectue pour obtenir du travail ; c’est donc aussi le test le plus rapide ([Book : Tester la configuration](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Remplacez `__cookie__:PASSWORD` par le contenu de votre fichier cookie :
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

<<<<<<< HEAD
Une configuration fonctionnelle renvoie un objet `result` contenant les champs nécessaires à un mineur, notamment `previousblockhash`, `coinbasetxn`, `target` et `height`. Si vous avez défini `extra_coinbase_data`, le Book explique comment trouver votre balise dans `coinbasetxn.data`.
=======
Une configuration fonctionnelle renvoie un objet `result` contenant les champs nécessaires à un mineur, notamment `previousblockhash`, `coinbasetxn`, `target` et `height`. Si vous définissez `extra_coinbase_data`, le Book explique comment retrouver votre balise dans `coinbasetxn.data`.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Diriger votre logiciel de minage vers celui-ci

<<<<<<< HEAD
Indiquez à votre logiciel de minage ou de pool le point de terminaison RPC, `127.0.0.1:8232`, ainsi que le nom d’utilisateur et le mot de passe du cookie. Le Book indique que Zebra « prend en charge les méthodes RPC nécessaires à l’exécution de la plupart des logiciels de pool de minage » ([Book : exécuter un pool de minage](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Deux remarques du Book avant de choisir un logiciel :

- **s-nomp est réservé aux tests.** Le Book qualifie sa configuration s-nomp d’« expérimentale » et indique que s-nomp « n’est pas compatible avec NU5, certaines fonctions de minage sont donc désactivées ». Son [guide Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ajoute que s-nomp « n’a pas été officiellement mis à jour pour NU5 ni pour les mises à niveau ultérieures du réseau » et recommande aux mineurs en production un logiciel de pool compatible avec les mises à niveau actuelles.
- **Zebra fournit une pile prête à l’emploi.** Le dépôt Zebra propose une configuration Compose Docker dans [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), qui démarre Zebra avec un pool de minage et, si vous le demandez, un mineur CPU. Le pool utilisé est s-nomp et il démarre sur Testnet, sauf si vous changez ce réglage. Considérez cette configuration comme un moyen de découvrir les différents composants.

### La méthode Docker

Le chemin le plus court du Book consiste à utiliser l’image `zfnd/zebra` Docker et à transmettre l’adresse et le port RPC en tant que variables d’environnement ([Book : minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html)). La commande ci-dessous reprend celle du Book avec une modification : elle publie le port RPC uniquement sur l’adresse de bouclage de l’hôte, afin que les autres machines ne puissent pas y accéder.
=======
Fournissez à votre logiciel de minage ou de pool le point de terminaison RPC, `127.0.0.1:8232`, ainsi que le nom d’utilisateur et le mot de passe du cookie. Le Book indique que Zebra « prend en charge les méthodes RPC nécessaires pour exécuter la plupart des logiciels de pool de minage » ([Book : Exécuter un pool de minage](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Deux remarques du Book avant de choisir un logiciel :

- **s-nomp est réservé aux tests.** Le Book qualifie sa configuration s-nomp d’« expérimentale » et indique que s-nomp « n’est pas compatible avec NU5, de sorte que certaines fonctions de minage sont désactivées ». Son guide [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ajoute que s-nomp « n’a pas été officiellement mis à jour pour NU5 ou les mises à niveau du réseau ultérieures » et oriente les mineurs en production vers des logiciels de pool prenant en charge les mises à niveau actuelles.
- **Zebra fournit une pile prête à l’emploi.** Le dépôt Zebra contient une configuration Compose Docker dans [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) qui démarre Zebra avec un pool de minage et, si vous le demandez, un mineur CPU. Le pool utilisé est s-nomp et il démarre sur Testnet sauf modification de votre part ; considérez-le donc comme un moyen de découvrir les différents éléments.

### La voie Docker

Le chemin le plus court du Book utilise l’image `zfnd/zebra` Docker, avec l’adresse et le port RPC passés sous forme de variables d’environnement ([Book : Minage avec Zebra dans Docker](https://zebra.zfnd.org/user/mining-docker.html)). La commande ci-dessous est celle du Book avec une modification : elle publie le port RPC uniquement sur l’adresse de bouclage de l’hôte, afin que les autres machines ne puissent pas l’atteindre.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Cela démarre un nœud Mainnet, publie le port P2P (8233) sur l’hôte Docker et rend le port RPC (8232) accessible uniquement depuis l’hôte lui-même. Affichez le cookie avec :

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

<<<<<<< HEAD
- **Conservez `0.0.0.0` dans `ZEBRA_RPC__LISTEN_ADDR`.** C’est l’adresse sur laquelle Zebra écoute à l’intérieur du conteneur. Docker transmet un port publié à l’interface réseau du conteneur. Ainsi, un Zebra qui écoute sur `127.0.0.1` à l’intérieur du conteneur ne recevrait pas la connexion, même depuis l’hôte. Le `127.0.0.1:` placé devant `-p` empêche le port d’être accessible sur le réseau.
- **La commande du Book** publie le port RPC avec `-p 8232:8232`, ce qui l’ouvre sur toutes les interfaces réseau de l’hôte.
- **Pour vous exercer sur Testnet**, ajoutez `-e ZEBRA_NETWORK__NETWORK="Testnet"`, définissez `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publiez `-p 18233:18233` et `-p 127.0.0.1:18232:18232`, puis indiquez une adresse Testnet. Une adresse Mainnet empêche Zebra de démarrer sur Testnet, et inversement.
=======
- **Conservez `0.0.0.0` dans `ZEBRA_RPC__LISTEN_ADDR`.** Il s’agit de l’adresse sur laquelle Zebra écoute à l’intérieur du conteneur. Docker redirige un port publié vers la propre interface réseau du conteneur ; un Zebra écoutant sur `127.0.0.1` à l’intérieur du conteneur ne recevrait donc pas la connexion, même depuis l’hôte. Le `127.0.0.1:` devant `-p` maintient le port hors du réseau.
- **La commande du Book** publie le port RPC avec `-p 8232:8232`, ce qui l’ouvre sur chaque interface réseau de l’hôte.
- **Pour vous entraîner sur Testnet**, ajoutez `-e ZEBRA_NETWORK__NETWORK="Testnet"`, définissez `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publiez `-p 18233:18233` et `-p 127.0.0.1:18232:18232`, puis fournissez une adresse Testnet. Une adresse Mainnet empêche Zebra de démarrer sur Testnet, et inversement.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Le paiement des mineurs et la gestion du portefeuille ne relèvent pas de cette section. Pour la partie portefeuille, consultez [Zallet](/zcash-tech/zallet).

## Conseils et bonnes pratiques

<<<<<<< HEAD
- **Rentabilité :** Utilisez des calculateurs (WhatToMine, calculateur de [minezec.org](https://minezec.org/calculator/)). Les chiffres varient selon le cours de ZEC, le taux de hachage du réseau et le prix de l’électricité. Un Z15 Pro est actuellement la machine de référence pour les estimations.
- **Confidentialité :** Privilégiez les adresses unifiées (`u1…`) et les pools sans compte. Protégez rapidement les paiements transparents. Évitez de réutiliser les adresses.
- **Sécurité :** Utilisez des mots de passe robustes ; activez l’authentification à 2 facteurs sur les pools et les portefeuilles. Ne partagez jamais vos clés privées. Modifiez les identifiants par défaut de votre ASIC.
- **Dépannage :** Si vous ne recevez aucune part, vérifiez le pare-feu, l’antivirus ou la configuration. Participez à des forums comme [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ou Reddit r/zec.
- **Surveillance :** Comparez le taux de hachage indiqué dans le tableau de bord de l’ASIC avec celui rapporté par le pool. Examinez les parts rejetées ou périmées. Maintenez une connexion stable.
- **Environnement :** Le minage consomme de l’énergie ; utilisez des sources renouvelables si possible. La réutilisation de la chaleur peut compenser une partie des coûts dans les régions froides.
=======
- **Rentabilité :** Utilisez des calculateurs (WhatToMine, [calculateur minezec.org](https://minezec.org/calculator/)). Les chiffres évoluent avec le prix du ZEC, le taux de hachage du réseau et les tarifs de l’électricité. Un Z15 Pro est la machine de référence actuelle pour les estimations.
- **Confidentialité :** Préférez les adresses unifiées (`u1…`) et les pools sans compte. Protégez rapidement les paiements transparents. Évitez de réutiliser les adresses.
- **Sécurité :** Utilisez des mots de passe robustes ; activez la 2FA sur les pools/portefeuilles. Ne partagez jamais vos clés privées. Modifiez les identifiants ASIC par défaut.
- **Dépannage :** En l’absence de parts, vérifiez le pare-feu, l’antivirus ou une configuration incorrecte. Rejoignez des forums comme [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ou Reddit r/zec.
- **Surveillance :** Comparez le taux de hachage du tableau de bord ASIC avec celui signalé par le pool. Examinez les parts rejetées ou obsolètes. Maintenez une connectivité stable.
- **Environnement :** Le minage consomme de l’énergie ; utilisez des sources renouvelables si possible. La réutilisation de la chaleur peut compenser une partie des coûts dans les climats froids.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
- **Mises à jour :** Zcash continue d’évoluer. Consultez les sources officielles pour connaître les changements du réseau.

## Pages connexes

<<<<<<< HEAD
- [Zcash Pools de minage](/using-zcash/zcash-mining-pools) — listes et comparatifs de pools
- [Zcash Politique monétaire](/start-here/zcash-monetary-policy) — récompenses de bloc et émission
- [Portefeuilles](/using-zcash/wallets) — choisir un portefeuille pour recevoir les paiements
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) — exécuter votre propre nœud
- [minezec.org](https://minezec.org/) — guide pratique du minage axé sur la confidentialité (à domicile, hébergé, en location, pools sans compte)
=======
- [Zcash Pools de minage](/using-zcash/zcash-mining-pools) — listes et comparaisons de pools
- [Zcash Politique monétaire](/start-here/zcash-monetary-policy) — récompenses de blocs et émission
- [Portefeuilles](/using-zcash/wallets) — choisissez un portefeuille pour les paiements
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) — exploitez votre propre nœud
- [minezec.org](https://minezec.org/) — guide de terrain du minage axé sur la confidentialité (à domicile, hébergé, location, pools sans compte)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
