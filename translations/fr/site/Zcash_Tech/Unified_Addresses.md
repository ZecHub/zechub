[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Validation des adresses unifiées (ZIP 316)

## En bref

- Une adresse unifiée (UA) est une chaîne de caractères qui contient un ou plusieurs récepteurs : transparent, Sapling ou Orchard.
- Le décodage comporte quatre étapes : Bech32m, l’inversion de F4Jumble, la vérification du remplissage et l’analyse des récepteurs.
- Une chaîne décodable peut tout de même être invalide. ZIP 316 énumère les règles que tous les logiciels consommateurs doivent appliquer.
- Les adresses qui commencent par `u1` suivent Revision 0 de ZIP 316, qui est actif. Revision 2 ajoute les préfixes `zu` et `tu` et est toujours à l’état de projet en décembre 2026.
- Il n’existe pas de type de récepteur Ironwood. Depuis NU6.3, les portefeuilles envoient les paiements destinés à un récepteur Orchard vers le pool Ironwood.

## Explication détaillée

Ce guide est destiné à l’apprentissage. Il ne comprend ni décodeur ni bibliothèque de paiement. Pour tout ce qui gère des fonds réels, suivez [ZIP 316](https://zips.z.cash/zip-0316) et utilisez les implémentations maintenues dont les liens figurent ci-dessous.

### Pourquoi le décodage Bech32m ne suffit pas

Une UA est écrite en Bech32m, mais les octets qu’elle contient sont brouillés. Avant l’encodage, ZIP 316 applique à l’ensemble de la charge utile une transformation réversible appelée **F4Jumble**. Toute modification de la charge utile affecte l’ensemble de celle-ci.

Cela protège contre deux attaques. Dans la première, un attaquant crée une adresse dont les premiers et les derniers caractères correspondent aux vôtres. Dans la seconde, un attaquant modifie votre adresse de sorte qu’elle reste décodable, mais perde son récepteur protégé. F4Jumble rend ces deux attaques beaucoup plus coûteuses.

Cette protection ne fonctionne que si votre logiciel exécute toutes les étapes et vérifications du décodage.

### Étape 1 : décoder Bech32m et vérifier le réseau

- Lisez la partie lisible par un humain (HRP), le texte situé avant le dernier `1`. Pour Revision 0, il s’agit de `u` sur Mainnet et de `utest` sur Testnet. Les adresses Mainnet commencent par `u1`.
- Vérifiez la somme de contrôle Bech32m. Rejetez les chaînes dont la somme de contrôle n’est valide qu’en Bech32.
- Rejetez les chaînes qui mélangent les majuscules et les minuscules.
- Désactivez la limite de 90 caractères de la norme Bech32 originale, car les UA sont généralement plus longues.
- Convertissez les valeurs sur 5 bits en octets sur 8 bits. Les bits restants doivent être nuls, et ne pas dépasser quatre.

### Étape 2 : inverser F4Jumble

F4Jumble est une construction de Feistel à 4 tours fondée sur la fonction de hachage BLAKE2b.

- **Longueur d’entrée :** ZIP 316 accepte de 38 à 4 194 368 octets. Revision 0 fixait à l’origine la longueur minimale à 48 octets ; les deux longueurs minimales sont autorisées pour une adresse Revision 0.
- **Séparation :** la partie gauche fait `min(64, floor(length / 2))` octets ; la partie droite correspond au reste.
- **Fonctions de hachage :** G et H utilisent les préfixes de personnalisation `UA_F4Jumble_G` et `UA_F4Jumble_H`, suivis du numéro de tour et, pour G, d’un compteur de blocs.
- **Ordre :** l’encodage exécute G(0), H(0), G(1), H(1). Le décodage exécute H(1), G(1), H(0), G(0).

### Étape 3 : vérifier et retirer le remplissage

Avant le brouillage, l’encodeur ajoute 16 octets à la fin : la HRP en ASCII minuscule, complétée par des octets nuls.

- Comparez les 16 derniers octets au remplissage attendu pour la HRP de l’étape 1.
- S’ils diffèrent, rejetez l’adresse ; s’ils correspondent, retirez-les.

### Étape 4 : analyser les éléments

Les octets restants forment une liste d’éléments `(typecode, length, content)`. Le code de type et la longueur sont des entiers compactSize qui occupent un octet pour les petites valeurs. Les deux doivent être inférieurs ou égaux à `0x2000000`. Rejetez les valeurs supérieures.

| Code de type | Récepteur | Longueur du contenu |
|---|---|---|
| `0x00` | Transparent (P2PKH) | 20 octets |
| `0x01` | Transparent (P2SH) | 20 octets |
| `0x02` | Sapling | 43 octets |
| `0x03` | Orchard | 43 octets |

Vérifiez que la longueur de chaque récepteur connu correspond au tableau. Rejetez les éléments tronqués et les octets supplémentaires à la fin.

### Quel récepteur utiliser pour le paiement

L’expéditeur doit utiliser le type de récepteur pris en charge auquel il accorde la préférence la plus élevée : Orchard, puis Sapling, puis transparent. ZIP 316 ne permet pas aux utilisateurs de modifier cet ordre, sauf dans le cadre d’expériences auxquelles ils ont choisi de participer.

Deux mises à niveau du réseau ont une incidence sur la suite :

- **NU6.3 (28 juillet 2026).** Un paiement destiné à un récepteur Orchard externe doit être envoyé au pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). Le format de l’adresse n’a pas changé.
- **NU8 (17 décembre 2026).** Aucune nouvelle valeur ne peut entrer dans le pool Sapling ; les portefeuilles peuvent donc financer une sortie Sapling uniquement à partir de notes Sapling. Les portefeuilles devraient également cesser d’inclure des récepteurs Sapling dans les nouvelles UA ([ZIP 219](https://zips.z.cash/zip-0219)).

### Règles de rejet des adresses `u1`

Rejetez l’adresse entière si l’une des conditions suivantes est remplie :

- **Aucun récepteur protégé.** Une adresse Revision 0 doit comporter au moins un récepteur Sapling ou Orchard. Un élément non reconnu ne compte pas.
- **Codes de type dupliqués.** Chaque code de type ne peut apparaître qu’une seule fois.
- **Ordre incorrect.** Les éléments doivent être classés par code de type croissant.
- **Deux récepteurs transparents.** Une adresse peut contenir un récepteur P2PKH ou P2SH, mais pas les deux.
- **Contenu invalide.** Chaque récepteur reconnu doit être valide selon ses propres règles d’encodage.
- **Structure incorrecte.** Cela comprend un remplissage incorrect, une longueur incorrecte, des éléments tronqués et des octets supplémentaires à la fin.
- **Un code de type à compréhension obligatoire.** Les éléments dont le code est compris entre `0xE0` et `0xFC` ne sont pas autorisés dans une adresse Revision 0, même si votre logiciel sait ce qu’ils signifient.

Ignorez les autres éléments que vous ne reconnaissez pas. Cette règle permet aux anciens portefeuilles de lire les adresses contenant de nouveaux types de récepteurs.

### Éléments de métadonnées

Les codes de type compris entre `0xC0` et `0xFC` sont réservés aux métadonnées, c’est-à-dire aux informations qui ne sont pas des récepteurs. Un expéditeur ne doit jamais choisir un élément de métadonnées comme destination du paiement.

| Code de type | Signification | Action à effectuer dans une adresse |
|---|---|---|
| `0xC0` | Hauteur de bloc de création, réservée aux clés pour lecture seule | Ignorer |
| `0xC1`, `0xC2` | Données de dérivation de clé, réservées aux Full Viewing Keys | Ignorer |
| `0xC3` à `0xDF` | Non attribué | Ignorer |
| `0xE0` | Hauteur d’expiration de l’adresse | Revision 2 uniquement : l’appliquer ou rejeter l’adresse |
| `0xE1` | Heure d’expiration de l’adresse | Revision 2 uniquement : l’appliquer ou rejeter l’adresse |
| `0xE2` | Correspondance d’index post-quantique, réservée aux clés pour lecture seule | Non autorisé dans les adresses |
| `0xE3` à `0xFC` | Non attribué | Rejeter l’adresse |

### Changements apportés par Revision 2

Revision 2 de ZIP 316 est un projet, ses détails peuvent donc changer. Revision 1 a été retiré.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Préfixe Mainnet | `u1` | `zu1` | `tu1` |
| Récepteurs transparents | Facultatifs | Non autorisés | Autorisés |
| Récepteur protégé obligatoire | Oui | Oui, en pratique | Non |
| Métadonnées d’expiration | Non autorisées | Autorisées | Autorisées |

Les nouveaux préfixes permettent de savoir, dès les premières lettres, si une adresse peut recevoir des fonds transparents.

NU8 a également introduit des sorties transparentes protégées par des signatures post-quantiques (PQ). [ZIP 273](https://zips.z.cash/zip-0273), qui est également un projet, leur attribue provisoirement le code de type `0x04`, avec un contenu de 33 octets. Les producteurs ne peuvent l’inclure que dans une adresse `tu`, seul ou conjointement avec un récepteur Orchard. Pour les adresses à seuil (multisignatures) ZIP 48, le récepteur PQ doit être le seul récepteur.

### Conseils aux développeurs

- **Utilisez des bibliothèques maintenues pour les fonds réels.** Pour une application Web, envisagez de compiler le crate Rust `zcash_address` en WebAssembly plutôt que d’écrire un décodeur en JavaScript.
- **Comparez les récepteurs décodés.** Deux chaînes UA différentes peuvent partager un récepteur ; comparer uniquement les chaînes peut donc faire manquer une correspondance.
- **Affichez une partie suffisante de l’adresse.** Si vous raccourcissez une UA à l’écran, ZIP 316 exige d’en afficher au moins les 20 premiers caractères.
- **Effectuez les tests avec les vecteurs officiels.** Considérez un analyseur que vous avez écrit vous-même comme un projet d’étude jusqu’à ce qu’il réussisse ces tests.

### Glossaire

| Terme | Signification |
|---|---|
| Unified address (UA) | Une chaîne d’adresse contenant un ou plusieurs récepteurs |
| Receiver | Les données nécessaires pour payer quelqu’un au moyen d’un protocole spécifique |
| Item | Une entrée dans une UA : un récepteur ou une métadonnée |
| Typecode | Le nombre qui identifie le type d’un élément |
| Consumer | Logiciel qui lit une adresse, comme un portefeuille qui envoie un paiement |
| Producer | Logiciel qui crée une adresse |
| HRP | Partie lisible par un humain, le préfixe qui indique le type d’adresse et le réseau |
| Bech32m | L’encodage textuel utilisé pour les chaînes UA |
| F4Jumble | L’étape de brouillage réversible qui protège une UA contre les altérations |
| Malleability | Possibilité de modifier une adresse pour en obtenir une autre qui reste valide, sans disposer des clés de son propriétaire |

## Illustration / Analogie

Imaginez une UA comme une enveloppe scellée contenant plusieurs cartes étiquetées. Chaque carte représente une façon différente de payer la même personne.

Pour l’utiliser, ouvrez l’enveloppe (Bech32m), remettez dans l’ordre son contenu mélangé (F4Jumble), vérifiez le sceau (le remplissage) et lisez les cartes (les récepteurs). Si le sceau est brisé ou si une carte apparaît deux fois, rejetez toute l’enveloppe.

## Erreurs fréquentes

- **S’arrêter après Bech32m.** Une somme de contrôle valide ne dit rien sur les récepteurs contenus dans l’adresse.
- **Confondre l’ordre des codes de type et l’ordre de paiement.** Les éléments sont enregistrés du code de type le plus petit au plus grand. Les préférences de paiement suivent une liste distincte qui commence par Orchard.
- **Chercher un récepteur Ironwood.** Le récepteur Orchard (`0x03`) couvre les deux pools, car un récepteur appartient au protocole.
- **Appliquer les règles de Revision 2 à une adresse `u1`.** Les métadonnées d’expiration ne sont valides qu’avec les préfixes `zu` et `tu`.

## Ressources

- [ZIP 316 : adresses unifiées et clés pour lecture seule unifiées](https://zips.z.cash/zip-0316)
- Le crate [`zcash_address`](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) et ses [vecteurs de test des adresses unifiées](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- Le crate [`f4jumble`](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) et ses [vecteurs de test](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326 : conséquences de NU6.3 pour les portefeuilles](https://zips.z.cash/zip-0326) (projet)
- [ZIP 219 : désactivation de l’ajout de nouvelles valeurs au pool de valeur de la chaîne Sapling](https://zips.z.cash/zip-0219) (projet, actif sur Mainnet depuis NU8)
- [ZIP 273 : protocole transparent post-quantique](https://zips.z.cash/zip-0273) (projet, actif sur Mainnet depuis NU8)

## Pages associées

- [Adresses unifiées](/using-zcash/unified-addresses) : le guide destiné aux utilisateurs, sans les détails sur l’encodage.
- [Zcash adresses](/zero-to-zero-knowledge/zcash-addresses) : une introduction aux types d’adresses pour les débutants.
- [Visualiser les adresses Zcash](/guides/visualizing-zcash-addresses) : exemples d’UA avec différents récepteurs.
- [Clés pour lecture seule](/zcash-tech/viewing-keys) : les clés qui partagent l’encodage ZIP 316.
- [Orchard](/zcash-tech/orchard) : le protocole derrière le récepteur `0x03`.
- [Ironwood](/zcash-tech/ironwood) : le pool qui reçoit désormais ces paiements.
- [NU8](/zcash-tech/nu8) : la mise à niveau qui a fermé Sapling aux nouvelles valeurs.
