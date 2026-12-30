<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Protocole Crosslink

Crosslink est une conception proposée pour la prochaine étape du consensus de Zcash : un modèle hybride combinant la preuve de travail (PoW) et la preuve d’enjeu (PoS). Les mineurs continuent de produire des blocs, tandis qu’un groupe de validateurs ayant mis des fonds en jeu ajoute une seconde couche qui rend les blocs définitifs. Ce protocole est développé par Shielded Labs.

> **Statut :** Crosslink est une proposition. Elle n’est pas active sur le réseau principal de Zcash et devrait d’abord suivre le processus de gouvernance habituel de Zcash. Elle fonctionne aujourd’hui sur Shielded Labs Feature Net, un réseau de test public.

## En bref

| | |
|---|---|
| **De quoi s’agit-il ?** | Une conception hybride PoW/PoS qui combine la preuve de travail avec un protocole de tolérance aux fautes byzantines (BFT) |
| **Garantie principale** | Une finalité garantie tant que la PoW ou la PoS reste sécurisée |
| **Deux registres** | Un registre finalisé (`LOG_fin`) et un registre à latence réduite (`LOG_ba`) |
| **Mécanisme de sécurité** | Le mode de sécurité suspend l’activité économique si la finalité prend trop de retard |
| **Répartition des récompenses (proposition actuelle)** | 40 % pour les mineurs / 40 % pour la PoS (36 % pour les participants au staking, 4 % pour les finaliseurs) / 20 % pour le fonds de développement |
| **Qui le développe ?** | Shielded Labs, avec des partenaires comme ZODL |
| **Où fonctionne-t-il ?** | Le Crosslink Feature Net (réseau de test) |

## Pourquoi une conception hybride

- **Moins de dépendance au matériel de minage.** Le staking permet à davantage de détenteurs de jetons de contribuer à la sécurité du réseau, au lieu de la réserver aux opérateurs d’ASIC spécialisés.
- **Une sécurité renforcée.** Les validateurs ayant mis des fonds en jeu renforcent la protection contre les réorganisations de chaîne et les attaques à 51 %.
- **Une consommation d’énergie réduite.** Une partie de la sécurité repose sur les fonds mis en jeu plutôt que sur le calcul.
- **Une transition progressive.** Le modèle hybride constitue une première étape vers la PoS pure. Il permet au minage et au staking de coexister et limite les risques pendant que les fonds mis en jeu auprès des validateurs et la confiance augmentent. Ethereum a adopté une approche similaire en production.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Fonctionnement

Crosslink donne Zcash deux vues d’une même chaîne :

- **Registre finalisé (`LOG_fin`).** Une fois qu’un bloc y figure, il ne sera pas annulé, tant que le protocole BFT ou la chaîne PoW reste sécurisé. Le registre reste actif même en cas de partition du réseau, avec une latence légèrement supérieure au double de celle de la blockchain Zcash actuelle pour un niveau de confirmation équivalent.
- **Registre à latence réduite (`LOG_ba`).** La vue rapide. Il prolonge le registre finalisé d’au plus *L* blocs, et sa sécurité et sa latence ne sont pas moins bonnes que celles de Zcash aujourd’hui. Dans la conception simplifiée Crosslink 2*, il s’agit d’une chaîne PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finaliseurs.** Les validateurs appelés finaliseurs approuvent les blocs en fonction des ZEC mis en jeu. Les participants au staking délèguent leurs jetons à un finaliseur, et les finaliseurs ayant le plus de fonds en jeu votent pour finaliser les blocs. Les anciens documents les appellent des notaires. Les premières phases utilisent un ensemble fixe ; les phases suivantes les élisent en fonction des fonds mis en jeu.

**Crosslink 2.** Cette conception simplifiée réunit les proposeurs BFT et les mineurs. Cela implique moins de changements structurels et permet d’utiliser une couche BFT « factice », ce qui facilite le prototypage et le déploiement.

### Mode de sécurité

Si le registre finalisé accuse plus de *L* blocs de retard sur le registre à latence réduite, Crosslink passe en **mode de sécurité**. La production de blocs PoW se poursuit, ce qui préserve la sécurité de base, mais l’activité économique est suspendue jusqu’à ce que la finalité rattrape son retard. Cela empêche le registre rapide de prendre trop d’avance sur ce qui est définitif et permet de se remettre d’événements exceptionnels, comme une attaque majeure.

## Une analogie

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Un service de livraison de colis produit deux documents pour une même livraison. Le **scan de suivi** apparaît rapidement et est parfois corrigé. Le **reçu de livraison signé** arrive plus tard, mais une fois établi, personne ne le conteste. Le registre à latence réduite correspond au scan, et le registre finalisé au reçu. En mode de sécurité, le dépôt refuse de payer sur la seule base des scans tant que les reçus signés ne sont plus délivrés.

## Où en est Crosslink

Crosslink reste une proposition. La FAQShielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) indique qu’elle « devrait suivre le processus de gouvernance Zcash standard » avant de pouvoir être activée sur le réseau principal.

