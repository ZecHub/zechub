# Zcash Testnet

## En bref

- **Testnet** est une blockchain Zcash distincte, qui applique les mêmes règles que Mainnet et sert à tester des logiciels et des mises à niveau du réseau sans risquer d’argent.
- Ses pièces sont des **TAZ**. Elles n’ont aucune valeur et ne peuvent pas être échangées contre ZEC.
- Les mises à niveau sont testées sur Testnet avant leur activation sur Mainnet.
- Vous avez besoin d’un portefeuille ou d’un nœud Testnet et d’un faucet pour obtenir TAZ. [Zkool](/using-zcash/wallets) et Zingo! indiquent la prise en charge de Testnet sur la page Wallets.
- N’envoyez pas de vrais ZEC à une adresse Testnet. Les deux réseaux sont distincts.

## Qu’est-ce que le Testnet Zcash ?

**Le Testnet Zcash** est une blockchain parallèle au réseau principal réel de Zcash (Mainnet). Il reproduit exactement le protocole, les règles et la logique des transactions, mais présente deux différences importantes :

1. **Les pièces n’ont aucune valeur monétaire réelle** : elles sont appelées **TAZ**, et non ZEC, et servent uniquement aux tests.  
2. **Les mises à niveau du réseau, les outils et les logiciels y sont testés en premier**, avant leur déploiement sur la blockchain Zcash réelle.  

Autrement dit, le Testnet est comme un **bac à sable ou un environnement expérimental** où les développeurs, les auditeurs et les créateurs peuvent essayer des idées sans risquer d’argent réel.


## Pourquoi le Testnet existe-t-il ?

Le Testnet est essentiel au développement des blockchains, car **les blockchains réelles comme Zcash sont immuables** : une fois les transactions confirmées sur le réseau principal, elles ne peuvent pas être annulées. Le Testnet fournit une **réplique sûre** pour expérimenter, tester et déboguer des fonctionnalités avant leur déploiement sur Mainnet.

### Utilisations du Testnet

#### 1. Développement logiciel et intégration

Les développeurs qui créent des portefeuilles, des exchanges, des logiciels de minage ou des outils de confidentialité peuvent les tester sans risque sur Testnet. Ils peuvent notamment :

- Envoyer et recevoir des transactions  
- Miner de nouveaux blocs avec des pièces TAZ sans valeur  
- Créer des interfaces utilisateur et des API  
- Tester les fonctionnalités de confidentialité des transactions (transparentes ou protégées)  

**Exemple :**  
Des outils comme [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) utilisent Testnet pour générer des transactions et tester les fonctionnalités des actifs protégés Zcash.  

**Exemple concret :**  
Un développeur de portefeuille peut connecter son logiciel à un point de terminaison RPC Testnet et simuler le cycle de vie complet — créer des adresses, envoyer des transactions protégées et valider les soldes — avant de lancer le portefeuille sur Mainnet.

#### 2. Test des mises à niveau du réseau

Zcash met régulièrement à niveau son protocole central (par exemple NU6.3, Ironwood et NU7). Les nouvelles mises à niveau sont activées sur Testnet **avant Mainnet**, ce qui permet aux développeurs et à la communauté de repérer et de corriger les bogues.

**Exemple :**  
Une nouvelle règle de consensus ou un nouveau type de transaction est d’abord déployé sur Testnet. Après des tests concluants, il est activé sur Mainnet à une hauteur de bloc prédéterminée.

#### 3. Test des implémentations de nœuds

