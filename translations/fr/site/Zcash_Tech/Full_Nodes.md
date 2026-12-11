<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Nœuds complets

Un nœud complet conserve une copie intégrale de la blockchain Zcash et vérifie chaque nouveau bloc et chaque transaction selon les règles de consensus. En exécutant le vôtre, vous vérifiez vous-même la chaîne au lieu de faire confiance au serveur de quelqu’un d’autre.

## En bref

<FaqGlance items='[{"label":"Zebra · Recommandé","text":"Zcash Foundation, écrit en Rust. Implémentation indépendante. Le portefeuille est distinct (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group avec le projet Tachyon. Fork compatible avec le consensus de Zebra, portefeuille distinct.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retiré","text":"Electric Coin Company. Implémentation d’origine avec le portefeuille intégré. Arrêté le 18 juillet 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Lequel utiliser :** Installez Zebra (`zebrad`) dès aujourd’hui. zcashd n’est plus disponible : son arrêt en fin de prise en charge a eu lieu le 18 juillet 2026 au bloc 3417100, et ces nœuds ne démarrent plus. Le nœud et le portefeuille sont désormais des programmes distincts, et Zallet fonctionne avec un nœud et conserve les clés.

## Synchronisation et configuration requise

| | Zebra | Zakura |
|---|---|---|
| **Dernière version** | 7.0.0 (30 oct. 2026) | 1.8.3 (5 nov. 2026) |
| **Synchronisation initiale** | Depuis le bloc de genèse, environ 20 heures selon la comparaison du projet Zakura | Environ 5 fois plus rapide, selon Zakura |
| **Démarrage rapide** | Aucun | Instantanés de la chaîne : environ 37 minutes pour l’archive, moins de 2 minutes pour la version élaguée |
| **Espace disque (réseau principal)** | Environ 300 Go et en augmentation | Environ 11 Go avec un instantané élagué |
| **Matériel** | 4 cœurs, 16 Go de RAM recommandés (minimum : 2 cœurs, 4 Go) | Consultez le [guide de téléchargement](https://zakura.com/download/) |
| **Ports** | 8233 sur le réseau principal, 18233 sur le réseau de test | Mêmes ports de protocole |
| **En savoir plus** | [Zebra Nœud complet](/zcash-tech/zebra-full-node) | [Zakura Nœud](/zcash-tech/zakura-node) |

Les vitesses de synchronisation et les durées de création des instantanés pour Zakura sont les chiffres du projet, et non ceux de tests indépendants.

> **Mise à niveau de NU7 :** NU7 a été activé sur le réseau principal le 6 novembre 2026 au bloc 3 543 405, et Zebra 7.0.0 est compatible avec cette mise à niveau. Les nœuds du réseau principal doivent exécuter une version compatible avec NU7 pour suivre la chaîne de consensus. Zebra 7 fait également passer sa base de données du format v28 au format v29 au premier démarrage, sans nouvelle synchronisation, mais Zebra 6.x ne peut pas lire le format v29 : revenir à une version antérieure nécessite donc une synchronisation complète. Sauvegardez le répertoire `state/v28` avant la mise à niveau. Consultez les [Zebra versions](https://github.com/ZcashFoundation/zebra/releases) pour connaître la version actuelle.

## Fonctionnement d’un nœud complet

Un nœud complet exécute une copie complète d’une blockchain et vous donne accès aux fonctionnalités du protocole. Il conserve un historique intégral de chaque transaction depuis le bloc de genèse, ce qui lui permet de vérifier la validité des nouvelles transactions et des nouveaux blocs au fur et à mesure de leur ajout.

## Les implémentations

### Zebra

Zebra est un nœud complet indépendant, prêt pour la production, créé par Zcash Foundation et écrit en Rust. Il valide les blocs et les transactions, participe au réseau pair à pair et expose une interface RPC pour les applications.

Le portefeuille est un composant distinct : [Zallet](https://github.com/zcash/zallet) fonctionne avec un nœud Zebra et gère les clés et les soldes. Il remplace zcashd, qui regroupait le nœud et le portefeuille dans un seul processus.

Pour servir les portefeuilles légers protégés, le nœud fonctionne avec un indexeur : l’indexeur établi [lightwalletd](https://github.com/zcash/lightwalletd) ou le plus récent [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Le livre Zebra](https://zebra.zfnd.org), pour les instructions de configuration
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) : étapes d’installation, configuration et exigences matérielles

### Zakura

Zakura est un deuxième nœud complet compatible avec le consensus, dérivé de Zebra et développé par Valar Group avec le projet Tachyon. Il suit les mêmes règles de protocole et ajoute une synchronisation plus rapide, l’élagage des blocs et une couche de compatibilité RPC zcashd. Consultez [Zakura Nœud](/zcash-tech/zakura-node).

### zcashd (retiré)

> **zcashd a été retiré.** Electric Coin Company [a annoncé la dépréciation](https://z.cash/support/zcashd-deprecation/). L’arrêt automatique en fin de prise en charge a eu lieu le 18 juillet 2026 au bloc 3417100 : tous les nœuds zcashd 6.20.0 non modifiés se sont arrêtés à cette hauteur et refusent de redémarrer, et le logiciel ne prend pas en charge NU6.3. Utilisez Zebra. Si vous possédez un zcashd `wallet.dat`, suivez le [Guide de migration : zcashd vers zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd était le nœud complet d’origine pour Zcash, développé et maintenu par Electric Coin Company, et exposait ses fonctions aux applications par une interface RPC. [lightwalletd](https://github.com/zcash/lightwalletd) est un exemple d’application construite sur un nœud complet afin que les développeurs puissent proposer des portefeuilles légers protégés adaptés aux mobiles sans communiquer directement avec le nœud. Référence : [Le livre zcashd](https://zcash.github.io/zcash/).

## Pourquoi exécuter votre propre nœud

- **Santé du réseau.** Chaque nœud contribue à la décentralisation, aide à prévenir toute prise de contrôle hostile et préserve la résilience du réseau face à certaines perturbations. Les serveurs DNS de découverte publient une liste de nœuds fiables afin que les transactions puissent se propager.
- **Vérification indépendante.** Vous vérifiez vous-même chaque transaction et chaque bloc, ce qui évite certains risques pour la confidentialité liés à l’utilisation d’un service tiers pour effectuer ces vérifications à votre place.
- **Connexions privées.** Votre propre nœud peut se connecter au réseau via [Tor](https://zcash.github.io/zcash/user/tor.html), puis d’autres utilisateurs peuvent accéder à votre nœud en privé grâce à son adresse .onion.
- **Minage.** Les mineurs ont besoin d’un nœud complet pour les appels RPC de minage, comme `getblocktemplate` et `getmininginfo`. Consultez [Le guide du minage](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ou la page du forum communautaire consacrée aux [Zcash mineurs](https://forum.zcashcommunity.com/c/mining/13).
- **Données du réseau.** Exemples de plateformes : [Zcash Explorateur de blocs](https://mainnet.zcashexplorer.app) et [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Vous pouvez également aider en exécutant des tests, en proposant des améliorations et en fournissant des métriques.

## Erreurs fréquentes

- Compiler ou installer zcashd en pensant obtenir un nœud opérationnel. zcashd s’est arrêté à la hauteur de dépréciation et ne redémarrera pas.
- Exécuter un nœud en supposant que votre portefeuille mobile l’utilise désormais. Un portefeuille léger continue de communiquer avec le serveur auquel il est configuré jusqu’à ce que vous le redirigiez vers le vôtre. Consultez [Nœuds de portefeuilles légers](/zcash-tech/lightwallet-nodes).
- Exécuter uniquement `zebrad` en pensant que les portefeuilles légers pourront s’y connecter. Le nœud doit être accompagné d’un indexeur, soit lightwalletd, soit [Zaino](/zcash-tech/zaino).
- Chercher les appels RPC du portefeuille sur le nœud. Les clés et les soldes ont été transférés vers Zallet.

## Pages associées

- [Zebra Nœud complet](/zcash-tech/zebra-full-node) - installer, configurer et exécuter le nœud recommandé
- [Zakura Nœud](/zcash-tech/zakura-node) - la deuxième implémentation de nœud, dérivée de Zebra
- [Nœuds de portefeuilles légers](/zcash-tech/lightwallet-nodes) - les serveurs interrogés par les portefeuilles légers
- [Zaino](/zcash-tech/zaino) - l’indexeur Rust qui sert les portefeuilles légers
- [Zinder](/zcash-tech/zinder) - l’indexeur alpha de Zcash Foundation pour Zebra et Zakura
- [Exécuter des services Zcash sur NixOS](/guides/zcash-nixos) - Zebra, Zakura et les indexeurs comme services NixOS isolés avec zcash.nix
- [Zcash Synchronisation du portefeuille](/zcash-tech/zcash-wallet-syncing) - pourquoi la synchronisation fonctionne ainsi

## Pour en savoir plus

- [Documentation d’assistance](https://zcash.readthedocs.io/en/latest/)
- [serveur Discord](https://discord.gg/zcash), ou contactez-nous sur [X](https://X.com/ZecHub)
