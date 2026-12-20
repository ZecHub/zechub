<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Indexeur Zaino

## En bref

* **Zebra** valide la chaîne Zcash.
* **Zaino** indexe les données de la chaîne de Zebra et expose des API destinées aux clients.
* **Zallet** est le composant portefeuille de la pile Z3. Dans la configuration Z3 par défaut, Zallet communique directement avec Zebra et ne nécessite pas le service autonome Zaino.
* Le service autonome Zaino est utile lorsque les opérateurs ont besoin d’un point de terminaison gRPC compatible avec lightwalletd, d’un proxy JSON-RPC ou d’une infrastructure pour les portefeuilles légers, les explorateurs, les faucets et les services similaires.
* Zaino a ajouté la prise en charge de Ironwood (NU6.3) dans la version 0.6.0. NU7 n’est pas mentionné dans ses notes de version ; vérifiez donc la dernière version avant de le lancer.

## Explication fondamentale

Zaino est un indexeur Rust pour la blockchain Zcash. Il lit les données de la chaîne depuis un nœud complet Zebra. Il fournit les données dont les portefeuilles, les explorateurs, les faucets et les autres services ont besoin, sans rendre Zebra responsable de chaque index destiné aux clients.

### Rôle de Zaino

Zaino se situe entre Zebra et les logiciels clients. Zebra est le nœud de consensus : il télécharge, vérifie et suit la blockchain Zcash. Zaino utilise Zebra comme source de données de la chaîne, puis prépare des vues indexées que les applications clientes peuvent interroger efficacement.

Cette séparation clarifie les rôles :

| Composant | Rôle |
|:--|:--|
| Zebra | Nœud complet et validateur |
| Zaino | Indexeur et service d’API destinées aux clients |
| Zallet | Service de portefeuille |
| lightwalletd | Ancien serveur de portefeuille léger que Zaino est conçu pour remplacer ou compléter |

Zaino fournit des fonctionnalités aux clients légers, aux clients complets ou aux portefeuilles, ainsi qu’aux explorateurs de blocs. Il donne accès à la chaîne finalisée, à la meilleure chaîne non finalisée et aux données du mempool conservées par Zebra.

### Son rôle dans la pile Zcash Stack actuelle

La pile Z3 actuelle repose sur Zebra, Zallet et Zaino, en option.

Dans le déploiement Z3 par défaut, Zebra et Zallet fonctionnent ensemble. Zallet intègre les bibliothèques d’indexation de Zaino et se connecte au JSON-RPC de Zebra ; un opérateur qui exécute uniquement une pile de portefeuille locale n’a donc pas besoin du service autonome Zaino. Consultez la [pile Z3](/zcash-tech/z3-stack) et [Zallet](/zcash-tech/zallet).

Zaino est ajouté lorsque l’opérateur souhaite servir des clients externes. Dans Z3, il s’exécute derrière le profil Compose `indexer` et ajoute :

* un point de terminaison gRPC compatible avec lightwalletd pour les clients de portefeuille léger
* un proxy JSON-RPC pour les explorateurs, les faucets et les serveurs principaux des services
* une base de données d’indexation distincte de l’état de la chaîne de Zebra

Zaino est donc particulièrement pertinent pour les serveurs principaux de portefeuilles, les opérateurs d’infrastructures publiques, les explorateurs, les faucets et les développeurs qui testent des services nécessitant des données de chaîne Zcash indexées.

### État des versions

