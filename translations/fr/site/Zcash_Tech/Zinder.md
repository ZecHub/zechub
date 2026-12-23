# Zinder Indexer

Zinder est un indexer Zcash auto-hébergé, écrit en Rust et publié par Zcash Foundation. Il lit la chaîne une seule fois depuis un Zebra ou un nœud complet Zakura, en stocke une vue cohérente et la fournit simultanément à plusieurs portefeuilles, applications et explorateurs. Les portefeuilles légers existants peuvent y accéder par l’intermédiaire d’un adaptateur compatible avec lightwalletd. Le 1 décembre 2026, Zcash Foundation a lancé des points de terminaison publics pour Mainnet et Testnet, afin que les portefeuilles et les applications puissent se connecter à Zinder sans hébergement autonome.

> **Zinder est en version alpha.** Son README indique que l’API native, la couche de compatibilité lightwalletd, les formats de stockage et la topologie de déploiement évolueront, et qu’une version balisée ne garantit pas la stabilité. Épinglez des versions précises et attendez-vous à des mises à niveau incompatibles.

## En bref

* **Zebra** ou **Zakura** valide la chaîne. **Zinder** indexe les données du nœud et les fournit aux clients.
* Deux modes d’accès : l’API gRPC `WalletQuery` native de Zinder, et un adaptateur distinct qui parle le protocole `CompactTxStreamer` de lightwalletd, afin que les portefeuilles conçus pour lightwalletd puissent s’y connecter sans modification de code.
* Chaque lecture est associée à un même état de la chaîne (un « epoch »), de sorte qu’un lot de synchronisation ne mélange jamais les données de deux sommets concurrents de la chaîne. Les clés et l’analyse des données protégées restent dans le portefeuille.
* Il est conçu pour qu’un opérateur exploite un nœud et desserve de nombreux utilisateurs. Placez les points de terminaison publics derrière votre propre TLS, votre authentification et vos limites de débit. La Foundation exploite également des points de terminaison TLS publics pour le protocole lightwalletd et l’API native.
* Les versions sortent rapidement (de 0.7.0 à 0.12.0 entre le 10 et le 14 novembre 2026) et plusieurs d’entre elles introduisaient des changements incompatibles. Consultez le journal des modifications avant chaque mise à niveau.
* Lors des benchmarks Mainnet de la Foundation, Zinder a atteint un débit de restauration simultanée environ 8 fois supérieur à celui de Go lightwalletd et a construit son index en 42 minutes (environ 6 fois plus vite que Go lightwalletd).

## Où s’insère Zinder

Les portefeuilles légers ne communiquent jamais directement avec un nœud complet. Ils demandent à un indexer des blocs compacts, des états d’arbre et des données de transaction (voir [Nœuds de portefeuille léger](/zcash-tech/lightwallet-nodes)). L’écosystème Zcash compte désormais plusieurs indexers capables de le faire :

