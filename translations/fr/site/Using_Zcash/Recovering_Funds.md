# Zcash Récupération des fonds d’un portefeuille

> **NU7 a été activée sur Mainnet le 6 novembre 2026 (UTC), au bloc 3 543 405.** Elle interdit les transactions de version 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), et les fonds Sprout ne peuvent être dépensés que dans des transactions de version 4. La voie de migration hors du pool Sprout historique ne fonctionne donc plus.
>
> **Sprout est désormais gelée dans la glace.** Les outils existants ne peuvent plus transférer les fonds Sprout vers Sapling, des adresses transparentes ou toute autre destination. ZIP 2003 ne détruit pas les fonds Sprout et laisse ouverte la possibilité d’une méthode de récupération future, mais aucune n’est prévue pour le moment. Si vous détenez des clés Sprout, conservez-les en lieu sûr.

La voie de récupération qui vous convient dépend de ce que vous avez encore et de l’endroit où se trouvent les fonds. Les phrases de récupération, les clés de dépense, les clés pour lecture seule et les fichiers de portefeuille ne sont pas interchangeables. Une phrase de récupération peut dériver les clés de portefeuille de nombreux portefeuilles, mais elle ne remplace pas toutes les clés historiques ni tous les fichiers de portefeuille. Une clé pour lecture seule peut révéler l’activité protégée, mais ne peut pas autoriser une dépense.

## Sécurité et responsabilité

Il est essentiel que les utilisateurs comprennent les risques liés aux clés privées et les protègent contre tout accès non autorisé. La sécurité des fonds dépend de la responsabilité de l’utilisateur, qui doit protéger ses clés privées. La récupération nécessite l’autorité de dépense appropriée et une voie actuellement prise en charge pour le pool qui détient les fonds. Gardez vos éléments de récupération privés et ne communiquez jamais vos phrases de récupération, clés de dépense ou fichiers de portefeuille à une personne en qui vous n’avez pas confiance.

## Commencez par ce que vous avez

> **Avant de commencer :** déterminez d’abord **ce que vous récupérez et quels éléments de récupération vous avez encore**. Une phrase de récupération actuelle ou une clé de dépense prise en charge qui n’est pas Sprout peut ne nécessiter qu’une restauration standard. Les éléments plus anciens — par exemple une phrase de récupération Zecwallet Lite, un `wallet.dat` historique ou une clé de dépense Sapling ou Sprout autonome — peuvent nécessiter une voie de récupération dédiée.
>
> Si vous pensez que les fonds se trouvent dans **Sprout**, vérifiez que vous avez encore l’autorité de dépense avant de consacrer du temps à la récupération. Une adresse `zc...` ou des éléments pour lecture seule ne suffisent pas à transférer les fonds.
>
> **YWallet ne prend plus en charge Zcash depuis Ironwood.** Utilisez **Zkool** pour les restaurations ordinaires non-Sprout à partir de phrases de récupération et de clés prises en charge. Utilisez **Argos** pour la récupération de Zecwallet Lite, les fichiers de portefeuille historiques et les clés de dépense Sapling/Sprout autonomes. Pour Sprout, Argos est la première voie à essayer ; le guide complet détaille la solution de repli avec sidecar historique.
>
> Utilisez le tableau ci-dessous en fonction de **ce que vous avez réellement**, et non de l’outil de récupération dont vous vous souvenez.