Ce qui existe aujourd’hui, c’est le **Feature Net** : un réseau de test géré par Shielded Labs, doté de sa propre monnaie de test, cTAZ, où chacun peut miner, participer au staking et exécuter un finaliseur. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), publiée le 1er octobre 2026, a d’abord utilisé la preuve de travail seule, puis a activé Crosslink par étapes : le staking à partir du bloc 20 736, le premier ensemble de finaliseurs constitué au bloc 34 560 et la finalité BFT à partir du bloc 36 288. Les versions suivantes mettent à niveau le même réseau : [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) à la hauteur PoW 55 296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 novembre 2026) à la hauteur 165 000 et [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 novembre 2026) au bloc 189 000. Les versions [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 novembre), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 décembre), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 décembre) et [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 décembre 2026) ont suivi sur le même réseau sans nouvelle hauteur de mise à niveau ; chacune peut communiquer avec les nœuds exécutant la version précédente. La version 22 met à niveau la base de données du nœud lors de son premier démarrage : effectuez une sauvegarde avant la mise à jour. Elle s’arrête au bloc 342 376, aux alentours du 7 janvier 2027. Depuis [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), chaque version cesse de fonctionner deux semaines après sa publication : exécutez donc toujours la [version la plus récente](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Quelques éléments de cette page ont évolué depuis sa rédaction :

- **Le rôle appelé notaire ici est appelé finaliseur** dans les logiciels et les notes de version de Shielded Labs. Les participants au staking délèguent leurs jetons à un finaliseur, et les finaliseurs ayant le plus de fonds en jeu votent pour finaliser les blocs.
- **Le code a changé d’emplacement.** Le dépôt zebra-crosslink a été retiré le 12 novembre 2026. Les versions de Feature Net sont publiées depuis [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), et la conception est documentée dans le livre [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Le staking utilise le pool Ironwood.** La [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) indique toujours que les détenteurs participent au staking depuis Orchard, mais Orchard ne permet que les dépenses depuis l’activation de [Ironwood](/zcash-tech/ironwood), et Shielded Labs a confirmé que le staking s’effectue désormais depuis Ironwood. Les participants au staking ne révèlent que le montant de leurs fonds mis en jeu, arrondi à la puissance de 10 la plus proche.
- **La répartition des récompenses est fixée dans la proposition actuelle** et n’est pas introduite progressivement : 40 % pour les mineurs, 40 % pour les récompenses de preuve d’enjeu (réparties à 90/10 entre les participants au staking et les finaliseurs, soit 36 % et 4 %) et 20 % pour le fonds de développement. Aucune nouvelle pièce n’est créée.
- **Le calendrier de finalité n’est pas décidé.** Une dizaine de blocs constitue un exemple raisonnable, mais Shielded Labs n’a fixé aucun nombre. Crosslink est d’abord conçu comme un mécanisme de sécurité ; une finalité plus rapide est souhaitable, mais secondaire.
- **Les utilisateurs prennent en charge les finaliseurs qui se comportent mal.** La conception repose sur une pénalité activée par les utilisateurs : ceux-ci peuvent coordonner un embranchement dur qui détruit tous les fonds délégués à un finaliseur fautif, de sorte que les participants au staking partagent la responsabilité du choix de leur finaliseur. Shielded Labs a conçu une fonctionnalité dans son logiciel pour faciliter cette coordination.

Ces éléments ont été vérifiés auprès de Shielded Labs en décembre 2026 et sont également abordés dans [un article explicatif sur le forum, relu par Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Pour essayer, suivez le guide [Crosslink Feature Net](/guides/crosslink-feature-net). Pour suivre le réseau sans rien exécuter, ouvrez l’onglet Crosslink dans les outils [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Ce que cela signifie pour les mineurs

Selon la proposition actuelle, les mineurs recevraient 40 % de la récompense de chaque bloc ; 40 % supplémentaires iraient aux récompenses de preuve d’enjeu (36 % aux participants au staking, 4 % aux finaliseurs) et 20 % au fonds de développement. Les récompenses proviennent de l’émission existante, le plafond de 21 millions reste donc inchangé. Les mineurs continuent de produire des blocs. Tout le monde, y compris les mineurs, peut aussi participer au staking ZEC ou exécuter un finaliseur. La PoW ne disparaît pas : même en mode de sécurité, le minage se poursuit.

## Erreurs fréquentes

- **Croire que le protocole est actif.** Il s’agit d’une proposition accompagnée d’un réseau de test, pas d’une règle du réseau principal.
- **Penser que la PoS remplace le minage.** Le modèle est hybride. La production de blocs PoW se poursuit parallèlement à la validation par les participants au staking.
- **Croire que la finalité accélère les confirmations.** La finalité protège contre les annulations, elle n’accélère pas les choses. Le registre à latence réduite est la vue rapide.
- **Confondre les deux registres.** `LOG_ba` n’est pas une chaîne distincte : il prolonge le registre finalisé d’au plus *L* blocs.

## Pages associées

- [Crosslink Feature Net](/guides/crosslink-feature-net) : installez l’application de bureau, déléguez vos jetons à un finaliseur et vérifiez votre position.
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) : le client dans lequel Crosslink 2* doit être intégré.
- [Nœuds complets](/zcash-tech/full-nodes) : comment les nœuds valident les règles de consensus aujourd’hui.
- [Mises à niveau du réseau](/start-here/network-upgrades) : comment les changements de règles de consensus sont appliqués au réseau.
- [Zcash Politique monétaire](/start-here/zcash-monetary-policy) : la structure de récompense des blocs que Crosslink redistribuerait.

## Ressources

- [Crosslink : Incentivized Feature Net (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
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
