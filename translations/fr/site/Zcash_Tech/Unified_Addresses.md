# Adresses unifiées

> Une adresse qui regroupe plusieurs moyens de vous payer. Votre portefeuille et celui de l’expéditeur choisissent automatiquement la meilleure option.

## En bref

- Une adresse unifiée (UA) regroupe plusieurs récepteurs, par exemple protégés et transparents, dans une seule chaîne de caractères.
- Le portefeuille de l’expéditeur choisit le récepteur le plus confidentiel qu’il prend en charge. L’ordre est Orchard, puis Sapling, puis transparent.
- Une UA doit contenir au moins un récepteur protégé (ZIP 316, révision 0).
- Les UA du réseau principal commencent par `u1`. Une révision à l’état de projet de ZIP modifierait cela : vérifiez donc ZIP si vous vous fiez aux préfixes.

## Pourquoi cette fonctionnalité existe

Avant les UA, il fallait choisir entre les adresses transparentes, Sapling et Orchard, et les expéditeurs devaient savoir quel pool le destinataire utilisait. Une UA supprime ce choix : vous partagez une seule adresse, et de nouveaux types de récepteurs pourront être ajoutés plus tard sans qu’il soit nécessaire de fournir un nouveau format d’adresse.

## État de ZIP 316

| Révision | État | Préfixe d’adresse du réseau principal |
|---|---|---|
| Révision 0 | Active | `u1` (HRP `u`) |
| Révision 1 | Retirée | Non utilisée |
| Révision 2 | Projet | `zu` pour les adresses exclusivement protégées, `tu` pour les adresses avec un récepteur transparent |

La révision 2 n’a pas été adoptée. Dans le projet, une adresse `zu` ne peut pas contenir de récepteurs transparents, ce qui permet de déterminer à son apparence si une adresse risque de révéler des informations on-chain. Les préfixes des clés pour lecture seule sont également modifiés : ils deviennent `uvf` et `uvi`. Tant que cette révision n’est pas adoptée, tout ce qui suit décrit la révision 0.

## Qu’en est-il de Ironwood ?

ZIP 316 ne définit pas de récepteur Ironwood distinct. Selon le guide [ZODL consacré à Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool), vos fonds protégés existants restent dans Orchard jusqu’à ce que vous les déplaciez, sans que vos adresses changent. Consultez [Ironwood](/zcash-tech/ironwood).

