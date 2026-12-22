# Zero to Zero Knowledge : Phrases de récupération mnémoniques

**Série :** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Une phrase de récupération mnémonique, également appelée phrase de récupération, est une liste de mots qui encode le secret à partir duquel un portefeuille dérive toutes ses clés. Quiconque détient cette phrase contrôle les fonds, c’est pourquoi elle est le fondement de l’autodétention. Cette page explique comment une phrase est générée, comment elle devient des clés et des adresses, et comment la conserver en toute sécurité.

## Qu’est-ce qu’une phrase de récupération ?

La plupart des portefeuilles suivent la norme **BIP-39**. Une phrase part de données aléatoires, appelées entropie. Plus l’entropie est élevée, plus la phrase est robuste :

| Entropie | Somme de contrôle | Mots |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 définit également des longueurs intermédiaires. De nombreux portefeuilles Zcash utilisent 24 mots ; vérifiez votre portefeuille pour connaître la longueur qu’il a créée.

## Comment une phrase de 12 mots est générée

1. **Générez l’entropie.** Le portefeuille produit 128 bits à partir d’une source aléatoire sécurisée.
2. **Ajoutez une somme de contrôle.** Il calcule le hachage de l’entropie avec SHA-256 et ajoute les 4 premiers bits du hachage. La somme de contrôle permet au portefeuille de détecter la plupart des erreurs de saisie lors de la restauration.
3. **Divisez en groupes de 11 bits.** Les 132 bits (128 + 4) sont répartis en douze groupes de 11 bits.
4. **Associez les groupes à des mots.** Chaque groupe est un nombre compris entre 0 et 2047, qui sélectionne un mot dans la liste BIP-39, qui compte exactement 2 048 mots. Il existe des listes de mots dans plusieurs langues.

Le résultat est une phrase lisible par un humain, que vous pouvez noter et saisir à nouveau.

## De la phrase à la graine, puis aux adresses

1. **De la phrase à la graine.** BIP-39 étire la phrase pour en faire une graine de 64 octets (512 bits) avec PBKDF2 (HMAC-SHA512, 2 048 cycles). Une phrase secrète facultative peut être ajoutée ; une phrase secrète différente produit un portefeuille complètement différent.
2. **De la graine à la clé principale.** Pour Zcash, ZIP 32 dérive une clé principale et un code de chaîne à partir de la graine en utilisant BLAKE2b. Le code de chaîne permet au portefeuille de dériver des clés enfants selon une hiérarchie.
3. **Des clés aux adresses.** À partir de chaque clé de dépense, un portefeuille dérive les clés pour lecture seule correspondantes et autant d’adresses de paiement que nécessaire.

La génération des clés est déterministe : la même phrase produit toujours les mêmes clés, dans le même ordre. C’est ce qui permet la récupération sur tout portefeuille compatible.

## Fonctionnalités propres à Zcash

ZIP 32 définit la dérivation hiérarchique des clés pour les pools protégés de Zcash. Comme les clés sont dérivées dans un arbre, les droits de **lecture seule** et de **dépense** peuvent être délégués séparément pour une partie de l’arbre sans exposer la graine principale. À partir d’une clé de dépense, le portefeuille dérive :

- une **Full Viewing Key**, qui permet de voir les transactions entrantes et sortantes,
- une **Incoming Viewing Key**, qui permet de voir uniquement les transactions entrantes,
- un ensemble d’**adresses de paiement** pour les pools Sapling et Orchard.

Les portefeuilles dérivent également des adresses *internes* pour leurs propres opérations, par exemple pour recevoir la monnaie ou protéger automatiquement des fonds transparents, distinctes des adresses que vous communiquez aux expéditeurs.

## Date de création du portefeuille

Un portefeuille Zcash doit parcourir la blockchain pour trouver vos notes. La **hauteur de création** correspond au bloc auquel le portefeuille a été créé. Conservez-la avec la phrase : restaurer le portefeuille avec la bonne date de création évite de parcourir toute la chaîne, et une date trop tardive peut entraîner la perte de fonds.

## Conserver une phrase de récupération en toute sécurité

- **Notez-la sur du papier ou du métal** et conservez-la hors ligne, dans plusieurs endroits sûrs.
- **Ne la communiquez jamais**, ne la saisissez jamais sur un site Web et ne l’envoyez jamais dans un message. Aucune équipe de portefeuille ni aucun agent d’assistance n’en a besoin.
- **Ne la stockez jamais** dans une photo, une application de notes ou un espace de stockage dans le cloud.
- **Testez la sauvegarde** en restaurant un nouveau portefeuille avec un petit montant avant de vous y fier.
- **Protégez la phrase secrète** séparément si vous en utilisez une ; la perdre signifie perdre les fonds.

## Pour aller plus loin

- [ZIP 32 : Portefeuilles déterministes hiérarchiques protégés](https://zips.z.cash/zip-0032)
- [Zcash Spécification du protocole](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39 : code mnémonique pour générer des clés déterministes](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Récupérer des fonds](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge) : toute la série