L’équipe Zaino publie des annonces de versions sur le [ZcashForum communautaire](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Voici celles qui concernent les mises à niveau du réseau :

| Version | Date | Modification pertinente |
|---|---|---|
| 0.4.0 | 18 juin 2026 | Prise en charge de NU6.2, annoncée comme une parité complète avec lightwalletd |
| 0.6.0 | 13 juillet 2026 | Prise en charge complète de Ironwood (NU6.3), basée sur Zebra 6.0.0. Les opérateurs devaient effectuer la mise à niveau avant le bloc 3,428,143 |
| 0.8.0 | 14 août 2026 | Mise à niveau du mempool avec des mesures d’atténuation des vulnérabilités |

Aucune des annonces ne mentionne NU7. Consultez la dernière version sur GitHub avant de lancer Zaino lors d’une mise à niveau du réseau.

## Zaino et lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) est le serveur de portefeuille léger d’origine. Zaino est la solution qui lui succède, basée sur Rust. Son objectif est de fournir des API compatibles lorsque cela est possible, afin que les portefeuilles et les services puissent migrer sans devoir être entièrement réécrits d’un seul coup.

Cela ne signifie pas que chaque déploiement de lightwalletd est déjà passé à Zaino. Les opérateurs devraient considérer Zaino comme faisant partie de la pile actuelle basée sur Zebra et consulter la documentation, les versions et les tableaux de bord des services les plus récents avant de choisir quoi exécuter.

## Visuel / Analogie

Imaginez la blockchain Zcash comme une immense archive de pages de registre.

Zebra est l’archiviste. Il reçoit chaque nouvelle page, vérifie qu’elle respecte les règles et la classe au bon endroit.

Zaino est le bureau de renseignements situé à l’entrée des archives. Il consulte ce que Zebra a classé, crée des catalogues pour accélérer les recherches et répond rapidement aux visiteurs. Les portefeuilles légers, les explorateurs et les faucets viennent y poser des questions comme « que contient ce bloc ? » ou « quelles transactions sont en attente dans le mempool ? ». Le bureau de renseignements ne décide jamais quelles pages sont authentiques. Cette tâche revient à l’archiviste.

Dans la configuration Z3 par défaut, Zallet travaille dans le même bâtiment et se rend directement auprès de l’archiviste. Il n’a pas besoin du bureau de renseignements.

### Quelques diagrammes illustrant le fonctionnement de Zaino

#### Architecture interne de Zaino

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Architecture des services en fonctionnement de Zaino

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Architecture système de Zaino

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Analyse approfondie

### Notes pour les opérateurs

Le moyen le plus simple de déployer la version de référence consiste à utiliser le dépôt Z3. Z3 inclut Zaino en tant que service facultatif :

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Commencez par exécuter la configuration Z3 habituelle et attendez que Zebra se synchronise avant de démarrer les services qui en dépendent sur le réseau principal ou le réseau de test.

Zaino expose deux types de services réseau. Le service gRPC fournit l’API destinée aux portefeuilles légers. Le service JSON-RPC est prévu pour les connexions locales ou les réseaux privés de confiance, à moins qu’une couche externe ne fournisse une protection. N’exposez pas sur l’Internet public un point de terminaison JSON-RPC sans authentification ni chiffrement.

## Erreurs fréquentes

**Considérer Zaino comme un nœud complet.** Zaino n’est pas le validateur. Zebra valide la chaîne ; Zaino indexe les données de Zebra.

**Supposer que chaque déploiement Z3 nécessite Zaino autonome.** Dans la pile Z3 par défaut, Zallet peut communiquer directement avec Zebra. Lancez Zaino lorsque vous avez besoin du service d’indexation autonome pour des clients externes.

**Présenter des fonctionnalités prévues comme si elles étaient déjà déployées.** Le fichier README de Zaino décrit la prise en charge de gRPC et de JSON-RPC comme faisant partie de son périmètre. Consultez les notes de version et la documentation actuelles avant d’indiquer qu’une fonctionnalité est disponible.

**Exposer JSON-RPC sans précaution.** L’interface JSON-RPC de Zaino est destinée aux connexions locales ou aux réseaux privés de confiance, à moins d’être protégée par une autre couche.

## Pages connexes

- [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) : les serveurs auxquels les portefeuilles légers se connectent, lightwalletd et Zaino, et comment passer de l’un à l’autre.
- [Zinder](/zcash-tech/zinder), un autre indexeur Rust, issu de Zcash Foundation (alpha)
- [ZebraNœud complet](/zcash-tech/zebra-full-node) : le nœud dont Zaino lit les données de chaîne.
- [Zallet](/zcash-tech/zallet) : le portefeuille pour nœud complet de la pile Z3.
- [Pile Z3](/zcash-tech/z3-stack) : Zebra, Zallet et l’indexeur facultatif Zaino regroupés.
- [Comparaison des performances des indexeurs : Zaino contre Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) : une comparaison reproductible de deux indexeurs Lightwallet.
- [Nœuds complets](/zcash-tech/full-nodes) : aperçu des logiciels de nœud complet Zcash.
- [ZcashSynchronisation des portefeuilles](/zcash-tech/zcash-wallet-syncing) : pourquoi les portefeuilles protégés ont besoin d’un processus de synchronisation.

### Ressources

* Dépôt [ZainoGitHub](https://github.com/zingolabs/zaino)
* Versions [Zaino](https://github.com/zingolabs/zaino/releases)
* Documentation générée [Zaino](https://zingolabs.github.io/zaino/)
* Dépôt de déploiement Z3 [](https://github.com/ZcashFoundation/z3)
* Documentation [Zebra](https://zebra.zfnd.org/)
* Discussion sur la subvention et le projet [Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Dernière mise à jour :** novembre 2026