## Pour les développeurs : structure d’une UA
*Ce guide pédagogique n’est ni un décodeur prêt à l’emploi ni une bibliothèque de paiement à copier-coller. Il explique la structure d’une adresse unifiée afin que vous compreniez le fonctionnement interne des bibliothèques maintenues. Pour tout ce qui manipule des fonds réels, fiez-vous à la spécification [ZIP-316](https://zips.z.cash/zip-0316) et aux implémentations officielles indiquées ci-dessous.*

### Vue d’ensemble

Une adresse unifiée (UA) est une chaîne d’adresse unique qui contient un ou plusieurs récepteurs : **Transparent**, **Sapling** ou **Orchard**. Le portefeuille qui effectue le paiement sélectionne le meilleur récepteur qu’il prend en charge.

Imaginez une UA comme une enveloppe scellée contenant plusieurs cartes étiquetées. Chaque carte représente un moyen différent de vous joindre. Pour vérifier une adresse, une application doit :

1. **Ouvrir l’enveloppe :** Décoder la chaîne de texte.
2. **Remettre le contenu dans l’ordre :** Annuler le brouillage de protection (**F4Jumble**).
3. **Lire chaque carte :** Extraire les récepteurs individuels.
4. **Appliquer les règles du protocole :** Ignorer ou rejeter les entrées selon leur plage de codes de type.

---

### Pourquoi « simplement décoder Bech32m » ne suffit pas

Une UA utilise l’encodage texte Bech32m, mais le décodage Bech32m seul ne révèle pas les récepteurs utilisables.

ZIP-316 brouille délibérément la charge utile à l’aide de **F4Jumble** avant l’encodage. ZIP énonce deux objectifs pour F4Jumble : une résistance quasi totale aux secondes préimages et la non-malléabilité. En pratique, cela rend impraticable la modification d’une partie d’une adresse tout en conservant un préfixe et un suffixe qui semblent valides.

> **Règle essentielle :** La protection contre la malléabilité ne fonctionne que si votre application exécute l’ensemble du processus de décodage et de validation. Un décodage partiel supprime les protections tout en conservant tous les risques.

---

### Processus de décodage, étape par étape

### Étape 1 : Décoder Bech32m et vérifier le réseau
- **Partie lisible par un humain (HRP) :** `u` identifie le réseau principal ; `utest` identifie le réseau de test. *(Les UA du réseau principal commencent par `u1`, où `1` est le séparateur Bech32. Il s’agit de la révision 0 de ZIP ; la révision 2 à l’état de projet utilise des préfixes différents.)*
- **Limite de longueur :** Bech32m standard impose une limite de 90 caractères. Les UA dépassent généralement cette limite : le décodeur doit donc désactiver les vérifications de longueur standard.
- Convertissez les mots Bech32m de 5 bits en octets standard de 8 bits.

### Étape 2 : Inverser F4Jumble
F4Jumble est un réseau de Feistel à 4 tours reposant sur BLAKE2b :
- **Longueur de la moitié gauche :** `min(64, floor(length / 2))` octets. La limite de 64 octets correspond à la taille de sortie maximale de BLAKE2b. La moitié droite contient le reste de la charge utile.
- **Fonctions de hachage :** G et H sont utilisées en alternance avec des étiquettes de personnalisation fixes (`UA_F4Jumble_G` et `UA_F4Jumble_H`).
- **Ordre des tours :** L’encodage direct exécute G(0) → H(0) → G(1) → H(1). L’opération inverse (débroillage) exécute H(1) → G(1) → H(0) → G(0).
- **Vérification des limites :** Rejetez les entrées qui ne respectent pas les limites de taille de la charge utile de ZIP-316.

### Étape 3 : Supprimer le remplissage et vérifier le HRP
Avant le brouillage, l’encodeur ajoute 16 octets contenant le HRP, complété par des zéros.
- Supprimez les 16 derniers octets après le débrouillage.
- Vérifiez que le HRP intégré correspond au réseau attendu (`u` ou `utest`). Cela empêche qu’une adresse du réseau de test soit acceptée par erreur sur le réseau principal.

### Étape 4 : Extraire les récepteurs
La charge utile restante comprend des entrées `(typecode, length, content)`, où le code de type et la longueur sont stockés sous forme d’entiers de taille compacte (un seul octet pour les petites valeurs). Codes de type connus pour les récepteurs :

| Code de type | Type de récepteur    | Longueur du contenu |
| :------- | :------------------ | :------------- |
| `0x00`   | Transparent (P2PKH) | 20 octets       |
| `0x01`   | Transparent (P2SH)  | 20 octets       |
| `0x02`   | Sapling             | 43 octets       |
| `0x03`   | Orchard             | 43 octets       |

En plus de ces plages, ZIP-316 en réserve deux autres pour assurer la compatibilité future :

- **`0xC0`–`0xDF` (métadonnées dont la compréhension n’est pas obligatoire) :** Les consommateurs doivent ignorer les éléments de métadonnées de cette plage qu’ils ne reconnaissent pas.
- **`0xE0` et `0xE1` (métadonnées d’expiration attribuées dont la compréhension est obligatoire) :** Le registre ZIP-316 actuel les attribue respectivement à la hauteur et à l’heure d’expiration de l’adresse. Les consommateurs doivent comprendre ces éléments ou rejeter l’adresse.
- **`0xE2`–`0xFC` (métadonnées non attribuées dont la compréhension est obligatoire) :** Les consommateurs doivent rejeter l’adresse s’ils rencontrent un élément non reconnu dans cette plage.

Pour les types de récepteurs connus, vérifiez que la longueur encodée correspond à la longueur de contenu spécifiée pour le type. Pour les éléments de métadonnées, utilisez la longueur encodée en taille compacte pour déterminer la longueur du contenu. Rejetez les entrées tronquées ou les octets supplémentaires.

**Ordre de préférence des récepteurs.** Une fois l’adresse analysée avec succès, un portefeuille ou un outil de paiement doit choisir le meilleur récepteur dans cet ordre : Orchard, puis Sapling, puis transparent.

---

### Règles obligatoires de rejet des ZIP-316

**Un décodage réussi ne suffit pas à rendre une adresse valide.** Les portefeuilles Zcash officiels rejettent strictement les adresses qui enfreignent les règles suivantes. Les outils Web doivent également les rejeter pour éviter les échecs de paiement :

- **Absence de récepteurs protégés :** L’adresse **doit** contenir au moins un récepteur Sapling ou Orchard. Une UA contenant uniquement des récepteurs transparents est invalide selon ZIP-316.
- **Codes de type en double :** Chaque type de récepteur ne peut apparaître qu’une seule fois.
- **Codes de type non triés :** Les récepteurs doivent apparaître dans un ordre strictement croissant de codes de type.
- **Récepteurs transparents incompatibles :** Une UA peut contenir soit P2PKH, soit P2SH, mais **jamais les deux**.
- **Entrées ou remplissage mal formés :** Les préfixes réseau non concordants, les charges utiles tronquées ou les longueurs incohérentes doivent entraîner un rejet immédiat.
- **Codes de type non reconnus :** Les consommateurs doivent ignorer les éléments non reconnus, à l’exception des éléments de la plage de métadonnées dont la compréhension est obligatoire (`0xE0`–`0xFC`), qu’ils doivent rejeter s’ils ne les reconnaissent pas. Dans le registre actuel, `0xE0` et `0xE1` sont des types d’expiration attribués, tandis que `0xE2`–`0xFC` ne sont pas attribués. Dans tous les cas, rejetez toute adresse qui ne respecte pas les règles de validité obligatoires ci-dessus, notamment l’exigence d’un récepteur Sapling ou Orchard.

---

### Bonnes pratiques pour les développeurs

- **Comparez les récepteurs analysés, pas les chaînes brutes.** Décodez les adresses avant de vérifier leur égalité.
- **Utilisez des bibliothèques maintenues pour tout ce qui manipule des fonds.** Compilez les crates Rust officielles (comme `zcash_address`) en WebAssembly plutôt que de déployer des décodeurs JavaScript personnalisés.
- **Soyez prudent avec les analyseurs écrits à la main.** Si vous en écrivez un à des fins d’apprentissage, considérez-le comme un projet d’étude et testez-le par rapport aux vecteurs officiels ci-dessous avant de lui confier quoi que ce soit.

---

### Spécifications officielles et implémentations de référence

- **[ZIP-316 : Adresses unifiées et clés pour lecture seule](https://zips.z.cash/zip-0316)**
- **[crate zcash_address (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[crate f4jumble (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Vecteurs de test officiels :**
  - [Vecteurs de test F4Jumble](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Vecteurs de test des adresses unifiées](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Questions fréquentes

<FaqItem q="Do I need a new address after Ironwood?">

Non. ZODL indique que les adresses existantes ne changent pas.

</FaqItem>

<FaqItem q="Can a UA contain only a transparent receiver?">

Pas avec la révision 0. Elle doit contenir au moins un récepteur Sapling ou Orchard, et une UA contenant uniquement des récepteurs transparents est invalide.

</FaqItem>

<FaqItem q="Will my u1 address stop working if revision 2 is adopted?">

ZIP ne le précise pas. La révision 2 est un projet, rien n’a donc changé pour le moment. Suivez ZIP et les notes de version de votre portefeuille.

</FaqItem>

<FaqItem q="Can I decode a UA with a plain Bech32m decoder?">

Non. La charge utile est brouillée par F4Jumble avant l’encodage : vous avez donc besoin de l’ensemble du processus ZIP 316. Utilisez une bibliothèque maintenue pour tout ce qui manipule des fonds.

</FaqItem>

---

## Glossaire

| Terme | Signification |
| :----------------------- | :-------------------------------------------------------------------- |
| **Adresse unifiée (UA)** | Chaîne d’adresse unique regroupant plusieurs pools de récepteurs. |
| **Récepteur** | Type de destination de paiement spécifique (transparent, Sapling ou Orchard). |
| **Bech32m** | Schéma d’encodage de texte utilisé pour les chaînes UA. |
| **HRP** | Partie lisible par un humain ou préfixe réseau (`u` ou `utest`). |
| **F4Jumble** | Algorithme d’obfuscation réversible qui garantit l’intégrité des adresses. |
| **Code de type** | Nombre figurant dans chaque entrée et définissant le type de récepteur dans la charge utile. |
| **Malléabilité** | Modification non autorisée des octets d’une adresse sans détection. |

Voir aussi : [Clés pour lecture seule](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Ce qu’un explorateur de blocs peut voir sur Zcash](/zcash-tech/what-a-block-explorer-can-see)
