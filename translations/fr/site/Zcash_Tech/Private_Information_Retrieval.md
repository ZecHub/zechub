# Récupération privée d’informations

## TL;DR

- La récupération privée d’informations, ou PIR, permet à un appareil de récupérer un élément dans la base de données d’un serveur sans que celui-ci sache quel élément a été demandé.
- Zcash en a besoin, car un portefeuille privé ne peut pas demander à un serveur quelles transactions lui appartiennent sans révéler son identité.
- Aujourd’hui, les portefeuilles téléchargent et analysent bien plus de données que nécessaire, ce qui explique en grande partie la lenteur de la synchronisation.
- La PIR permettrait à un portefeuille de récupérer uniquement ses propres données en privé, supprimant ainsi ce goulot d’étranglement tout en préservant la confidentialité.
- C’est un domaine de recherche actif pour Zcash, très prometteur en théorie et en cours d’adaptation pour être utilisé dans de vrais portefeuilles.
- Une démonstration fonctionnelle est déjà disponible : [ZecBlock Private](https://private.zecblock.com) est le premier explorateur de blocs Zcash complet fondé sur la PIR (transactions, blocs et adresses).

## Le problème que la PIR résout pour Zcash

Zcash masque le destinataire d’une transaction. Cette confidentialité soulève une question délicate : si le réseau ne peut pas voir quelles transactions vous appartiennent, comment votre portefeuille peut-il les trouver ?

Aujourd’hui, la réponse est simple. Un portefeuille ne peut pas demander à un serveur quelles transactions sont les siennes, car cette question révélerait précisément ce que Zcash cherche à masquer. Le portefeuille télécharge donc une grande quantité de données et examine chaque élément localement pour déterminer lesquels lui appartiennent. Cette méthode fonctionne et préserve la confidentialité, mais elle est lente et lourde. Cette analyse est l’une des principales raisons pour lesquelles la synchronisation d’un portefeuille peut sembler lente.

L’idéal serait qu’un portefeuille puisse demander à un serveur ses propres données, et les recevoir, sans que le serveur sache jamais ce qui a été demandé. C’est précisément ce que permet la récupération privée d’informations.

## Qu’est-ce que la PIR ?

La récupération privée d’informations est une méthode cryptographique qui permet à un client de lire une entrée dans la base de données d’un serveur sans révéler à ce dernier quelle entrée il a lue.

Imaginez une bibliothèque où vous pouvez recevoir exactement le livre que vous voulez, sans que le bibliothécaire sache quel livre il vous a remis. Vous obtenez ce que vous cherchez, et votre intérêt reste privé. La PIR est la version mathématique de cette idée, appliquée à n’importe quelle base de données.

Ce concept est étudié en cryptographie depuis des décennies. Il a été présenté pour la première fois en 1995 par Chor, Goldreich, Kushilevitz et Sudan, qui ont décrit l’approche à plusieurs serveurs. La première version à serveur unique a suivi en 1997, avec les travaux de Kushilevitz et Ostrovsky. Ce n’est pas une invention de Zcash, mais un domaine bien établi que Zcash applique aujourd’hui à un problème concret et persistant.

## Fonctionnement de la PIR : les bases

Il existe deux grandes façons de concevoir la PIR, et la différence est importante.

La première utilise plusieurs serveurs. Le client envoie à chacun d’eux une partie de la requête, puis combine leurs réponses localement. Aucun serveur ne voit suffisamment d’informations pour savoir ce qui a été demandé. Cette méthode est efficace, mais elle suppose que les serveurs ne collaborent pas entre eux, ce qu’il est difficile de garantir dans la réalité.

La seconde utilise un seul serveur et la cryptographie plutôt que plusieurs parties. Le client s’appuie alors sur un outil particulier appelé chiffrement homomorphe. C’est l’approche la plus utile pour des déploiements concrets, car elle ne nécessite pas plusieurs serveurs qui ne collaborent pas entre eux.

## Le mécanisme : le chiffrement homomorphe

Le chiffrement homomorphe est un type de chiffrement qui permet à un serveur d’effectuer des calculs sur des données tout en les gardant chiffrées. Le serveur produit une réponse chiffrée correcte sans jamais voir les valeurs sous-jacentes.

Voici comment fonctionne la PIR à serveur unique fondée sur ce principe. Le client veut obtenir le troisième élément d’une liste. Il crée une requête qui revient à chiffrer un « oui » pour la troisième position et un « non » pour toutes les autres. Pour le serveur, cette requête n’est qu’un bruit dénué de sens : il ne peut pas savoir à quelle position se trouve le « oui ».

Le serveur combine ensuite sa base de données avec cette requête chiffrée en exploitant les propriétés particulières du chiffrement homomorphe : il multiplie chaque élément stocké par le « oui » ou le « non » chiffré correspondant, puis additionne les résultats. Il obtient ainsi un seul paquet chiffré qui contient exactement l’élément voulu par le client, sans rien révéler sur l’identité de cet élément. Le client déchiffre ce paquet et lit son élément. Le serveur a répondu à la question sans jamais la connaître.

Une version plus robuste, appelée PIR symétrique, ajoute une deuxième garantie : le client n’apprend que l’élément qu’il a demandé, et rien sur les autres entrées de la base de données. La base de données est ainsi protégée, tout comme le client.

## Pour les lecteurs et lectrices techniques

Les schémas modernes à serveur unique reposent sur la cryptographie sur réseau, le plus souvent sur l’hypothèse de l’apprentissage avec erreurs. La requête du client est un vecteur de textes chiffrés : le chiffrement d’un élément à l’index ciblé et de zéro partout ailleurs. Le chiffrement est homomorphe de manière additive, ce qui permet au serveur d’additionner les textes chiffrés et de les multiplier par les entrées en clair de la base de données sans les déchiffrer.

Le serveur traite la base de données comme une matrice, applique le vecteur de sélection chiffré et renvoie un seul texte chiffré qui se déchiffre en la ligne voulue. Comme la requête est impossible à distinguer d’un bruit aléatoire, le serveur n’apprend rien sur l’index.

Le coût a toujours été le principal obstacle. De façon naïve, le serveur doit accéder à chaque entrée de la base de données pour chaque requête, ce qui demande beaucoup de calculs. Les textes chiffrés sont également volumineux, ce qui augmente les coûts de bande passante. Des recherches récentes s’attaquent à ces problèmes grâce au prétraitement. Des schémas tels que SimplePIR et FrodoPIR permettent au serveur de préparer la base de données à l’avance et de fournir à chaque client une petite information auxiliaire. Une grande partie du travail est ainsi reportée à une phase hors ligne, ce qui accélère les requêtes en temps réel. Autre avantage appréciable : les constructions fondées sur les réseaux sont également considérées comme résistantes aux attaques quantiques, ce qui rejoint l’orientation plus générale de Zcash vers la confidentialité post-quantique.

## La PIR dans Zcash

La PIR fait partie des efforts visant à rendre Zcash à la fois privé et rapide à grande échelle.

Le goulot d’étranglement lié à l’analyse du portefeuille décrit plus haut est la cible. Les travaux menés à Valar Group visent à développer des techniques de récupération privée d’informations afin qu’un portefeuille puisse récupérer ses propres données auprès d’un serveur sans que celui-ci sache quelles entrées ont été demandées. La vérification privée des nullifiers en est une application concrète. Un nullifier est un marqueur unique publié lorsqu’une note est dépensée, ce qui empêche de dépenser deux fois les mêmes fonds. Un portefeuille doit souvent vérifier si un nullifier donné a déjà été publié, autrement dit, si une note n’a pas encore été dépensée. Aujourd’hui, cette vérification auprès d’un serveur peut révéler quelle note est concernée. La récupération privée d’informations permet au portefeuille de poser cette question sans révéler le nullifier qui l’intéresse. Une première contribution publique est la crate [pir-client](https://docs.rs/crate/pir-client/0.1.0) Rust (version 0.1.0). Elle récupère des preuves de non-appartenance de nullifiers au moyen d’une requête YPIR à deux niveaux, afin que les portefeuilles participant au vote protégé n’aient pas à télécharger l’ensemble des nullifiers. Son fichier README renvoie au projet vote-nullifier-pir de Valar Group. Ces travaux s’ajoutent à d’autres initiatives de mise à l’échelle, notamment le projet Tachyon et de nouveaux logiciels de nœud, qui visent à supprimer les limites de performance auxquelles se heurtent aujourd’hui les portefeuilles privés.

Il est important de préciser où en sont les choses. Il s’agit d’un domaine de recherche et d’ingénierie actif, et non d’une fonctionnalité achevée et déployée. Le concept est bien établi et l’orientation est claire, mais le principal défi consiste à rendre la PIR suffisamment efficace pour les portefeuilles du quotidien utilisés sur des appareils ordinaires. C’est précisément à ce problème que les travaux s’attaquent aujourd’hui.

## Exemple fonctionnel : ZecBlock Private

En novembre 2026, ZecBlock a lancé **ZecBlock Private** (private.zecblock.com), une version de son explorateur qui utilise la récupération privée d’informations pour les recherches de transactions, de blocs et d’adresses.

C’est le premier explorateur de blocs Zcash complet (couvrant les transactions, les blocs et les adresses) fondé sur la PIR. Les démonstrations antérieures d’explorateurs utilisant la PIR se limitaient à des recherches plus restreintes, comme les soldes d’adresses.

### Fonctionnement des recherches privées

- La requête (identifiant de transaction, hauteur ou hash de bloc, ou adresse) est entièrement chiffrée dans le navigateur avant son envoi.
- Le serveur traite l’ensemble des données publiées sans savoir quel enregistrement a été demandé.
- Le serveur renvoie une seule réponse chiffrée que seul le navigateur peut déchiffrer.
- Une recherche portant sur un élément existant est impossible à distinguer d’une recherche portant sur un élément inexistant (même taille et même forme de requête).

Après chaque recherche, le site affiche un bref résumé de ce qui a été envoyé, ce qui facilite la vérification de la propriété de confidentialité.

### Étapes de vérification

Chaque publication de données est signée. Le navigateur vérifie la signature de chaque résultat avant de l’afficher, afin qu’un serveur malveillant ou défectueux ne puisse pas lui substituer d’autres données.

### Fraîcheur des données

De nouveaux blocs sont publiés toutes les quelques secondes. Les données de l’explorateur privé ont généralement environ 20 secondes de retard sur celles de l’explorateur ZecBlock classique.

### Coûts de bande passante

La PIR est plus coûteuse qu’une recherche normale, car le serveur doit accéder à l’ensemble des données :

- Recherche de transaction : environ 1,2 MB envoyé.
- Recherche d’adresse : environ 0,4 MB envoyé.

C’est le coût à payer pour que le serveur ne sache rien de la requête.

### Implémentation côté client

Le client dans le navigateur est un wrapper Rust → WebAssembly (actuellement dans le dépôt ZecBlock sous `prototype/pir-browser`). Il repose sur les bibliothèques PIR open source de Valar Group. Le wrapper n’est pas encore publié sous la forme d’un paquet npm autonome, mais cela est prévu.

### Différence avec la PIR pour les portefeuilles

ZecBlock Private démontre l’utilisation de la PIR pour les données publiques de la chaîne (rechercher une transaction, un bloc ou une adresse connus sans révéler lesquels). Cela ne résout **pas** le problème plus difficile des portefeuilles : découvrir en privé quelles notes appartiennent à une clé pour lecture seule ou vérifier en privé les nullifiers associés à des notes non dépensées. Ces sujets restent des domaines de recherche actifs.

## Idées reçues courantes

- La PIR masque l’élément que vous avez demandé, mais ne masque pas nécessairement le fait que vous avez contacté le serveur. Les métadonnées au niveau du réseau constituent une question distincte.
- La PIR n’est pas propre à Zcash. C’est un outil cryptographique général que Zcash applique à la confidentialité des portefeuilles.
- Accélérer la synchronisation grâce à la PIR est un objectif en cours de réalisation, et non une fonctionnalité déjà présente dans les portefeuilles.
- Télécharger toutes les données et les analyser localement, comme on le fait actuellement, préserve la confidentialité, mais c’est lent. La PIR vise à préserver la confidentialité tout en éliminant cette lenteur.

## Pages associées

- [Zcash Synchronisation du portefeuille](/zcash-tech/zcash-wallet-syncing) - Pourquoi la synchronisation fonctionne ainsi aujourd’hui
- [Nœuds pour clients légers](/zcash-tech/lightwallet-nodes) - Le modèle de client léger que le PIR améliorerait
- [zk-SNARKs](/zcash-tech/zk-snarks) - L’autre grand outil cryptographique qui sous-tend la confidentialité de Zcash
- [Sécurité post-quantique](/zcash-tech/post-quantum-security) - Pourquoi les méthodes fondées sur les réseaux comptent pour l’avenir
- [Zingo 2.0 - Pepper Synchronisation](/zcash-tech/pepper-sync) - Un moteur de synchronisation qui effectue l’analyse par ordre de priorité
- [ZecBlock](https://zecblock.com) - Le principal explorateur public
- [Valar Group](https://zechub.wiki/zcash-organizations/valar-group) - Les développeurs des bibliothèques PIR utilisées à la fois par le prototype d’explorateur et par les recherches sur les portefeuilles
