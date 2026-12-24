<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Protocole Crosslink

Crosslink est une conception proposée pour la prochaine étape du consensus de Zcash : un hybride de preuve de travail (PoW) et de preuve d’enjeu (PoS). Les mineurs continuent de produire des blocs, et un groupe de validateurs ayant misé des fonds ajoute une deuxième couche qui rend les blocs définitifs. Il est développé par Shielded Labs.

> **Statut :** Crosslink est une proposition. Il n’est pas actif sur le mainnet de Zcash et devrait d’abord suivre le processus de gouvernance standard de Zcash. Il fonctionne aujourd’hui sur Shielded Labs Feature Net, un réseau de test public.

## En bref

| | |
|---|---|
| **Ce que c’est** | Une conception hybride PoW/PoS qui combine le PoW à un protocole de tolérance aux pannes byzantines (BFT) |
| **Garantie principale** | Une finalité assurée tant que le PoW ou le PoS reste sécurisé |
| **Deux registres** | Un registre finalisé (`LOG_fin`) et un registre à latence réduite (`LOG_ba`) |
| **Mécanisme de sécurité** | Le mode de sécurité suspend l’activité économique si la finalité prend trop de retard |
| **Répartition des récompenses (proposition actuelle)** | 40 % pour les mineurs / 40 % pour le PoS (36 % pour les stakers, 4 % pour les finaliseurs) / 20 % pour le Dev Fund |
| **Qui le développe** | Shielded Labs, avec des partenaires tels que ZODL |
| **Où il fonctionne** | Le Crosslink Feature Net (réseau de test) |

## Pourquoi une conception hybride

- **Moins de dépendance au matériel de minage.** Le staking permet à davantage de détenteurs de coins de contribuer à sécuriser le réseau, au lieu de ne compter que sur des opérateurs d’ASIC spécialisés.
- **Une sécurité renforcée.** Les validateurs ayant misé des fonds ajoutent une protection contre les réorganisations de chaîne et les attaques à 51 %.
- **Une consommation d’énergie réduite.** Une partie de la sécurité passe du calcul au stake.
- **Une voie progressive.** Un hybride est une première étape vers un PoS pur. Il permet au minage et au staking de coexister, et limite les risques tandis que le stake des validateurs et la confiance augmentent. Ethereum a adopté une approche similaire en production.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Fonctionnement

Crosslink offre à Zcash deux vues de la même chaîne :

- **Registre finalisé (`LOG_fin`).** Une fois qu’un bloc y figure, il ne reviendra pas en arrière, tant que le protocole BFT ou la chaîne PoW reste sécurisé. Il reste actif même en cas de partition du réseau, avec une latence légèrement supérieure au double de celle de la blockchain Zcash actuelle pour des confirmations équivalentes.
- **Registre à latence réduite (`LOG_ba`).** La vue rapide. Il étend le registre finalisé de tout au plus *L* blocs, et sa sécurité ainsi que sa latence ne sont pas moins bonnes que celles de Zcash aujourd’hui. Dans la conception simplifiée Crosslink 2*, il s’agit d’une chaîne PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finaliseurs.** Des validateurs appelés finaliseurs approuvent les blocs en fonction des ZEC misés. Les stakers délèguent des coins à un finaliseur, et les finaliseurs disposant du plus grand stake votent pour finaliser les blocs. Les documents plus anciens les appellent des notaires. Les premières phases utilisent un ensemble fixe, puis les phases ultérieures les élisent selon le stake.

**Crosslink 2.** Cette conception simplifiée unifie les proposeurs BFT avec les mineurs. Cela implique moins de changements structurels et permet une couche BFT « factice », ce qui facilite le prototypage et le déploiement.

### Mode de sécurité

Si le registre finalisé accuse plus de *L* blocs de retard sur le registre à latence réduite, Crosslink entre en **mode de sécurité**. La production de blocs PoW continue, de sorte que la sécurité de base est maintenue, mais l’activité économique est suspendue jusqu’à ce que la finalité rattrape son retard. Cela évite que le registre rapide ne prenne une avance considérable sur ce qui est définitif et favorise le rétablissement après des événements exceptionnels, tels qu’une attaque majeure.

## Une analogie

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Un service de livraison émet deux documents pour une même livraison. Le **scan de suivi** apparaît rapidement et est parfois corrigé. Le **reçu de livraison signé** arrive plus tard, mais dès qu’il existe, personne ne le conteste. Le registre à latence réduite est le scan et le registre finalisé est le reçu. Le mode de sécurité correspond au dépôt qui refuse d’effectuer des paiements sur la seule base des scans lorsque les reçus signés cessent d’arriver.

## Situation de Crosslink