| Vous avez | Commencez ici |
| --- | --- |
| Une phrase de récupération ou une **clé de dépense non-Sprout prise en charge**, provenant d’un portefeuille actuel ou récemment maintenu, y compris d’anciens éléments YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| Une **clé pour lecture seule uniquement** | Zkool peut importer les clés pour lecture seule prises en charge afin de permettre un accès en lecture seule, mais une telle clé ne peut pas autoriser une dépense de récupération. Retrouvez la phrase de récupération ou la clé de dépense correspondante. |
| Une phrase de récupération **Zecwallet Lite** de 24 mots | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite ou zcashd `wallet.dat`, ou une clé de dépense Sapling / Sprout autonome | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Au 18 septembre 2026, la version v1.3.0 est la plus récente et recommandée ; utilisez la version v1.2.0 ou ultérieure pour la récupération de `wallet.dat` et Sprout. |
| Des éléments Sprout que Argos ne peut pas traiter, ou une récupération dont vous souhaitez contrôler vous-même les composants historiques | Utilisez la voie avec sidecar historique dans le [guide complet](/research/zec-pool-migration/view). |
| Aucune phrase de récupération ou clé de dépense fonctionnelle, mais un appareil verrouillé, un mot de passe oublié ou un disque défaillant | [Récupération professionnelle](#professional-recovery-when-you-do-not-have-the-seed). N’envoyez jamais une phrase de récupération ou une clé de dépense fonctionnelle à quelqu’un qui vous contacte sans sollicitation de votre part. |

## Fonds protégés historiques : Sprout, Sapling et Orchard

Les ZEC protégés plus anciens peuvent nécessiter une migration dans le cadre de la récupération. La voie dépend du pool protégé qui détient actuellement les fonds.

### Quelle voie selon le pool

| Vos fonds se trouvent dans | Voie de migration | Marche à suivre |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Si vous avez `wallet.dat` ou une clé de dépense Sprout autonome, essayez d’abord la voie de récupération actuelle de Argos. Si Argos ne convient pas, utilisez la voie avec sidecar historique décrite dans le guide complet. Les fonds Sprout doivent d’abord arriver dans Sapling, puis être transférés vers Ironwood. Depuis l’activation de NU7 (bloc 3 543 405), les fonds Sprout ne peuvent plus être transférés sur Mainnet ; consultez la note ci-dessus. |
| **Sapling** | **Sapling → Ironwood** | Aucun environnement de récupération Sprout n’est nécessaire. Utilisez un portefeuille actuel qui peut récupérer ou dépenser votre compte Sapling spécifique et construire des transactions Ironwood. La prise en charge de Ironwood à elle seule ne prouve pas que la récupération de Sapling historique est prise en charge. |
| **Orchard** | **Orchard → Ironwood** | Orchard ne permet que les retraits. Utilisez le processus de migration intégré d’un portefeuille actuel compatible, de Orchard vers Ironwood. Consultez la section [Fonds récupérés et le pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Arbre de décision en cinq questions

1. **S’agit-il de Sprout ?** Une phrase de récupération seule indique une voie de récupération de l’ère Sapling/Orchard plus récente, et non Sprout. Une adresse `zc...` ou un solde Sprout signalé par un portefeuille restauré indique Sprout.
2. **Quels éléments de récupération avez-vous ?** Cherchez `wallet.dat`, l’ancien ordinateur ou répertoire de données, une sauvegarde `z_exportwallet` ou une clé de dépense Sprout exportée. Une adresse `zc...` seule ne suffit pas.
3. **Argos ou le sidecar historique ?** Si vous avez `wallet.dat` ou une clé de dépense Sprout autonome et souhaitez simplement récupérer les fonds, essayez d’abord [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Utilisez la voie avec sidecar historique décrite dans le guide complet si Argos ne peut pas traiter vos éléments ou si vous souhaitez contrôler vous-même l’ensemble de la pile de récupération.
4. **Disposez-vous déjà d’un répertoire de données zcashd synchronisé et non élagué ?** Cette question ne compte que pour la voie avec sidecar historique. Ne copiez les données de nœud existantes qu’après un arrêt complet ; sinon, le guide décrit les options de snapshot ou de création à partir de zéro.
5. **Où les fonds aboutissent-ils ?** **Ironwood.** Sprout passe d’abord par Sapling, car il n’existe pas de transaction directe unique de Sprout vers Ironwood. Ne vous arrêtez pas à Sapling.

### Guide complet de migration du pool ZEC

Pour consulter la référence complète sur la migration, y compris les voies détaillées de récupération, les commandes, les frais, la configuration matérielle requise, les considérations de confidentialité, le dépannage et les notes sur les sources, lisez le guide complet.

**Version 1.1 · Mis à jour le 18 septembre 2026**

[Consultez le ZECGuide complet de migration du pool dans ZecHub](/research/zec-pool-migration/view)

## Récupération de fonds avec Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) est le successeur Zcash maintenu de YWallet, du même développeur. Il prend en charge les voies de récupération transparentes et modernes des fonds protégés, y compris les clés Sapling historiques, mais **pas Sprout**.

Cette section couvre deux situations :

1. **Restaurer un compte** à partir d’une phrase de récupération, d’une clé privée ou d’une clé pour lecture seule
2. **Récupérer des fonds** d’un portefeuille qui n’a jamais pris en charge que les adresses transparentes

### 1) Restaurer un compte

1. Installez Zkool depuis la [page des versions](https://github.com/hhanh00/zkool2/releases) et ouvrez l’application
2. Sur la page principale, **Account Manager**, touchez le bouton **+** pour accéder à l’écran **New Account**
3. Saisissez un **Account Name** pour identifier ce compte
4. Activez **Restore Account?**. Les champs de clé et de hauteur de naissance apparaissent
5. Collez votre clé dans **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool accepte les phrases de récupération, les clés secrètes Sapling, les clés étendues transparentes et les clés pour lecture seule prises en charge. Une clé pour lecture seule permet uniquement de consulter les données et ne peut pas autoriser une dépense.
6. Saisissez une **Birth Height** pour un ancien compte. Zkool ne parcourt pas les blocs antérieurs à cette hauteur. Si vous avez un doute, choisissez une hauteur antérieure à la première activité du portefeuille. Une hauteur de naissance trop récente peut donner l’impression que des transactions réelles manquent.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Enregistrez le compte, puis synchronisez-le

### Restaurer une phrase de récupération provenant d’un autre portefeuille

Si la phrase de récupération provient d’un portefeuille conforme à ZIP 316 — notamment ZODL (anciennement Zashi), Zingo ou zcashd — activez **Advanced Options**, puis **Use Internal Change** avant l’enregistrement.

ZIP 316 utilise une adresse interne/de change distincte. Restaurer l’un de ces comptes sans activer **Use Internal Change** peut donner l’impression que des sorties de change manquent, alors que les fonds existent toujours.

Deux autres champs se trouvent sous **Advanced Options** :

- **Extra Passphrase (optional)**, uniquement si le portefeuille d’origine en utilisait une
- **Account Index**, si le portefeuille d’origine contenait plusieurs comptes associés à une même phrase de récupération. Les fonds peuvent être associés à un autre index

> **Ces deux champs n’apparaissent que lorsqu’une phrase de récupération valide est saisie dans le champ Key.** Si le champ est vide ou contient une clé privée ou une clé pour lecture seule, Zkool n’affiche que **Use Internal Change** et **H/W Ledger**. Collez d’abord la phrase de récupération, puis ouvrez Advanced Options.

### 2) Récupérer des fonds d’un portefeuille transparent uniquement

Si l’ancien portefeuille ou compte ne détenait que des **ZEC transparents**, restaurez d’abord le compte, trouvez chaque adresse transparente utilisée, puis transférez les fonds vers une adresse protégée actuelle que vous contrôlez. Ne supposez pas qu’une ancienne marque de portefeuille n’a toujours pris en charge que les adresses transparentes ; certains produits ont ajouté la prise en charge des adresses protégées dans des versions ultérieures.

1. Restaurez le compte en suivant les étapes ci-dessus
2. Ouvrez le compte et accédez à la page **Receive Funds**
3. Touchez la loupe dans la barre supérieure (**Find other transparent addresses**). Les portefeuilles qui font tourner les adresses, comme Ledger et Exodus, génèrent de nombreuses adresses transparentes à partir d’une seule phrase de récupération. Cette fonction trouve celles qui détiennent des fonds
4. **Réinitialisez ensuite le compte et synchronisez-le.** Les soldes des nouvelles adresses détectées ne seront pris en compte qu’au prochain scan. Si vous sautez cette étape, le transfert semblera n’avoir rien trouvé
5. Accédez à la page **Send**. À côté du solde, vous trouverez trois boutons avec des icônes. Ils n’ont pas d’étiquette ; survolez-les ou maintenez-les appuyés pour voir leur nom :
   - **Shield One** (bouclier en contour) transfère une adresse transparente à la fois
   - **Shield All** (bouclier plein) transfère en une fois tout ce qui se trouve dans les adresses transparentes
   - **Unshield All** (cadenas ouvert) fait le transfert inverse, vers une adresse transparente

> **Shield One est l’option la plus confidentielle.** Regrouper plusieurs adresses dans une transaction les relie publiquement comme appartenant à la même personne. Zkool vous en avertit avant d’exécuter Shield All.

6. Vérifiez la transaction et envoyez-la

Unshield All est utile pour retirer des fonds vers un exchange qui n’accepte que les adresses transparentes. Les boutons de protection ne s’affichent que si le compte possède une adresse protégée, et Unshield All ne s’affiche que s’il possède une adresse transparente.

## Zecwallet Lite et récupération des portefeuilles historiques avec Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) n’est plus maintenu et son dépôt est archivé. Sa dérivation des phrases de récupération diffère de la structure utilisée par les portefeuilles actuels. L’importation de la même phrase dans un portefeuille moderne peut donc ne pas retrouver les fonds détenus sur les adresses supplémentaires dérivées de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, est un environnement de récupération sur ordinateur conçu pour ce cas et d’autres situations de récupération historique.

Argos lit les phrases de récupération et fichiers de portefeuille Zecwallet Lite, zcashd `wallet.dat`, les clés de dépense étendues Sapling autonomes et les éléments de dépense Sprout. Pour Sprout, une phrase de récupération Zecwallet Lite seule ne suffit pas, car ces clés ont été générées séparément. Argos est un outil de récupération, pas un portefeuille à usage quotidien : examinez les éléments source localement, effectuez un scan, puis transférez les fonds vers un portefeuille maintenu que vous contrôlez.

Least Authority [a audité](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) l’outil. La récupération elle-même est gratuite. Un don facultatif à Sovright peut être proposé lors du transfert.

> **Ne saisissez jamais une phrase de récupération sur un site Web.** Le site Argos sert uniquement au téléchargement et au [guide de l’utilisateur](https://argos.sovright.com/guide.html). Les clés restent dans l’application de bureau signée. La validation s’effectue localement, à l’aide de la somme de contrôle BIP-39. Le champ de saisie de la phrase de récupération est effacé au début du scan. Toute personne qui vous écrit pour vous demander cette phrase « afin de vous aider à récupérer vos fonds » cherche à vous escroquer.

### Avant d’ouvrir Argos

1. Téléchargez l’application de bureau depuis le [site officiel de Argos](https://argos.sovright.com) ou la [page des versions de GitHub](https://github.com/sovright/argos/releases). Vérifiez les sommes de contrôle ou les signatures lorsqu’elles sont publiées.
2. Utilisez la version actuelle de Argos. Au 18 septembre 2026, **v1.3.0** est la version actuelle et recommandée. Utilisez **v1.2.0 ou ultérieure pour la récupération de `wallet.dat` et Sprout**. Les versions antérieures à 1.1.0 peuvent encore effectuer un scan, mais construisent des transferts antérieurs à Ironwood que le réseau rejette. Mettez l’application à jour et réessayez.
3. Utilisez une machine en laquelle vous avez confiance. Privilégiez le chiffrement intégral du disque. Ne partagez pas votre écran lorsqu’une phrase de récupération, une phrase secrète ou une clé de dépense est visible.
4. Préparez une adresse unifiée de destination provenant d’un portefeuille maintenu que vous contrôlez, comme [ZODL](https://zodl.com/). Vérifiez l’adresse dans ce portefeuille avant de la coller dans Argos.

### Récupération à partir d’une phrase de récupération

1. Ouvrez Argos et choisissez **I have my 24-word seed phrase**. La récupération à partir d’une phrase ne nécessite pas de fichier de portefeuille.
2. Collez la phrase et cliquez sur **Validate seed**. Si le message indique que la phrase est valide, continuez.
3. Saisissez la **hauteur du bloc de naissance**, ou l’estimation la plus proche de la date de création du portefeuille. Une hauteur antérieure ralentit le processus, mais est plus sûre qu’une estimation trop récente.
4. Dans les paramètres du serveur, utilisez le préréglage du serveur actuel ou saisissez des URL lightwalletd. Les URL séparées par des virgules sont essayées dans l’ordre. Exemples publics :

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Collez l’adresse unifiée de destination.
6. Cliquez sur **start scan**. L’opération peut prendre quelques minutes ou plusieurs jours, selon la hauteur de naissance. Vous pouvez quitter l’espace de travail puis le rouvrir ; le scan reprendra.
7. Une fois le scan terminé, vérifiez les soldes, l’estimation des frais et l’adresse de destination, puis cliquez sur **sweep**.

La diffusion d’un transfert est irréversible. Conservez le fichier du portefeuille d’origine jusqu’à ce que chaque pool concerné ait été transféré et que le portefeuille de destination affiche les fonds attendus. Une fois la récupération terminée, cessez d’utiliser les secrets historiques pour vos nouvelles activités.

### Fichiers de portefeuille et clés autonomes

Sur l’écran d’accueil, l’option **I have a wallet file** concerne un fichier Zecwallet Lite, un zcashd `wallet.dat` ou des clés de dépense étendues Sapling autonomes. La récupération à partir d’une clé de dépense Sprout autonome est prise en charge par la voie de récupération/le CLI Argos Sprout.

Argos lit les fichiers de portefeuille sans les modifier. Si le portefeuille est chiffré, saisissez la phrase secrète lorsqu’elle vous est demandée ; elle est utilisée en mémoire et n’est pas écrite sur le disque. Vérifiez le nombre de clés transparentes, Sapling et Sprout avant de lancer un scan.

Les clés pour lecture seule ne sont pas acceptées pour un transfert, car elles ne peuvent pas autoriser de dépense.

### Notes Sprout

Une phrase de récupération Zecwallet Lite ne dérive pas les clés Sprout. Ces clés ont été générées séparément. Récupérez Sprout à partir d’un zcashd `wallet.dat`, ou utilisez une clé de dépense autonome dans le CLI.

Si le fichier contient déjà des données de note dépensables et un témoin mis en cache, Argos peut proposer **Transférer les fonds Sprout** sans scan de la chaîne. Sinon, l’outil peut effectuer un scan complet des blocs, reprenable, sur le réseau P2P. Ce scan est volumineux et lent. Le point de contrôle qu’il crée permet les dépenses ; protégez-le comme le portefeuille d’origine.

La valeur Sprout ne peut aboutir que dans Sapling. Une fois les fonds Sapling confirmés et disponibles pour être dépensés, transférez-les vers **Ironwood** avec un portefeuille actuel qui prend en charge le compte Sapling récupéré. Ne vous arrêtez pas à Sapling.

## Fonds récupérés et pool Ironwood

Depuis l’activation de la mise à niveau Ironwood (NU6.3) le 28 juillet 2026, le pool Orchard ne permet que les dépenses. Aucune nouvelle valeur ne peut y entrer, et la valeur existante en sort par le sas comptable vers Ironwood.

Si vos fonds récupérés se trouvent dans Orchard, transférez-les vers Ironwood à l’aide du **processus de migration intégré du portefeuille actuel**. Orchard ne permet que les retraits depuis NU6.3.

Zkool 6.37.0 est la version actuelle au 12 novembre 2026 et prend en charge Ironwood. Utilisez la version 6.35.0 ou ultérieure : les versions antérieures ne connaissent pas la hauteur d’activation de NU7 sur Mainnet (bloc 3 543 405) et construisent donc des transactions selon les règles précédant NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). La conception de sa migration privilégie la confidentialité, mais ne signifie pas la même chose que revendiquer la conformité à ZIP 318. D’autres portefeuilles actuels peuvent utiliser une migration par étapes de type ZIP 318. Suivez l’écran de migration actuel et les notes de version du portefeuille installé au lieu d’inventer un montant ou un calendrier manuels.

Une migration par étapes peut nécessiter plusieurs transactions ; les frais totaux peuvent donc dépasser ceux d’un transfert unique.

> **Les montants migrés sont publics.** Lorsque la valeur franchit le sas comptable, le montant et la hauteur de bloc sont visibles sur la chaîne, même si l’expéditeur et le destinataire restent protégés. Pour préserver la confidentialité, utilisez la politique de migration privée/par étapes intégrée au portefeuille, et une protection au niveau du réseau comme Tor ou toute autre couche de confidentialité fiable lorsque cela convient. La confidentialité réseau peut masquer le lien avec votre adresse IP ; elle ne masque pas le montant public du transfert.

## Récupération approfondie avec ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) est un projet de récupération Zingo Labs **en cours de développement**, actuellement axé sur les fichiers de portefeuille Zecwallet Lite et la migration de formats de portefeuille. Son fichier README dirige actuellement les utilisateurs qui souhaitent récupérer des fonds vers l’option d’exportation **Zingolib**, tandis que la prise en charge plus complète de ZeWIF est encore en développement.

Considérez-le comme un outil pour les cas avancés ou particuliers plutôt que comme la voie de récupération par défaut. Pour les phrases de récupération Zecwallet Lite ordinaires, les fichiers de portefeuille, zcashd `wallet.dat` et les clés de dépense autonomes prises en charge, essayez d’abord Argos. Vérifiez dans un portefeuille maintenu tout élément récupéré par ZExCavator avant de vous y fier.

## Récupération professionnelle sans phrase de récupération

Si la phrase de récupération ou la clé est perdue, une restauration autonome ne peut pas commencer. Certaines personnes dans cette situation font appel à une entreprise spécialisée pour les mots de passe oubliés, les pannes matérielles ou les disques illisibles.

Cette voie n’équivaut pas à restaurer une phrase de récupération que vous possédez encore. Ne confiez jamais une phrase de récupération fonctionnelle à quelqu’un qui propose de la « récupérer » pour vous. Les escroqueries de ce type sont courantes.

[Unciphered](https://unciphered.com) est une entreprise qui effectue ce travail en interne et dont des médias comme Wired ont parlé. Elle propose un service général de récupération de cryptomonnaies, et non un outil spécifique à Zcash, et facture ses prestations. ZecHub ne recommande aucune entreprise de récupération. Si vous choisissez cette voie, vérifiez vous-même le domaine officiel et partez du principe que toute personne qui vous contacte d’abord par message privé cherche à vous escroquer.

Si vous avez encore une phrase de récupération ou une clé de dépense fonctionnelle, commencez plutôt par une voie de récupération autonome, comme Zkool ou Argos, sur votre propre machine.

## YWallet n’est plus maintenu

YWallet a longtemps été l’outil de récupération recommandé sur cette page, et de nombreux anciens guides le mentionnent encore.

Son développeur indique désormais que YWallet ne prend plus en charge Zcash depuis la mise à jour Ironwood et oriente les utilisateurs de Zcash vers **Zkool**, son successeur maintenu. Conservez vos anciennes phrases de récupération et clés YWallet, mais ne lancez pas de nouvelle migration Zcash dans YWallet.

Si vous disposez déjà d’éléments de récupération Zcash provenant de YWallet, restaurez-les dans Zkool en suivant la voie de récupération par phrase ou par clé prise en charge ci-dessus.

## Pages connexes

- [Portefeuilles](/using-zcash/wallets) - quels portefeuilles sont maintenus et leur niveau de Ironwoodpréparation, notamment Argos
- [Ironwood](/zcash-tech/ironwood) - ce que la mise à niveau a changé et pourquoi les fonds migrent
- [Mémos](/using-zcash/memos) - comment fonctionnent les mémos chiffrés
- [Clés pour lecture seule](/zcash-tech/viewing-keys) - accès en lecture seule sans pouvoir de dépense
- [Nœuds de portefeuille léger](/zcash-tech/lightwallet-nodes) - points de terminaison publics lightwalletd que Argos peut utiliser
- [Argos guide de l’utilisateur](https://argos.sovright.com/guide.html) - tutoriel officiel de Sovright
- [Naomi Brockwell sur les outils de récupération](https://x.com/naomibrockwell/status/2079146521405333526) - tutoriel de Argos et remarque sur la récupération professionnelle
