<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5 a été activé sur le réseau principal de Zcash au bloc 1 687 104 (31 mai 2022 UTC).

> **Historique.** Cette page décrit NU5 tel qu’il était lors de son activation, le 31 mai 2022. Des mises à niveau ultérieures du réseau ont pu modifier ces règles. Pour connaître l’état actuel, consultez [Mises à niveau du réseau](/start-here/network-upgrades).

NU5 (Mise à niveau du réseau 5) est la sixième Zcash [mise à niveau du réseau](../start-here/network-upgrades), déployée par [ZIP 252](https://zips.z.cash/zip-0252). Il s’agit d’une mise à niveau cryptographique majeure. Elle a introduit le protocole de paiement protégé Orchard, fondé sur le système de preuve Halo 2, ainsi que les adresses unifiées et un nouveau format de transaction version 5. NU5 a été livré dans la version v5.0.0 de Electric Coin Company zcashd. zcashd a depuis été abandonné ; consultez [Nœuds complets](/zcash-tech/full-nodes).

## En bref

| | |
|---|---|
| **Activation** | Bloc 1 687 104 du réseau principal, 31 mai 2022 (UTC) |
| **Autre nom** | Mise à niveau du réseau 5, sixième mise à niveau du réseau de Zcash |
| **Déployée par** | [ZIP 252](https://zips.z.cash/zip-0252), incluse dans zcashd 5.0.0 |
| **Identifiant de branche de consensus** | c2d6d0b4 |
| **Principaux changements** | Pool protégé Orchard sur Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), adresses unifiées ([ZIP 316](https://zips.z.cash/zip-0316)), transactions version 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Configuration de confiance** | Aucune pour Orchard |
| **Depuis Ironwood** | Orchard est réservé aux dépenses (NU6.3, 28 juillet 2026) |

## Pourquoi c’est important

La fiabilité d’un pool protégé dépend de celle de la configuration qui l’a créé. Les deux premiers pools protégés de Zcash, Sprout et Sapling, ont chacun nécessité une cérémonie ponctuelle de configuration de confiance pour générer leurs paramètres secrets. Si ces paramètres avaient été conservés au lieu d’être détruits, quelqu’un aurait pu créer de faux ZEC sans que personne ne s’en aperçoive. Le pool Orchard de NU5 élimine ce risque grâce au système de preuve Halo 2, qui ne nécessite aucune cérémonie de ce type.

## La configuration de confiance

[Orchard](../zcash-tech/orchard) est le protocole protégé introduit par NU5 et défini dans [ZIP 224](https://zips.z.cash/zip-0224). Il repose sur le système de preuve Halo 2, qui utilise une technique appelée arithmétisation PLONKish sur le cycle de courbes Pallas et Vesta. L’avantage pratique est simple : Halo 2 n’a besoin ni d’une configuration de confiance ni d’une chaîne de référence structurée ; il n’existe donc aucun paramètre secret susceptible d’être utilisé à mauvais escient.

Sprout et Sapling dépendaient tous deux d’une configuration de confiance. Un groupe de personnes a organisé une cérémonie pour générer les paramètres de chaque pool, et il fallait faire confiance au fait qu’au moins l’une d’entre elles avait détruit sa part du secret. Orchard supprime cette hypothèse. Les anciens pools existent toujours après NU5 ; la garantie d’absence de configuration de confiance s’applique donc aux fonds que vous détenez dans le pool Orchard.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## Les changements apportés par NU5

NU5 regroupe plusieurs changements de consensus, tous activés simultanément au bloc 1 687 104.

1. Elle a ajouté le pool protégé Orchard (ZIP 224), le protocole fondé sur Halo 2 décrit ci-dessus.
2. Elle a ajouté le format de transaction version 5 (ZIP 225), une structure remaniée qui sépare les régions transparentes, Sapling et les nouvelles données Orchard. Les champs Sprout ont été supprimés, et l’ancien format version 4 est resté valide après l’activation.
3. Elle a introduit les adresses unifiées et les clés unifiées pour lecture seule (ZIP 316), présentées dans la section suivante.
4. Elle a adopté l’identifiant de transaction non malléable (ZIP 244), une nouvelle méthode de calcul de l’identifiant d’une transaction, qui sépare les actions d’une transaction des preuves et signatures qui l’autorisent.
5. Elle a adopté des encodages canoniques des points Jubjub (ZIP 216) afin d’éliminer les encodages non standard et de préciser les règles déterminant la validité d’une transaction.
6. Elle a permis le relais des transactions version 5 sur le réseau pair à pair (ZIP 239).

NU5 a également mis à jour plusieurs ZIP existants (32, 203, 209, 212, 213, 221 et 401) afin qu’ils tiennent compte du nouveau pool Orchard.

## Adresses unifiées

Avant NU5, chaque pool avait son propre type d’adresse, et l’expéditeur devait savoir lequel vous souhaitiez utiliser. Les adresses unifiées, définies dans [ZIP 316](https://zips.z.cash/zip-0316), changent la donne. Une seule adresse unifiée peut regrouper des récepteurs pour plusieurs pools ; le portefeuille de l’expéditeur choisit alors simplement le meilleur récepteur qu’il prend en charge.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

Les clés unifiées pour lecture seule fonctionnent de la même manière pour la consultation. Elles donnent un accès en lecture seule aux pools couverts par une adresse. Pour en savoir plus, consultez la page [Clés pour lecture seule](../zcash-tech/viewing-keys).

## La place de NU5

NU5 a suivi les mises à niveau antérieures de Zcash : Overwinter, Sapling, Blossom, Heartwood et Canopy. Elle a été activée sur le réseau principal le 31 mai 2022. Le cycle de courbes de Orchard a été choisi parce qu’il prend en charge la récursion, qui constitue un fondement des travaux ultérieurs de mise à l’échelle. NU5 précède directement la série de mises à niveau NU6 et NU6.x, qui s’appuyait sur le pool Orchard avant de le corriger par la suite.

## Explication détaillée

Le problème de la configuration de confiance : Sprout (2016) et Sapling (2018) nécessitaient chacun une cérémonie ponctuelle pour générer des paramètres secrets, et la sécurité reposait sur le fait qu’au moins un participant en détruise sa part. Si tous les participants en avaient secrètement conservé une copie, il aurait été possible de créer de faux ZEC. Orchard supprime entièrement cette hypothèse : Halo 2 n’utilise ni configuration de confiance ni chaîne de référence structurée ; il n’y a donc aucun secret susceptible d’être utilisé à mauvais escient.

NU5 a regroupé plusieurs changements de consensus, activés simultanément : le pool Orchard (ZIP 224), le format de transaction version 5 (ZIP 225), les adresses unifiées (ZIP 316), l’identifiant de transaction non malléable (ZIP 244), les encodages canoniques des points Jubjub (ZIP 216) et le relais pair à pair des transactions v5 (ZIP 239). Elle a également mis à jour les ZIP 32, 203, 209, 212, 213, 221 et 401 afin qu’ils tiennent compte du nouveau pool.

## Analogie visuelle

Les anciens pools ressemblent à des coffres dont la combinaison a été générée lors d’une cérémonie de groupe ponctuelle : vous devez faire confiance au fait que chaque participant en a détruit sa copie. Orchard ressemble à un coffre dont la serrure vérifie à nouveau la combinaison à chaque utilisation : il n’y a ni cérémonie, ni secret principal, ni rien qui aurait pu être conservé. Les adresses unifiées sont comme une carte de visite qui indique toutes les entrées — transparente, Sapling, Orchard — et le visiteur choisit la porte qu’il peut réellement ouvrir.

## Analyse approfondie

Halo 2 utilise l’arithmétisation PLONKish sur le cycle de courbes Pallas et Vesta — deux courbes adaptées aux appariements et complémentaires, ce qui permet la récursion : des preuves qui vérifient d’autres preuves. Cette récursion est le fondement sur lequel s’appuient les travaux ultérieurs de mise à l’échelle de Zcash. La structure des transactions v5 sépare les régions transparentes, Sapling et Orchard, et supprime les champs Sprout ; l’ancien format version 4 est resté valide après l’activation. ZIP 244 recalcule l’identifiant de transaction à partir des actions de la transaction, et non des preuves et signatures qui l’autorisent, ce qui élimine les vecteurs de malléabilité.

## Erreurs fréquentes

- **Croire que NU5 a supprimé la configuration de confiance pour tous les pools.** Seul Orchard n’exige aucune cérémonie ; les paramètres de Sapling existent toujours, si bien que la garantie d’absence de configuration de confiance ne s’applique qu’aux fonds détenus dans Orchard.
- **Penser que les anciennes adresses ou les anciens portefeuilles ne fonctionnent plus.** NU5 a ajouté des options ; les types d’adresse propres à chaque pool et le format de transaction v4 sont restés valides.
- **Confondre Orchard et Halo 2.** Orchard désigne le protocole ou le pool protégé ; Halo 2 est le système de preuve qu’il utilise.
- **Considérer les adresses unifiées comme le seul type d’adresse.** Il s’agit d’un format supplémentaire que vous pouvez adopter si votre portefeuille le prend en charge.
- **Croire que NU5 a modifié l’émission ou la confidentialité existante.** Elle a ajouté un pool et des formats ; ZEC existant et sa confidentialité n’ont pas été modifiés.


## Ce qu’est devenu Orchard

Orchard a fonctionné pendant quatre ans avant qu’une faille ne soit découverte. Fin mai 2026, le chercheur Taylor Hornby a trouvé un bogue de solidité dans le circuit Orchard : une contrainte manquante dans un gadget (CVE-2026-54496), présente depuis NU5. Rien ne prouve que cette faille ait jamais été exploitée.

1. **2 juin 2026 :** un soft fork d’urgence a suspendu les transactions Orchard.
2. **3 juin 2026 :** [NU6.2](/zcash-tech/nu6-2) a corrigé le circuit et réactivé Orchard.
3. **28 juillet 2026 :** [Ironwood (NU6.3)](/zcash-tech/ironwood) a ajouté un nouveau pool protégé. Orchard est devenu réservé aux dépenses : les fonds peuvent en sortir, mais aucune nouvelle valeur ne peut y entrer.

Les adresses unifiées continuent de fonctionner, car Ironwood utilise la même structure de récepteur que Orchard. La page [Halo](/zcash-tech/halo) présente la faille plus en détail.

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Mise à niveau du réseau (NU) | Modification coordonnée des règles de consensus de Zcash, activée à une hauteur de bloc déterminée |
| Orchard | Le pool protégé introduit par NU5, fondé sur le système de preuve Halo 2 |
| Halo 2 | Le système de preuve utilisé par Orchard, qui ne nécessite aucune configuration de confiance |
| Configuration de confiance | Cérémonie ponctuelle qui génère les paramètres secrets d’un pool et dont les participants doivent détruire les éléments |
| Adresse unifiée | Adresse unique pouvant regrouper des récepteurs pour plusieurs pools (ZIP 316) |
| Identifiant de branche de consensus | Identifiant indiquant à quel ensemble de règles une transaction appartient |

## Questions fréquentes

<FaqItem q="Does NU5 change my ZEC or my privacy?">

Non. NU5 a ajouté un nouveau pool protégé et un nouveau format d’adresse. Votre ZEC existant n’est pas affecté, et votre confidentialité n’est pas réduite. À l’époque, transférer des fonds dans Orchard vous donnait accès à un pool qui ne nécessitait aucune configuration de confiance. Orchard n’accepte plus de nouvelle valeur depuis Ironwood (NU6.3) ; les nouveaux fonds protégés sont donc versés dans le pool Ironwood.

</FaqItem>

<FaqItem q="What is Orchard?">

Orchard est le protocole protégé de Zcash, introduit par NU5. Il repose sur le système de preuve Halo 2 et ne nécessite donc aucune cérémonie de configuration de confiance.

</FaqItem>

<FaqItem q="Do I have to do anything?">

Non. Un portefeuille compatible s’occupe de NU5 pour vous. Vous pouvez continuer à utiliser les anciennes adresses et commencer à utiliser des adresses unifiées lorsque votre portefeuille les propose.

</FaqItem>

<FaqItem q="What is a Unified Address?">

Une adresse unique pouvant contenir des récepteurs pour plusieurs pools. Le portefeuille de l’expéditeur choisit le pool qu’il prend en charge ; vous n’avez donc pas besoin de communiquer une adresse différente pour chaque type.

</FaqItem>

<FaqItem q="Does NU5 remove the trusted setup from my older funds?">

Pas rétroactivement. Orchard ne nécessite aucune configuration de confiance, mais les anciens paramètres du pool Sapling existent toujours après NU5. La garantie d’absence de configuration de confiance s’applique aux fonds détenus dans le pool Orchard.

</FaqItem>

<FaqItem q="Did the old transaction format stop working?">

Pas à l’époque. NU5 a ajouté le format version 5, et l’ancien format version 4 est resté valide après l’activation. NU7 a rendu les transactions version 4 invalides lors de son activation, le 6 novembre 2026 ([ZIP 259](https://zips.z.cash/zip-0259), qui déploie ZIP 2003).

</FaqItem>

## Vérifiez votre compréhension

**Sprout et Sapling nécessitaient tous deux une cérémonie de configuration de confiance. Qu’est-ce que le pool Orchard de NU5 a changé à cet égard, et pourquoi est-ce important ?**

Orchard repose sur le système de preuve Halo 2, qui ne nécessite ni configuration de confiance ni chaîne de référence structurée. Cela élimine le risque que des paramètres secrets résiduels soient utilisés pour créer de faux ZEC. Cette garantie s’applique aux fonds détenus dans le pool Orchard. Les anciens paramètres de Sapling existent toujours après NU5.

## Ressources

- [ZIP 252 : Déploiement de la mise à niveau du réseau NU5](https://zips.z.cash/zip-0252)
- [ZIP 224 : Protocole protégé Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225 : Format de transaction version 5](https://zips.z.cash/zip-0225)
- [ZIP 316 : Adresses unifiées et clés unifiées pour lecture seule](https://zips.z.cash/zip-0316)
- [Mise à niveau du réseau 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company : Version 5.0.0zcashd](https://electriccoin.co/blog/new-release-5-0-0/)

## Voir aussi

- [Zcash Mises à niveau du réseau](../start-here/network-upgrades)
- [Pools protégés](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Clés pour lecture seule](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Pages connexes

- [Orchard](./Orchard.md) — fonctionnement du protocole protégé introduit par NU5
- [Halo](./Halo.md) — le système de preuve sans configuration de confiance qui sous-tend Orchard
- [Adresses unifiées](./Unified_Addresses.md) — analyse approfondie de l’adressage ZIP 316
- [Sapling](./Sapling.md) — le pool protégé précédent, toujours lié à sa cérémonie
- [NU6](./NU6.md) — la mise à niveau suivante, fondée sur le pool Orchard
- [zk_SNARKS](./zk_SNARKS.md) — la technologie de divulgation nulle de connaissance sous-jacente

---

Série : [Index des mises à niveau du réseau](../start-here/network-upgrades) · Précédent : [Canopy](../zcash-tech/canopy) · Suivant : [NU6](../zcash-tech/nu6)
