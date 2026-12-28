# Zero to Zero Knowledge : protocole Lelantus

**Série :** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus est un protocole de confidentialité introduit en 2019. Il s’appuie sur Zerocoin et a été utilisé par Firo (anciennement Zcoin) pour effectuer des transactions privées on-chain. Depuis, Firo a retiré Lelantus V1.0 au profit de son successeur, Spark. Cette page explique les idées à la base de Lelantus, les raisons pour lesquelles Firo l’a remplacé et la comparaison entre les deux et Zcash.

## Statut

| Protocole | Statut, selon Firo |
|---|---|
| Lelantus V1.0 | Retiré. Il n’est plus possible d’émettre de nouvelles pièces. La période de remboursement des pièces détenues avant le 18 janvier 2024 a pris fin au bloc 1 223 500, vers le 20 décembre 2025. |
| Spark | En service sur le réseau principal depuis le 18 janvier 2024. C’est aujourd’hui le protocole de transactions privées de Firo. |

Vous trouverez les détails et les dates dans les annonces de Firo : [Spark est en service](https://firo.org/2024/01/18/spark-is-live.html) et [Fin de la période de remboursement de Lelantus V1.0](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## Origines

Zcash et Firo reposent sur des bases différentes. Zcash s’appuie sur le protocole **Zerocash** et zk-SNARKs. Firo s’appuie sur **Zerocoin**, et ses protocoles de confidentialité ont évolué par étapes :

1. **Zerocoin** : la conception d’origine, dont la solidité a ensuite été compromise.
2. **Sigma** : a supprimé la configuration de confiance, mais n’autorisait l’émission que de coupures fixes.
3. **Lelantus** : a supprimé les coupures fixes.
4. **Spark** : le successeur de Lelantus, avec ses propres adresses et une conception modulaire des preuves.

## Le problème de Sigma

Les utilisateurs de Sigma ne pouvaient émettre que des pièces de coupures fixes. Cela divisait l’ensemble d’anonymat selon les coupures, réduisant ainsi la taille de chaque ensemble. Cela ouvrait également la voie à l’analyse temporelle entre l’émission et le remboursement ultérieur, ainsi qu’au problème de la « monnaie contaminée », où la monnaie rendue après une dépense peut être reliée à l’entrée.

## Comment Lelantus a amélioré la confidentialité

Lelantus permet aux utilisateurs d’émettre des pièces de valeur arbitraire dans un seul ensemble plus vaste, ce qui :

- supprime les ensembles d’anonymat propres à chaque coupure ;
- réduit les attaques temporelles entre l’émission et le remboursement ;
- élimine le problème de la monnaie contaminée, car les remboursements partiels préservent le reliquat et gardent les montants cachés.

## Idées clés

- **Engagements de pièces.** Un engagement de pièce est un engagement à double aveugle portant sur le numéro de série et la valeur de la pièce. Il joue un rôle semblable à celui d’une note dans Zcash. Il est publié dans le registre lors de la création de la pièce.
- **De la monnaie de base à zerocoin.** Les utilisateurs passent d’une « monnaie de base » transparente à des pièces privées. Comme dans Zcash, les transactions transparentes sont un choix explicite.
- **Preuves d’appartenance à un élément parmi plusieurs.** Elles permettent à un dépensier de prouver qu’un engagement parmi un grand ensemble lui appartient et de retrouver les valeurs nécessaires à la vérification du solde, sans révéler lequel et sans configuration de confiance. Une technique apparentée apparaît dans les travaux de recherche de Monero (voir [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo masque l’adresse IP du nœud qui diffuse une transaction. Pendant la phase stem, la transaction est transmise à un pair choisi au hasard ; pendant la phase fluff, elle passe à une propagation normale, ce qui rend son origine difficile à retracer.

## Spark : le successeur

Spark est conçu pour masquer l’expéditeur, le destinataire et le montant. Selon Firo, il utilise un ensemble modulaire de preuves à divulgation nulle de connaissance, chacune portant sur une propriété précise, plutôt qu’un seul circuit complexe, et ne nécessite pas de configuration de confiance. Spark possède son propre format d’adresse, distinct des adresses transparentes de Firo.

En août 2026, Firo a divulgué une vulnérabilité touchant les dépenses Spark à entrées multiples et publié une mesure d’atténuation. Consultez le [rapport de Firo](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) pour connaître les détails et l’état du suivi, car le problème était encore en cours de résolution au moment de sa publication.

## Comparaison avec Zcash

| | Firo (Lelantus, désormais Spark) | pools protégés de Zcash |
|---|---|---|
| Fondements | Lignée Zerocoin | Lignée Zerocash |
| Système de preuve | Preuves d’appartenance à un élément parmi plusieurs et autres preuves à divulgation nulle de connaissance ; sans configuration de confiance | zk-SNARKs (Orchard utilise Halo 2, sans configuration de confiance) |
| Ensemble de dissimulation | Grand ensemble de pièces | Chaque note du pool protégé |
| Transactions transparentes | Facultatives, choisies explicitement | Facultatives, choisies explicitement |

## Pour aller plus loin

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge) : la série complète
- [Pools protégés](/using-zcash/shielded-pools) : fonctionnement des pools de Zcash
- [Technologie Firo](https://firo.org/about/tech/) : présentation des protocoles par Firo lui-même
