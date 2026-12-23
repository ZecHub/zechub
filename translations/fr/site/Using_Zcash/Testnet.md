# Zcash Testnet

## En bref

- Le **Testnet** est une blockchain Zcash distincte qui applique les mêmes règles que le Mainnet et permet de tester des logiciels et des mises à niveau du réseau sans risquer d’argent.
- Ses jetons sont des **TAZ**. Ils n’ont aucune valeur et ne peuvent pas être échangés contre ZEC.
- Les mises à niveau du réseau sont testées sur le Testnet avant leur activation sur le Mainnet.
- Vous avez besoin d’un portefeuille ou d’un nœud Testnet et d’un faucet pour obtenir TAZ. [Zkool](/using-zcash/wallets) et Zingo! indiquent la prise en charge du Testnet sur la page Portefeuilles.
- N’envoyez pas de vrais ZEC à une adresse Testnet. Les deux réseaux sont distincts.

## Qu’est-ce que le Testnet de Zcash ?

Le **Testnet de Zcash** est une blockchain parallèle au réseau principal réel de Zcash (Mainnet). Elle reproduit exactement le protocole, les règles et la logique des transactions, avec deux différences majeures :

1. **Les jetons n’ont aucune valeur monétaire réelle** : ils sont appelés **TAZ**, et non ZEC, et servent uniquement aux tests.  
2. **Les mises à niveau du réseau, les outils et les logiciels y sont testés en premier**, avant leur déploiement sur la blockchain réelle de Zcash.  

Autrement dit, le Testnet est comme un **environnement sandbox ou expérimental**, où les développeurs, les auditeurs et les créateurs peuvent essayer des idées sans risquer de perdre de l’argent réel.


## Pourquoi le Testnet existe-t-il ?

Le Testnet est essentiel au développement de la blockchain, car **les blockchains réelles comme Zcash sont immuables** : une fois les transactions confirmées sur le réseau principal, elles ne peuvent pas être annulées. Le Testnet fournit une **réplique sécurisée** pour expérimenter, tester et déboguer des fonctionnalités avant leur déploiement sur le Mainnet.

### Utilisations du Testnet

#### 1. Développement logiciel et intégration

Les développeurs qui créent des portefeuilles, des exchanges, des logiciels de minage ou des outils de confidentialité peuvent les tester en toute sécurité sur le Testnet. Les possibilités comprennent :

- Envoyer et recevoir des transactions  
- Miner de nouveaux blocs avec des jetons TAZ sans valeur  
- Créer des interfaces utilisateur et des API  
- Tester les fonctionnalités de confidentialité des transactions (transparentes ou protégées)  

**Exemple :**  
Des outils comme [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) utilisent le Testnet pour générer des transactions et tester les fonctionnalités d’actifs protégés de Zcash.  

**Exemple concret :**  
Un développeur de portefeuille peut connecter son logiciel à un point de terminaison RPC Testnet et simuler tout le cycle de vie, de la création d’adresses à l’envoi de transactions protégées et à la vérification des soldes, avant la mise en service sur le Mainnet.

#### 2. Tester les mises à niveau du réseau

Zcash met périodiquement à niveau son protocole de base (par exemple NU6.3, Ironwood et NU7). Le Testnet active les nouvelles mises à niveau **avant le Mainnet**, ce qui permet aux développeurs et à la communauté de repérer et de corriger les bogues.

**Exemple :**  
Une nouvelle règle de consensus ou un nouveau type de transaction est d’abord déployé sur le Testnet. Après des tests réussis, il est activé sur le Mainnet à une hauteur de bloc prédéterminée.

#### 3. Tester les implémentations de nœuds

