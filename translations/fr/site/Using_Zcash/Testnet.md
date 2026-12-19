# Zcash Réseau de test

## En bref

- Le **réseau de test** est une blockchain Zcash distincte, qui applique les mêmes règles que le réseau principal et sert à essayer des logiciels et des mises à niveau du réseau sans risquer d’argent.
- Ses pièces sont des **TAZ**. Elles n’ont aucune valeur et ne peuvent pas être échangées contre des ZEC.
- Les mises à niveau sont testées sur le réseau de test avant leur activation sur le réseau principal.
- Vous avez besoin d’un portefeuille ou d’un nœud du réseau de test et d’un faucet pour obtenir des TAZ. [Zkool](/using-zcash/wallets) et Zingo! indiquent la prise en charge du réseau de test sur la page des portefeuilles.
- N’envoyez pas de vrais ZEC à une adresse du réseau de test. Les deux réseaux sont distincts.

## Qu’est-ce que le réseau de test Zcash ?

Le **réseau de test Zcash** est une blockchain parallèle au réseau principal réel de Zcash, qui reproduit exactement le protocole, les règles et la logique des transaction, mais avec deux différences essentielles :

1. **Les pièces n’ont aucune valeur monétaire réelle** : elles sont appelées **TAZ**, et non ZEC, et servent uniquement aux tests.  
2. **Les mises à niveau du réseau, les outils et les logiciels y sont testés en premier** avant leur déploiement sur la blockchain réelle de Zcash.  

Autrement dit, le réseau de test est un **bac à sable ou un environnement expérimental** où les développeurs, les auditeurs et les créateurs peuvent essayer des idées sans risquer d’argent réel.


## Pourquoi le réseau de test existe-t-il ?

Le réseau de test est essentiel au développement de la blockchain, car **les blockchains réelles comme Zcash sont immuables** : une fois les transaction confirmées sur le réseau principal, elles ne peuvent pas être annulées. Le réseau de test fournit une **réplique sûre** permettant d’expérimenter, de tester et de déboguer des fonctionnalités avant leur déploiement sur le réseau principal.

### Utilisations du réseau de test

#### 1. Développement logiciel et intégration

Les développeurs qui créent des portefeuilles, des exchanges, des logiciels de minage ou des outils de confidentialité peuvent les tester en toute sécurité sur le réseau de test. Les possibilités comprennent :

- Envoyer et recevoir des transaction  
- Miner de nouveaux blocs avec des pièces TAZ sans valeur  
- Créer des interfaces utilisateur et des API  
- Tester les fonctionnalités de confidentialité des transaction (transparentes ou protégées)  

**Exemple :**  
Des outils comme [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) utilisent le réseau de test pour générer des transaction et tester les fonctionnalités d’actifs protégés de Zcash.  

**Exemple concret :**  
Un développeur de portefeuille peut connecter un logiciel à un point de terminaison RPC du réseau de test et simuler le cycle de vie complet : créer des adresses, envoyer des transaction protégées et vérifier les soldes, avant le lancement sur le réseau principal.

#### 2. Tester les mises à niveau du réseau

Zcash met périodiquement à niveau son protocole de base (par exemple NU6.3, Ironwood et NU7). Les nouvelles mises à niveau sont activées sur le réseau de test **avant le réseau principal**, ce qui permet aux développeurs et à la communauté de repérer et de corriger les bogues.

**Exemple :**  
Une nouvelle règle de consensus ou un nouveau type de transaction est d’abord déployé sur le réseau de test. Après des tests concluants, il est activé sur le réseau principal à une hauteur de bloc prédéterminée.

#### 3. Tester les implémentations de nœuds

