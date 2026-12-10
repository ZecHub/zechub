<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protocole

Crosslink est une proposition de conception pour la prochaine étape du consensus de Zcash : un modèle hybride associant la preuve de travail (PoW) et la preuve d’enjeu (PoS). Les mineurs continuent de produire des blocs, et un groupe de validateurs ayant mis des fonds en jeu ajoute une deuxième couche qui rend les blocs définitifs. Cette conception est développée par Shielded Labs.

> **Statut :** Crosslink est une proposition. Elle n’est pas active sur le réseau principal de Zcash et devrait d’abord suivre le processus de gouvernance standard de Zcash. Elle fonctionne actuellement sur Shielded Labs' Feature Net, un réseau de test public.

## En bref

| | |
|---|---|
| **De quoi s’agit-il ?** | Une conception hybride PoW/PoS qui associe la PoW à un protocole de tolérance aux fautes byzantines (BFT) |
| **Garantie principale** | Une finalité assurée tant que la PoW ou la PoS reste sécurisée |
| **Deux registres** | Un registre finalisé (`LOG_fin`) et un registre à latence réduite (`LOG_ba`) |
| **Mode de sécurité** | Le mode de sécurité suspend l’activité économique si la finalité prend trop de retard |
| **Qui le développe ?** | Shielded Labs, avec des partenaires tels que ZODL |
| **Où fonctionne-t-il ?** | Le Crosslink Feature Net (réseau de test) |

## Pourquoi une conception hybride

- **Moindre dépendance au matériel de minage.** Le staking permet à davantage de détenteurs de monnaie de contribuer à la sécurité du réseau, au lieu de la réserver aux opérateurs d’ASIC spécialisés.
- **Une sécurité renforcée.** Les validateurs ayant mis des fonds en jeu renforcent la protection contre les réorganisations de la chaîne et les attaques à 51 %.
- **Une consommation d’énergie réduite.** Une partie de la sécurité repose désormais sur les fonds mis en jeu plutôt que sur le calcul.
- **Une transition progressive.** Un modèle hybride est une première étape vers une PoS pure. Il permet au minage et au staking de coexister et limite les risques pendant que la mise en jeu de fonds par les validateurs et la confiance augmentent. Ethereum a adopté une approche similaire en production.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Fonctionnement

Crosslink donne à Zcash deux vues d’une même chaîne :

- **Registre finalisé (`LOG_fin`).** Une fois qu’un bloc y figure, il ne sera pas annulé, tant que le protocole BFT ou la chaîne PoW reste sécurisé. Il reste opérationnel même en cas de partition du réseau, avec une latence légèrement supérieure au double de celle de la blockchain actuelle de Zcash pour un nombre équivalent de confirmations.
- **Registre à latence réduite (`LOG_ba`).** La vue rapide. Il prolonge le registre finalisé de *L* blocs au maximum, et sa sécurité et sa latence ne sont pas moins bonnes que celles de Zcash aujourd’hui. Dans la conception simplifiée Crosslink 2*, il s’agit d’une chaîne PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finaliseurs.** Les validateurs appelés finaliseurs approuvent les blocs en fonction des ZEC mis en jeu. Les participants au staking délèguent leurs monnaies à un finaliseur, et les finaliseurs ayant le plus de fonds mis en jeu votent pour finaliser les blocs. Les documents plus anciens les appellent des notaires. Les premières phases utilisent un ensemble fixe, puis les phases suivantes les élisent en fonction des fonds mis en jeu.

**Crosslink 2.** Cette conception simplifiée réunit les proposants BFT et les mineurs. Elle implique donc moins de changements structurels et permet d’utiliser une couche BFT « factice », ce qui facilite le prototypage et le déploiement.

### Mode de sécurité

Si le registre finalisé prend plus de *L* blocs de retard sur le registre à latence réduite, Crosslink passe en **mode de sécurité**. La production de blocs PoW se poursuit, ce qui préserve la sécurité de base, mais l’activité économique est suspendue jusqu’à ce que la finalité rattrape son retard. Cela évite que le registre rapide prenne trop d’avance sur ce qui est finalisé et facilite la reprise après des événements exceptionnels, comme une attaque majeure.