Le nœud maintenu de Zcash est **Zebra** (le nœud basé sur Rust, maintenu par Zcash Foundation), et le portefeuille maintenu est [Zallet](https://github.com/zcash/zallet). `zcashd`, l’implémentation originale du nœud, a atteint la fin automatique de son support le 18 juillet 2026 et n’est plus maintenu. Consultez le guide de migration [zcashd vers Zebra et Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Le Testnet permet de tester les nœuds dans des conditions réelles sans risque financier.

Les développeurs de nœuds peuvent :

- Valider la propagation des blocs  
- Tester les interfaces RPC  
- Observer le comportement des nœuds sous charge  
- Tester les interactions avec les logiciels de minage  

#### 4. Apprentissage et formation

Les débutants peuvent découvrir les fonctionnalités de Zcash, comme le minage, la création de transactions protégées et l’utilisation d’adresses unifiées.  
Les tutoriels et la documentation de la communauté donnent accès aux **faucets, explorateurs et guides Testnet**.


## Cas d'utilisation réels du Testnet

### 1. Tests par les développeurs (portefeuille / application)

- Vous connecter au Testnet de Zcash  
- Demander TAZ à un faucet  
- Envoyer des transactions protégées  
- Vérifier la confidentialité et la stabilité de l’interface utilisateur  

Aucun ZEC réel n’est perdu, même en cas d’erreur.

### 2. Tests d’intégration avec les exchanges

- Exécuter un nœud Testnet  
- Utiliser les points de terminaison JSON-RPC de Zebrad pour traiter les transactions  
- Tester la logique automatisée des dépôts et des retraits  

Cela garantit la sûreté du code de production et évite les pertes financières.

### 3. Essais de configuration du minage

- Utiliser des modèles de minage  
- Tester la validation des blocs  
- Observer les récompenses de minage (TAZ uniquement)  
- Régler les performances du minage  

Cela évite les interruptions de service ou la perte de revenus lors du passage au Mainnet.

### 4. Recherche universitaire et sur le protocole

Les chercheurs peuvent tester des innovations comme la **vérification sans état**, l’**optimisation des preuves à divulgation nulle de connaissance** ou d’autres expériences sur le protocole à l’aide du Testnet.  
Les utilisateurs avancés peuvent aussi exécuter des **Testnets personnalisés ou des environnements regtest** pour des expériences spécialisées.


## Principales différences entre Mainnet et Testnet

| Fonctionnalité        | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Valeur des jetons     | ZEC réels         | TAZ (aucune valeur monétaire)  |
| Risque                | Risque financier | Sûr pour les tests       |
| Mises à niveau du protocole | Production       | Activation anticipée     |
| Récompenses de minage | Émission réelle  | Récompenses de test uniquement |
| Utilité du réseau     | Transactions en direct | Tests et développement |

## Idées reçues

- **Les jetons Testnet valent quelque chose** → Faux, TAZ n’ont aucune valeur.  
- **Perdre des jetons Testnet a des conséquences** → Faux, aucune valeur réelle n’est perdue.  
- **Le Testnet et le Mainnet sont identiques** → Faux. Le Testnet peut être réinitialisé et ne bénéficie pas de la même sécurité économique que le Mainnet.

---

## Qu’est-ce que TAZ ?

**TAZ** est la version Testnet des jetons Zcash :  

- Ce n’est pas de l’argent réel et ces jetons ne peuvent pas être échangés contre ZEC ou une monnaie fiduciaire  
- Ils servent aux tests, au développement et à l’apprentissage  
- Ils suivent toutes les règles de Zcash : ils peuvent être envoyés, minés et utilisés dans des adresses protégées  

**Exemple :**  
Un développeur peut envoyer 100 TAZ d’une adresse Testnet à une autre pour tester une fonctionnalité de portefeuille sans risquer de vrais ZEC.  

Pensez à TAZ comme à de **l’« argent de jeu » pour le Testnet de Zcash**.


## Que sont les faucets ?

Un **faucet** est un service qui fournit gratuitement des jetons TAZ pour les tests :

- Il s’agit généralement de sites web ou d’API  
- Les utilisateurs fournissent une adresse Testnet ; le faucet envoie une petite quantité de TAZ  
- Cela évite d’avoir à miner TAZ manuellement  

**Exemple :**  
1. Rendez-vous sur un faucet Testnet (p. ex., [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Saisissez votre adresse Testnet  
3. Demandez TAZ  
4. Recevez TAZ une fois la transaction confirmée, puis commencez vos tests  

Les faucets apparaissent et disparaissent. La page [Faucets](/using-zcash/faucets) répertorie ceux que le wiki connaît.

**Pourquoi c’est important :**  
- Tester sans risque de perdre ZEC  
- Faciliter l’accès aux débutants et aux développeurs  
- Créer rapidement des prototypes de portefeuilles, d’exchanges et d’applications  



## Portefeuilles Zkool et Zingo!

### Zkool

- Portefeuille multi-comptes pour les utilisateurs avancés de Zcash  
- Prend en charge les phrases de récupération, les clés pour lecture seule, les adresses transparentes et protégées  
- Peut se connecter au Mainnet, au Testnet ou à Regtest par l’intermédiaire de nœuds complets ou de serveurs lightwallet

### Zingo!

- Portefeuille mobile axé sur la confidentialité et la simplicité  
- Prend en charge les adresses protégées et unifiées  
- Indique la prise en charge du Testnet sur la page [Wallets](/using-zcash/wallets)

## Activer le Testnet dans les portefeuilles

### Portefeuille Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Testnet de Zkool"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Conseils :**  
- Le portefeuille peut redémarrer lors du changement de réseau  
- Les comptes ZEC Mainnet ne sont pas affectés  
- Utilisez un serveur lightwallet Testnet si le portefeuille vous le demande

### Portefeuille Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Testnet de Zingo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Une fois le Testnet activé, les portefeuilles peuvent envoyer et recevoir TAZ, tester des transactions protégées et expérimenter en toute sécurité.


## Après l’activation du Testnet

- Les transactions se déroulent comme sur le Mainnet, mais utilisent des **TAZ sans valeur**  
- Vous pouvez tester les transactions protégées, les adresses multiples et les fonctionnalités de confidentialité  
- Les développeurs peuvent déboguer et tester des fonctionnalités sans risquer de vrais ZEC


## Résumé rapide

- Le **Testnet de Zcash** est un environnement sandbox sûr pour créer, tester et expérimenter  
- Cas d'utilisation : tests par les développeurs, tests de nœuds, intégration avec les exchanges, recherche et formation  
- Les **jetons TAZ** remplacent ZEC et n’ont aucune valeur réelle  
- Le Testnet est essentiel avant de déployer des fonctionnalités sur le Mainnet

## Pages associées

- [Faucets](/using-zcash/faucets) : où obtenir TAZ
- [Wallets](/using-zcash/wallets) : portefeuilles prenant en charge le Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node) : le nœud à exécuter pour le Testnet
- [Zcash Network Upgrades](/start-here/network-upgrades) : ce qui est testé avant le Mainnet