Le nœud maintenu de Zcash est **Zebra** (le nœud basé sur Rust, maintenu par Zcash Foundation), et le portefeuille maintenu est [Zallet](https://github.com/zcash/zallet). `zcashd`, l’implémentation originale du nœud, a atteint la fin automatique de sa période de prise en charge le 18 juillet 2026 et n’est plus maintenu. Consultez le guide de migration de [zcashd vers Zebra et Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Le réseau de test permet de tester des nœuds dans des conditions réelles sans risque financier.

Les développeurs de nœuds peuvent :

- Valider la propagation des blocs  
- Tester les interfaces RPC  
- Observer le comportement des nœuds sous charge  
- Tester les interactions avec les logiciels de minage  

#### 4. Apprentissage et formation

Les débutants peuvent découvrir les fonctionnalités de Zcash, comme le minage, la création de transaction protégées et l’utilisation d’adresses unifiées.  
Les tutoriels et la documentation de la communauté donnent accès à des **faucets, des explorateurs et des guides pour le réseau de test**.


## Cas d’utilisation réels du réseau de test

### 1. Tests pour développeurs (portefeuille / application)

- Vous connecter au réseau de test de Zcash  
- Demander des TAZ à un faucet  
- Envoyer des transaction protégées  
- Vérifier la confidentialité et la stabilité de l’interface  

Aucun vrai ZEC n’est perdu, même en cas d’erreur.

### 2. Tests d’intégration avec un exchange

- Exécuter un nœud du réseau de test  
- Utiliser les points de terminaison JSON-RPC de Zebrad pour traiter les transaction  
- Tester la logique automatisée des dépôts et des retraits  

Cela garantit la sûreté du code de production et évite les pertes financières.

### 3. Essais de configuration du minage

- Utiliser des modèles de minage  
- Tester la validation des blocs  
- Observer les récompenses de minage (TAZ uniquement)  
- Régler les performances du minage  

Cela évite les interruptions de service ou les pertes de revenus lors du passage au réseau principal.

### 4. Recherche universitaire et sur les protocoles

Les chercheurs peuvent tester des innovations comme la **vérification sans état**, l’**optimisation des preuves à divulgation nulle de connaissance** ou d’autres expérimentations de protocoles à l’aide du réseau de test.  
Les utilisateurs avancés peuvent également exécuter des **réseaux de test personnalisés ou des environnements regtest** pour des expériences spécialisées.


## Principales différences entre le réseau principal et le réseau de test

| Fonctionnalité       | Réseau principal  | Réseau de test             |
|----------------------|-----------------|--------------------------|
| Valeur des pièces    | ZEC réels         | TAZ (aucune valeur monétaire) |
| Risque               | Risque financier | Sûr pour les tests        |
| Mises à niveau du protocole | Production       | Activation anticipée      |
| Récompenses de minage | Émission réelle  | Récompense de test uniquement |
| Utilité du réseau    | Transactions en direct | Tests et développement |

## Idées reçues

- **Les pièces du réseau de test valent quelque chose** → Faux, les TAZ n’ont aucune valeur.  
- **Perdre des pièces du réseau de test a des conséquences** → Faux, aucune valeur réelle n’est perdue.  
- **Le réseau de test et le réseau principal sont identiques** → Faux. Le réseau de test peut être réinitialisé et ne bénéficie pas de la même sécurité économique que le réseau principal.

---

## Que sont les TAZ ?

Les **TAZ** sont la version du réseau de test des pièces Zcash :  

- Ce n’est pas de l’argent réel ; ils ne peuvent être échangés contre des ZEC ni contre une monnaie fiduciaire  
- Ils servent aux tests, au développement et à l’apprentissage  
- Ils suivent toutes les règles de Zcash : ils peuvent être envoyés, minés et utilisés dans des adresses protégées  

**Exemple :**  
Un développeur peut envoyer 100 TAZ d’une adresse du réseau de test à une autre pour tester une fonctionnalité d’un portefeuille sans risquer de vrais ZEC.  

Voyez les TAZ comme de **l’« argent de jeu » pour le réseau de test Zcash**.


## Que sont les faucets ?

Un **faucet** est un service qui distribue gratuitement des pièces TAZ pour les tests :

- Il s’agit généralement de sites Web ou d’API  
- Les utilisateurs fournissent une adresse du réseau de test ; le faucet envoie une petite quantité de TAZ  
- Cela évite d’avoir à miner manuellement des TAZ  

**Exemple :**  
1. Accédez à un faucet du réseau de test (p. ex., [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Saisissez votre adresse du réseau de test  
3. Demandez des TAZ  
4. Recevez des TAZ dès que la transaction est confirmée, puis commencez les tests  

Les faucets apparaissent et disparaissent. La page [Faucets](/using-zcash/faucets) répertorie ceux dont le wiki a connaissance.

**Pourquoi est-ce important ?**  
- Vous pouvez effectuer des tests en toute sécurité sans risquer de ZEC  
- Cela facilite l’accès aux débutants et aux développeurs  
- Cela permet de créer rapidement des prototypes de portefeuilles, d’exchanges et d’applications



## Portefeuilles Zkool et Zingo!

### Zkool

- Portefeuille multi-comptes pour les utilisateurs Zcash avancés  
- Prend en charge les phrases de récupération, les clés pour lecture seule, ainsi que les adresses transparentes et protégées  
- Peut se connecter au réseau principal, au réseau de test ou à Regtest par l’intermédiaire de nœuds complets ou de serveurs lightwallet

### Zingo!

- Portefeuille mobile axé sur la confidentialité et la simplicité  
- Prend en charge les adresses protégées et unifiées  
- Indique la prise en charge du réseau de test sur la page [Wallets](/using-zcash/wallets)

## Activer le réseau de test dans les portefeuilles

### Portefeuille Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Conseils :**  
- Le portefeuille peut redémarrer lorsque vous changez de réseau  
- Les comptes ZEC du réseau principal ne sont pas affectés  
- Utilisez un serveur lightwallet du réseau de test si le portefeuille vous le demande

### Portefeuille Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Une fois le réseau de test activé, les portefeuilles peuvent envoyer et recevoir des TAZ, tester les transaction protégées et expérimenter en toute sécurité.


## Après avoir activé le réseau de test

- Les transaction fonctionnent comme sur le réseau principal, mais avec des **TAZ sans valeur**  
- Vous pouvez tester les transaction protégées, les adresses multiples et les fonctionnalités de confidentialité  
- Les développeurs peuvent déboguer et tester des fonctionnalités sans risquer de vrais ZEC


## Résumé rapide

- Le **réseau de test Zcash** est un bac à sable sûr pour créer, tester et expérimenter  
- Cas d’utilisation : tests de développement, tests de nœuds, intégration d’exchanges, recherche et formation  
- Les **pièces TAZ** remplacent les ZEC et n’ont aucune valeur réelle  
- Le réseau de test est essentiel avant le déploiement de fonctionnalités sur le réseau principal

## Pages associées

- [Faucets](/using-zcash/faucets) : où obtenir des TAZ
- [Wallets](/using-zcash/wallets) : portefeuilles compatibles avec le réseau de test
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) : le nœud à exécuter pour le réseau de test
- [Zcash Mises à niveau du réseau](/start-here/network-upgrades) : ce qui est testé avant le réseau principal
