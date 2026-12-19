<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Nœuds complets

## En bref

- Un nœud complet conserve une copie complète de la blockchain Zcash et vérifie chaque nouveau bloc et chaque nouvelle transaction par rapport aux règles du consensus.
- Zebra (`zebrad`) est le nœud à installer aujourd’hui. Zakura est une seconde implémentation, issue d’un fork de Zebra.
- zcashd est abandonné. Son arrêt automatique en fin de prise en charge a été atteint le 18 juillet 2026 à la hauteur de bloc 3417100, et ces nœuds ne démarrent plus.
- Le nœud et le portefeuille sont maintenant des programmes distincts. [Zallet](https://github.com/zcash/zallet) fonctionne avec un nœud et gère les clés.
- L’exécution de votre propre nœud vous permet de vérifier les données de manière indépendante et vous évite de faire confiance au serveur d’une autre personne.


## Versions et mises à niveau du réseau

Installez toujours la **version la plus récente** depuis la page des versions de GitHub. Les versions de Zebra et de Zakura cessent de fonctionner sur Mainnet à la hauteur de bloc prévue pour leur fin de prise en charge (souvent quelques semaines seulement après leur publication) ; le numéro de version recopié depuis un guide devient donc obsolète.

- [Zebra versions](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura versions](https://github.com/zakura-core/zakura/releases)

> **Mise à niveau NU8**  
> NU8 s’active sur Mainnet au bloc **3,685,000** (vers 03:22 UTC le 17 décembre 2026).  
> - Zebra 8.0.0 et les versions ultérieures sont compatibles. Les nœuds Mainnet doivent exécuter une version compatible avec NU8 pour suivre la chaîne du consensus après cette hauteur.  
> - Zakura 1.10.0 et les versions ultérieures sont compatibles.  
>  
> NU8 ajoute les transactions V7 et les paiements transparents post-quantiques (signatures Bonsai). Les fonds déjà présents dans Sapling peuvent toujours être transférés, mais aucune nouvelle valeur ne peut entrer dans le pool Sapling.  
>  
> **Base de données (Zebra) :** Zebra 8.0.0 fait passer la base de données d’état du format v29 au format v30 au premier démarrage (aucune resynchronisation n’est nécessaire). Cette migration est à sens unique : les versions antérieures ne peuvent pas lire v30. Sauvegardez `state/v29` (en dehors du répertoire de cache) avant la mise à niveau. Une mise à niveau directe depuis Zebra 6.x nécessite une resynchronisation complète.  
>  
> Consultez les pages des versions ci-dessus pour connaître la version actuelle et les éventuelles dates ultérieures de fin de prise en charge.

## Explication générale

Un nœud complet est un logiciel qui exécute une copie intégrale de la blockchain d’une cryptomonnaie et vous donne accès aux fonctionnalités du protocole.

Il conserve un registre complet de chaque transaction effectuée depuis le bloc genesis et peut donc vérifier la validité des nouvelles transactions et des nouveaux blocs ajoutés à la blockchain.

## Implémentations de nœuds

### Zebra

Zebra est une implémentation indépendante et prête pour la production d’un nœud complet du protocole Zcash, créée par Zcash Foundation et écrite en Rust. zcashd étant abandonné, Zebra (`zebrad`) est le nœud complet recommandé pour les nouveaux déploiements.

Zebra valide les blocs et les transactions, participe au réseau pair à pair et fournit une interface RPC aux applications. Le portefeuille est un composant distinct : [Zallet](https://github.com/zcash/zallet) fonctionne avec un nœud Zebra et gère les clés et les soldes. Cela remplace zcashd, qui regroupait le nœud et le portefeuille dans un seul processus.

Pour servir les portefeuilles légers protégés, le nœud fonctionne avec un indexeur, soit l’indexeur établi [lightwalletd](https://github.com/zcash/lightwalletd), soit le plus récent [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Le livre Zebra](https://zebra.zfnd.org)  
[Nœud complet Zebra](/zcash-tech/zebra-full-node) — étapes d’installation, configuration et exigences matérielles

### Zakura

Zakura est un second nœud complet compatible avec le consensus, issu d’un fork de Zebra et développé par Valar Group avec le projet Tachyon. Il suit les mêmes règles de protocole et ajoute une synchronisation plus rapide, l’élagage des blocs et une couche de compatibilité RPC zcashd. Consultez [Nœud Zakura](/zcash-tech/zakura-node).

### zcashd (abandonné)

> **Note :** zcashd a été abandonné. Electric Coin Company [a annoncé la dépréciation](https://z.cash/support/zcashd-deprecation/), et l’arrêt automatique en fin de prise en charge a été atteint le 18 juillet 2026 à la hauteur de bloc 3417100. Tous les nœuds zcashd 6.20.0 non modifiés se sont arrêtés à cette hauteur et refusent de redémarrer. Le logiciel ne prend pas en charge NU6.3. Utilisez Zebra. Si vous détenez un zcashd `wallet.dat`, suivez le [Guide de migration : zcashd vers zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd était l’implémentation d’origine du nœud complet pour Zcash, développée et maintenue par Electric Coin Company. Elle n’est plus utilisable sur le réseau principal.

[Le livre zcashd](https://zcash.github.io/zcash/) (historique)  
[Documentation RPC](https://zcash.github.io/rpc/) (historique)

## Conséquences pratiques

### Le réseau

En exécutant un nœud complet, vous contribuez à renforcer le réseau Zcash en favorisant sa décentralisation. Cela aide à prévenir tout contrôle hostile et permet au réseau de résister à certaines formes de perturbation.

Les serveurs DNS de découverte exposent une liste d’autres nœuds fiables. Les serveurs de découverte DNS de Zcash Foundation exécutent [Zeeder](https://github.com/ZcashFoundation/zeeder), un serveur de découverte DNS écrit en Rust qui a remplacé leur ancien serveur dnsseeder basé sur CoreDNS. Ses images sont publiées sous `zfnd/zeeder` ; l’ancien nom `zfnd/dnsseeder` est en cours d’abandon.

### Statistiques du réseau

Exemples de plateformes qui donnent accès aux données du réseau Zcash :

- [Tableau de bord ZecHub](https://zechub.wiki/dashboard)
- [Statistiques de la chaîne ZecHub](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Données du réseau Coin Metrics](https://docs.coinmetrics.io/network-data/network-data-overview)

Vous pouvez également contribuer en exécutant des tests, en proposant des améliorations ou en fournissant des métriques.

### Minage

Les mineurs ont besoin d’un nœud complet pour accéder aux RPC liées au minage, telles que `getblocktemplate` et `getmininginfo`.

Consultez [le guide du minage](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ou rejoignez la section du forum [Mineurs Zcash](https://forum.zcashcommunity.com/c/mining/13).

### Confidentialité

L’exécution d’un nœud complet vous permet de vérifier de manière indépendante toutes les transactions et tous les blocs du réseau Zcash et d’éviter certains risques pour la confidentialité associés aux services tiers.

Vous pouvez également vous connecter au réseau via [Tor](https://zcash.github.io/zcash/user/tor.html), ce qui permet aux autres utilisateurs d’accéder à votre nœud à son adresse `.onion`.

## Erreurs fréquentes

- Compiler zcashd en suivant d’anciennes instructions et s’attendre à obtenir un nœud fonctionnel. Ces binaires s’arrêtent à la hauteur de dépréciation.
- Exécuter un nœud et supposer que votre portefeuille mobile l’utilise désormais. Un portefeuille léger continue de communiquer avec le serveur auquel il est configuré jusqu’à ce que vous le dirigiez vers le vôtre. Consultez [Nœuds de portefeuilles légers](/zcash-tech/lightwallet-nodes).
- Exécuter uniquement `zebrad` et s’attendre à ce que les portefeuilles légers se connectent. Le nœud a besoin d’un indexeur à ses côtés : lightwalletd ou [Zaino](/zcash-tech/zaino).
- Chercher les RPC du portefeuille sur le nœud. Les clés et les soldes sont désormais gérés par Zallet.

## Guides associés

**Configuration et variantes**
- [Nœud complet Zebra](/zcash-tech/zebra-full-node) — installer, configurer et exécuter le nœud recommandé
- [Exécuter un nœud complet sur un Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Nœud complet Zebra renforcé](/guides/hardened-zebrad) — bac à sable systemd
- [Pile Z3](/zcash-tech/z3-stack) — Zebra + Zallet groupés (+ Zaino en option)
- [Exécuter des services Zcash sur NixOS](/guides/zcash-nixos)
- [Nœud Zakura](/zcash-tech/zakura-node)

**Migration et exploitation**
- [Guide de migration : zcashd vers zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Guide pratique : RPC du nœud Zcash et indexation de la blockchain](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — déploiements Kubernetes / Compose Docker

**Composants associés**
- [Nœuds de portefeuilles légers](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Synchronisation des portefeuilles Zcash](/zcash-tech/zcash-wallet-syncing)
- [Guide du minage Zcash](/using-zcash/zcash-mining-guide)

## Pour aller plus loin

- [Documentation d’assistance](https://zcash.readthedocs.io/en/latest/)
- [Serveur Discord](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
