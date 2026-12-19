# Zero to Zero Knowledge : Protocole CryptoNote

**Série :** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote est un protocole de monnaie numérique privée. Il dissimule l’identité de l’expéditeur d’un paiement, celle de son destinataire et, dans les versions ultérieures, le montant envoyé. Il est à la base de Monero et de plusieurs autres cryptomonnaies axées sur la confidentialité, et adopte une approche différente de celle de Zcash. Cette page présente ses principaux concepts et les compare.

## Contexte

Le livre blanc de CryptoNote a été publié en 2013 sous le pseudonyme « Nicolas van Saberhagen ». Bytecoin a été la première cryptomonnaie lancée sur ce protocole. Monero (XMR) est le projet le plus connu qui repose sur celui-ci ; Aeon et d’autres l’ont également utilisé.

## Ce que fournit CryptoNote

| Fonctionnalité | Rôle |
|---|---|
| Transactions impossibles à tracer et à relier | Les signatures en anneau dissimulent l’expéditeur ; les adresses furtives à usage unique dissimulent le destinataire |
| Preuve de travail égalitaire | Un algorithme de minage exigeant en mémoire, conçu pour maintenir la compétitivité des CPU et des GPU face aux ASIC |
| Émission dynamique | La récompense de bloc diminue progressivement plutôt que par paliers de halving |

## Dissimuler l’expéditeur : signatures en anneau

Une signature en anneau prouve qu’une transaction a été signée par l’un des membres d’un groupe de clés, sans révéler lequel. Lorsque vous dépensez, votre sortie réelle est mélangée à plusieurs sorties leurres tirées de la blockchain. Un observateur voit l’ensemble de l’anneau, mais ne peut pas déterminer quelle sortie est réelle.

Deux détails sont importants :

- **Images de clé.** Chaque sortie dépensée produit une image de clé unique. Le réseau rejette toute image de clé répétée, ce qui empêche la double dépense sans identifier l’expéditeur.
- **Taille de l’anneau.** Le nombre de leurres est un paramètre du protocole. Un anneau plus grand offre un plus grand nombre d’expéditeurs possibles, mais augmente la taille de chaque transaction. Monero utilise un anneau fixe de 16 membres : la sortie réelle et 15 leurres.

## Dissimuler le montant : Ring CT

Le protocole d’origine dissimulait l’expéditeur, mais laissait les montants visibles ; les leurres devaient donc avoir le même montant. Les transactions confidentielles en anneau (Ring CT) ont comblé cette lacune :

- Les montants sont remplacés par des **engagements Pedersen**. Un engagement dissimule la valeur, mais peut être additionné et comparé, ce qui permet au réseau de vérifier que les entrées sont égales aux sorties.
- Une **preuve de plage** montre que chaque montant engagé se trouve dans une plage valide, afin que personne ne puisse créer de la valeur en s’engageant sur un nombre négatif. Monero utilise des preuves de plage Bulletproofs+ à cette fin.
- Les **adresses furtives** attribuent au destinataire une nouvelle adresse à usage unique pour chaque paiement, afin qu’il soit impossible de relier les sorties à une adresse publique.

## Preuve de travail égalitaire

L’algorithme de minage d’origine de CryptoNote, CryptoNight, exige beaucoup de mémoire : il remplit une grande zone mémoire temporaire de données pseudo-aléatoires, effectue de nombreuses opérations de lecture et d’écriture sur celle-ci, puis hache le résultat. L’objectif était de réduire l’avantage du matériel ASIC spécialisé. En pratique, des ASIC pour CryptoNight sont apparus, et Monero est depuis passé à un autre algorithme, RandomX (2019).

## Émission dynamique

Bitcoin divise par deux la récompense de bloc à intervalles fixes. CryptoNote réduit plutôt la récompense de manière progressive, ce qui produit une courbe d’émission continue plutôt que des paliers. Monero a ensuite ajouté une **émission résiduelle**, une petite récompense constante par bloc qui se poursuit indéfiniment afin que les mineurs soient toujours rémunérés. Zcash suit un calendrier différent : une offre plafonnée à 21 millions de ZEC, avec des halvings.

## Où va Monero : FCMP++

Les signatures en anneau ont une limite connue : l’ensemble de dissimulation se limite à l’anneau et dépend du choix des leurres. La feuille de route de Monero présente **FCMP++** (preuves d’appartenance à la chaîne complète) comme un travail en cours. Cette solution remplacerait les signatures en anneau par une preuve à divulgation nulle de connaissance démontrant qu’une sortie dépensée fait partie de toutes les sorties de la chaîne. La conception de Monero se rapprocherait ainsi du modèle des pools protégés déjà utilisé par Zcash. Consultez la feuille de route [Monero](https://www.getmonero.org/resources/roadmap/) pour connaître son état d’avancement ; des réseaux de test existent, mais cette solution ne fait pas partie du protocole décrit ci-dessus tant qu’elle n’est pas activée sur le réseau principal.

## Comparaison avec Zcash

| | CryptoNote (Monero) | Pools protégés de Zcash |
|---|---|---|
| Confidentialité de l’expéditeur | Signature en anneau portant sur un ensemble de leurres | Preuve à divulgation nulle de connaissance ; aucun leurre |
| Taille de l’ensemble de dissimulation | Anneau de taille fixe (16), choisi pour chaque transaction | Toutes les notes du pool protégé |
| Montants | Dissimuler au moyen d’engagements Pedersen et de preuves de plage | Dissimuler à l’intérieur de la note protégée |
| Fondement cryptographique | Signatures en anneau, engagements | zk-SNARKs (Orchard utilise Halo 2, sans configuration de confiance) |
| Confidentialité | Par défaut pour chaque transaction | Facultative : les transactions transparentes et protégées existent toutes deux |

La principale différence réside dans l’ensemble de dissimulation. Dans une conception fondée sur les anneaux, la confidentialité dépend du choix des leurres et de la taille de l’anneau. Dans une conception à divulgation nulle de connaissance, une dépense protégée est impossible à distinguer parmi toutes les notes du pool. En contrepartie, zk-SNARKs reposent sur une pile cryptographique plus récente et plus complexe, et les utilisateurs de Zcash doivent choisir d’utiliser des adresses protégées.

## Pour aller plus loin

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge) : la série complète
- [Pools protégés](/using-zcash/shielded-pools) : fonctionnement des pools de Zcash
- [Monero spécifications techniques](https://docs.getmonero.org/technical-specs/) : le volet Monero de cette comparaison

*D’après le fil Zero to Zero Knowledge de ZecHub sur X : https://x.com/ZecHub/status/1636473585781948416*
