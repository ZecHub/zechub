<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Exécuter des services Zcash sur NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) est un ensemble de paquets Nix et de modules NixOS pour la pile de nœuds Zcash, publié par [Cypherpunk](https://cypherpunk.com/) sous licence MIT. Chaque paquet est construit à partir d’un tag ou d’un commit amont épinglé, et chaque service s’exécute en tant qu’unité systemd isolée. Sur NixOS, un nœud complet avec un indexeur à ses côtés nécessite quelques lignes de configuration plutôt qu’une compilation manuelle, un compte utilisateur et un fichier de service écrit à la main.

## En bref

* Une flake vous fournit `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer et zpay, construits depuis des sources épinglées pour `x86_64-linux`, `aarch64-linux` et `aarch64-darwin`.
* Sur NixOS, `services.zcash.<service>.<name>` déclare une instance : sa propre unité systemd `<service>-<name>`, son propre répertoire d’état `/var/lib/<service>-<name>` et son propre utilisateur. Un nœud Mainnet et un nœud Testnet peuvent fonctionner côte à côte.
* Les unités disposent du même type d’isolation systemd que le guide [Nœud complet Zebra renforcé](/guides/hardened-zebrad), écrit une fois pour chaque service. Le RPC reste sur localhost avec une authentification par cookie, et `openFirewall` n’ouvre que le port pair à pair.
* Un indexeur peut suivre un nœud sur le même hôte : il démarre après que le RPC du nœud répond et lit le cookie du nœud via systemd, afin que les deux conservent des utilisateurs distincts.
* Un cache binaire facultatif permet d’économiser des heures de compilation. L’utiliser implique de faire confiance à l’intégration continue du projet. Sans lui, tout est construit depuis les sources.

## Ce que le projet empaquette

Versions épinglées sur `main` au 18 novembre 2026. Le projet les met à jour à mesure que les versions amont sont publiées (le 17 novembre seulement : Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), vérifiez donc [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) pour les épingles actuelles.

| Paquet | Description | Épinglé | Binaires |
| --- | --- | --- | --- |
| `zakura` | Nœud complet [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Le nœud Zcash Foundation de [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | L’indexeur et serveur de portefeuilles légers de Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | L’indexeur alpha de Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Serveur de portefeuilles légers avec un nœud Zakura intégré | instantané instable (17 novembre 2026) | `ztreamerd` |
| `lightwalletd` | Le serveur client léger Go ([Nœuds Lightwallet](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Un serveur client léger Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | Le portefeuille RPC qui remplace le portefeuille de zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Facilitateur de paiements pour x402 et MPP | instantané instable (21 juillet 2026) | `zpay-runtime`, `zspend-runtime` |

Il n’existe pas de paquet zcashd : zcashd est retiré (voir [Nœuds complets](/zcash-tech/full-nodes)).

## Essayer un binaire sans l’installer

Avec Nix installé (flakes activées), tout paquet s’exécute directement depuis le dépôt :

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Exécuter un nœud sur NixOS

Ajoutez la flake comme entrée et importez son module dans votre flake système :

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Un nœud Zebra Mainnet, avec son RPC sur localhost :

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Cela crée l’unité `zebra-mainnet` avec son état dans `/var/lib/zebra-mainnet`. `settings` est écrit comme propre fichier TOML du nœud, donc chaque option du livre [Zebra](https://zebra.zfnd.org) fonctionne ici. Zakura fonctionne de la même manière sous `services.zcash.zakura.<name>`. Pour un nœud Testnet à côté, ajoutez une seconde instance avec `settings.network.network = "Testnet"` et un port RPC différent.

`sudo systemctl status zebra-mainnet` et `journalctl -u zebra-mainnet -f` indiquent son activité.

## Ajouter un indexeur pour les portefeuilles légers

Un nœud seul ne dessert pas les portefeuilles légers (voir [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes)). Zaino peut suivre le nœud ci-dessus :

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

Lorsque `node` est défini, l’unité Zaino démarre dès que le RPC du nœud répond, redémarre lorsque le nœud redémarre et s’authentifie avec le cookie RPC du nœud, que systemd lui transmet comme identifiant. lightwalletd et lightwalletd-rs disposent de leurs propres modules (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Ils ne se construiront pas sans certificat et clé TLS (`tls.certFile`, `tls.keyFile`). L’option `insecureNoTLS` existe, mais sa documentation avertit que les portefeuilles transmettent leurs motifs de requêtes de clés pour lecture seule via cette connexion ; utilisez-la donc uniquement derrière un proxy inverse terminant TLS sur le même hôte, ou dans un test.

La liste complète des options figure dans [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Options utiles à connaître

* **`services.zcash.binaryCache.enable`** ajoute `cypherpunktech.cachix.org` comme substituteur. Sans lui, Zebra seul peut prendre une demi-heure ou plus à compiler. Le module l’ajoute via `nix.settings` parce que le propre `nixConfig` de la flake est silencieusement ignoré pour les utilisateurs auxquels Nix ne fait pas confiance. Il est désactivé par défaut, donc importer le module n’ajoute jamais à lui seul une racine de confiance.
* **`zakura.<name>.snapshot.enable`** restaure un instantané publié de l’état de la chaîne au lieu de synchroniser depuis la genèse. Un nœud restauré de cette manière fait confiance à l’éditeur de l’instantané pour l’historique qu’il contient ; un nœud qui synchronise depuis le réseau le vérifie. Le téléchargement se trouve à côté de l’état avant d’être décompressé, le disque doit donc avoir suffisamment d’espace pour les deux simultanément.
* **`zakura.<name>.watchdog.enable`** redémarre un nœud qui fonctionne mais a cessé de suivre la chaîne. Il interroge le point de terminaison de santé `/ready` ; `settings.health.listen_addr` doit donc être défini, et il n’agit qu’après que le nœud a été prêt une fois, afin qu’un nœud synchronisant depuis la genèse ne redémarre pas en boucle. `watchdog.stallAfter` (1800 secondes par défaut) définit combien de temps `/ready` doit d’abord échouer.
* **`services.zcash.zallet.acceptBetaRisk`** doit être défini sur `true` avant même que le module Zallet ne se construise. Zallet est un logiciel bêta qui conserve des clés de dépense, et l’amont déconseille de l’utiliser pour des fonds importants.
* **`user`** : par défaut, chaque instance s’exécute comme un `DynamicUser` systemd. Définissez un utilisateur fixe uniquement lorsqu’un autre service doit lire les fichiers de l’instance.
* Si vous désactivez l’authentification par cookie alors que le RPC écoute sur une adresse non loopback, la construction avertit que le RPC n’est pas authentifié et est accessible depuis le réseau.

## Ce que couvre le renforcement

Chaque service partage un bloc de renforcement ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), avec un commentaire expliquant chaque ligne. En bref : le service ne peut écrire que dans son propre répertoire d’état, `/home` et `/root` sont invisibles, il démarre sans aucune capacité et ne peut en acquérir, les paramètres du noyau, les modules et les journaux lui sont interdits, et il ne peut ouvrir que des sockets IPv4 et IPv6. Chaque module est également démarré dans un test de machine virtuelle en intégration continue.

## À quoi vous faites confiance

Le fichier [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) du projet est inhabituellement direct à ce sujet, et mérite d’être lu avant d’exécuter un nœud à partir de celui-ci :

* **Épinglé, non audité.** Chaque paquet épingle un tag ou un commit et le hachage de son arbre source, ainsi que le hachage de ses dépendances vendues, de sorte qu’un tag déplacé ou une archive modifiée fait échouer la construction au lieu de construire autre chose. L’empaquetage ne vérifie pas le code amont.
* **Les tags amont signés sont vérifiés lorsqu’ils existent.** Aujourd’hui, il s’agit de Zinder et lightwalletd-rs ; les autres projets amont signent des binaires ou rien, donc pour eux l’épinglage prouve que la source n’a pas changé après son épinglage, et non qu’elle provient du responsable du projet.
* **Les dépendances connues comme vulnérables sont répertoriées, non corrigées.** Des exécutions quotidiennes de `cargo-audit` et `govulncheck` signalent les avis dans le propre fichier de verrouillage de chaque projet amont. Celles acceptées, avec leurs raisons et dates de vérification, figurent dans [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Les suites de tests amont ne s’exécutent pas** (elles nécessitent des pairs actifs et l’état de la chaîne). Chaque binaire est exécuté une fois et chaque module est démarré dans une machine virtuelle.
* **Le cache binaire sert ce que l’intégration continue a construit.** Seule l’intégration continue lors des envois vers `main` peut y écrire ; les pull requests et les forks ne le peuvent pas. Un binaire mis en cache n’a pas nécessairement passé son test de fumée. Pour en vérifier un sans faire confiance au cache, reconstruisez-le localement (`nix build --rebuild`) et comparez.
* **Où signaler les problèmes.** Un problème d’empaquetage doit être signalé via un avis de sécurité sur le dépôt zcash.nix. Une vulnérabilité dans Zebra, Zallet, Zaino ou un autre projet empaqueté doit être signalée en amont, et non à zcash.nix.

## Erreurs courantes

* **S’attendre à ce que `nixConfig` active le cache.** Pour un utilisateur Nix non approuvé, `--accept-flake-config` est silencieusement ignoré, et le premier signe est une compilation très longue. Utilisez plutôt `services.zcash.binaryCache.enable` (ou votre propre `nix.settings`).
* **Exécuter uniquement un nœud et s’attendre à ce que les portefeuilles légers se connectent.** Ajoutez Zaino, l’adaptateur lightwalletd de Zinder, ou lightwalletd à ses côtés.
* **Exposer le RPC pour résoudre un problème de connexion.** Conservez le RPC sur `127.0.0.1` et exécutez les indexeurs sur le même hôte avec `node` défini. `openFirewall` n’ouvre délibérément jamais le port RPC.
* **Activer le watchdog sans adresse de santé.** Le module s’arrête avec une erreur tant que `settings.health.listen_addr` n’est pas défini.
* **Traiter une version épinglée comme une recommandation.** Zinder est alpha, Zallet est bêta et Ztreamer est un instantané non publié. L’épinglage les rend reproductibles, pas stables.

## Pages connexes

* [Nœuds complets](/zcash-tech/full-nodes) - ce que fait un nœud complet et quelles implémentations existent
* [Nœud complet Zebra renforcé](/guides/hardened-zebrad) - le même type d’isolation systemd, configuré manuellement sur Ubuntu
* [Nœud Zakura](/zcash-tech/zakura-node) - la seconde implémentation de nœud, dérivée de Zebra
* [Zaino](/zcash-tech/zaino) et [Zinder](/zcash-tech/zinder) - les indexeurs que zcash.nix peut exécuter à côté d’un nœud
* [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) - les serveurs interrogés par les portefeuilles légers
* [Guide de migration : zcashd vers zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - abandonner le zcashd retiré

## Où puis-je en apprendre davantage ?

* [zcash.nix sur GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING et SECURITY
* [Toutes les options NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Manuel NixOS : flakes et modules](https://nixos.org/manual/nixos/stable/)
