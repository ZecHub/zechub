# Conserver des registres avec des ZEC protégés

<span>Débutant - 6 min</span>

Le ZEC protégé est privé aux yeux du public, mais pas pour vous. Votre portefeuille peut afficher l’intégralité de votre historique, et une clé pour lecture seule vous permet de le partager avec un comptable selon vos propres conditions. Vous pouvez tenir une comptabilité irréprochable et déclarer vos revenus sans rendre publique une seule transaction.

Ce guide s’adresse aux travailleurs indépendants et aux petites entreprises payés en ZEC, ainsi qu’à toute personne qui doit préparer des documents pour un comptable ou pour les impôts.

## Ce dont vous avez besoin

- Un portefeuille qui affiche l’historique complet de vos transactions et vos mémos. Consultez le répertoire des [portefeuilles](/wallets).
- Un tableur ou un outil de comptabilité pour tenir votre registre.
- L’habitude d’ajouter un [mémo](/using-zcash/memos) explicite aux paiements que vous pouvez étiqueter.

## Comment tenir vos registres

### Étape 1 : Convenez d’un format de mémo

Une transaction protégée peut contenir un mémo chiffré. Utilisez-le comme ligne dans votre registre : un numéro de facture, un code de projet ou une courte note, comme « loyer de mars ». Convenez d’un format avec vos clients, par exemple le numéro de facture seul, afin de pouvoir facilement associer les paiements aux factures par la suite. Évitez d’inclure des informations sensibles dans les mémos, car toute personne ayant accès au portefeuille ou à une clé pour lecture seule peut les lire.

### Étape 2 : Séparez les clients et les motifs

Utilisez une adresse différente pour chaque client ou motif. Cela permet de séparer les flux de paiement dans votre historique et vous évite de devoir les démêler en fin d’année.

### Étape 3 : Consultez régulièrement votre historique

Votre portefeuille détient les clés qui déchiffrent vos transactions protégées ; il peut donc afficher chaque paiement avec sa date, son montant, son sens et son mémo. Consultez-le chaque mois, et pas seulement en fin d’année, afin de repérer les erreurs tant que vous vous souvenez encore du contexte.

### Étape 4 : Consignez chaque paiement dans votre comptabilité

Pour chaque paiement, notez :

- La date et l’heure
- Le montant en ZEC
- La valeur dans votre devise à ce moment-là, ainsi que la source du cours utilisée
- Le mémo ou la référence de la facture
- L’identifiant de la transaction

### Étape 5 : Faites le total par période

Additionnez les montants reçus et envoyés pour toute période souhaitée : un mois, un trimestre ou une année. Des mémos cohérents vous permettent de regrouper les paiements par motif, et pas seulement par date et montant.

### Étape 6 : Partagez vos données avec votre comptable à l’aide d’une clé pour lecture seule

Lorsqu’une autre personne doit consulter votre activité, partagez une [clé pour lecture seule](/zcash-tech/viewing-keys). Une Full Viewing Key est en lecture seule : elle affiche les transactions entrantes et sortantes du compte, avec les montants et les mémos, mais ne permet pas de déplacer vos fonds. C’est ce qu’on appelle la divulgation sélective. Votre comptable voit ce dont il a besoin, votre argent reste sous votre contrôle et le public ne voit toujours rien. Ne partagez jamais votre clé de dépense ni votre phrase de récupération.

## Remarque sur les impôts

Les règles fiscales varient d’un pays à l’autre et évoluent avec le temps : il s’agit donc d’informations générales, et non de conseils fiscaux. Dans de nombreux endroits, recevoir ou céder des cryptomonnaies peut avoir des conséquences fiscales, et vous pourriez devoir conserver une trace de ce que vous avez reçu, du moment où vous l’avez reçu et de sa valeur à ce moment-là. Le Zcash protégé ne vous dispense pas de remplir ces obligations : vous pouvez conserver des registres privés complets, en calculer le total pour la période exigée par l’autorité compétente et les divulguer à l’aide d’une clé pour lecture seule. Si vous ne savez pas quelles règles s’appliquent à votre situation, consultez un professionnel qualifié dans votre pays.

## Erreurs courantes à éviter

- **Oublier les mémos.** En fin d’année, vous vous retrouvez avec des montants sans contexte.
- **Réutiliser une seule adresse pour tout.** Il devient plus difficile de séparer les clients et les motifs.
- **Attendre la période des déclarations d’impôts.** Examiner une année entière d’un seul coup prend du temps et augmente le risque d’erreur.
- **Partager une clé de dépense.** Une clé pour lecture seule suffit à un comptable.

## Contenu associé

- [Mémos](/using-zcash/memos) : fonctionnement des mémos chiffrés
- [Clés pour lecture seule](/zcash-tech/viewing-keys) : comment exporter et partager un accès en lecture seule
- [Configuration de la confidentialité pour les travailleurs indépendants](/zcash-use-cases/freelance-privacy-setup) : recevoir des revenus en toute confidentialité, l’étape qui précède la tenue des registres
