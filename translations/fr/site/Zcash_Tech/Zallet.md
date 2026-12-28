<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet est un portefeuille Zcash à nœud complet, écrit en Rust. Il remplace le portefeuille qui était auparavant intégré à `zcashd`. Après que `zcashd` a atteint sa fin de support le 18 juillet 2026, au bloc 3417100, les fonctions de consensus et de portefeuille ont été séparées : **Zebra** ou **Zakura** valident la chaîne, et **Zallet** détient les clés, analyse les notes et expose l’interface JSON-RPC du portefeuille.

Zallet est actuellement en **bêta**. Il n’a pas été entièrement audité. Des changements incompatibles peuvent nécessiter la suppression et la recréation du portefeuille. Ne l’utilisez pas comme solution de conservation de fonds en production pour des montants importants de ZEC sans avoir lu les avertissements de sécurité du [The Zallet Book](https://zcash.github.io/zallet/).

---

## En bref

- Zallet est un **portefeuille RPC à nœud complet**, ni un portefeuille mobile à client léger ni un nœud de consensus.
- Il remplace la partie portefeuille de `zcashd`. La partie nœud est [Zebra](/zcash-tech/zebra-full-node) ou [Zakura](/zcash-tech/zakura-node).
- Écrit en **Rust**, sous double licence MIT / Apache-2.0, maintenu dans [zcash/zallet](https://github.com/zcash/zallet).
- Dernière version publiée : **v0.1.0-beta.4** (2 novembre 2026). Elle suit [NU7](NU7.md) et nécessite `zebrad` **7.0.0 ou une version ultérieure**.
- Lit les données de la chaîne par un seul backend, **zebra** : `ReadStateService` directement dans le répertoire d’état d’un `zebrad` exécuté sur la même machine, ainsi que le JSON-RPC de Zebra. Le backend Zaino a été supprimé dans la version v0.1.0-beta.4.
- Expose un sous-ensemble **JSON-RPC compatible avec zcashd**. Certaines méthodes ont changé ; d’autres ont été omises délibérément.
- Les clés sont toujours chiffrées avec **age**. L’historique des transactions, les adresses et les clés pour lecture seule sont stockés en clair dans `wallet.db`.
- Fournit deux binaires dans une seule archive signée : `zallet` (lanceur) et `zallet-zebra`. **Linux uniquement** pour synchroniser un portefeuille : aucun backend de chaîne ne fonctionne encore sur macOS ou Windows.
- `zallet backup` (nouveau dans la version bêta 4) crée un instantané cohérent d’un portefeuille en cours d’exécution ou arrêté.
- Documentation officielle : [The Zallet Book](https://zcash.github.io/zallet/).

---

## Pourquoi Zallet existe

`zcashd` regroupait un nœud de consensus dérivé de Bitcoin Core et un portefeuille dans un seul processus. Cette architecture a disparu.

| Rôle | Ancienne pile | Pile actuelle |
|------|-----------|---------------|
| Consensus / P2P | `zcashd` | Zebra (`zebrad`) ou Zakura |
| Portefeuille / clés / soldes | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indexeur de client léger | `lightwalletd` | Zaino ou `lightwalletd` |

Séparer le portefeuille du nœud signifie que :

- Le logiciel de nœud peut être remplacé (Zebra ou Zakura) sans déplacer les clés.
- L’analyse du portefeuille et l’autorité de dépense résident dans un processus qui peut être sécurisé séparément.
- La sémantique RPC peut évoluer vers les comptes ZIP 32, les adresses unifiées et les PCZT, au lieu de rester figée sur les particularités de `zcashd`.

Zallet est le portefeuille destiné aux opérateurs qui utilisaient auparavant `zcashd` comme portefeuille connecté, backend d’exchange, faucet ou portefeuille de versement des récompenses de minage.

---

## État

Zallet est en **bêta**.

Concrètement :

- Des changements incompatibles peuvent être apportés dans n’importe quelle version bêta. Vous devrez peut-être supprimer le répertoire de données et recommencer.
- Toutes les méthodes RPC de portefeuille de `zcashd` n’ont pas été portées.
- La sémantique de certaines méthodes portées diffère de celle de `zcashd`. Les intégrations doivent consulter la [page sur la sémantique modifiée](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Les crates sont en cours de développement et n’ont pas été entièrement auditées.
- Zallet n’est **pas** une bibliothèque Rust. Aucune garantie n’est offerte si vous en dépendez comme telle.

Vous pouvez envoyer vos commentaires dans les [GitHub issues](https://github.com/zcash/zallet/issues/new) ou sur le canal `#wallet-dev` du [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Une phase stable ultérieure est prévue lorsque l’interface RPC souhaitée sera disponible. Les appelants devront alors migrer vers les méthodes de Zallet, y compris les différences sémantiques documentées.

---

## Architecture

Zallet est réparti entre plusieurs espaces de travail Cargo afin que chaque backend de chaîne puisse suivre son propre graphe de dépendances. Depuis la version v0.1.0-beta.4, seul le backend zebra est fourni.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Les deux binaires ouvrent le même `wallet.db`. Jusqu’à la version v0.1.0-beta.3, un backend `zallet-zaino` était également disponible. Si votre `zallet.toml` indique `backend = "zaino"`, remplacez cette valeur par `backend = "zebra"`. La base de données du portefeuille n’a pas besoin d’être migrée, et l’ancien dossier `zaino` du répertoire de données peut être supprimé.

Le backend zebra lit directement la base de données d’état de `zebrad`. Il nécessite donc un `zebrad` compilé avec la fonctionnalité `indexer`, et son répertoire d’état doit se trouver **sur la même machine**. Une configuration où un Zallet dans un conteneur communique sur le réseau avec un `zebrad` dans un autre conteneur n’est pas prise en charge tant qu’un backend utilisant uniquement le réseau n’est pas disponible ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet est un **portefeuille à nœud complet** : il nécessite un nœud local qui valide les transactions. Ce n’est pas un client léger. Pour les portefeuilles légers et les serveurs de blocs compacts, consultez [Zaino](/zcash-tech/zaino) et [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes).

La pile compose Zcash Foundation [Z3](https://github.com/ZcashFoundation/z3) exécute Zebra + Zallet ensemble, avec Zaino en option et autonome pour les clients légers externes. Ses images épinglées sont antérieures à NU7 et à la version bêta 4 de Zallet : consultez [Pile Z3](Z3_Stack.md) avant de l’utiliser.

---

## Comptes, adresses et clés

Zallet repose sur des comptes ZIP 32, et non sur l’unique compte implicite de `zcashd`.

- Un portefeuille peut contenir **plusieurs phrases mnémoniques BIP 39**. Chaque phrase est une racine de dépense indépendante, identifiée par une **empreinte de graine** (`zip32seedfp1…`).
- Les **comptes** sont dérivés d’une graine à l’aide d’un index de compte ZIP 32. Dans une même instance de Zallet, ils possèdent également un **UUID** local. L’identité portable d’un compte est `(seedfp, account index)`.
- Les adresses sont des **adresses unifiées ZIP 316**, générées avec `z_getaddressforaccount`. Un compte peut avoir de nombreuses adresses diversifiées ; les récepteurs protégés ne sont pas liés entre eux on-chain.
- Les clés de dépense importées (`z_importkey`) et les adresses en lecture seule (`z_importaddress`) deviennent des comptes UUID qui ne sont associés à aucune phrase mnémonique.
- Les clés pour lecture seule peuvent être exportées et importées (`z_exportviewingkey`, `z_importviewingkey`), y compris les clés complètes pour lecture seule unifiées et les clés entrantes pour lecture seule.

`getnewaddress` n’est pas implémenté. Utilisez `z_getnewaccount` et `z_getaddressforaccount`.

Si `keystore.require_backup` est activé (la forme migrée de `zcashd` de `walletrequirebackup`), Zallet refuse de dériver une nouvelle autorité de dépense à partir d’une phrase mnémonique dont la sauvegarde n’a pas été confirmée.

---

## Chiffrement et sauvegardes

Les clés sont **toujours** chiffrées. Il n’existe aucun mode non chiffré ni aucune RPC `encryptwallet` — cette méthode `zcashd` n’a jamais été entièrement prise en charge.

- La configuration crée une identité **age**, dont le chemin par défaut est `{datadir}/encryption-identity.txt`.
- Les phrases mnémoniques et les clés de dépense importées sont stockées sous forme de textes chiffrés age dans `wallet.db`.
- Le reste de la base de données n’est **pas** chiffré. L’historique, les adresses et les clés pour lecture seule sont lisibles si quelqu’un obtient le fichier.
- L’identité peut être protégée par une phrase de passe (`generate-encryption-identity -p`). Déverrouillez-la avec la RPC `walletpassphrase` ; verrouillez-la avec `walletlock`.
- Si vous perdez le fichier d’identité ou sa phrase de passe, les clés de dépense sont irrécupérables. Sauvegardez l’identité, chaque phrase mnémonique et, séparément et sous forme chiffrée, toute copie de `wallet.db` que vous conservez.

Copier `wallet.db` manuellement pendant que Zallet est en cours d’exécution n’est pas une sauvegarde fiable : SQLite peut être endommagé. Depuis la version v0.1.0-beta.4, utilisez la commande [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) :

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Cette commande écrit un instantané cohérent avec les transactions et dont l’intégrité est vérifiée, que le portefeuille soit en cours d’exécution ou arrêté. Si vous indiquez un répertoire, elle nomme le fichier `zallet-wallet-backup-<UTC time>.db` et ne remplace jamais un fichier existant. Elle échoue clairement au bout de dix minutes si des écritures constantes dans le portefeuille (par exemple, pendant la synchronisation initiale) relancent sans cesse la copie : réessayez plus tard ou arrêtez d’abord le portefeuille. La sauvegarde **n’inclut pas** le fichier d’identité age. Sauvegardez ce fichier une fois et conservez-le séparément des sauvegardes de la base de données, car quiconque détient les deux peut déchiffrer les clés.

---

## JSON-RPC

Zallet implémente un sous-ensemble des RPC de portefeuille de `zcashd` via HTTP avec une authentification Basic. Écoutez sur l’interface de bouclage. Pour un usage à distance, passez par un tunnel chiffré. `rpc.allow_insecure_remote_bind` existe et n’est pas sûr.

Différences notables par rapport à `zcashd` :

- Les champs de solde de `getwalletinfo` sont vides. Utilisez `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Les frais suivent **ZIP 317**. Il n’y a pas de `settxfee`.
- La construction des dépenses passe progressivement aux **PCZT** (Partially Created Zcash Transactions, ZIP 374). Les RPC PCZT ont été intégrées à la série bêta.
- Un **verrou de synchronisation** global bloque les RPC de solde et de dépense pendant le rattrapage du portefeuille ou sa récupération après une réorganisation (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Les méthodes volontairement omises comprennent `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` et `encryptwallet`. Les méthodes de remplacement sont répertoriées dans le [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Prérequis et problèmes connus

D’après la page du livre [Zebra consacrée à Zallet](https://zebra.zfnd.org/user/zallet.html) :

- **Faites correspondre les versions.** Zallet 0.1.0-beta.4 suit NU7 et son backend `zebra` nécessite zebrad 7.0.0 ou une version ultérieure ([notes de version](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Les versions bêta antérieures (0.1.0-beta.3) lisent le format de base de données 28, écrit par Zebra 6.x, et ne peuvent pas lire l’état au format 29 écrit par Zebra 7.0.0.
- **Même machine.** Zallet lit directement le répertoire cache de zebrad ; il doit donc fonctionner sur la même machine que zebrad. Un backend distant n’est qu’une proposition ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Compilation de l’indexeur.** zebrad doit être compilé avec la fonctionnalité `indexer`. Les binaires publiés et les images Docker disponibles ne l’incluent pas. Sans elle, Zallet démarre, mais lit un index vide des transactions de dépense.
- **Gardez l’indexeur privé.** Le service gRPC de l’indexeur n’a pas d’authentification. Écoutez sur l’interface de bouclage (le livre utilise 127.0.0.1:8230, avec le JSON-RPC sur 127.0.0.1:8232).
- **Backends.** Depuis la version 0.1.0-beta.4, Zebra est le seul backend de chaîne de Zallet. Le backend Zaino a été supprimé.

---

## Premiers pas

Les méthodes d’installation officielles (paquets Debian, Docker, binaires des versions) sont présentées dans le [guide d’installation](https://zcash.github.io/zallet/guide/installation/index.html). Les archives des versions portent le nom `zallet-v<version>-linux-<amd64|arm64>.tar.gz` et contiennent `zallet` et `zallet-zebra`. Les images Docker sont publiées sous le nom `zodlinc/zallet`.

Procédure minimale pour créer un portefeuille :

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

Pointez `[indexer]` vers le point de terminaison JSON-RPC local de `zebrad` à l’aide de `validator_address`. Ce paramètre est obligatoire et ne pointe pas par défaut vers localhost. Le backend zebra nécessite également `[indexer.read_state_service]` et un `zebrad` 7.0.0 ou ultérieur, compilé avec la fonctionnalité `indexer` et dont le répertoire d’état se trouve sur la même machine, afin que Zallet puisse lire directement l’état de la chaîne. `indexer.db_path` ne configurait que le backend Zaino supprimé : ce paramètre est désormais ignoré avec un avertissement.

Des images reproductibles peuvent être créées avec [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, magasin d’images containerd, GNU Make).

---

## Migration depuis zcashd

Conservez l’ancien répertoire de données de `zcashd` jusqu’à ce que vous ayez vérifié les soldes et testé une restauration.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` n’est disponible que dans les compilations avec la fonctionnalité `zcashd-import`. La lecture de `wallet.dat` nécessite `db_dump` de **Berkeley DB 6.2**, la version utilisée par `zcashd`.

Instructions détaillées pour les opérateurs : [Guide de migration : zcashd vers Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Comment Zallet se situe par rapport aux autres logiciels

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| De quoi s’agit-il ? | Portefeuille RPC à nœud complet | Serveur de portefeuille axé sur les adresses protégées | Portefeuilles destinés aux utilisateurs | Nœud de consensus | Indexeur / remplacement de lightwalletd |
| Remplace | Portefeuille de `zcashd` | Pas un clone prêt à remplacer `zcashd` | Applications mobiles/de bureau | Nœud `zcashd` | `lightwalletd` |
| Nécessite un nœud local | Oui | Oui (Zebra par défaut) | Non (client léger) | C’est le nœud | Oui |
| Compatibilité RPC zcashd | Conçu comme voie de compatibilité | Petit sous-ensemble choisi uniquement | Sans objet | Compatibilité partielle / en mode de compatibilité Zakura | API différente |
| Modèle de conservation | L’opérateur détient les clés dans `wallet.db` | Serveur récupérable à partir de la graine | Clés sur l’appareil de l’utilisateur | Aucun portefeuille | Aucune clé |

Zallet et **zecd** peuvent tous deux se placer devant Zebra. Choisissez Zallet si vous avez besoin de l’interface de portefeuille `z_*` et d’une voie de migration depuis `wallet.dat`. Choisissez zecd si vous souhaitez un serveur axé sur les adresses protégées qui n’est explicitement pas un clone de `zcashd`.

---

## Pages associées

- [Nœuds complets](/zcash-tech/full-nodes) — Zebra, Zakura et l’ancien nœud `zcashd`
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) — backend par défaut lu par le nœud de Zallet
- [Zakura Nœud](/zcash-tech/zakura-node) — autre nœud de validation
- [Zaino](/zcash-tech/zaino) — indexeur et serveur de client léger (n’est plus un backend Zallet depuis la version bêta 4)
- [Pile Z3](Z3_Stack.md) — pile compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — autre conception de serveur de portefeuille sur librustzcash
- [ZcashSynchronisation des portefeuilles](/zcash-tech/zcash-wallet-syncing) — comment les portefeuilles protégés analysent la chaîne
- [Clés pour lecture seule](/zcash-tech/viewing-keys)

## Ressources

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet sur GitHub](https://github.com/zcash/zallet)
- [Versions](https://github.com/zcash/zallet/releases) · [journal des modifications de v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Sémantique JSON-RPC modifiée](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub guide de migration](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Guide pour Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (pile compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