Le nœud maintenu de Zcash est **Zebra** (le nœud basé sur Rust et maintenu par Zcash Foundation), et le portefeuille maintenu est [Zallet](https://github.com/zcash/zallet). `zcashd`, l’implémentation originale du nœud, a atteint la fin automatique de sa période de prise en charge le 18 juillet 2026 et n’est plus maintenu. Consultez le guide de migration de [zcashd vers Zebra et Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet permet de tester des nœuds dans des conditions réelles sans risque financier.

Les développeurs de nœuds peuvent :

- Valider la propagation des blocs  
- Tester les interfaces RPC  
- Observer le comportement des nœuds en charge  
- Tester les interactions avec les logiciels de minage  

#### 4. Apprentissage et formation

Les débutants peuvent découvrir des fonctionnalités de Zcash comme le minage, la création de transactions protégées et l’utilisation des adresses unifiées.  
Les tutoriels et la documentation de la communauté donnent accès aux **faucets Testnet, aux explorateurs et aux guides**.


## Cas d’utilisation réels du Testnet

### 1. Tests par les développeurs (portefeuille / application)

- Vous connecter au Testnet de Zcash  
- Demander TAZ à un faucet  
- Envoyer des transactions protégées  
- Vérifier la confidentialité et la stabilité de l’interface utilisateur  

Aucun ZEC réel n’est perdu en cas d’erreur.

### 2. Tests d’intégration avec un exchange

- Exécuter un nœud Testnet  
- Utiliser les points de terminaison JSON-RPC de Zebrad pour traiter les transactions  
- Tester la logique automatisée des dépôts et des retraits  

Cela garantit un code prêt pour la production et évite les pertes financières.

### 3. Essais de configuration du minage

- Utiliser des modèles de minage  
- Tester la validation des blocs  
- Observer les récompenses de minage (TAZ uniquement)  
- Régler les performances du minage  

Cela évite les interruptions de service ou les pertes de revenus lors du passage à Mainnet.

### 4. Recherche universitaire et recherche sur le protocole

Les chercheurs peuvent tester des innovations comme la **vérification sans état**, l’**optimisation des preuves à divulgation nulle de connaissance** ou d’autres expériences sur le protocole avec Testnet.  
Les utilisateurs avancés peuvent également exécuter des **Testnets personnalisés ou des environnements regtest** pour des expériences spécialisées.


## Principales différences entre Mainnet et Testnet

| Fonctionnalité         | Mainnet           | Testnet                  |
|------------------------|-------------------|--------------------------|
| Valeur des pièces      | ZEC réels        | TAZ (sans valeur monétaire) |
| Risque                 | Risque financier  | Sans risque pour les tests |
| Mises à niveau du protocole | Production    | Activation anticipée     |
| Récompenses de minage  | Émission réelle   | Récompenses de test uniquement |
| Utilité du réseau      | Transactions réelles | Tests et développement |

## Idées reçues

- **Les pièces Testnet ont de la valeur** → Faux, les TAZ n’ont aucune valeur.  
- **La perte de pièces Testnet a des conséquences** → Faux, aucune valeur réelle n’est perdue.  
- **Testnet et Mainnet sont identiques** → Faux. Testnet peut être réinitialisé et n’est pas sécurisé économiquement comme Mainnet.

---

## Qu’est-ce que TAZ ?

**TAZ** est la version Testnet des pièces Zcash :  

- Ce n’est pas de l’argent réel ; ces pièces ne peuvent être échangées contre ZEC ni contre de la monnaie fiduciaire  
- Elles servent aux tests, au développement et à l’apprentissage  
- Elles suivent toutes les règles de Zcash : elles peuvent être envoyées, minées et utilisées dans des adresses protégées  

**Exemple :**  
Un développeur peut envoyer 100 TAZ d’une adresse Testnet à une autre pour tester une fonctionnalité de portefeuille sans risquer de vrais ZEC.  

Imaginez TAZ comme de **« l’argent fictif » pour le Testnet de Zcash**.


## Que sont les faucets ?

Un **faucet** est un service qui distribue gratuitement des pièces TAZ pour les tests :

- Il s’agit généralement de sites web ou d’API  
- Les utilisateurs fournissent une adresse Testnet ; le faucet y envoie une petite quantité de TAZ  
- Cela évite de devoir miner TAZ manuellement  

**Exemple :**  
1. Rendez-vous sur un faucet Testnet (p. ex. [fauzec.com](https://fauzec.com/))  
2. Saisissez votre adresse Testnet  
3. Demandez TAZ  
4. Recevez TAZ une fois la transaction confirmée, puis commencez vos tests  

Les faucets apparaissent et disparaissent. La page [Faucets](/using-zcash/faucets) répertorie ceux que le wiki connaît.

**Pourquoi est-ce important ?**  
- Des tests sûrs sans risquer ZEC  
- Une meilleure accessibilité pour les débutants et les développeurs  
- Un prototypage rapide pour les portefeuilles, les exchanges et les applications



## Portefeuilles Zkool et Zingo!

### Zkool

- Portefeuille multi-comptes destiné aux utilisateurs avancés de Zcash  
- Prend en charge les phrases de récupération, les clés pour lecture seule, ainsi que les adresses transparentes et protégées  
- Peut se connecter à Mainnet, Testnet ou Regtest via des nœuds complets ou des serveurs lightwallet

### Zingo!

- Portefeuille mobile axé sur la confidentialité et la simplicité  
- Prend en charge les adresses protégées et unifiées  
- Indique la prise en charge de Testnet sur la page [Wallets](/using-zcash/wallets)

## Activer Testnet dans les portefeuilles

### Portefeuille Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Testnet Zkool"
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
    title="Testnet Zingo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Une fois Testnet activé, les portefeuilles peuvent envoyer et recevoir TAZ, tester des transactions protégées et expérimenter sans risque.


## Après l’activation de Testnet

- Les transactions se comportent comme sur Mainnet, mais avec des **TAZ sans valeur**  
- Vous pouvez tester les transactions protégées, les adresses multiples et les fonctionnalités de confidentialité  
- Les développeurs peuvent déboguer et tester des fonctionnalités sans risquer de vrais ZEC


## Résumé rapide

- **Le Testnet de Zcash** est un environnement bac à sable sûr pour créer, tester et expérimenter  
- Cas d’utilisation : tests par les développeurs, tests de nœuds, intégration avec des exchanges, recherche et formation  
- Les **pièces TAZ** sont utilisées à la place de ZEC et n’ont aucune valeur réelle  
- Testnet est indispensable avant le déploiement de fonctionnalités sur Mainnet

## Pages associées

- [Faucets](/using-zcash/faucets) : où obtenir TAZ
- [Wallets](/using-zcash/wallets) : portefeuilles prenant en charge Testnet
- [Zebra nœud complet](/zcash-tech/zebra-full-node) : le nœud à exécuter pour Testnet
- [Zcash mises à niveau du réseau](/start-here/network-upgrades) : ce qui est testé avant Mainnet