| Indexer | Langage | Mainteneur | Communique avec | Remarques |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / communauté Zcash | Zebra ou zcashd | Le serveur d’origine pour portefeuille léger |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra ou zcashd | Profil d’indexer facultatif dans la pile Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Nœud Zakura intégré | Voir le benchmark [Zaino contre Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 ou Zakura 1.9.0 (nœud d’archive) | Alpha. API native, adaptateur lightwalletd et lectures d’explorateur facultatives. Points de terminaison publics disponibles. |

La documentation de Zinder explique clairement dans quels cas il convient : il est particulièrement adapté lorsque l’accès à la chaîne doit survivre à un processus de portefeuille, desservir plusieurs utilisateurs indépendants ou rester distinct du code d’un portefeuille donné. Pour un portefeuille étroitement intégré, un indexer embarqué peut être plus simple, et un utilisateur qui n’a besoin que des données déjà détenues par le nœud peut utiliser directement le RPC de Zebra.

## Architecture

Zinder est conçu comme un noyau accompagné de plugins. Le noyau lit une seule fois la chaîne depuis un nœud, construit l’index de référence et le maintient à jour à mesure que de nouveaux blocs arrivent, y compris lors des réorganisations. Tout ce qui communique avec un portefeuille, un explorateur ou une autre application est un plugin qui lit dans ce même index : le plugin lightwalletd parle `CompactTxStreamer`, l’API gRPC native `WalletQuery` offre davantage de fonctionnalités et les plugins facultatifs pour explorateur / CipherScan desservent des interfaces supplémentaires. Un nombre quelconque de plugins peut partager le même index.

Zinder répartit le travail entre plusieurs processus distincts, chacun ayant une seule fonction :

| Environnement d’exécution | Rôle |
|:--|:--|
| `zinder-ingest` | Seul processus à écrire dans le stockage de référence de la chaîne (RocksDB). Suit le nœud, gère les réorganisations et maintient l’état du mempool en temps réel |
| `zinder-projector` | Seul processus à écrire dans le stockage du portefeuille. Construit et suit la vue de la chaîne adaptée au portefeuille |
| `zinder-query` | Fournit l’API gRPC native `WalletQuery` |
| `zinder-compat-lightwalletd` | Fournit l’API `CompactTxStreamer` de lightwalletd à partir des mêmes données |

Un plan d’explorateur facultatif (`zinder-explorer` avec `ExplorerQuery`) fournit des résumés de blocs, des détails sur les transactions, des vues du mempool et une fonction de recherche. Un adaptateur facultatif fournit l’API REST et l’API WebSocket de l’explorateur CipherScan. Aucun des deux ne fait partie des images de la version.

Chaque environnement d’exécution expose `/healthz`, `/readyz` et `/metrics`. Les lecteurs ne signalent qu’ils sont prêts qu’une fois leurs copies du stockage de la chaîne et du stockage du portefeuille associées exactement au même état de la chaîne.

Les portefeuilles dans un navigateur peuvent se connecter directement : chaque API gRPC accepte gRPC-Web par défaut et dessert les navigateurs lorsque `cors_origins` est défini. L’indexer continue à répondre aux requêtes portant sur les données stockées même lorsqu’un nœud est hors service et prend en charge le basculement de l’ingestion et de la diffusion entre des nœuds certifiés. Après la construction initiale à partir d’un nœud d’archive, il peut suivre un nœud élagué. Un stockage construit avec la conservation intégrale des blocs continue de fournir l’historique complet.

## Modes de connexion

### Points de terminaison publics de la Foundation

La Zcash Foundation exploite des points de terminaison TLS publics que vous pouvez utiliser sans rien déployer :

| Ce que vous développez | Mainnet | Testnet |
|:--|:--|:--|
| Un portefeuille qui parle lightwalletd | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Une application utilisant l’API native de Zinder | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Si votre portefeuille vous permet de choisir un serveur, saisissez l’URL lightwalletd et utilisez-le comme d’habitude.

* **Les portefeuilles légers existants** conservent leur intégration lightwalletd et se connectent à `zinder-compat-lightwalletd`. La documentation de Zinder distingue la compatibilité du protocole de la prise en charge : un portefeuille donné n’est considéré comme pris en charge qu’après la certification de bout en bout de sa version actuelle. La version 0.10.0 a corrigé le champ de version du protocole `GetLightdInfo` pour permettre la synchronisation de Zingo.
* **Les clients natifs** appellent `zinder-query` pour les lectures associées à un état précis, les blocs compacts, les flux d’événements de la chaîne et du mempool, ainsi que les résultats de diffusion accompagnés de motifs de rejet typés.
* **Les applications Rust** utilisent le crate `zinder-client`, un kit de développement à connexion distante prioritaire qui se connecte à `zinder-query` sans lier la pile de stockage.
* **Les explorateurs et les services d’arrière-plan** combinent les lectures du portefeuille avec le plan `ExplorerQuery` facultatif.

## Exécution

Le guide de démarrage rapide en amont lance un nœud avec la [pile Z3](/zcash-tech/z3-stack), puis Zinder avec Docker Compose depuis le dépôt Zinder :

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Les fichiers d’environnement pour Mainnet et pour un nœud Zakura (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) se trouvent à côté. Depuis la version 0.11.0, le fichier Compose ne présuppose plus l’utilisation de Z3 : le fichier d’environnement doit indiquer le réseau du nœud, le volume contenant son cookie et son adresse RPC.

Ports hôte par défaut (Testnet ajoute 10000) :

| Service | Mainnet | Testnet |
|:--|:--|:--|
| gRPC natif `WalletQuery` | 9102 | 19102 |
| gRPC compatible lightwalletd | 9067 | 19067 |
| Disponibilité : ingestion / projection / requête / compatibilité | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Les deux ports du portefeuille sont liés à l’interface de boucle locale. Vérifiez-les avec :

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Autres modes de déploiement :

* **Images de version** sur `ghcr.io/zcashfoundation/` : les quatre environnements d’exécution, ainsi que `zinder-wallet-serving` (ingestion, projection et requête native dans un conteneur unique pour les hôtes qui peuvent associer un volume à un seul conteneur ; sans adaptateur lightwalletd) et `zinder-canonical-runtime` (ingestion uniquement).
* **Binaires Linux** pour x86-64 (nécessite un processeur x86-64-v3) et AArch64, avec glibc 2.34 ou une version ultérieure. Debian 12 est la base certifiée. Chaque version fournit un SBOM et des informations de provenance SLSA signées.

### Prérequis côté nœud

* Un **nœud d’archive**. Depuis la version 0.11.0, `zinder-ingest` refuse de démarrer avec un nœud élagué. Après la construction initiale, Zinder peut suivre un nœud élagué. Seul un stockage construit avec la conservation intégrale des blocs peut fournir les corps des transactions que le nœud a ensuite élagués.
* Zebra **7.1.0** ou Zakura **1.9.0**. Ce sont les deux versions de nœud certifiées pour les branches de publication.
* Pour l’image `zinder-wallet-serving`, le **point de terminaison gRPC d’indexer du nœud** (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` de Zebra, port 8155 sur Mainnet). Un indexer Zakura dont l’adresse n’est pas celle de l’interface de boucle locale nécessite un TLS mutuel, pris en charge par Zinder depuis la version 0.11.0.
* Le basculement entre nœuds est pris en charge : l’indexer continue à répondre aux requêtes portant sur les données stockées même lorsqu’un nœud est hors service et peut basculer l’ingestion et la diffusion entre des nœuds certifiés.

### Dimensionnement pour Mainnet

D’après le guide d’exploitation pour fournir le portefeuille :

* Au moins **8 Go de mémoire**. Pics mesurés : environ 2,6 Gio pour l’ingestion, environ 2,7 Gio pour la projection pendant la construction et jusqu’à environ 1,4 Gio pour les requêtes.
* Prévoyez environ **130 Go d’espace libre** sur le volume lors de la construction du stockage du portefeuille Mainnet.
* Une construction Mainnet mesurée depuis le bloc de genèse a pris environ **quatre heures** pour le stockage de la chaîne (environ 310 Go en préparation) et **plus de deux heures** pour le stockage du portefeuille. Les délais de construction fournis ne conviennent qu’à Testnet : augmentez-les à au moins 24 h et 12 h pour Mainnet, sinon la construction redémarre et ne se termine jamais. Des benchmarks ultérieurs de la Foundation ont mesuré un index complet prêt à être utilisé en 42 minutes.

## Notes de version à connaître

| Version | Date | Changements pour les opérateurs |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | La fenêtre de réorganisation par défaut passe à 1000 blocs, soit la profondeur à laquelle Zebra 7 et Zakura finalisent les blocs. Cette modification est irréversible : les anciennes versions ne peuvent pas ouvrir les stockages ainsi mis à niveau |
| 0.9.0 | 2026-11-12 | Nouvelles images `zinder-wallet-serving` et `zinder-canonical-runtime` |
| 0.10.0 | 2026-11-13 | **Première version qui décode les blocs NU7.** La version 0.9.0 et les versions antérieures s’arrêtent au premier bloc NU7. Révision 8 du protocole natif : mettez à niveau l’ingestion et les requêtes ensemble, ainsi que les clients natifs |
| 0.11.1 | 2026-11-14 | Zakura 1.8.6 certifié avec Zebra 7.0.0 ; TLS mutuel avec l’indexer du nœud ; les nœuds élagués sont refusés. La version 0.11.0 n’a été publiée qu’en tant que crates : déployez la version 0.11.1 |
| 0.12.0 | 2026-11-14 | Correctifs de disponibilité et d’arrêt ; rejeu de l’explorateur accéléré et mis en pause lorsque l’espace disque diminue |

Les versions ultérieures, publiées autour du lancement de Mainnet le 1 décembre 2026, ont ajouté la vérification de disponibilité des points de terminaison publics, le basculement entre nœuds, la prise en charge des navigateurs et de gRPC-Web, ainsi que les caractéristiques de performance mesurées. Consultez toujours le journal des modifications avant une mise à niveau.

## Erreurs courantes

**Le traiter comme un logiciel de production.** Le projet se décrit comme étant en version alpha. Selon ses propres termes, un déploiement Compose local fonctionnel « ne constitue pas à lui seul une certification pour la production ».

**Le connecter à un nœud élagué.** L’ingestion s’arrête au démarrage. Utilisez un nœud d’archive Zebra ou Zakura pour la construction initiale.

**Exposer directement les ports gRPC.** Les deux ports du portefeuille sont liés à l’interface de boucle locale pour une raison. Configurez TLS, l’authentification, des limites de débit et des quotas dans un proxy que vous contrôlez avant d’ouvrir ces ports à Internet. Privilégiez les points de terminaison publics de la Foundation s’ils répondent à vos besoins.

**Mettre à niveau les environnements d’exécution un par un.** Plusieurs versions modifient la révision du protocole natif ou le format de stockage. Mettez à niveau ensemble les services Zinder et mettez à jour les clients natifs lors du même basculement.

**Supposer qu’un portefeuille est pris en charge parce que son protocole l’est.** L’adaptateur lightwalletd parle le protocole, mais Zinder ne déclare un portefeuille donné comme pris en charge qu’après la certification de bout en bout de sa version actuelle.

## Pages associées

* [Nœuds de portefeuille léger](/zcash-tech/lightwallet-nodes) — rôle d’un serveur pour portefeuille léger et données auxquelles il peut accéder
* [Zaino](/zcash-tech/zaino) — indexer Zingo Labs de Rust
* [Benchmark d’indexer : Zaino contre Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Pile Z3](/zcash-tech/z3-stack) — Zebra + Zallet, la configuration de nœud utilisée dans le guide de démarrage rapide Zinder
* Nœud complet [Zebra et nœud [Zakura](/zcash-tech/zebra-full-node)](/zcash-tech/zakura-node) — les deux nœuds certifiés par Zinder

## Où en savoir plus ?

* Dépôt [Zinder GitHub](https://github.com/ZcashFoundation/zinder)
* Versions [Zinder](https://github.com/ZcashFoundation/zinder/releases) et journal des modifications [](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* Fonctionnement de [Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* Déploiement de [Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) et déploiement sur une VM [](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* Annonce de la Foundation (1 décembre 2026) [](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* Résultats de performance publics [](https://perf.zinder.zfnd.org/)

**Dernière mise à jour :** décembre 2026
