<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Improvement_Proposals.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Propositions d’amélioration

<img width="672" height="378" alt="1" src="/content-images/fbce4a28-585b-4caa-b306-4cf06bcb5977-0b61791008.webp" />



# Que sont les ZIP ?
Une proposition d’amélioration Zcash (ZIP) est un document de conception qui fournit des informations à la communauté Zcash, ou qui décrit une nouvelle fonctionnalité pour Zcash, ses processus ou son environnement. Le ZIP doit fournir une spécification technique concise de la fonctionnalité ainsi que sa justification.

Nous souhaitons que les ZIP soient le principal mécanisme permettant de proposer de nouvelles fonctionnalités, de recueillir les contributions de la communauté sur un sujet et de documenter les décisions de conception prises pour Zcash. Le ou les responsables du ZIP (généralement ses auteurs) sont chargés de parvenir à un consensus au sein de la communauté et de documenter les opinions divergentes.

Comme les ZIP sont conservés sous forme de fichiers texte dans un dépôt versionné, leur historique des révisions constitue l’historique des propositions de fonctionnalités.

-> [zips.z.cash](https://zips.z.cash)


## Éditeurs de ZIP

Chaque ZIP soumis doit suivre le processus d’examen. Les éditeurs de ZIP doivent s’assurer que le format et le contenu de chaque ZIP décrivent correctement les conditions, la justification et les changements techniques apportés.

La liste actuelle des éditeurs de ZIP est publiée sur [zips.z.cash](https://zips.z.cash).

## ZIP actuels notables

Le statut d’un ZIP évolue au fil du temps ; considérez donc l’index comme la source de référence.

> Brouillon : [Extensions Zcash transparentes](https://zips.z.cash/zip-0222)

> Brouillon : [Transfert et destruction d’actifs Zcash protégés](https://zips.z.cash/zip-0226)

> Brouillon : [Émission d’actifs Zcash protégés](https://zips.z.cash/zip-0227)

> Retiré : [Format de transaction version 6 retiré](https://zips.z.cash/zip-0230) — rendu obsolète par ZIP 229, qui définit désormais la version 6 des transactions. Consultez la liste NU6.3 ci-dessous.

> Brouillon : [Digests d’identifiants de transaction et validation des signatures pour les extensions Zcash transparentes](https://zips.z.cash/zip-0245)

> Brouillon : [Format standardisé du champ mémo](https://zips.z.cash/zip-0302)

> Brouillon : [Signatures d’adresse Sapling](https://zips.z.cash/zip-0304)

> Brouillon : [Protocole de client léger pour la détection des paiements](https://zips.z.cash/zip-0307)

> Brouillon : [Propriétés de sécurité des clés pour lecture seule Sapling](https://zips.z.cash/zip-0310)

> Actif : [Définition d’un type d’adresse vers lequel les fonds ne peuvent être envoyés qu’à partir d’adresses transparentes](https://zips.z.cash/zip-0320)

> Brouillon : [Format portefeuille.dat](https://zips.z.cash/zip-0400)

## ZIP de NU6.3 (Ironwood)

NU6.3 est décrit dans ZIP 258, ainsi que dans les ZIP supplémentaires répertoriés ici. L’ensemble complet des propositions est publié dans l’index [ZIP](https://zips.z.cash/#nu6-3-candidate-zips).

> Finalisé : [Déploiement de la mise à niveau du réseau NU6.3](https://zips.z.cash/zip-0258)

> Brouillon : [Format de transaction version 6](https://zips.z.cash/zip-0229)

> Brouillon : [Migration de Orchard vers Ironwood](https://zips.z.cash/zip-0318)

> Brouillon : [Conséquences de NU6.3 pour les portefeuilles](https://zips.z.cash/zip-0326)

> Proposé : [Récupérabilité quantique de Ironwood](https://zips.z.cash/zip-2005)

> Réservé : [Restriction des transferts vers le pool Orchard](https://zips.z.cash/zip-2006)

Trois ZIP antérieurs sont également mis à jour pour NU6.3 : [ZIP 209](https://zips.z.cash/zip-0209), [ZIP 213](https://zips.z.cash/zip-0213) et [ZIP 317](https://zips.z.cash/zip-0317).

## Lecteur de ZIP

[zipreader](https://zipreader.org/) est un explorateur non officiel des propositions d’amélioration Zcash. Il propose des ZIP rendus, des demandes de fusion ouvertes, des références d’implémentation et des calendriers de mise à niveau du réseau.

## ZIP de NU7

NU7 est déployé par [ZIP 259](https://zips.z.cash/zip-0259). Il répertorie les ZIP suivants :

- [ZIP 207](https://zips.z.cash/zip-0207) révision 2 : flux de financement
- [ZIP 214](https://zips.z.cash/zip-0214) révision 3 : règles de consensus pour un fonds de développement Zcash
- [ZIP 218](https://zips.z.cash/zip-0218) : intervalle cible de 25 secondes entre les blocs
- [ZIP 235](https://zips.z.cash/zip-0235) : retire de la circulation 60 % des frais de transaction
- [ZIP 237](https://zips.z.cash/zip-0237) : mécanisme de pérennité du réseau
- [ZIP 2003](https://zips.z.cash/zip-2003) : interdit les transactions de version 4
- [ZIP 2008](https://zips.z.cash/zip-2008) : met à jour la liste d’adresses du flux de financement Zcash Community Grants

ZIP 259 indique que NU7 ne déploie ni ZIP 233 ni ZIP 234, et qu’il ne répertorie ni ZIP 226 ni ZIP 227 ; les actifs protégés [Zcash](/zcash-tech/zcash-shielded-assets) n’en font donc pas partie. Consultez la page [Mises à niveau du réseau](/start-here/network-upgrades) pour connaître le bloc d’activation.
