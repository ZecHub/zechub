<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zallet

Zallet est un portefeuille Zcash à nœud complet, écrit en Rust. Il remplace le portefeuille auparavant intégré à `zcashd`. Après l’arrêt de `zcashd` à la fin de son support, le 18 juillet 2026, à la hauteur de bloc 3417100, les fonctions de consensus et de portefeuille ont été séparées : **Zebra** ou **Zakura** valident la chaîne, et **Zallet** détient les clés, analyse les notes et expose le JSON-RPC du portefeuille.

Zallet est actuellement en **bêta**. Il n’a pas fait l’objet d’un examen complet. Des changements incompatibles peuvent nécessiter la suppression et la recréation du portefeuille. Ne l’utilisez pas comme solution de conservation en production pour des montants importants de ZEC sans avoir lu les avertissements de sécurité dans [Le livre Zallet](https://zcash.github.io/zallet/).

---

## En bref

- Zallet est un **portefeuille RPC à nœud complet**, pas un portefeuille mobile à client léger ni un nœud de consensus.
- Il remplace la partie portefeuille de `zcashd`. La partie nœud est [Zebra](/zcash-tech/zebra-full-node) ou [Zakura](/zcash-tech/zakura-node).
- Écrit en **Rust**, sous double licence MIT / Apache-2.0, maintenu dans [zcash/zallet](https://github.com/zcash/zallet).
- Dernière version publiée : **v0.1.0-beta.4** (2 novembre 2026). Elle suit [NU7](NU7.md) et nécessite `zebrad` **7.0.0 ou une version ultérieure**.
- Il lit les données de la chaîne par l’intermédiaire d’un seul backend, **zebra** : `ReadStateService` dans le répertoire d’état d’un `zebrad` sur le même hôte, ainsi que le JSON-RPC de Zebra. Le backend Zaino a été supprimé dans la version v0.1.0-beta.4.
- Il expose un sous-ensemble **compatible avec zcashd du JSON-RPC**. Certaines méthodes ont changé ; d’autres ont été omises volontairement.
- Les clés sont toujours chiffrées avec **age**. L’historique des transactions, les adresses et les clés pour lecture seule sont stockés en clair dans `wallet.db`.
- L’archive signée contient deux binaires : `zallet` (lanceur) et `zallet-zebra`. **Linux uniquement** pour synchroniser un portefeuille : aucun backend de chaîne ne fonctionne encore sous macOS ou Windows.
- `zallet backup` (nouveau dans la bêta 4) prend un instantané cohérent d’un portefeuille en cours d’exécution ou arrêté.
- Documentation officielle : [Le livre Zallet](https://zcash.github.io/zallet/).

---

## Pourquoi Zallet existe

`zcashd` regroupait dans un même processus un nœud de consensus dérivé de Bitcoin Core et un portefeuille. Cette architecture a disparu.

| Rôle | Ancienne pile | Pile actuelle |
|------|------|---------------|
| Consensus / P2P | `zcashd` | Zebra (`zebrad`) ou Zakura |
| Portefeuille / clés / soldes | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indexeur de client léger | `lightwalletd` | Zaino ou `lightwalletd` |

La séparation du portefeuille et du nœud signifie que :

- Vous pouvez remplacer le logiciel du nœud (Zebra par Zakura) sans déplacer les clés.
- L’analyse du portefeuille et l’autorité de dépense résident dans un processus pouvant être verrouillé séparément.
- La sémantique du RPC peut évoluer vers ZIP, les comptes 32, les adresses unifiées et les PCZT, au lieu de rester figée sur les particularités de `zcashd`.

Zallet est le portefeuille destiné aux opérateurs qui utilisaient auparavant `zcashd` comme portefeuille connecté, backend d’exchange, faucet ou portefeuille de versement des récompenses de minage.

---

## État

Zallet est en **bêta**. Zallet v0.1.0-beta.2 (28 juillet 2026) est répertorié comme compatible avec Ironwood dans le suivi des portefeuilles du [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ni ce suivi ni le livre Zallet ne mentionnent NU7.

En pratique, cela signifie que :

- Des changements incompatibles peuvent survenir dans n’importe quelle version bêta. Vous devrez peut-être supprimer le répertoire de données et recommencer.
- Toutes les méthodes RPC de portefeuille de `zcashd` n’ont pas été portées.
- La sémantique de certaines méthodes portées diffère de celle de `zcashd`. Les intégrations doivent consulter la [page sur la sémantique modifiée](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Les crates sont en développement et n’ont pas fait l’objet d’un examen complet.
- Zallet n’est **pas** une bibliothèque Rust. Aucune garantie ne s’applique si vous en dépendez comme telle.

Envoyez vos commentaires dans les [GitHub issues](https://github.com/zcash/zallet/issues/new) ou sur le canal `#wallet-dev` de [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Une phase stable ultérieure est prévue lorsque l’ensemble des méthodes RPC visées sera disponible. Les appelants devront alors migrer vers les méthodes de Zallet, y compris les différences sémantiques documentées.

---

## Architecture

Zallet est réparti entre plusieurs espaces de travail Cargo afin que chaque backend de chaîne puisse suivre son propre graphe de dépendances. Depuis la version v0.1.0-beta.4, seul le backend zebra est fourni.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Les deux binaires ouvrent le même `wallet.db`. Jusqu’à la version v0.1.0-beta.3, il existait également un backend `zallet-zaino`. Si votre `zallet.toml` indique `backend = "zaino"`, remplacez cette valeur par `backend = "zebra"`. La base de données du portefeuille ne nécessite aucune migration, et vous pouvez supprimer l’ancien dossier `zaino` du répertoire de données.

Le backend zebra lit directement la base de données d’état de `zebrad`. Il nécessite donc un `zebrad` compilé avec la fonctionnalité `indexer` et son répertoire d’état **sur le même hôte**. Une configuration où un Zallet dans un conteneur communique sur le réseau avec un `zebrad` dans un autre conteneur n’est pas prise en charge tant qu’un backend exclusivement réseau n’est pas disponible ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Déploiement type :

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet est un **portefeuille à nœud complet** : il nécessite un nœud validant local. Ce n’est pas un client léger. Pour les portefeuilles légers et les serveurs de blocs compacts, consultez [Zaino](/zcash-tech/zaino) et [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes).

La pile compose [Z3](https://github.com/ZcashFoundation/z3) de Zcash Foundation exécute Zebra et Zallet ensemble, avec Zaino en option pour les clients légers externes. Ses images épinglées sont antérieures à NU7 et à la bêta 4 de Zallet : consultez [Pile Z3](Z3_Stack.md) avant de l’utiliser.

---

## Comptes, adresses et clés

Zallet repose sur les comptes 32 de ZIP, et non sur l’unique compte implicite de `zcashd`.

- Un portefeuille peut contenir **plusieurs mnémoniques BIP 39**. Chaque mnémonique est une racine de dépense indépendante, identifiée par une **empreinte d’amorce** (`zip32seedfp1…`).
- Les **comptes** sont dérivés d’une amorce à l’aide d’un indice de compte 32 ZIP. Au sein d’une même instance de Zallet, ils ont également un **UUID** local. L’identité portable d’un compte est `(seedfp, account index)`.
- Les adresses sont des **adresses unifiées ZIP 316**, générées avec `z_getaddressforaccount`. Un compte peut avoir de nombreuses adresses diversifiées ; les récepteurs protégés ne sont pas corrélables on-chain.
- Les clés de dépense importées (`z_importkey`) et les adresses en consultation seule (`z_importaddress`) deviennent des comptes UUID qui ne sont couverts par aucune mnémonique.
- Les clés pour lecture seule peuvent être exportées et importées (`z_exportviewingkey`, `z_importviewingkey`), y compris les clés pour lecture seule complètes unifiées et les clés pour lecture seule entrantes.

`getnewaddress` n’est pas implémenté. Utilisez `z_getnewaccount` et `z_getaddressforaccount`.

Si `keystore.require_backup` est activé (la forme migrée de `zcashd`, `walletrequirebackup`), Zallet refuse de dériver de nouvelles autorisations de dépense à partir d’une phrase mnémotechnique dont la sauvegarde n’a pas été confirmée.

---

## Chiffrement et sauvegardes

Les clés sont **toujours** chiffrées. Il n’existe pas de mode non chiffré, ni de RPC `encryptwallet` — cette méthode `zcashd` n’a jamais été entièrement prise en charge.

- La configuration crée une identité **age**, dont le chemin par défaut est `{datadir}/encryption-identity.txt`.
- Les mnémoniques et les clés de dépense importées sont stockées sous forme de textes chiffrés age dans `wallet.db`.
- Le reste de la base de données n’est **pas** chiffré. L’historique, les adresses et les clés pour lecture seule sont lisibles par quiconque obtient le fichier.
- L’identité peut être protégée par une phrase secrète (`generate-encryption-identity -p`). Déverrouillez-la avec le RPC `walletpassphrase` ; verrouillez-la avec `walletlock`.
- Si vous perdez le fichier d’identité ou sa phrase secrète, les clés de dépense sont irrécupérables. Sauvegardez l’identité, chaque mnémonique et, séparément et sous forme chiffrée, toute copie de `wallet.db` que vous conservez.

Copier `wallet.db` manuellement pendant que Zallet est en cours d’exécution ne constitue pas une sauvegarde fiable : SQLite peut être endommagé. Depuis la version v0.1.0-beta.4, utilisez la commande [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) :

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Cette commande écrit un instantané cohérent au niveau des transactions et vérifié pour son intégrité d’un portefeuille en cours d’exécution ou arrêté. Si vous indiquez un répertoire, elle nomme le fichier `zallet-wallet-backup-<UTC time>.db` et n’écrase jamais un fichier existant. Si des écritures constantes du portefeuille (par exemple pendant la synchronisation initiale) relancent la copie, la commande abandonne avec un message d’erreur après dix minutes : réessayez plus tard ou arrêtez d’abord le portefeuille. La sauvegarde **n’inclut pas** le fichier d’identité age. Sauvegardez-le une fois et conservez-le séparément des sauvegardes de la base de données, car toute personne qui détient les deux peut déchiffrer les clés.

---

## JSON-RPC

Zallet implémente un sous-ensemble des RPC de portefeuille de `zcashd` sur HTTP avec authentification Basic. Limitez l’écoute à l’interface de boucle locale. Pour une utilisation à distance, passez par un tunnel chiffré. `rpc.allow_insecure_remote_bind` existe et n’est pas sûr.

Principales différences par rapport à `zcashd` :

- Les champs de solde de `getwalletinfo` sont vides. Utilisez `z_getbalances`, `z_getbalanceforaccount` et `z_gettotalbalance`.
- Les frais suivent **ZIP 317**. Il n’existe pas de `settxfee`.
- La construction des dépenses évolue vers les **PCZT** (transactions Zcash partiellement créées, ZIP 374). Les RPC PCZT ont été ajoutés dans la série bêta.
- Un **verrou de synchronisation** global bloque les RPC de solde et de dépense pendant le rattrapage du portefeuille ou sa récupération après une réorganisation (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Parmi les méthodes volontairement omises figurent `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` et `encryptwallet`. Les méthodes de remplacement sont indiquées dans le livre [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Prérequis et problèmes connus

D’après la page du livre [Zebra sur Zallet](https://zebra.zfnd.org/user/zallet.html) :

- **Faites correspondre les versions.** Zallet 0.1.0-beta.3 lit le format de base de données 28, écrit par Zebra 6.x. Zebra 7.0.0 écrit le format 29. Le backend `zebra` de la bêta 3 ne peut donc pas lire son état (le guide de mise à niveau de Zebra indique que le backend `zaino` n’est pas concerné). NU7 nécessite Zebra 7.0.0 ou une version ultérieure. Avant de mettre à niveau l’un ou l’autre, consultez les notes de version de Zallet pour connaître la version de Zebra prise en charge.
- **Même machine.** Zallet lit directement le répertoire de cache de zebrad ; il doit donc s’exécuter sur la même machine que zebrad. Un backend distant n’est qu’une proposition ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Compilation de l’indexeur.** zebrad doit être compilé avec la fonctionnalité `indexer`. Les binaires de version et les images Docker publiées ne l’incluent pas. Sans cette fonctionnalité, Zallet démarre, mais lit un index de transactions de dépense vide.
- **Gardez l’indexeur privé.** Le service gRPC de l’indexeur ne comporte aucune authentification. Limitez-le à l’interface de boucle locale (le livre utilise 127.0.0.1:8230 et le JSON-RPC, 127.0.0.1:8232).
- **Backends.** D’après le livre, à partir de la version suivant la bêta 3, Zebra est l’unique backend de chaîne de Zallet. Le backend Zaino décrit ci-dessous concerne la bêta 3 et les versions antérieures.

---

## Premiers pas

Les méthodes d’installation officielles (paquets Debian, Docker, binaires de version) sont décrites dans le [guide d’installation](https://zcash.github.io/zallet/guide/installation/index.html). Les archives de version sont nommées `zallet-v<version>-linux-<amd64|arm64>.tar.gz` et contiennent `zallet` et `zallet-zebra`. Les images Docker sont publiées sous le nom `zodlinc/zallet`.

Flux minimal pour créer un portefeuille :

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Indiquez à `[indexer]` l’adresse du point de terminaison JSON-RPC local de `zebrad` avec `validator_address`. Ce paramètre est obligatoire et n’utilise pas localhost par défaut. Le backend zebra nécessite également `[indexer.read_state_service]` et un `zebrad` 7.0.0 ou une version ultérieure, compilé avec la fonctionnalité `indexer` et dont le répertoire d’état se trouve sur le même hôte, afin que Zallet puisse lire directement l’état de la chaîne. `indexer.db_path` ne configurait que le backend Zaino supprimé ; ce paramètre est désormais ignoré avec un avertissement.

Vous pouvez créer des images reproductibles avec [StageX](https://codeberg.org/stagex/stagex/) (Docker 25 ou version ultérieure, magasin d’images containerd, GNU Make).

---

## Migrer depuis zcashd

Conservez le répertoire de données `zcashd` jusqu’à ce que vous ayez vérifié les soldes et testé une restauration.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` n’est disponible que dans les compilations avec la fonctionnalité `zcashd-import`. Pour lire `wallet.dat`, il faut `db_dump` de **Berkeley DB 6.2**, la version utilisée par `zcashd`.

Notes opératoires détaillées : [Guide de migration : de zcashd à Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Liens entre Zallet et les autres logiciels

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Description | Portefeuille RPC à nœud complet | Serveur de portefeuille axé sur les adresses protégées | Portefeuilles destinés aux utilisateurs | Nœud de consensus | Remplacement de l’indexeur / lightwalletd |
| Remplace | Portefeuille `zcashd` | Ne remplace pas directement un clone de `zcashd` | Applications mobiles / de bureau | Nœud `zcashd` | `lightwalletd` |
| Nécessite un nœud local | Oui | Oui (Zebra par défaut) | Non (client léger) | C’est le nœud | Oui |
| Compatibilité RPC de zcashd | Conçu comme voie de compatibilité | Petit sous-ensemble choisi uniquement | Sans objet | Compatibilité partielle / mode Zakura | API différente |
| Modèle de conservation | L’opérateur détient les clés dans `wallet.db` | Serveur récupérable à partir de l’amorce | Clés sur l’appareil de l’utilisateur | Aucun portefeuille | Aucune clé |

Zallet et **zecd** peuvent tous deux se placer devant Zebra. Choisissez Zallet si vous avez besoin de l’interface de portefeuille `z_*` et d’une voie de migration depuis `wallet.dat`. Choisissez zecd si vous souhaitez un serveur axé sur les adresses protégées, qui n’est explicitement pas un clone de `zcashd`.

Un produit grand public distinct, qui reprend le même nom, est disponible sur [zallet.io](https://www.zallet.io/). Cette application n’est pas ce projet.

---

## Pages associées

- [Nœuds complets](/zcash-tech/full-nodes) — Zebra, Zakura et le nœud `zcashd` retiré
- [Zebra nœud complet](/zcash-tech/zebra-full-node) — backend par défaut lu par le nœud Zallet
- [Zakura nœud](/zcash-tech/zakura-node) — autre nœud validant
- [Zaino](/zcash-tech/zaino) — indexeur et serveur de clients légers (n’est plus un backend Zallet depuis la bêta 4)
- [Pile Z3](Z3_Stack.md) — pile compose Zebra et Zallet
- [zecd](/zcash-tech/zecd) — autre architecture de serveur de portefeuille sur librustzcash
- [ZcashSynchronisation des portefeuilles](/zcash-tech/zcash-wallet-syncing) — comment les portefeuilles protégés analysent la chaîne
- [Clés pour lecture seule](/zcash-tech/viewing-keys)

## Ressources

- [Le livre Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet sur GitHub](https://github.com/zcash/zallet)
- [Versions](https://github.com/zcash/zallet/releases) · [notes de version de v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [sémantique modifiée de JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub guide de migration](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub guide pour Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node) Raspberry
- [Z3 (Zebra + pile composeZallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
