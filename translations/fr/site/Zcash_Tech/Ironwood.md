<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Ironwood

Ironwood a été activé sur le réseau principal Zcash au bloc 3,428,143, le 28 juillet 2026 à UTC, et est actif depuis.

> **Mise à niveau actuelle.** Les outils de migration des portefeuilles sont encore en cours d’évolution : suivez donc les instructions propres à votre portefeuille.

Ironwood est une Zcash [mise à niveau du réseau](../start-here/network-upgrades), officiellement appelée NU6.3, qui introduit un nouveau pool protégé portant le même nom. Un [pool protégé](../using-zcash/shielded-pools) désigne l’ensemble des fonds dont les montants et les propriétaires restent cachés grâce à la [cryptographie à divulgation nulle de connaissance](../zcash-tech/zk-snarks). Ironwood vise à contenir une faille de solidité découverte dans le pool protégé Orchard existant et à donner à la communauté un moyen plus fiable de vérifier l’intégrité de l’offre totale de ZEC. Ses règles de consensus sont définies dans la [ZIP 258](https://zips.z.cash/zip-0258).

## En bref

| | |
|---|---|
| **Activation** | Bloc 3,428,143 du réseau principal, 28 juillet 2026 (UTC) |
| **Nom officiel** | NU6.3, défini dans la [ZIP 258](https://zips.z.cash/zip-0258) |
| **Nouveau pool** | Ironwood, avec la même structure de destinataire que Orchard, afin que les adresses existantes puissent y diriger des fonds |
| **Orchard** | Uniquement pour les dépenses : de la valeur peut en sortir, mais aucune nouvelle valeur ne peut y entrer |
| **Notes** | Les notes Ironwood utilisent un format récupérable en cas de menace quantique ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Pourquoi** | Une faille de solidité dans le circuit Orchard, découverte fin mai 2026 (CVE-2026-54496) et corrigée dans NU6.2 |
| **Exploitation** | Rien n’indique qu’elle ait jamais été exploitée, et l’offre totale n’a pas changé |
| **Déplacement de valeur** | Progressif. Le montant transféré de Orchard à Ironwood est public |

## Pourquoi c’est important

Avec de la monnaie transparente comme le Bitcoin, tout le monde peut vérifier qu’aucune pièce n’a été créée frauduleusement en consultant le registre public. La monnaie protégée masque les montants, vous ne pouvez donc pas simplement les vérifier. La cryptographie elle-même doit garantir que personne ne peut créer de monnaie en secret. Ironwood est important, car une faille a été découverte dans cette garantie pour le pool Orchard. La mise à niveau comble cette lacune et permet à tout le monde de confirmer que l’offre totale de ZEC est toujours intègre.

Vous découvrez Zcash ? Commencez par [Qu’est-ce que ZEC et Zcash](../start-here/what-is-zec-and-zcash) et [Pools protégés](../using-zcash/shielded-pools), puis revenez ici.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Pourquoi Ironwood était nécessaire

Fin mai 2026, le chercheur indépendant en sécurité Taylor Hornby a signalé de manière responsable une faille de solidité dans le pool protégé Orchard, dans le cadre d’un audit du protocole pour [Shielded Labs](../zcash-organizations/shielded-labs). Orchard était alors le pool protégé le plus récent de Zcash, et la faille se trouvait dans une partie à courbe elliptique de son circuit à divulgation nulle de connaissance, qui utilise le système de preuve [Halo](../zcash-tech/halo) 2.

1. Une faille de solidité signifie que les calculs qui prouvent la validité d’une transaction ne la garantissent pas entièrement.
2. En théorie, un attaquant aurait pu exploiter la faille pour créer frauduleusement de la valeur invalide dans le pool Orchard et dépenser des fonds qui ne lui appartenaient pas vraiment, sans laisser de trace qu’un nœud ordinaire aurait pu détecter.
3. Le sas comptable de Zcash plafonnait toujours la quantité de valeur pouvant quitter Orchard, de sorte que l’offre totale ne pouvait pas être gonflée. Toutefois, la cryptographie du pool ne garantissait plus que chaque pièce cachée en son sein soit réelle.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

Les chiffres ci-dessus donnent une représentation simplifiée. La faille réelle se trouvait dans une partie précise des calculs du circuit, et ne correspondait pas à un décompte littéral des pièces entrantes et sortantes. Il faut simplement retenir qu’une faille de solidité peut permettre de créer de la valeur dans le pool sans que cela soit détecté.

Il est important de noter que rien n’indique que la faille ait jamais été exploitée, qu’elle ait eu un impact sur les fonds des utilisateurs ou que l’offre totale de ZEC ait changé. Elle a été découverte lors de recherches en sécurité et corrigée avant tout préjudice connu.

## La réponse

La communauté Zcash a déployé les correctifs par étapes plutôt qu’en une seule fois.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. Le 2 juin 2026, un soft fork d’urgence a temporairement désactivé les transactions Orchard le temps de préparer un correctif complet.
2. Le 3 juin, le hard fork NU6.2 a corrigé le circuit Orchard lui-même, comblant ainsi la faille de solidité sous-jacente.
3. La mise à niveau NU6.3, Ironwood, introduit un nouveau pool protégé et un point de contrôle public afin que la valeur puisse sortir de l’ancien pool Orchard tout en étant entièrement vérifiée.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Fonctionnement du pool Ironwood

NU6.2 a sécurisé le circuit Orchard pour toutes les nouvelles transactions, mais la valeur créée selon les anciennes règles se trouve toujours dans le pool Orchard. Ironwood offre à cette valeur une destination claire et un moyen de la vérifier au fur et à mesure de son déplacement.

Le pool Ironwood est le pool de valeur protégée créé par NU6.3 au bloc 3,428,143. Il repose sur le circuit corrigé et utilise un format de note récupérable en cas de menace quantique (une mesure de compatibilité future : si les [ordinateurs quantiques](../zcash-tech/post-quantum-security) venaient à casser la cryptographie à courbe elliptique actuelle, ce format permettrait au réseau de vérifier qu’une note récupérée correspond à une vraie note plutôt qu’à une note frauduleuse. Il ne rend pas les dépenses sûres après l’avènement de l’informatique quantique, et le processus de récupération n’est pas encore défini), défini dans la [ZIP 2005](https://zips.z.cash/zip-2005).

1. Après l’activation, l’ancien pool Orchard ne peut servir qu’aux dépenses : aucune nouvelle valeur ne peut y entrer.
2. La valeur nouvellement protégée est plutôt transférée dans Ironwood.
3. Dans Ironwood, les transactions protégées ZEC préservent la confidentialité en masquant l’expéditeur, le destinataire et le montant. Le transfert de ZEC de Orchard vers Ironwood révèle le montant transféré.

## Le sas comptable

Le sas comptable est un élément clé de Ironwood : il s’agit d’un point de contrôle comptable que chaque pièce doit franchir lorsqu’elle passe de l’ancien pool Orchard au pool Ironwood.

> Pour la monnaie cachée, un sas comptable joue le même rôle qu’une porte vitrée pour un coffre-fort bancaire. Vous ne pouvez toujours pas voir ce qu’il y a à l’intérieur, mais vous pouvez compter exactement ce qui y entre et ce qui en sort.

1. Les fonds qui quittent Orchard sont comptabilisés à un point de vérification public avant d’entrer dans Ironwood.
2. Tout le monde peut ainsi vérifier la quantité de ZEC transférée, ce qui renforce la confiance dans l’offre réelle en circulation.
3. Si de la ZEC contrefaite avait été créée à la suite de la faille, cette comptabilité de migration permettrait de la repérer.

Les sas comptables ne sont pas nouveaux dans Zcash. Le réseau en a déjà utilisé aux frontières des pools Sprout, Sapling et Orchard, afin que les transferts de valeur entre les pools puissent être vérifiés et qu’aucun pool ne puisse libérer plus de valeur qu’il n’en a légitimement reçu.

Les règles de consensus exigent également que le solde de valeur de Orchard ne puisse jamais être négatif, ce qui empêche toute nouvelle valeur d’y entrer.

## Ce que les utilisateurs doivent faire

Les portefeuilles et les logiciels de nœud gèrent automatiquement la majeure partie du processus, mais le changement pratique est simple : avec le temps, transférez vos fonds protégés de l’ancien pool Orchard vers le pool Ironwood en passant par le sas comptable. Le montant de chaque transfert est indiqué sur la blockchain. Certains portefeuilles, comme Cake Wallet, répartissent le solde en montants arrondis et étalent les transferts dans le temps pour qu’ils soient plus difficiles à relier. Suivez les instructions de votre fournisseur de portefeuille et veillez à utiliser une version prise en charge de votre logiciel.

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Pool protégé | Ensemble des fonds dont les montants et les propriétaires sont masqués par la cryptographie à divulgation nulle de connaissance |
| Faille de solidité | Faille qui permet à une transaction invalide de réussir la vérification de la preuve comme si elle était valide |
| Sas comptable | Point de contrôle public qui comptabilise les transferts de valeur entre les pools afin que l’offre reste vérifiable |
| Uniquement pour les dépenses | Se dit d’un pool depuis lequel vous pouvez dépenser des fonds, mais auquel vous ne pouvez pas ajouter de nouvelle valeur |
| Mise à niveau du réseau (NU) | Modification coordonnée des règles de consensus de Zcash, activée à une hauteur de bloc définie |
| Note récupérable en cas de menace quantique | Format de note qui permettra au réseau de vérifier ultérieurement les notes récupérées par rapport à des notes réelles si les ordinateurs quantiques cassent la cryptographie actuelle. Le processus de récupération n’est pas encore défini |

## Questions fréquentes

<FaqItem q="Mon portefeuille ZEC a-t-il été touché ?">

Non. Rien n’indique que la faille ait jamais été exploitée, qu’elle ait eu un impact sur les fonds des utilisateurs ou que l’offre totale ait changé.

</FaqItem>

<FaqItem q="Dois-je faire quelque chose ?">

Veillez à utiliser une version prise en charge de votre portefeuille et de votre logiciel de nœud. Lorsque vous dépensez des fonds Orchard, ils sont transférés dans Ironwood, et le montant transféré est public. Certains portefeuilles proposent une migration qui envoie des montants standard au fil du temps, ce qui rend votre solde plus difficile à relier. Suivez les instructions de votre fournisseur de portefeuille.

</FaqItem>

<FaqItem q="Puis-je laisser mes ZEC dans Orchard ?">

Les fonds qui se trouvent dans Orchard restent à vous et peuvent en sortir lorsque vous les dépensez, mais aucune nouvelle valeur ne peut y entrer. Les sources consultées pour cette page ne mentionnent aucune date limite de migration : consultez donc les instructions de votre portefeuille.

</FaqItem>

<FaqItem q="Zcash est-il toujours privé ?">

Oui. Les paiements effectués dans Ironwood masquent l’expéditeur, le destinataire et le montant, comme le faisaient les paiements Orchard. Le montant transféré entre les pools, par exemple de Orchard à Ironwood, est public. Cette mise à niveau vise à préserver l’intégrité de l’offre.

</FaqItem>

<FaqItem q="La faille a-t-elle déjà été exploitée ?">

Rien ne l’indique. Elle a été découverte lors de recherches en sécurité, signalée de manière responsable et corrigée avant tout préjudice connu.

</FaqItem>

<FaqItem q="Qu’adviendra-t-il de l’ancien pool Orchard ?">

Il ne pourra servir qu’aux dépenses. Aucune nouvelle valeur ne pourra y entrer, et la valeur qui s’y trouve déjà sera transférée dans Ironwood en passant par le sas comptable, où la migration fera l’objet d’une vérification publique.

</FaqItem>

## Vérifiez votre compréhension

**Si la ZEC à l’intérieur des pools protégés est masquée, comment peut-on confirmer que la faille Orchard n’a pas secrètement gonflé l’offre totale ?**

Grâce au sas comptable. Chaque pièce qui quitte l’ancien pool Orchard est comptabilisée à un point de contrôle public lorsqu’elle entre dans Ironwood. Si une quantité de valeur supérieure à celle qui y était entrée légitimement tentait d’en sortir, les comptes ne seraient pas équilibrés. Toute monnaie contrefaite que la faille aurait pu créer serait donc repérée à ce point de passage.

## Ressources

- [ZIP 258 : Déploiement de la mise à niveau du réseau NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257 : Déploiement de l’atténuation temporaire de la vulnérabilité Orchard et de la mise à niveau du réseau NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005 : Ironwood Récupérabilité quantique](https://zips.z.cash/zip-2005)
- Documentation [Ironwood](https://zcash.github.io/ironwood/)
- [ZIP 229 : Format de transaction version 6](https://zips.z.cash/zip-0229)
- [Ironwood : Un nouveau pool protégé pour Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Voir aussi

- [Zcash Mises à niveau du réseau](../start-here/network-upgrades)
- [Pools protégés](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Sécurité post-quantique](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [Qu’est-ce que ZEC et Zcash](../start-here/what-is-zec-and-zcash)

---

Série : [Index des mises à niveau du réseau](../start-here/network-upgrades) · Précédent : [NU6.2](../zcash-tech/nu6-2) · Suivant : [NU7](../zcash-tech/nu7)
