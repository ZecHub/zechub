# Zero to Zero Knowledge : Fonctions de hachage

**Série :** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Cette série présente les éléments fondamentaux des protocoles qui préservent la confidentialité. La première partie porte sur les fonctions de hachage, un outil de base de la cryptographie utilisé par les blockchains pour relier les blocs, engager des données et dériver des clés. Les pages suivantes de la série s’appuient sur les propriétés décrites ici.

## Rôle d’une fonction de hachage

Une fonction de hachage prend une entrée de longueur quelconque et produit une sortie de longueur fixe.

| Terme | Signification |
|---|---|
| Message | L’entrée à hacher |
| Fonction de hachage | L’algorithme qui traite l’entrée |
| Valeur de hachage (empreinte) | La sortie de longueur fixe |

Modifiez un seul caractère de l’entrée : la sortie change complètement. Vous pouvez essayer avec un [outil de hachage en ligne](https://cryptii.com/pipes/hash-function) : saisissez un texte quelconque et comparez les sorties de différents algorithmes.

## Propriétés d’une fonction de hachage cryptographique

| Propriété | Signification |
|---|---|
| Déterministe | La même entrée donne toujours la même sortie |
| Résistance à la préimage (à sens unique) | À partir d’une valeur de hachage, il est impossible en pratique de trouver une entrée qui la produit |
| Résistance à la seconde préimage | À partir d’une entrée, il est impossible en pratique d’en trouver une autre ayant le même hachage |
| Résistance aux collisions | Il est impossible en pratique de trouver deux entrées différentes ayant le même hachage |

Les fonctions de hachage réelles sont évaluées selon ces propriétés. Lorsqu’une fonction perd l’une d’elles en pratique, elle ne doit plus être utilisée pour la sécurité.

## Fonctions de hachage courantes

| Fonction | Notes |
|---|---|
| SHA-256 (famille SHA-2) | Utilisée par Bitcoin ; largement déployée |
| SHA-3 (Keccak) | La norme NIST la plus récente, conçue différemment de SHA-2 |
| BLAKE2b | Rapide et sécurisée. Zcash l’utilise, par exemple pour la dérivation de clés [ZIP 32](https://zips.z.cash/zip-0032) et les identifiants de transaction [ZIP 244](https://zips.z.cash/zip-0244). Consultez [blake2.net](https://www.blake2.net) |
| MD5 | **Cassée.** Des collisions pratiques existent ; elle ne doit donc pas être utilisée pour la sécurité. Elle ne subsiste que comme somme de contrôle rapide, sans usage sécuritaire |

## Utilisations des fonctions de hachage

### Vérifications d’intégrité

Une somme de contrôle vous permet de confirmer qu’un fichier n’a pas été modifié ni corrompu. Lorsque vous téléchargez un logiciel de portefeuille, comparez le hachage publié à celui de votre fichier pour vérifier qu’ils correspondent.

### Arbres Merkle

Un arbre Merkle (de hachage) associe à chaque feuille le hachage d’un bloc de données, et à chaque branche le hachage de ses enfants. La racine constitue un engagement succinct envers toutes les données : il est possible de prouver qu’une feuille en fait partie à l’aide d’un court chemin de hachages. Les arbres Merkle permettent aux pairs d’un réseau de vérifier que les données reçues n’ont pas été altérées.

### Arbre d’engagement des notes Zcash

Les pools protégés conservent leurs engagements de note dans un arbre Merkle. Un dépensier prouve, au moyen d’une preuve à divulgation nulle de connaissance, que sa note est une feuille de l’arbre, sans révéler laquelle. L’arbre est construit à partir de hachages conçus pour être peu coûteux à vérifier dans les preuves : les hachages Pedersen dans Sapling et Sinsemilla dans Orchard. La confidentialité découle des engagements et de la preuve ; l’arbre est l’élément auquel la preuve est comparée.

### Hachages des blocs

Dans les chaînes de type Bitcoin, l’en-tête de chaque bloc contient le hachage du bloc précédent, la racine Merkle des transactions du bloc, un horodatage, la cible de difficulté et un nonce. L’en-tête est haché à l’aide de SHA-256 appliqué deux fois. Modifier un bloc antérieur changerait tous les hachages qui le suivent, ce qui rend la chaîne immuable en pratique.

### Preuve de travail : Equihash

Le minage Zcash utilise Equihash, un algorithme de preuve de travail à forte consommation de mémoire fondé sur le problème généralisé des anniversaires. Consultez [Equihash](/zcash-tech/equihash) pour comprendre le fonctionnement du casse-tête et l’utilisation qu’en fait Zcash. Consultez [Equihash : Preuve de travail asymétrique fondée sur le problème généralisé des anniversaires](https://eprint.iacr.org/2015/946).

## Pour aller plus loin

- [Fonction de hachage (Wikipédia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge) : la série complète