## Une analogie

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Un service de livraison émet deux documents pour une même livraison. Le **scan de suivi** apparaît rapidement et est parfois corrigé. Le **reçu de livraison signé** arrive plus tard, mais une fois émis, personne ne le conteste. Le registre à latence réduite correspond au scan et le registre finalisé, au reçu. Le mode de sécurité revient à ce que le dépôt refuse d’effectuer des paiements sur la seule base des scans tant que les reçus signés n’arrivent plus.

## Où en est Crosslink

Crosslink reste une proposition. La FAQ de Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) indique que le projet « devrait suivre le processus de gouvernance standard de Zcash » avant de pouvoir être activé sur le réseau principal.

À l’heure actuelle, il existe le **Feature Net** : un réseau de test exploité par Shielded Labs, avec sa propre monnaie de test, cTAZ, sur lequel tout le monde peut miner, faire du staking et exécuter un finaliseur. Il est basé sur [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), et de nouvelles versions numérotées sont publiées toutes les quelques semaines. La version 16 était la dernière version stable le 2 novembre 2026, et la version 17 était en prépublication le 5 novembre, avec une mise à niveau du réseau Feature Net prévue.

Chaque version démarre avec une simple preuve de travail, puis active Crosslink par étapes : d’abord le staking, puis le premier groupe de finaliseurs, et enfin la finalité BFT. Les hauteurs de bloc exactes changent d’une version à l’autre ; consultez donc les notes de version avant de rejoindre le réseau.

L’activation de Crosslink sur le réseau principal nécessiterait également des changements de consensus (définir la distribution des fonds mis en jeu et mettre à jour les règles du réseau pour le consensus hybride), une refonte de la structure des récompenses et un déploiement par étapes. Le premier prototype se trouve dans le [dépôt zebra-crosslink](https://github.com/ShieldedLabs/zebra-crosslink) et dans [son livre](https://shieldedlabs.github.io/zebra-crosslink/). La conception actuelle est présentée dans le [Crosslink livre](https://shieldedlabs.github.io/crosslink_book/).

Pour l’essayer, suivez le guide [Crosslink Feature Net](/guides/crosslink-feature-net). Pour suivre le réseau sans rien exécuter, ouvrez l’onglet Crosslink dans les [ZecHub outils](https://zechub.wiki/tools?tool=crosslink).

## Ce que cela signifie pour les mineurs

Au fil du temps, une part croissante de la récompense de bloc serait attribuée aux participants au staking, ce qui réduirait les gains des mineurs PoW. Cette évolution est introduite progressivement afin de leur laisser le temps de s’adapter, par exemple en faisant du staking ou en assumant d’autres rôles sur le réseau. La PoW ne disparaît pas : même en mode de sécurité, le minage se poursuit.

## Erreurs fréquentes

- **Le considérer comme déjà actif.** Il s’agit d’une proposition accompagnée d’un réseau de test, et non d’une règle du réseau principal.
- **Penser que la PoS remplace le minage.** Il s’agit d’un modèle hybride. La production de blocs PoW se poursuit parallèlement à la validation par mise en jeu de fonds.
- **Confondre finalité et confirmations plus rapides.** La finalité renforce la protection contre les annulations, mais n’accélère pas les confirmations. Le registre à latence réduite est la vue rapide.
- **Confondre les deux registres.** `LOG_ba` n’est pas une chaîne distincte : il prolonge le registre finalisé de *L* blocs au maximum.

## Pages connexes

- [Crosslink Feature Net](/guides/crosslink-feature-net) : installez l’application de bureau, déléguez vos fonds à un finaliseur et vérifiez votre position.
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) : le client dans lequel Crosslink 2* doit être intégré.
- [Nœuds complets](/zcash-tech/full-nodes) : comment les nœuds valident les règles de consensus aujourd’hui.
- [Mises à niveau du réseau](/start-here/network-upgrades) : comment les changements des règles de consensus sont transmis au réseau.
- [Zcash Politique monétaire](/start-here/zcash-monetary-policy) : la structure des récompenses de bloc que Crosslink redistribuerait.

## Ressources

- [Crosslink : Feature Net incitatif (forum communautaire de Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink sur Shielded Labs](https://shieldedlabs.net/crosslink/) et les versions de [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Le livre de Crosslink](https://shieldedlabs.github.io/crosslink_book/)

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
