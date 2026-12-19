<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Heartwood

Heartwood a été activée sur le réseau principal de Zcash au bloc 903,000 (16 juillet 2020 UTC).

> **Notice historique.** Cette page décrit Heartwood tel qu’il était lors de son activation, le 16 juillet 2020. Des mises à niveau ultérieures du réseau ont peut-être modifié ces règles. Pour connaître l’état actuel, consultez la page [Mises à niveau du réseau](/start-here/network-upgrades).

Heartwood est une Zcash mise à niveau du réseau [](../start-here/network-upgrades), un hard fork des règles de consensus dont le déploiement est défini dans [ZIP 250](https://zips.z.cash/zip-0250). Elle regroupait deux changements fonctionnels : [ZIP 213](https://zips.z.cash/zip-0213) (coinbase protégée Coinbase) et [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood était la quatrième mise à niveau majeure du réseau de Zcash, soutenue conjointement par le [Electric Coin Company](../zcash-organizations/electric-coin-company) et la [Zcash Foundation](../zcash-organizations/zcash-foundation). Comme chaque mise à niveau Zcash, elle a défini un nouvel identifiant de branche de consensus, une balise qui assure une protection contre la relecture dans les deux sens : une transaction créée selon les nouvelles règles ne peut pas être rejouée sur l’ancienne chaîne, et inversement.

Heartwood a été activée à une hauteur de bloc déterminée (903,000), et non à une heure précise.

## En bref

| | |
|---|---|
| **Activation** | Bloc 903,000 du réseau principal, 16 juillet 2020 (UTC) |
| **Déploiement défini par** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **Identifiant de branche de consensus** | f5b9230b |
| **Coinbase protégée** | [ZIP 213](https://zips.z.cash/zip-0213) : les mineurs peuvent recevoir leur paiement dans des sorties Sapling. L’adresse et la valeur sont publiques. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221) : les en-têtes de bloc s’engagent sur une Mountain Range Merkle, pour permettre aux clients légers de produire des preuves plus petites |
| **Soutenu par** | Electric Coin Company et Zcash Foundation |
| **Coinbase transparente** | Toujours autorisée, le paiement protégé est donc facultatif |

## Pourquoi c’est important

Les mineurs gagnent des ZEC nouvellement créés chaque fois qu’ils minent un bloc. Avant Heartwood, ces revenus devaient être versés à une adresse transparente, qui est publique. N’importe qui pouvait voir combien un mineur avait gagné et où les fonds étaient ensuite envoyés. Heartwood a permis de verser cette récompense plutôt à une adresse protégée Sapling. La récompense elle-même n’est pas cachée : ZIP 213 exige que son adresse et sa valeur soient publiques. La protection change le fait que les dépenses ultérieures ne révèlent pas quand les fonds sont transférés. Heartwood a également modifié les en-têtes de bloc pour prendre en charge FlyClient, qui permet aux clients légers de vérifier la preuve de travail à l’aide de preuves beaucoup plus petites.

## Coinbase protégée

La transaction coinbase est la transaction spéciale qui verse la récompense de bloc. Avant Heartwood, ses sorties devaient être transparentes, de sorte que les ZEC nouvellement créés d’un mineur étaient toujours versés à une adresse publique. Heartwood a modifié les règles de consensus afin que, selon les termes de ZIP 213, les transactions coinbase puissent contenir des sorties Sapling. En termes simples, les mineurs peuvent désormais recevoir leurs récompenses directement à des adresses protégées Sapling. Les sorties coinbase transparentes restent prises en charge : il s’agit donc d’une nouvelle option, et non d’un changement obligatoire. Toutefois, les nouvelles sorties ne sont pas cachées : ZIP 213 exige qu’elles puissent être récupérées à l’aide d’une clé pour lecture seule sortante fixe. Leurs adresses de destination et leurs valeurs sont donc publiques, et les mineurs peuvent inscrire du texte permettant de les identifier dans le champ mémo. Seule la dépense ultérieure de la récompense reste non liée. Après NU5, les adresses Orchard ont également pu être utilisées pour la coinbase.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## Pourquoi Sapling d’abord

La coinbase protégée cible spécifiquement les sorties Sapling, et ce n’est pas un hasard. ZIP 213 explique que la mise à niveau Sapling a apporté des changements architecturaux et des améliorations de performance qui ont rendu possible la protection directe des fonds dans la transaction coinbase. La protection de la coinbase avait été bloquée en partie pour simplifier les implémentations et parce que les transactions protégées exigeaient beaucoup de ressources. Les améliorations de performance de Sapling l’ont rendue possible. Sapling avait lui-même étendu l’ancienne règle qui interdisait les sorties coinbase protégées, afin qu’elle s’applique également aux sorties Sapling, et Heartwood assouplit cette règle pour les autoriser. C’est un bon exemple de la façon dont les mises à niveau Zcash s’appuient les unes sur les autres : les mécanismes mis en place par une mise à niveau deviennent le fondement de la suivante.

## FlyClient

Heartwood a également modifié les données auxquelles l’en-tête de bloc s’engage. Le champ d’en-tête précédemment nommé hashFinalSaplingRoot a été réaffecté et renommé hashLightClientRoot. Il s’engage désormais sur la racine d’une Mountain Range Merkle, une structure cumulative bâtie à partir des données d’en-tête et des métadonnées des blocs depuis l’activation de la mise à niveau précédente du réseau, telles que les horodatages, les cibles de difficulté, les racines Sapling, le travail cumulé et le nombre de transactions. ZIP 221 indique que cela réduit le nombre d’en-têtes dont un client léger a besoin, passant d’un nombre linéaire à un nombre logarithmique par rapport à la longueur de la chaîne, avec une vérification correcte à forte probabilité. Le document note également que des preuves plus petites pourraient permettre d’utiliser des preuves SPV Zcash sur d’autres chaînes. NU5 a ensuite renommé de nouveau le champ, en hashBlockCommitments (ZIP 244).

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## La place de Heartwood

Heartwood est une étape dans une série de mises à niveau Zcash, chacune apportant un élément sur lequel s’appuie la suivante. Overwinter et Sapling sont arrivées en 2018, Blossom en 2019, puis Heartwood en 2020 au bloc 903,000. Canopy a suivi plus tard en 2020, au bloc 1,046,400. Sapling est le maillon clé de cette chaîne pour Heartwood : ZIP 213 cite ses améliorations de performance comme la raison pour laquelle la coinbase protégée est devenue possible.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Explication fondamentale

Avant Heartwood, les ZEC nouvellement créés d’un mineur devaient être versés à une adresse transparente. N’importe qui pouvait donc voir ses revenus et suivre la destination des fonds. ZIP 213 a assoupli la règle de consensus afin que la transaction coinbase puisse verser des sorties Sapling, préservant la confidentialité du paiement du mineur dès sa création. Cette règle cible spécifiquement Sapling, car la génération de preuves efficace de Sapling a rendu possible la protection dans la transaction coinbase ; les preuves lourdes de Sprout ne le permettaient pas.

ZIP 221 a réaffecté le champ d’en-tête hashFinalSaplingRoot sous le nom hashLightClientRoot. Il s’engage désormais sur une Mountain Range Merkle bâtie à partir des données d’en-tête des blocs précédents : horodatages, cibles de difficulté, racines Sapling, travail cumulé et nombre de transactions. Un client léger ou une autre chaîne peut alors vérifier la preuve de travail de Zcash à l’aide d’une petite preuve, au lieu de télécharger chaque bloc.

## Analogie visuelle

Avant : la paie de chaque mineur était affichée sur un tableau public — tout le monde pouvait lire le montant et suivre le parcours des fonds. Après : la paie peut arriver dans une enveloppe scellée. Et chaque nouveau bloc porte désormais un sceau de cire compact qui résume tous les blocs précédents, afin qu’un inconnu puisse vérifier d’un coup d’œil toute la chaîne de travail, au lieu de lire chaque page.

## Analyse approfondie

Le changement de règle s’inscrivait dans une évolution : Sapling avait étendu l’interdiction initiale de la coinbase protégée pour qu’elle couvre également les sorties Sapling, et Heartwood a levé cette restriction pour les autoriser — un exemple clair des mécanismes mis en place par une mise à niveau qui deviennent le fondement de la suivante. L’engagement MMR est utile pour les portefeuilles légers et l’intégration inter-chaînes, où la vérification du travail de Zcash nécessitait auparavant de télécharger la chaîne complète. L’identifiant de branche de consensus ajouté lors de l’activation assure une protection contre la relecture dans les deux sens : une transaction créée selon les nouvelles règles ne peut pas être rejouée sur l’ancienne chaîne, et inversement.

## Erreurs courantes

- **Penser que la coinbase protégée est devenue obligatoire.** Les sorties coinbase transparentes restent valides ; les mineurs ont le choix.
- **Supposer que Sprout peut recevoir une coinbase protégée.** Seules les sorties Sapling sont autorisées ; la génération de preuves de Sprout exigeait trop de ressources.
- **Croire que FlyClient rend les nœuds complets inutiles.** Elle sert aux clients légers et aux vérificateurs inter-chaînes ; les nœuds complets restent les piliers du réseau.
- **Chercher une heure d’activation précise.** L’activation était définie au bloc 903,000, donc l’heure exacte varie.
- **Confondre hashLightClientRoot avec l’ancien hashFinalSaplingRoot.** Le même champ a été réaffecté et renommé.


## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Mise à niveau du réseau (NU) | Modification coordonnée des règles de consensus de Zcash, activée à une hauteur de bloc déterminée |
| Transaction Coinbase | Transaction spéciale de chaque bloc qui verse la récompense de bloc |
| Adresse protégée Sapling | Type d’adresse privée Zcash introduit par la mise à niveau Sapling |
| Coinbase protégée | Changement Heartwood qui permet de verser les récompenses de bloc à des adresses protégées Sapling |
| FlyClient | Méthode permettant aux clients légers de vérifier la preuve de travail avec de petites preuves |
| Mountain Range Merkle (MMR) | Résumé cumulatif des blocs passés auquel l’en-tête de bloc s’engage |
| Identifiant de branche de consensus | Balise indiquant les règles de mise à niveau suivies par une transaction, utilisée pour la protection contre la relecture |

## Questions fréquentes

<FaqItem q="Does Heartwood change my ZEC or my privacy?">

Non. Heartwood n’a pas modifié vos fonds existants. Cette mise à niveau a donné aux mineurs la possibilité de recevoir leurs récompenses à des adresses protégées et a amélioré la prise en charge des clients légers. Vos soldes et vos transactions protégées ne sont pas affectés.

</FaqItem>

<FaqItem q="What is shielded coinbase?">

La coinbase est la transaction qui verse une récompense de bloc. Heartwood permet de verser cette récompense à une adresse protégée Sapling plutôt qu’à une adresse transparente. L’adresse et la valeur de la sortie sont publiques.

</FaqItem>

<FaqItem q="Do miners have to receive rewards shielded now?">

Non. La coinbase protégée est facultative. Les sorties coinbase transparentes restent prises en charge, les mineurs peuvent donc choisir l’une ou l’autre option.

</FaqItem>

<FaqItem q="Why does shielded coinbase use Sapling and not the older Sprout pool?">

Parce que les améliorations de performance de Sapling l’ont rendue possible. L’interdiction antérieure de la coinbase protégée avait également été étendue aux sorties Sapling pour simplifier la mise à niveau précédente, et Heartwood l’a levée.

</FaqItem>

<FaqItem q="What changed for light clients?">

L’en-tête de bloc s’engage désormais sur une Mountain Range Merkle couvrant les blocs passés, au moyen du champ hashLightClientRoot. Les clients légers et les autres chaînes peuvent ainsi vérifier la preuve de travail de Zcash à l’aide de preuves de taille logarithmique, sans avoir à traiter chaque en-tête.

</FaqItem>

## Vérifiez votre compréhension

**Avant Heartwood, pourquoi la récompense de bloc versée à un mineur était-elle visible publiquement, et qu’est-ce que Heartwood a changé ?**

Les sorties Coinbase devaient être transparentes, de sorte que la récompense nouvellement créée d’un mineur était toujours versée à une adresse transparente publique que n’importe qui pouvait consulter. Heartwood a modifié les règles de consensus (ZIP 213) afin que les transactions coinbase puissent contenir des sorties Sapling, permettant aux mineurs de recevoir leurs récompenses directement à des adresses protégées.

## Ressources

- [ZIP 250 : Déploiement de la mise à niveau du réseau Heartwood](https://zips.z.cash/zip-0250)
- [ZIP 213 : Coinbase protégée Coinbase](https://zips.z.cash/zip-0213)
- [ZIP 221 : FlyClient - Changements au niveau du consensus](https://zips.z.cash/zip-0221)
- Mise à niveau du réseau [Heartwood](https://z.cash/upgrade/heartwood/)

## Voir aussi

- [ZcashMises à niveau du réseau](../start-here/network-upgrades)
- [Pools protégés](../using-zcash/shielded-pools)
- [Portefeuilles](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Zcash Foundation](../zcash-organizations/zcash-foundation)

## Pages associées

- [Sapling](./Sapling.md) — les mécanismes efficaces qui ont rendu possible la coinbase protégée
- [Canopy](./Canopy.md) — la mise à niveau suivante de la série
- [Nœuds complets](./Full_Nodes.md) — ce que la vérification complète permet toujours
- [Ce qu’un explorateur de blocs peut voir](./What_a_Block_Explorer_Can_See.md) — ce que révèle la coinbase transparente par rapport à la coinbase protégée

---

Série : index des [mises à niveau du réseau](../start-here/network-upgrades) · Précédent : [Blossom](../zcash-tech/blossom) · Suivant : [Canopy](../zcash-tech/canopy)
