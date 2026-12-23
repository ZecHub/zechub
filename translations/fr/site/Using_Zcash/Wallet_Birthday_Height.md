<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Hauteur de naissance du portefeuille

> Le bloc à partir duquel votre portefeuille commence ses recherches lorsqu’il reconstruit votre solde. Notez-le à côté de votre phrase de récupération.

Ce que vous allez apprendre : ce qu’est une hauteur de naissance, pourquoi les portefeuilles protégés en ont besoin, ce qui se passe si elle est trop tardive ou trop précoce, et comment la trouver, l’estimer ou la corriger dans ZODL, Zkool, zingo-cli et Zallet.

La hauteur de naissance d’un portefeuille est un numéro de bloc : le point de la chaîne à partir duquel le portefeuille recherche ses propres transactions. [ZIP 326](https://zips.z.cash/zip-0326) la définit comme une limite inférieure, connue du portefeuille, du premier bloc dans lequel le compte aurait pu recevoir des fonds. Lorsque vous créez un portefeuille, l’application enregistre sa hauteur de naissance pour vous. Lorsque vous en restaurez un à partir d’une phrase de récupération ou d’une clé pour lecture seule, vous devez généralement la saisir de nouveau, car la phrase ne la contient pas.

Pourquoi est-ce important ? Si la hauteur de naissance est trop tardive, le solde affiché par un portefeuille restauré est inférieur au solde réel, voire nul, même si les fonds sont en sécurité sur la chaîne. Si elle est beaucoup trop précoce, une restauration qui aurait pu prendre quelques minutes peut durer des heures. Noter ce numéro lorsque vous sauvegardez votre phrase ne prend que quelques secondes et évite ces deux problèmes.

## En bref

- La hauteur de naissance est le bloc à partir duquel votre portefeuille commence à effectuer une analyse. Elle doit être égale ou inférieure au bloc de la première transaction du portefeuille.
- Trop tardive : les paiements reçus avant cette hauteur ne sont pas détectés et le solde semble incorrect. Les fonds sont toujours là ; restaurez le portefeuille ou relancez l’analyse à partir d’une hauteur antérieure.
- Trop précoce : rien n’est manqué, mais la première synchronisation prend plus de temps.
- Votre phrase de récupération ne la contient pas. ZODL l’affiche sur l’écran de la phrase de récupération, Zkool l’appelle « Birth Height », zingo-cli utilise `--birthday` et Zallet a besoin d’un `birthday_height` pour récupérer les comptes.
- Si vous ne la connaissez pas, choisissez une hauteur dont vous êtes sûr qu’elle est antérieure : l’estimation par mois de ZODL, l’outil [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) du wiki ou la hauteur d’une mise à niveau du réseau antérieure au début de votre utilisation.

## Analogie visuelle

Imaginez que vous demandiez à un service de courrier de retrouver toutes les lettres qui vous ont été envoyées. Les enveloppes ne portent aucun nom à l’extérieur, alors l’employé doit essayer votre clé sur chaque enveloppe du registre. Dites : « Commencez à partir du jour où j’ai emménagé » et la recherche sera rapide et complète. Dites : « Commencez à partir du mois dernier » et les lettres plus anciennes ne seront jamais vérifiées. Dites : « Commencez à partir du jour où l’immeuble a ouvert » et rien ne sera manqué, mais la recherche prendra beaucoup plus de temps.

## Pourquoi les portefeuilles protégés ont besoin d’un point de départ

Les paiements protégés sont chiffrés pour leur destinataire, et rien sur la chaîne n’indique à qui appartiennent les sorties. Un portefeuille trouve ses propres fonds par déchiffrement par essais : il essaie de déchiffrer chaque sortie protégée avec ses clés pour lecture seule et conserve celles qui fonctionnent ([ZIP 307](https://zips.z.cash/zip-0307)). Un portefeuille léger doit aussi télécharger ces données depuis un serveur de portefeuille léger pour chaque bloc analysé ; l’analyse consomme donc de la bande passante et du temps.

La hauteur de naissance indique au portefeuille où il peut commencer en toute sécurité. La documentation de Zkool explique qu’il ignore les blocs précédant la hauteur de naissance, car des millions de transactions pourraient s’y trouver. Le portefeuille conserve aussi l’état de l’arbre d’engagement des notes tel qu’il était dans le bloc précédant immédiatement la hauteur de naissance, afin de pouvoir construire les chemins Merkle nécessaires pour dépenser les notes trouvées ensuite. Dans les bibliothèques de portefeuille Zcash, cet état de l’arbre fait partie des données de naissance ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Une phrase de récupération ne peut pas contenir la hauteur de naissance. Une phrase [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) encode uniquement une entropie aléatoire et une somme de contrôle ; la hauteur de naissance doit donc être enregistrée séparément. ZODL décrit la sauvegarde comme les 24 mots accompagnés d’une hauteur de bloc facultative, la hauteur de naissance du portefeuille ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).

## Trop tardive ou trop précoce

| Hauteur de naissance saisie | Conséquence | Que faire |
|---|---|---|
| Égale ou légèrement antérieure à la première transaction | Tout est trouvé et la synchronisation est aussi courte que possible | Rien |
| Bien antérieure à la première transaction | Tout est trouvé, mais la première synchronisation prend plus de temps et utilise davantage de données | Rien, ou attendez qu’elle se termine |
| Postérieure à la première transaction | Les fonds reçus avant la hauteur de naissance ne sont pas détectés ; le solde et l’historique sont donc incorrects | Restaurez le portefeuille ou relancez l’analyse à partir d’une hauteur antérieure (voir ci-dessous) |

ZIP 326 indique qu’il a traditionnellement été sûr pour un portefeuille d’utiliser une hauteur de naissance située prudemment bien avant la première transaction. Le guide de Zkool le formule de même du point de vue de l’utilisateur : la valeur n’a pas besoin d’être exacte, mais elle doit être inférieure à la véritable hauteur de naissance.

Les fonds masqués par une hauteur de naissance trop tardive ne sont pas perdus. Ils se trouvent toujours sur la chaîne et restent contrôlés par vos clés ; le portefeuille n’a tout simplement jamais consulté ces blocs.

Les portefeuilles utilisent également la hauteur de naissance pour décider quels pools analyser. ZIP 326, qui est toujours à l’état de brouillon, indique aux portefeuilles de ne pas analyser du tout le pool Orchard pour un compte dont la hauteur de naissance est postérieure à la mise à niveau du réseau Ironwood (NU6.3, bloc 3 428 143), car un compte créé après cette mise à niveau ne peut pas recevoir de fonds dans le pool Orchard.

## Trouver votre hauteur de naissance

- **ZODL.** La hauteur de naissance est affichée sur l’écran de sauvegarde de la phrase de récupération ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Vous pouvez ouvrir cet écran à tout moment depuis le menu « ... » : Plus > Paramètres avancés > Zodl Phrase de récupération ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Chaque compte a une hauteur de naissance que vous pouvez consulter et modifier sur sa page de modification ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** La commande `birthday` l’affiche, et `recovery_info` affiche la phrase de récupération avec la hauteur de naissance et le nombre de comptes ([zingo-cli commands](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** Le guide de sauvegarde vous demande d’enregistrer, pour chaque compte, l’empreinte de la seed, l’ZIP index de compte 32, le nom du compte et la hauteur de naissance ([Zallet book](https://zcash.github.io/zallet/guide/backup.html)).
- **Autres portefeuilles.** Cherchez « birthday », « birth height » ou une hauteur de bloc dans les écrans de sauvegarde ou de paramètres. Si votre portefeuille n’affiche rien de tout cela, notez la date de sa création.
- **Outil du wiki.** L’outil [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) estime une hauteur à partir de la date que vous saisissez.

## Si vous ne la connaissez pas

1. Trouvez la date la plus ancienne à laquelle le portefeuille aurait pu recevoir ZEC : votre premier retrait depuis un exchange, un ancien paiement ou le jour où vous avez installé l’application.
2. Utilisez l’outil [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) du wiki : saisissez une date approximative pour obtenir une hauteur de bloc.
3. Dans ZODL, utilisez **Estimate block height** pendant la restauration et choisissez l’année et le mois où vous avez commencé à utiliser le portefeuille ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Sinon, utilisez la hauteur d’une mise à niveau du réseau antérieure à cette date. Tout bloc antérieur à votre première transaction convient, et voici des hauteurs faciles à trouver :

| Mise à niveau | Hauteur du bloc | Date (UTC) |
|---|---|---|
| Sapling | 419 200 | 29 octobre 2018 |
| Canopy | 1 046 400 | 18 novembre 2020 |
| NU5 | 1 687 104 | 31 mai 2022 |
| NU6 | 2 726 400 | 23 novembre 2024 |
| NU6.1 | 3 146 400 | 24 novembre 2025 |
| Ironwood (NU6.3) | 3 428 143 | 28 juillet 2026 |
| NU7 | 3 543 405 | 6 novembre 2026 |

Les hauteurs proviennent des ZIP de chaque mise à niveau, et la page [Network Upgrades](../start-here/network-upgrades) les répertorie toutes. Pour obtenir une estimation plus précise, comptez à rebours depuis une hauteur connue : l’intervalle ciblé est de 75 secondes par bloc depuis Blossom, en décembre 2019, soit environ 1 152 blocs par jour ([ZIP 208](https://zips.z.cash/zip-0208)), et de 25 secondes depuis NU7, soit environ 3 456 par jour ([ZIP 218](https://zips.z.cash/zip-0218)). Les durées réelles des blocs varient ; arrondissez donc largement vers des blocs antérieurs.

5. Si vous n’avez absolument aucune idée, la hauteur d’activation de Sapling, 419 200, est assez ancienne pour couvrir les fonds protégés de tout portefeuille restauré à partir d’une phrase de récupération. Les clés protégées dérivées d’une seed ([ZIP 32](https://zips.z.cash/zip-0032)) commencent à Sapling, car la dérivation de seed autrefois spécifiée pour Sprout n’a jamais été utilisée. L’analyse à partir de ce point prend toutefois longtemps sur un téléphone. zingo-cli accepte aussi `--birthday 0` pour analyser la chaîne depuis son début, ce que son README décrit comme lent. Les adresses transparentes existent depuis le lancement, et un portefeuille zcashd peut aussi être antérieur à Sapling ; le livre Zallet le précise en expliquant comment sa migration zcashd choisit une hauteur de naissance.

## Corriger une hauteur de naissance trop tardive

- **ZODL.** Restaurez de nouveau le portefeuille avec une hauteur de naissance antérieure. Vérifiez que votre phrase de récupération est sauvegardée, réinitialisez l’application depuis le menu « ... » (Plus > Paramètres avancés > Réinitialiser Zodl), puis restaurez le portefeuille avec la hauteur antérieure. L’article d’assistance de ZODL sur la nouvelle analyse d’un compte Keystone suit ces étapes ([ZODL support](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone avec ZODL.** Si vous associez une Keystone qui contient déjà ZEC à une nouvelle installation de ZODL, ZODL n’affiche que les fonds de la Keystone depuis le moment de son association. La solution de contournement proposée dans le même article : réinitialisez l’application, restaurez le portefeuille avec une hauteur de naissance antérieure au début de vos dépôts sur le Keystone, passez immédiatement le téléphone en mode avion, associez la Keystone, puis désactivez le mode avion et laissez la synchronisation se faire.
- **Zkool.** Modifiez la hauteur de naissance sur la page de modification du compte. Zkool efface ensuite les données de synchronisation du compte et le synchronise de nouveau à partir de la nouvelle hauteur ; vos fonds ne sont pas perdus ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` efface les données de la chaîne et la synchronise de nouveau à partir de la hauteur de naissance enregistrée. Pour utiliser une hauteur de naissance antérieure, restaurez le portefeuille dans un nouveau `--data-dir` avec un `--birthday` inférieur, car la restauration échoue dans un répertoire qui contient déjà un portefeuille ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Déplacer un portefeuille zcashd vers Zallet

Lorsque Zallet migre un portefeuille zcashd, il estime la hauteur de naissance à partir des transactions du portefeuille. Le livre Zallet avertit que si zebrad ne s’est pas synchronisé au-delà des blocs contenant ces transactions, la migration peut parfois choisir, sans erreur, une hauteur de naissance postérieure à l’historique du portefeuille, par exemple lorsque la première activité remonte à avant Overwinter. Attendez que zebrad atteigne le sommet de la chaîne avant de lancer la migration ([Zallet book](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). Le [guide de migration](../guides/migration-guide-zcashd-to-zebrad-zallet) explique les autres étapes du transfert.

## La conserver avec votre sauvegarde

- Notez la hauteur de naissance à côté de votre phrase de récupération, ainsi que le nom de l’application de portefeuille. ZODL considère les 24 mots et la hauteur de bloc comme une seule sauvegarde.
- Si vous ajoutez des comptes par la suite, notez la hauteur de naissance de chacun. Zallet en enregistre une par compte, et Zkool en conserve une par compte.
- La hauteur de naissance est simplement un numéro de bloc. Elle ne permet ni de dépenser des fonds ni de révéler quoi que ce soit, au-delà d’indiquer à quel moment le portefeuille a été créé ; mais elle est nécessaire pour une restauration, alors conservez-la avec la phrase.

## Erreurs courantes

- Restaurer un ancien portefeuille sans saisir de hauteur de naissance. Zkool, par exemple, utilise la hauteur actuelle si vous laissez le champ vide pendant la restauration (vous devez d’abord confirmer) ; tout ce qui est antérieur sera donc ignoré.
- Estimer une hauteur de naissance à partir d’une date et arrondir dans le mauvais sens. Arrondissez toujours vers un bloc antérieur, jamais vers un bloc postérieur.
- Supposer qu’un solde nul après une restauration signifie que les fonds ont disparu. Vérifiez d’abord la hauteur de naissance.
- Commencer au bloc 0 ou à partir de Sapling sur un téléphone alors que vous savez à peu près quand vous avez commencé. Cela fonctionne, mais la synchronisation peut prendre bien plus de temps que nécessaire.
- Noter la phrase de récupération sans noter la hauteur de naissance.

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Birthday height | Bloc à partir duquel un portefeuille commence l’analyse ; elle doit être égale ou inférieure au bloc de la première transaction du portefeuille |
| Block height | Numéro d’un bloc dans la chaîne, en comptant à partir du bloc de genèse, qui est le bloc 0 |
| Trial decryption | Essayer de déchiffrer chaque sortie protégée avec vos clés pour déterminer lesquelles vous appartiennent |
| Rescan | Effacer les données synchronisées d’un portefeuille et analyser de nouveau la chaîne à partir d’une hauteur choisie |
| Note commitment tree | Registre on-chain des notes protégées ; un portefeuille a besoin de son état pour prouver, lors d’une dépense, qu’une note existe |

## FAQ

La hauteur de naissance fait-elle partie de ma phrase de récupération ? Non. Une phrase BIP 39 encode uniquement des données aléatoires et une somme de contrôle. Notez la hauteur de naissance séparément.

J’ai restauré mon portefeuille et le solde est nul. Mes fonds ont-ils disparu ? Pas nécessairement. Si la hauteur de naissance saisie est postérieure aux paiements reçus, le portefeuille n’a jamais analysé ces blocs. Restaurez le portefeuille ou relancez l’analyse à partir d’une hauteur antérieure, comme indiqué ci-dessus.

Un portefeuille en lecture seule a-t-il aussi besoin d’une hauteur de naissance ? Oui. Zkool demande une hauteur de naissance lorsque vous restaurez un compte à partir d’une clé, et zingo-cli a besoin de `--birthday` avec `--viewkey`. Consultez [Clés pour lecture seule](../zcash-tech/viewing-keys).

Est-ce un problème si ma hauteur de naissance est beaucoup trop précoce ? Uniquement pour le temps et la quantité de données. Rien n’est manqué.

Quelqu’un peut-il utiliser ma hauteur de naissance contre moi ? À elle seule, ce n’est qu’un numéro de bloc. Elle ne donne accès ni aux fonds ni aux transactions ; tout au plus indique-t-elle à quel moment vous avez commencé à utiliser le portefeuille.

## Vérifiez votre compréhension

Vous restaurez un portefeuille que vous avez commencé à utiliser en mars 2024 et vous saisissez la hauteur NU6, 2 726 400, comme hauteur de naissance. Qu’allez-vous voir ?

<details>
<summary>Réponse</summary>

NU6 a été activée en novembre 2024, après vos premiers paiements ; tout ce qui a été reçu avant le bloc 2 726 400 sera donc absent du solde et de l’historique. La hauteur NU5, 1 687 104 (mai 2022), aurait été un choix sûr. Restaurez de nouveau le portefeuille avec cette hauteur ou une autre hauteur antérieure à mars 2024.
</details>

### Ressources

- [ZIP 326 : NU6.3 Conséquences pour les portefeuilles](https://zips.z.cash/zip-0326), définition de la hauteur de naissance et règles d’analyse des pools Orchard et Ironwood (brouillon)
- [ZIP 307 : Protocole de client léger pour la détection des paiements](https://zips.z.cash/zip-0307)
- [ZIP 32 : Portefeuilles déterministes hiérarchiques protégés](https://zips.z.cash/zip-0032)
- [BIP 39 : Code mnémonique pour générer des clés déterministes](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL support : Sauvegarder votre Zodlphrase de récupération](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL support : Récupérer votre portefeuille Zodl](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL support : Relancer l’analyse d’un portefeuille Keystone existant](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool docs : Gestionnaire de comptes](https://hhanh00.github.io/zkool2/guide/accounts.html) et [Modifier un compte](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet book : Sauvegarde](https://zcash.github.io/zallet/guide/backup.html) et [Migrer un portefeuille zcashd](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) dans zcash_client_backend
- Hauteurs d’activation : [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- Outil [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) sur le wiki ZecHub

### Voir aussi

[Zcash Synchronisation du portefeuille](../zcash-tech/zcash-wallet-syncing)

[Récupérer des fonds](../using-zcash/recovering-funds)

[Phrases de récupération mnémoniques](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Clés pour lecture seule](../zcash-tech/viewing-keys)

[Mises à niveau du réseau](../start-here/network-upgrades)

[Portefeuilles](../using-zcash/wallets)

[Outil Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday)
