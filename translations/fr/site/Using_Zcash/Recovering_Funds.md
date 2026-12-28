# Zcash Récupération des fonds du portefeuille

> **NU7 activée sur Mainnet le 6 novembre 2026 (UTC), au bloc 3,543,405.** Elle interdit les transactions de version 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), et les fonds Sprout ne peuvent être dépensés que dans des transactions de version 4. La voie de migration hors du pool Sprout historique ne fonctionne donc plus.
>
> **Sprout est désormais gelée.** Les outils existants ne peuvent plus transférer les fonds Sprout vers Sapling, des adresses transparentes ou toute autre destination. ZIP 2003 ne détruit pas les fonds Sprout et laisse ouverte la possibilité d’une méthode de récupération future, mais aucune n’est prévue pour le moment. Si vous détenez des clés Sprout, conservez-les en lieu sûr.

La voie de récupération possible dépend de ce que vous avez encore et de l’endroit où se trouvent les fonds. Les phrases de récupération, les clés de dépense, les clés pour lecture seule et les fichiers de portefeuille ne sont pas interchangeables. Une phrase de récupération peut dériver les clés de portefeuille de nombreux portefeuilles, mais elle ne remplace pas toutes les clés historiques ni tous les fichiers de portefeuille. Une clé pour lecture seule peut révéler l’activité protégée, mais ne peut pas autoriser une dépense.

## Sécurité et responsabilité

Il est essentiel que les utilisateurs comprennent les risques liés à la manipulation des clés privées et les protègent contre tout accès non autorisé. La sécurité des fonds dépend de la responsabilité de l’utilisateur, qui doit protéger ses clés privées. La récupération nécessite l’autorité de dépense appropriée et une voie actuellement prise en charge pour le pool qui détient les fonds. Gardez vos données de récupération privées et ne communiquez jamais vos phrases de récupération, clés de dépense ou fichiers de portefeuille à une personne en qui vous n’avez pas confiance.

## Commencez par ce que vous avez

> **Avant de commencer :** déterminez d’abord **ce que vous récupérez et quelles données de récupération vous avez encore**. Une phrase de récupération de portefeuille actuelle ou une clé de dépense non-Sprout prise en charge peut ne nécessiter qu’une restauration ordinaire. Les anciennes données — comme une phrase de récupération Zecwallet Lite, un `wallet.dat` historique ou une clé de dépense autonome Sapling ou Sprout — peuvent nécessiter une voie de récupération dédiée.
>
> Si vous pensez que les fonds se trouvent dans **Sprout**, vérifiez que vous avez toujours l’autorité de dépense avant de consacrer du temps à leur récupération. Une adresse `zc...` ou des données de lecture seule ne suffisent pas pour déplacer les fonds.
>
> **YWallet ne prend plus en charge Zcash depuis Ironwood.** Utilisez **Zkool** pour les restaurations ordinaires non-Sprout à partir de phrases de récupération et de clés prises en charge. Utilisez **Argos** 2.0.0 ou une version ultérieure pour récupérer Zecwallet Lite, les anciens fichiers de portefeuille et les clés de dépense autonomes Sapling. Les fonds Sprout ne peuvent plus être déplacés depuis NU7 (voir la note ci-dessus) ; Argos identifie toujours les enregistrements Sprout dans un fichier de portefeuille, mais ne les analyse ni ne les dépense plus.
>
> Utilisez le tableau ci-dessous selon **ce que vous avez réellement**, et non selon l’outil de récupération dont vous vous souvenez.

