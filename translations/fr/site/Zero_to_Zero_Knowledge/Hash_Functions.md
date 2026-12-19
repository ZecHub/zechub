# Zero to Zero Knowledge : fonctions de hachage

**Série :** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Cette série présente les éléments fondamentaux des protocoles qui préservent la confidentialité. La partie 1 porte sur les fonctions de hachage, un outil élémentaire de la cryptographie utilisé par les blockchain pour relier les blocs, engager des données et dériver des clés. Les pages suivantes de la série s’appuient sur les propriétés décrites ici.

## Fonctionnement d’une fonction de hachage

Une fonction de hachage prend une entrée de longueur quelconque et produit une sortie de longueur fixe.

| Terme | Signification |
|---|---|
| Message | L’entrée à hacher |
| Fonction de hachage | L’algorithme qui traite l’entrée |
| Valeur de hachage (empreinte) | La sortie de longueur fixe |

Modifiez un seul caractère de l’entrée, et la sortie changera complètement. Vous pouvez essayer avec un [outil de hachage en ligne](https://cryptii.com/pipes/hash-function) : saisissez du texte et comparez les sorties de différents algorithmes.

## Propriétés d’une fonction de hachage cryptographique

| Propriété | Signification |
|---|---|
| Déterministe | La même entrée produit toujours la même sortie |
| Résistance à la préimage (à sens unique) | Étant donné une valeur de hachage, il est irréalisable de trouver une entrée qui la produit |
| Résistance à la seconde préimage | Étant donné une entrée, il est irréalisable d’en trouver une autre qui produit le même hachage |
| Résistance aux collisions | Il est irréalisable de trouver deux entrées différentes qui produisent le même hachage |

Les fonctions de hachage réelles sont évaluées selon ces propriétés. Lorsqu’une fonction perd l’une d’elles dans la pratique, elle ne doit pas être utilisée pour la sécurité.

## Fonctions de hachage courantes

| Fonction | Remarques |
|---|---|
| SHA-256 (famille SHA-2) | Utilisée par Bitcoin ; largement déployée |
| SHA-3 (Keccak) | La norme NIST la plus récente, conçue différemment de SHA-2 |
| BLAKE2b | Rapide et sécurisée. Zcash l’utilise, par exemple pour la dérivation de clés [ZIP 32](https://zips.z.cash/zip-0032) et les identifiants de transaction [ZIP 244](https://zips.z.cash/zip-0244). Consultez [blake2.net](https://www.blake2.net) |
| MD5 | **Cassé.** Des collisions pratiques existent, il ne doit donc pas être utilisé pour la sécurité. Il ne subsiste que comme somme de contrôle rapide, sans fonction de sécurité |

## Utilisations des fonctions de hachage

### Vérifications d’intégrité

Une somme de contrôle vous permet de vérifier qu’un fichier n’a pas été modifié ou corrompu. Lorsque vous téléchargez un logiciel de portefeuille, comparer le hachage publié à celui de votre fichier permet de vérifier s’ils correspondent.

### Arbres de Merkle

Un arbre Merkle (de hachage) associe à chaque feuille le hachage d’un bloc de données, et à chaque branche le hachage de ses enfants. La racine constitue un engagement court envers l’ensemble des données : il est possible de prouver qu’une feuille en fait partie en suivant un court chemin de hachages. Les arbres de Merkle permettent aux pairs d’un réseau de vérifier que les données reçues n’ont pas été modifiées.

### L’arbre d’engagement des notes d’Zcash

Les pools protégés conservent leurs engagements de note dans un arbre de Merkle. Une personne qui dépense prouve, au moyen d’une preuve à divulgation nulle de connaissance, que sa note est une feuille de l’arbre sans révéler laquelle. L’arbre est construit à partir de hachages conçus pour être peu coûteux à vérifier dans les preuves : les hachages Pedersen dans Sapling et Sinsemilla dans Orchard. La confidentialité provient des engagements et de la preuve ; l’arbre est la référence par rapport à laquelle la preuve est vérifiée.

### Hachages de bloc

Dans les chaînes de type Bitcoin, chaque en-tête de bloc contient le hachage du bloc précédent, la racine Merkle des transactions du bloc, un horodatage, la cible de difficulté et un nonce. L’en-tête est haché avec SHA-256 en double. Modifier un bloc antérieur changerait tous les hachages qui le suivent, ce qui rend la chaîne immuable dans la pratique.

### Preuve de travail : Equihash

Le minage de Zcash utilise Equihash, un algorithme de preuve de travail à forte intensité mémoire fondé sur le problème généralisé de l’anniversaire. Consultez [Equihash : Preuve de travail asymétrique fondée sur le problème généralisé de l’anniversaire](https://eprint.iacr.org/2015/946).

## Pour aller plus loin

- [Fonction de hachage (Wikipédia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge) : la série complète
