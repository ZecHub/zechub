<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zakura nœud

Zakura est une implémentation gratuite et open source d’un nœud complet pour Zcash, conçue pour évoluer à grande échelle. Issue d’un fork de [Zebra](/zcash-tech/zebra-full-node) et développée dans le cadre d’une collaboration entre **Valar Group** et **Project Tachyon**, Zakura offre une synchronisation nettement plus rapide, l’élagage natif des blocs et une couche de compatibilité pour les outils `zcashd` hérités. La version 1.0.0 est sortie le 15 juillet 2026, et la version 1.7.0 (22 octobre 2026) a ajouté la prise en charge de NU7. De nouvelles versions sortent fréquemment : consultez les versions [Zakura](https://github.com/zakura-core/zakura/releases) pour connaître la plus récente. Les versions se sont succédé rapidement depuis : la version 1.7.0 (22 octobre 2026) a activé NU7 sur le réseau principal, puis la série 1.8 a suivi en novembre.

---

## En bref

- Zakura est un nœud complet Zcash écrit en Rust, issu d’un fork de Zebra et compatible avec lui en matière de consensus.
- NU7 a été activé le 6 novembre 2026. Les nœuds du réseau principal devaient utiliser Zakura 1.7.0 ou une version ultérieure, ou Zebra 7.0.0 ou une version ultérieure.
- L’élagage natif des blocs et les instantanés publiés réduisent l’espace disque utilisé et le temps de synchronisation, selon les chiffres du projet.
- Un mode de compatibilité facultatif reproduit l’interface RPC héritée de zcashd.
- Le transport P2P expérimental est désactivé par défaut et n’est pas encore renforcé pour une utilisation en production.

---

## Qu’est-ce que Zakura ?

Zakura est un nœud complet Zcash conçu dès le départ pour être prêt à être utilisé en production à grande échelle. Bien qu’il soit compatible avec Zebra en matière de consensus — c’est-à-dire qu’il valide et suit les mêmes règles de protocole Zcash —, Zakura apporte d’importantes améliorations techniques visant à faciliter l’exploitation d’un nœud complet Zcash.

Le projet est le fruit d’un effort conjoint de **Project Tachyon** (dirigé par Sean Bowe, l’un des ingénieurs cryptographiques à l’origine de Zcash) et de **Valar Group** (dirigé par Dev Ojha). Ensemble, ils se consacrent aux améliorations de nouvelle génération du protocole Zcash, et Zakura sert de nœud de référence pour ces travaux.

---

## Fonctionnalités principales

### Synchronisation de la chaîne 5 fois plus rapide

Zakura synchronise la blockchain environ 5 fois plus vite que Zebra. Il est ainsi beaucoup plus pratique pour les opérateurs qui doivent démarrer rapidement un nœud ou le remettre en service après une interruption.

### Démarrage à partir d’un instantané

Zakura publie des instantanés préconstruits de la chaîne qui réduisent le temps de synchronisation initiale. Les durées ci-dessous sont celles indiquées par le projet :

| Méthode Bootstrap | Durée |
|-----------------|------|
| Instantané d’archive | ~37 minutes |
| Instantané élagué | **Moins de 2 minutes** |
| Zebra (synchronisation complète) | ~20 heures |

Les instantanés élagués font environ **11 Go**, ce qui permet de démarrer un nœud **680 fois plus rapidement** qu’en le synchronisant depuis le bloc de genèse.

### Élagage natif des blocs

Zakura prend en charge l’élagage configurable des blocs, permettant aux opérateurs de nœuds de définir la quantité d’historique de la chaîne à conserver. Il devient ainsi pratique d’exécuter un nœud complet sur du matériel disposant d’un espace de stockage limité — une fonctionnalité utile pour les validateurs, les développeurs et les fournisseurs d’infrastructure qui n’ont pas besoin de l’historique complet de la chaîne.

### Mode de compatibilité RPC zcashd

Zakura comprend un mode de compatibilité qui reproduit l’interface JSON-RPC héritée de `zcashd`. Les portefeuilles, exchanges et intégrations existants qui reposent sur les RPC de `zcashd` peuvent passer à Zakura sans modification du code.

### Couche de transport P2P expérimentale

Zakura est fourni avec une couche de transport pair à pair de nouvelle génération, **désactivée par défaut** pour le moment. Lorsqu’elle est activée, elle vise les objectifs suivants :

- Une propagation des blocs en moins de 500 ms dans le pire des cas sur l’ensemble du réseau
- L’agrégation du mempool pour relayer les transactions plus efficacement

Le fichier README indique que cette couche présente des risques connus d’attaque par déni de service et qu’elle n’est pas encore renforcée pour une utilisation en production. Dans la version 1.7.0, elle est passée à un transport Zakura géré par QUIC (`zakura-quic`), et les versions antérieures ne s’y connectent qu’au moyen du protocole Zcash hérité.

Cette couche donne un aperçu des futures améliorations au niveau du réseau Zcash développées dans le cadre de Project Tachyon.

### NU7 et Ironwood

Zakura est compatible avec Ironwood (NU6.3), activé sur le réseau principal le 28 juillet 2026. La version 1.7.0, sortie le 22 octobre 2026, active NU7 sur le réseau principal au bloc 3 543 405. Selon les notes de version, les versions antérieures s’arrêtent volontairement avant NU7, et les sidecars compatibles avec zcashd cessent de suivre la chaîne lors de l’activation de NU7. La fin de la prise en charge de la précédente version sur le réseau principal est prévue au bloc 3 640 098, estimé au 4 décembre 2026 (UTC).

#### Mise à niveau vers la version 1.7.0

Les notes de version recensent des modifications susceptibles d’empêcher le démarrage d’un nœud. Consultez-les avant de procéder à la mise à niveau :

- `nat_traversal = true` et `qlog_dir` sous `[network.zakura]` provoquent désormais un échec au démarrage. Définissez `nat_traversal` sur false ou supprimez-le.
- `tracing.endpoint_addr` a été supprimé. Définissez plutôt `tracing.filter` avant le démarrage.
- Les durées exprimées en semaines, mois ou années sont refusées. Indiquez-les en jours ou dans des unités plus petites.
- Les tableaux TOML utilisés comme sections de configuration, par exemple `rpc = []`, sont refusés.
- Les cibles de journalisation passent de `iroh` à `zakura_quic` : mettez donc à jour les filtres de tracing.
- Les bases de données élaguées ne conservent plus les index d’adresses transparentes et de dépensiers. Les requêtes de solde d’adresse, d’UTXO et d’historique renvoient alors une erreur explicite indiquant que les données ne sont pas disponibles. La mise à niveau de la base de données s’effectue sur place, et les anciens binaires ne peuvent pas ouvrir l’état mis à niveau.

Source : notes de version de [Zakura v1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---

## Zakura Common : une cryptographie de portefeuille plus rapide

En août 2026, l’équipe Zakura a publié Zakura Common, un ensemble de forks accélérés des bibliothèques cryptographiques utilisées par les portefeuilles et les nœuds Zcash. Zakura est passé à cette nouvelle pile dans la version 1.3.0, et Vizor Wallet compte parmi les premiers portefeuilles à l’intégrer.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Selon les propres tests de performance de Zakura :

| Opération | Gain de vitesse |
|--|--|
| Génération de preuves sur mobile | Plus de 14× (ordinateur : plus de 5×) |
| Hachage Sinsemilla | Plus de 21× |
| Vérification de zk-SNARK | 4–8× |
| Déchiffrement d’essai | Plus de 1,5× |

Pour les utilisateurs, le changement le plus visible concerne le temps d’attente. Auparavant, la création d’une transaction privée prenait plus de trois secondes à un portefeuille. Avec Zakura Common, elle peut prendre moins de 200 ms dans de nombreux cas. Il s’agit du temps que votre appareil passe à préparer la transaction, et non du temps nécessaire au réseau pour la confirmer.


---

## Relations entre Zakura et les autres nœuds Zcash

La comparaison ci-dessous reprend la description des nœuds donnée par le projet Zakura.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Langage | C++ (issu d’un fork de Bitcoin) | Rust | Rust (issu d’un fork de Zebra) |
| Statut | Obsolète | Actif | Actif (v1.0.0, juillet 2026 ; v1.8.8, novembre 2026) |
| Vitesse de synchronisation | Référence de base | Référence | Presque 5 fois plus rapide (chiffre du projet) |
| Élagage des blocs | Non | Non | Oui |
| Démarrage à partir d’un instantané | Non | Non | Oui (moins de 2 min) |
| P2P expérimental | Non | Non | Oui (sur activation volontaire) |

---

## Pour commencer

Les options de téléchargement, les instantanés et la documentation de configuration sont disponibles ici :

- **Guide de téléchargement et d’installation :** [zakura.com/download](https://zakura.com/download/)
- **Instantanés de la chaîne :** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Code source :** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Notes de version :** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Fournir un service aux portefeuilles légers

Zakura n’est pas un serveur pour portefeuille léger. Il n’implémente pas `CompactTxStreamer`, le protocole gRPC utilisé par les portefeuilles légers comme Zodl (anciennement Zashi), de sorte qu’un portefeuille ne peut pas se connecter directement à `zakurad`. Pour fournir un service aux portefeuilles légers, exécutez l’un des logiciels suivants en amont :

- [Zaino](/zcash-tech/zaino) (recommandé)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), l’indexeur et serveur de portefeuilles légers de Zcash Labs, qui lit la chaîne depuis un nœud Zakura, intégré à son propre processus ou distant et accessible via JSON-RPC

Le gRPC de l’indexeur de Zakura (`indexer_listen_addr` dans la section `[rpc]`, désactivé par défaut) est une interface distincte : il fournit des flux de blocs, de mempool et de tête de chaîne aux logiciels de confiance que vous exécutez vous-même, et non le protocole des portefeuilles légers. Le texte en clair n’est autorisé que sur l’interface de bouclage ; toute autre adresse nécessite une authentification TLS mutuelle ([référence de configuration](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Avant de l’exécuter

Voici quelques points des notes de version 1.8 qui peuvent surprendre les opérateurs :

- **Les versions expirent.** Chaque version de Zakura possède une hauteur de fin de prise en charge, et un nœud du réseau principal qui l’exécute s’arrête à ce bloc. Les versions 1.8.x sont « prises en charge sur le réseau principal jusqu’au bloc 3 643 309, aux alentours du 3 décembre 2026 », et des avertissements de mise à niveau sont envoyés environ trois jours plus tôt ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Vérifiez quelle est la dernière version avant cette date et ne fixez pas une ancienne version dans des scripts ou des modèles de déploiement sans prévoir de la mettre à niveau.
- **Processeur x86-64 requis depuis la version 1.8.0.** Les binaires de la version et les images Docker utilisent les instructions BMI2/ADX, ce qui nécessite un processeur Intel Broadwell, AMD Zen ou plus récent. Sur un processeur plus ancien, `zakurad` s’arrête au démarrage et indique les extensions manquantes. Compilez à partir des sources avec `--features portable` pour l’exécuter sur ces machines ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Anciennes configurations générées et P2P natif.** `zakurad generate` écrivait auparavant `peer_memory_budget_bytes = 8589934592` (8 Gio). Depuis la version 1.8.3, cette valeur autorise environ deux fois moins de connexions P2P natives, et une valeur de 4 Gio ou moins empêche le démarrage d’un nœud utilisant le P2P natif. Définissez `[network.zakura] peer_memory_budget_bytes` sur au moins 15 Gio, ou supprimez cette ligne pour utiliser la nouvelle valeur par défaut de 15 Gio ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **Les outils d’état ont été intégrés à `zakurad`.** Depuis la version 1.8.3, les binaires autonomes `zakura-prune-state` et `zakura-rollback-state` ne sont plus fournis, y compris dans Docker. Utilisez plutôt `zakurad prune-state` et `zakurad rollback-state`. Ils acceptent les mêmes arguments, mais chargent `zakura.toml` : transmettez donc `--cache-dir` pour indiquer un répertoire d’état spécifique.

---

## Pages connexes

- [Zebra Nœud complet](Zebra_Full_Node.md) — le nœud complet amont Zcash dont Zakura est issu
- [Zaino Indexeur](Zaino.md) — un indexeur basé sur Rust qui lit les données de la chaîne depuis un validateur Zebra
- [Nœuds complets](/zcash-tech/full-nodes) — aperçu des options de nœud complet Zcash
- [Nœuds de portefeuille léger](Lightwallet_Nodes.md) — solutions de remplacement pour les clients légers

## Ressources

- [Présentation de Zakura — annonce](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura Site Web](https://zakura.com/)
- [Zakura sur X/Twitter](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Annonce de Common](https://zakura.com/announcements/zakura-common/)
