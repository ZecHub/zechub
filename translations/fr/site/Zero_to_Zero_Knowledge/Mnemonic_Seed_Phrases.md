# Zero to Zero Knowledge : Phrases de récupération mnémotechniques

**Série :** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Une phrase de récupération mnémotechnique, également appelée phrase de récupération, est une liste de mots qui encode le secret à partir duquel un portefeuille dérive toutes ses clés. Quiconque détient cette phrase contrôle les fonds, c’est pourquoi elle constitue le fondement de l’autogarde. Cette page explique comment une phrase est générée, comment elle devient des clés et des adresses, et comment la conserver en toute sécurité.

## Qu’est-ce qu’une phrase de récupération ?

La plupart des portefeuilles suivent la norme **BIP-39**. Une phrase est générée à partir de données aléatoires appelées entropie. Plus l’entropie est élevée, plus la phrase est robuste :

| Entropie | Somme de contrôle | Mots |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 définit également des longueurs intermédiaires. De nombreux portefeuilles Zcash utilisent 24 mots ; vérifiez la longueur créée par votre portefeuille.

## Comment une phrase de 12 mots est générée

1. **Générez de l’entropie.** Le portefeuille produit 128 bits à partir d’une source aléatoire sécurisée.
2. **Ajoutez une somme de contrôle.** Il calcule le hachage de l’entropie avec SHA-256 et ajoute les 4 premiers bits du hachage. La somme de contrôle permet à un portefeuille de détecter la plupart des erreurs de saisie lors de la restauration.
3. **Divisez en groupes de 11 bits.** Les 132 bits (128 + 4) sont divisés en douze groupes de 11 bits.
4. **Associez des mots.** Chaque groupe est un nombre compris entre 0 et 2047, qui désigne un mot dans la liste BIP-39, composée exactement de 2 048 mots. Il existe des listes de mots dans plusieurs langues.

Le résultat est une phrase lisible que vous pouvez noter et saisir à nouveau.

## De la phrase à la graine, puis aux adresses

1. **De la phrase à la graine.** BIP-39 étire la phrase pour obtenir une graine de 64 octets (512 bits) avec PBKDF2 (HMAC-SHA512, 2 048 itérations). Une phrase secrète facultative peut y être ajoutée ; une phrase secrète différente produit un portefeuille complètement différent.
2. **De la graine à la clé maîtresse.** Pour Zcash, ZIP 32 dérive une clé maîtresse et un code de chaîne à partir de la graine à l’aide de BLAKE2b. Le code de chaîne permet au portefeuille de dériver des clés enfants selon une hiérarchie.
3. **Des clés aux adresses.** À partir de chaque clé de dépense, un portefeuille dérive les clés pour lecture seule correspondantes et autant d’adresses de paiement que nécessaire.

La génération des clés est déterministe : la même phrase produit toujours les mêmes clés, dans le même ordre. C’est ce qui rend possible la récupération sur tout portefeuille compatible.

## Fonctionnalités propres à Zcash

ZIP 32 définit la dérivation hiérarchique des clés pour les pools protégés de Zcash. Comme les clés sont dérivées selon une arborescence, les autorités de **lecture seule** et de **dépense** peuvent être déléguées séparément pour une partie de l’arborescence, sans exposer la graine maîtresse. À partir d’une clé de dépense, le portefeuille dérive :

- une **clé complète pour lecture seule**, qui permet de voir les transactions entrantes et sortantes,
- une **clé entrante pour lecture seule**, qui permet de voir uniquement les transactions entrantes,
- un ensemble d’**adresses de paiement** pour les pools Sapling et Orchard.

Les portefeuilles dérivent également des adresses *internes* pour leurs propres opérations, comme la réception de monnaie ou la protection automatique de fonds transparents, distinctes des adresses que vous communiquez aux expéditeurs.

## Date de création du portefeuille

Un portefeuille Zcash doit analyser la blockchain pour trouver vos notes. La **hauteur de création** est le bloc auquel le portefeuille a été créé. Conservez-la avec la phrase : une restauration avec la bonne hauteur de création évite d’analyser toute la chaîne, tandis qu’une restauration avec une hauteur trop récente peut entraîner la perte de fonds.

## Comment conserver une phrase de récupération en toute sécurité

- **Notez-la sur du papier ou du métal** et conservez-la hors ligne, en plusieurs endroits sûrs.
- **Ne la communiquez jamais**, ne la saisissez pas sur un site Web et ne l’envoyez pas dans un message. Aucune équipe de portefeuille ni aucun agent d’assistance n’en a besoin.
- **Ne la stockez jamais** dans une photo, une application de notes ou un espace de stockage en ligne.
- **Testez la sauvegarde** en la restaurant dans un nouveau portefeuille contenant une petite somme avant de vous y fier.
- **Protégez la phrase secrète** séparément si vous en utilisez une ; la perdre signifie perdre les fonds.

## Pour aller plus loin

- [ZIP 32 : Portefeuilles hiérarchiques déterministes protégés](https://zips.z.cash/zip-0032)
- [Zcash Spécification du protocole](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39 : Code mnémotechnique pour générer des clés déterministes](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Récupérer des fonds](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge) : la série complète