Crosslink reste une proposition. La FAQ de Shielded Labs [Crosslink](https://shieldedlabs.net/crosslink-faq/) indique qu’il « devrait suivre le processus de gouvernance standard de Zcash » avant de pouvoir être activé sur le mainnet.

Ce qui existe aujourd’hui est le **Feature Net** : un réseau de test exploité par Shielded Labs, avec son propre coin de test, cTAZ, sur lequel chacun peut miner, faire du staking et exécuter un finaliseur. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), publiée le 1 octobre 2026, a commencé comme une simple preuve de travail et a activé Crosslink par étapes : le staking à partir du bloc 20 736, la première liste de finaliseurs établie au bloc 34 560, puis la finalité BFT à partir du bloc 36 288. Les versions ultérieures mettent à niveau le même réseau : [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) à la hauteur PoW 55 296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 novembre 2026) à la hauteur 165 000, et [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 novembre 2026) au bloc 189 000. Les versions [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 novembre), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 décembre), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 décembre) et [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 décembre 2026) ont suivi sur le même réseau, sans nouvelles hauteurs de mise à niveau, chacune pouvant communiquer avec les nœuds de la version précédente. La version 22 met à niveau la base de données du nœud lors de son premier démarrage ; effectuez donc une sauvegarde avant la mise à jour. Elle s’arrête au bloc 342 376, vers le 7 janvier 2027. À partir de [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), chaque version cesse de fonctionner deux semaines après sa publication ; utilisez donc toujours la [dernière version](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Quelques éléments de cette page ont évolué depuis sa rédaction :

- **Le rôle appelé notaire ici est appelé finaliseur** dans le logiciel et les notes de publication de Shielded Labs. Les stakers délèguent des coins à un finaliseur, et les finaliseurs disposant du plus grand stake votent pour finaliser les blocs.
- **Le code a été déplacé.** Le dépôt zebra-crosslink a été retiré le 12 novembre 2026. Les versions de Feature Net proviennent de [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), et la conception est décrite dans le livre [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Le staking utilise le pool Ironwood.** La FAQ de [Crosslink](https://shieldedlabs.net/crosslink-faq/) indique encore que les détenteurs font du staking depuis Orchard, mais Orchard est réservé aux dépenses depuis l’activation de [Ironwood](/zcash-tech/ironwood), et Shielded Labs a confirmé que le staking se fait désormais depuis Ironwood. Les stakers ne révèlent que la taille de leur stake, arrondie aux puissances de 10.
- **La répartition des récompenses est fixe dans la proposition actuelle,** et non introduite progressivement : 40 % pour les mineurs, 40 % pour les récompenses de preuve d’enjeu (réparties à 90/10 entre stakers et finaliseurs, soit 36 % et 4 %), et 20 % pour le Dev Fund. Aucun nouveau coin n’est créé.
- **Le calendrier de finalité n’est pas décidé.** Une valeur telle que 10 blocs est un exemple raisonnable, mais Shielded Labs ne s’est engagé sur aucun nombre. Crosslink est avant tout conçu comme un mécanisme de sécurité ; une finalité plus rapide est bienvenue, mais secondaire.
- **Les finaliseurs défaillants sont gérés par les utilisateurs.** La conception repose sur la pénalisation activée par les utilisateurs : ceux-ci peuvent coordonner un hard fork qui brûle tout le stake délégué à un finaliseur défaillant, de sorte que les stakers partagent la responsabilité du finaliseur qu’ils choisissent. Shielded Labs a conçu une fonctionnalité dans son logiciel afin de faciliter cette coordination.

Ces points ont été vérifiés avec Shielded Labs en décembre 2026 et sont également abordés dans [une explication sur le forum relue par Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Pour l’essayer, suivez le guide [Crosslink Feature Net](/guides/crosslink-feature-net). Pour observer le réseau sans rien exécuter, ouvrez l’onglet Crosslink sur [ZecHub Outils](https://zechub.wiki/tools?tool=crosslink).

## Ce que cela signifie pour les mineurs

Dans la proposition actuelle, les mineurs recevraient 40 % de chaque récompense de bloc, tandis que 40 % supplémentaires iraient aux récompenses de preuve d’enjeu (36 % aux stakers, 4 % aux finaliseurs) et 20 % au Dev Fund. Les récompenses proviennent de l’émission existante, de sorte que le plafond de 21 millions reste inchangé. Les mineurs continuent de produire des blocs. Toute personne, y compris les mineurs, peut également miser ZEC ou exécuter un finaliseur. Le PoW lui-même ne disparaît pas : même en mode de sécurité, le minage continue.

## Erreurs fréquentes

- **Le considérer comme actif.** Il s’agit d’une proposition disposant d’un réseau de test, et non d’une règle du mainnet.
- **Supposer que le PoS remplace le minage.** C’est un hybride. La production de blocs PoW continue parallèlement à la validation par fonds misés.
- **Interpréter la finalité comme une confirmation plus rapide.** La finalité apporte une sécurité contre les retours en arrière, et non de la vitesse. Le registre à latence réduite est la vue rapide.
- **Confondre les deux registres.** `LOG_ba` n’est pas une chaîne distincte : il étend le registre finalisé d’au plus *L* blocs.

## Pages associées

- [Crosslink Feature Net](/guides/crosslink-feature-net) : installez l’application de bureau, faites du staking auprès d’un finaliseur et vérifiez votre position.
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) : le client dans lequel il est prévu d’intégrer Crosslink 2*.
- [Nœuds complets](/zcash-tech/full-nodes) : comment les nœuds valident aujourd’hui les règles de consensus.
- [Mises à niveau du réseau](/start-here/network-upgrades) : comment les modifications des règles de consensus atteignent le réseau.
- [Zcash Politique monétaire](/start-here/zcash-monetary-policy) : la structure de récompense de bloc que Crosslink redistribuerait.

## Ressources

- [Crosslink : Feature Net incité (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink sur Shielded Labs](https://shieldedlabs.net/crosslink/) et les versions [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Le livre Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