| Vous avez | Commencez ici |
| --- | --- |
| Une phrase de récupération ou une **clé de dépense non-Sprout** prise en charge provenant d’un portefeuille actuel ou récemment maintenu, y compris d’anciennes données YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| Une **clé pour lecture seule uniquement** | Zkool peut importer les clés pour lecture seule prises en charge, pour un accès en lecture seule, mais une telle clé ne peut pas autoriser une dépense de récupération. Retrouvez la phrase de récupération ou la clé de dépense correspondante. |
| Une phrase de récupération **Zecwallet Lite** de 24 mots | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite ou zcashd `wallet.dat`, ou une clé de dépense autonome Sapling | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Utilisez [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) ou une version ultérieure : il s’agit de la version NU7, et l’équipe Argos demande aux utilisateurs de la version 1.6.1 ou antérieure de faire la mise à niveau avant tout nouveau transfert. |
| Des données Sprout (un solde `zc...` dans un `wallet.dat`, ou une clé de dépense Sprout) | Aucun outil ne peut les déplacer depuis NU7 ; consultez la note en haut de cette page. Conservez-les en lieu sûr. La voie latérale historique décrite dans le [guide complet](/research/zec-pool-migration/view) ne fonctionne plus sur Mainnet. |
| Aucune phrase de récupération ni clé de dépense fonctionnelle, mais un appareil verrouillé, un mot de passe oublié ou un disque défaillant | [Récupération professionnelle](#professional-recovery-when-you-do-not-have-the-seed). N’envoyez jamais une phrase de récupération ni une clé de dépense fonctionnelle à une personne qui vous contacte sans que vous l’ayez sollicitée. |

## Fonds protégés historiques : Sprout, Sapling et Orchard

Les anciens ZEC protégés peuvent devoir être migrés dans le cadre de la récupération. La voie à suivre dépend du pool protégé qui détient actuellement les fonds.

### Quelle voie pour chaque pool

| Vos fonds se trouvent dans | Voie de migration | Marche à suivre |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (n’est plus possible) | Depuis l’activation de NU7 (bloc 3,543,405), les fonds Sprout ne peuvent plus être déplacés sur Mainnet ; consultez la note ci-dessus. Gardez votre `wallet.dat` ou votre clé de dépense Sprout en lieu sûr. Argos 2.0.0 a supprimé l’analyse et la dépense de Sprout, et la voie latérale historique dépend des transactions de version 4 interdites par NU7. |
| **Sapling** | **Sapling → Ironwood** | Aucun environnement de récupération Sprout n’est nécessaire. Utilisez un portefeuille actuel capable de récupérer ou de dépenser votre compte Sapling précis et de construire des transactions Ironwood. La prise en charge de Ironwood à elle seule ne garantit pas la prise en charge de la récupération historique de Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard permet uniquement les sorties. Utilisez le flux de migration intégré vers Orchard-Ironwood d’un portefeuille actuel compatible. Consultez [Fonds récupérés et pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Arbre de décision en cinq questions

1. **S’agit-il de Sprout ?** Une phrase de récupération seule correspond à une voie de récupération de l’ère Sapling/Orchard, plus récente, et non à Sprout. Une adresse `zc...` ou un portefeuille restauré affichant un solde Sprout indique Sprout.
2. **Quelles données de récupération avez-vous ?** Recherchez `wallet.dat`, l’ancien ordinateur ou répertoire de données, une sauvegarde `z_exportwallet` ou une clé de dépense Sprout exportée. Une adresse `zc...` seule ne suffit pas.
3. **Argos ou la voie latérale historique ?** Pour Sprout, aucune des deux ne fonctionne depuis NU7 : conservez les clés et arrêtez-vous ici. Pour les fonds transparents, Sapling ou Orchard dans un `wallet.dat`, une phrase de récupération ou un fichier Zecwallet Lite, ou une clé de dépense autonome Sapling, utilisez [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ou une version ultérieure.
4. **Disposez-vous déjà d’un répertoire de données zcashd synchronisé et non élagué ?** Cela ne concerne que la voie latérale historique. Ne copiez les données existantes du nœud qu’après un arrêt complet ; sinon, le guide complet décrit les options de snapshot et de configuration à partir de zéro.
5. **Où les fonds aboutissent-ils ?** **Ironwood.** Sprout passe d’abord par Sapling, car il n’existe pas de transaction directe unique entre Sprout et Ironwood. Ne vous arrêtez pas à Sapling.

### Guide complet de migration du pool ZEC

Pour consulter la référence complète sur la migration, qui comprend les voies de récupération détaillées, les commandes, les frais, les exigences matérielles, les considérations de confidentialité, le dépannage et les notes sur les sources, lisez le guide complet.

**Version 1.1 · Mise à jour le 18 septembre 2026**

[Lire le ZECguide complet de migration du pool dans ZecHub](/research/zec-pool-migration/view)

## Récupération des fonds avec Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) est le successeur Zcash maintenu de YWallet, créé par le même développeur. Il prend en charge les voies de récupération transparentes et protégées modernes, y compris les clés historiques Sapling, mais **pas Sprout**.

Deux situations sont couvertes ici :

1. **Restaurer un compte** à partir d’une phrase de récupération, d’une clé privée ou d’une clé pour lecture seule
2. **Transférer les fonds** depuis un portefeuille qui n’a jamais pris en charge que les adresses transparentes

### 1) Restaurer un compte

1. Installez Zkool depuis la [page des versions](https://github.com/hhanh00/zkool2/releases) et ouvrez-le
2. Dans le **Gestionnaire de comptes** (la page principale), appuyez sur le bouton **+** pour accéder à l’écran **Nouveau compte**
3. Saisissez un **Nom de compte** pour identifier ce compte
4. Activez **Restaurer le compte ?**. Les champs de clé et de hauteur de naissance s’affichent
5. Collez votre clé dans **Clé (phrase de récupération, clé privée ou Viewing Key)**. Zkool accepte les phrases de récupération, les clés secrètes Sapling, les clés étendues transparentes et les clés pour lecture seule prises en charge. Une clé pour lecture seule ne permet que de consulter les données et ne peut pas autoriser une dépense.
6. Saisissez une **Hauteur de naissance** pour un ancien compte. Zkool n’analyse pas les blocs antérieurs à cette hauteur ; si vous avez un doute, choisissez une hauteur antérieure à la première activité du portefeuille. Une hauteur de naissance trop récente peut donner l’impression que des transactions réelles sont manquantes.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Enregistrez le compte, puis synchronisez-le

### Restaurer une phrase de récupération provenant d’un autre portefeuille

Si la phrase de récupération provient d’un portefeuille conforme à ZIP 316 — notamment ZODL (anciennement Zashi), Zingo ou zcashd — activez les **Options avancées** et cochez **Utiliser l’adresse interne de monnaie rendue** avant l’enregistrement.

ZIP 316 utilise une adresse interne distincte pour la monnaie rendue. Restaurer l’un de ces comptes sans activer **Utiliser l’adresse interne de monnaie rendue** peut donner l’impression que les sorties de monnaie rendue sont manquantes alors que les fonds existent toujours.

Deux autres champs se trouvent dans les **Options avancées** :

- **Phrase secrète supplémentaire (facultatif)**, uniquement si le portefeuille d’origine en utilisait une
- **Index du compte**, si le portefeuille d’origine comportait plusieurs comptes issus d’une même phrase de récupération. Les fonds peuvent se trouver sous un autre index

> **Ces deux champs n’apparaissent qu’une fois qu’une phrase de récupération valide est saisie dans le champ Clé.** Si le champ est vide ou contient une clé privée ou une clé pour lecture seule, Zkool affiche uniquement **Utiliser l’adresse interne de monnaie rendue** et **H/W Ledger**. Collez d’abord la phrase de récupération, puis ouvrez les Options avancées.

### 2) Transférer des fonds depuis un portefeuille exclusivement transparent

Si l’ancien portefeuille ou compte ne détenait que des ZEC transparents, restaurez d’abord le compte, trouvez toutes les adresses transparentes utilisées, puis transférez les fonds vers une destination protégée actuelle que vous contrôlez. Ne partez pas du principe qu’une ancienne marque de portefeuille était toujours exclusivement transparente ; certains produits ont ajouté la prise en charge des adresses protégées dans des versions ultérieures.

1. Restaurez le compte en suivant les étapes ci-dessus
2. Ouvrez le compte et accédez à la page **Recevoir des fonds**
3. Appuyez sur la loupe dans la barre supérieure (**Rechercher d’autres adresses transparentes**). Les portefeuilles qui font tourner les adresses, comme Ledger et Exodus, en dérivent de nombreuses à partir d’une même phrase de récupération ; cette fonction repère celles qui détiennent des fonds
4. **Réinitialisez ensuite le compte et synchronisez-le.** Les adresses nouvellement trouvées ne récupèrent leurs soldes qu’à l’analyse suivante. Si vous sautez cette étape, le transfert semblera n’avoir rien trouvé
5. Accédez à la page **Envoyer**. À côté du solde, vous trouverez trois boutons avec des icônes. Ils ne portent pas de libellé ; survolez-les ou faites un appui long pour voir leur nom :
   - **Protéger une adresse** (bouclier contour) transfère une adresse transparente à la fois
   - **Tout protéger** (bouclier plein) transfère simultanément tout ce qui se trouve sur toutes les adresses transparentes
   - **Tout déprotéger** (cadenas ouvert) effectue le transfert inverse, vers une adresse transparente

> **Protéger une adresse est le choix le plus confidentiel.** Protéger plusieurs adresses dans une même transaction les relie publiquement comme appartenant à la même personne. Zkool vous en avertit avant de lancer l’option Tout protéger.

6. Vérifiez la transaction et envoyez-la

L’option Tout déprotéger est utile pour retirer des fonds vers un exchange qui n’accepte que les adresses transparentes. Les boutons de protection n’apparaissent que si le compte possède une adresse protégée, et l’option Tout déprotéger uniquement s’il possède une adresse transparente.

## Zecwallet Lite et récupération des anciens portefeuilles avec Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) n’est plus maintenu et son dépôt est archivé. Sa dérivation de phrase de récupération diffère de la structure utilisée par les portefeuilles actuels ; l’importation de cette même phrase dans un portefeuille moderne peut donc omettre les fonds détenus sur les adresses dérivées supplémentaires de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, est un espace de récupération sur ordinateur conçu pour ce cas et d’autres situations de récupération historique.

Argos lit les phrases de récupération et les fichiers de portefeuille Zecwallet Lite, zcashd `wallet.dat` et les clés de dépense étendues autonomes Sapling, et récupère à partir de ceux-ci les fonds transparents, Sapling et Orchard. Depuis la version 2.0.0, il n’analyse ni ne dépense plus Sprout : lorsqu’un fichier de portefeuille contient des enregistrements Sprout, Argos les identifie, explique la restriction NU7 et récupère les autres clés. Argos est un outil de récupération, pas un portefeuille à utiliser au quotidien : examinez les données sources localement, lancez l’analyse, puis transférez les fonds vers un portefeuille maintenu que vous contrôlez.

Least Authority [audité](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) l’outil. La récupération est gratuite. Un don facultatif à Sovright peut être proposé pendant le transfert.

> **Ne saisissez jamais une phrase de récupération sur un site web.** Le site Argos ne sert qu’au téléchargement et au [guide d’utilisation](https://argos.sovright.com/guide.html). Les clés restent dans l’application de bureau signée. La validation s’effectue localement à partir de la somme de contrôle BIP-39. Le champ de la phrase de récupération est effacé au démarrage de l’analyse. Toute personne qui vous écrit pour vous demander cette phrase « afin de vous aider à récupérer vos fonds » cherche à vous escroquer.

### Avant d’ouvrir Argos

1. Téléchargez l’application de bureau depuis le [site Argosofficiel](https://argos.sovright.com) ou la page des versions [GitHub](https://github.com/sovright/argos/releases). Vérifiez les sommes de contrôle ou les signatures lorsqu’elles sont publiées.
2. Utilisez **Argos 2.0.0 ou une version ultérieure**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) met à jour le calendrier de consensus pour NU7, notamment la sélection de la branche de transaction, l’expiration et les limites des actions protégées, et divise les transferts importants en lots. Les utilisateurs de la version 1.6.1 ou antérieure doivent effectuer la mise à niveau avant tout nouveau transfert. Si une récupération a été interrompue sur une ancienne version, conservez le portefeuille d’origine et les anciennes données de récupération : la mise à jour ne rend pas valides les anciennes transactions signées. Vérifiez l’état de la transaction enregistrée, puis lancez une nouvelle analyse et examinez la proposition avant de transférer à nouveau les fonds.
3. Travaillez sur une machine de confiance. Privilégiez le chiffrement intégral du disque. Ne partagez pas votre écran lorsqu’une phrase de récupération, une phrase secrète ou une clé de dépense est visible.
4. Préparez une adresse unifiée de destination provenant d’un portefeuille maintenu que vous contrôlez, comme [ZODL](https://zodl.com/). Vérifiez l’adresse dans ce portefeuille avant de la coller dans Argos.

### Récupération à partir d’une phrase de récupération

1. Ouvrez Argos et choisissez **J’ai ma phrase de récupération de 24 mots**. La récupération à partir d’une phrase ne nécessite pas de fichier de portefeuille.
2. Collez la phrase et cliquez sur **Valider la phrase**. Si elle est indiquée comme valide, continuez.
3. Saisissez une [**hauteur du bloc de naissance**](../using-zcash/wallet-birthday-height), ou l’estimation la plus proche de la date de création du portefeuille. Une hauteur antérieure ralentit l’opération, mais évite le risque d’une estimation trop récente.
4. Dans les commandes du serveur, utilisez le préréglage du serveur actuel ou saisissez des URL lightwalletd. Les URL séparées par des virgules sont essayées dans l’ordre. Exemples publics :

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Collez l’adresse unifiée de destination.
6. Cliquez sur **démarrer l’analyse**. L’opération peut durer de quelques minutes à plusieurs jours selon la hauteur de naissance. Vous pouvez quitter l’espace de travail et le rouvrir ; l’analyse reprendra.
7. À la fin de l’analyse, vérifiez les soldes, l’estimation des frais et la destination, puis cliquez sur **transférer**.

La diffusion d’un transfert est irréversible. Conservez le fichier du portefeuille d’origine jusqu’à ce que tous les pools concernés aient été transférés et que le portefeuille de destination affiche les fonds attendus. Une fois la récupération terminée, cessez d’utiliser les anciens secrets au lieu de continuer à les utiliser pour de nouvelles activités.

### Fichiers de portefeuille et clés autonomes

Sur l’écran d’accueil, **J’ai un fichier de portefeuille** concerne un fichier Zecwallet Lite, un zcashd `wallet.dat` ou des clés de dépense étendues autonomes Sapling. Les clés de dépense autonomes Sprout ne peuvent plus être transférées (voir les [Sproutnotes](#sprout-notes)).

Argos lit les fichiers de portefeuille sans les modifier. Si le portefeuille est chiffré, saisissez la phrase secrète lorsqu’elle vous est demandée ; elle est utilisée en mémoire et n’est pas écrite sur le disque. Vérifiez le nombre de clés transparentes, Sapling et Sprout avant de lancer une analyse.

Les clés pour lecture seule ne sont pas acceptées pour un transfert, car elles ne peuvent pas autoriser les dépenses.

### Notes Sprout

Argos 1.x pouvait rechercher les notes Sprout et les transférer vers Sapling. NU7 interdit les transactions de version 4, seul format permettant de dépenser les fonds Sprout. Par conséquent, [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) a supprimé l’analyse et la dépense de Sprout. L’importation d’un portefeuille identifie toujours les enregistrements Sprout et explique la restriction tout en récupérant les clés prises en charge.

Si vous détenez des fonds Sprout, conservez le `wallet.dat`, la clé de dépense Sprout et tout point de contrôle permettant les dépenses qu’une ancienne version de Argos a écrit. ZIP 2003 ne détruit pas les fonds Sprout et laisse ouverte la possibilité d’une méthode de récupération future, même si aucune n’est prévue.

## Fonds récupérés et pool Ironwood

Depuis l’activation de la mise à niveau Ironwood (NU6.3) le 28 juillet 2026, le pool Orchard est réservé aux dépenses. Aucune nouvelle valeur ne peut y entrer, et la valeur existante en sort par le sas comptable vers Ironwood.

Si vos fonds récupérés se trouvent dans Orchard, transférez-les vers Ironwood à l’aide du **processus de migration intégré au portefeuille actuel**. Orchard ne permet que les sorties depuis NU6.3.

Zkool 6.37.0 est la version actuelle au 12 novembre 2026 et prend en charge Ironwood. Utilisez la version 6.35.0 ou une version ultérieure : les versions précédentes ne connaissent pas la hauteur d’activation de NU7 sur le Mainnet (bloc 3,543,405), et construisent donc des transactions selon les règles antérieures à NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Sa conception de migration met l’accent sur la confidentialité, mais ne correspond pas à une conformité à ZIP 318. D’autres portefeuilles actuels peuvent utiliser une migration par étapes de type ZIP 318. Suivez l’écran de migration et les notes de version du portefeuille installé, plutôt que d’improviser un montant ou un calendrier manuels.

Une migration par étapes peut nécessiter plusieurs transactions, ce qui peut entraîner des frais totaux plus élevés qu’un transfert en une seule fois.

> **Les montants migrés sont publics.** Lorsque la valeur franchit le sas comptable, le montant et la hauteur du bloc sont visibles on-chain, même si l’expéditeur et le destinataire restent protégés. Si la confidentialité est importante, utilisez la politique de migration privée par étapes intégrée au portefeuille et, le cas échéant, une protection au niveau du réseau telle que Tor ou une autre couche de confidentialité de confiance. La confidentialité au niveau du réseau peut masquer le lien avec votre adresse IP ; elle ne masque pas le montant public qui franchit le sas.

## Récupération approfondie avec ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) est un projet de récupération Zingo Labs **en cours de développement**, qui se concentre actuellement sur les fichiers de portefeuille Zecwallet Lite et la migration de format de portefeuille. Son fichier README oriente actuellement les personnes qui souhaitent récupérer leurs fonds vers l’option d’exportation **Zingolib**, tandis que la prise en charge plus complète de ZeWIF est encore en développement.

Considérez-le comme un outil avancé destiné aux cas particuliers, plutôt que comme la méthode de récupération par défaut. Pour les phrases de récupération Zecwallet Lite ordinaires, les fichiers de portefeuille, zcashd `wallet.dat` et les clés de dépense autonomes prises en charge, essayez d’abord Argos. Vérifiez tout élément récupéré par ZExCavator dans un portefeuille maintenu avant de vous y fier.

## Récupération professionnelle sans phrase de récupération

Si vous avez perdu votre phrase de récupération ou votre clé, vous ne pouvez pas lancer une restauration en auto-hébergement. Certaines personnes dans cette situation font appel à une société spécialisée dans la récupération professionnelle en cas d’oubli de mot de passe, de panne matérielle ou de disque illisible.

Cette méthode ne revient pas à restaurer une phrase de récupération que vous possédez toujours. Ne confiez à personne une phrase de récupération fonctionnelle sous prétexte qu’elle pourrait la « récupérer » pour vous. Les arnaques liées à ce type de service sont courantes.

[Unciphered](https://unciphered.com) est une société qui réalise ce travail en interne et dont des médias comme Wired ont parlé. Il s’agit d’un service général de récupération de cryptomonnaies, et non d’un outil spécifiquement conçu pour Zcash ; ses services sont payants. ZecHub ne recommande aucune société de récupération. Si vous choisissez cette voie, vérifiez vous-même le domaine officiel et partez du principe que toute personne qui vous contacte d’abord par message privé est une arnaqueuse.

Si vous disposez toujours d’une phrase de récupération ou d’une clé de dépense fonctionnelle, commencez plutôt par une méthode de récupération en auto-hébergement, telle que Zkool ou Argos, sur votre propre machine.

## YWallet n’est plus maintenu

YWallet a longtemps été l’outil de récupération recommandé sur cette page, et de nombreux anciens guides le mentionnent encore.

Son développeur indique désormais que YWallet ne prend plus en charge Zcash depuis la mise à jour Ironwood et oriente les utilisateurs de Zcash vers **Zkool**, son successeur maintenu. Conservez vos anciennes données de phrase de récupération ou de clé YWallet, mais ne lancez pas de nouvelle migration Zcash dans YWallet.

Si vous possédez déjà des données de récupération Zcash provenant de YWallet, restaurez-les dans Zkool en suivant la méthode prise en charge avec phrase de récupération ou clé décrite ci-dessus.

## Pages associées

- [Portefeuilles](/using-zcash/wallets) - quels portefeuilles sont maintenus et leur niveau de préparation pour Ironwood, notamment Argos
- [Ironwood](/zcash-tech/ironwood) - ce que la mise à niveau a changé et pourquoi les fonds sont migrés
- [Mémos](/using-zcash/memos) - fonctionnement des mémos chiffrés
- [Clés pour lecture seule](/zcash-tech/viewing-keys) - accès en lecture seule sans pouvoir de dépense
- [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) - points de terminaison publics lightwalletd utilisables
- Argosguide de l’utilisateur [Argos](https://argos.sovright.com/guide.html) - tutoriel officiel de Sovright
- [Naomi Brockwell sur les outils de récupération](https://x.com/naomibrockwell/status/2079146521405333526) - tutoriel Argos et note sur la récupération professionnelle
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - suivre une transaction ZEC à travers un échange THORChain ou le pont Omni NEAR (gratuit, sans clé, en lecture seule)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - étapes de remboursement propres au pont Omni NEAR pour un dépôt ZEC qu’il n’a jamais crédité (gratuit, sans clé, en lecture seule)
