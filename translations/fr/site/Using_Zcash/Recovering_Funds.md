# Récupération des fonds du portefeuille Zcash

> **NU7 a été activé sur Mainnet le 6 novembre 2026 (UTC), au bloc 3 543 405.** Il interdit les transactions de version 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), et les fonds Sprout ne peuvent être dépensés que dans des transactions de version 4, le chemin de migration hors de l'ancien pool Sprout ne fonctionne donc plus.
>
> **Sprout est désormais gelé dans la glace.** Les outils existants ne peuvent plus déplacer les fonds Sprout vers Sapling, des adresses transparentes ou toute autre destination. ZIP 2003 ne détruit pas les fonds Sprout et laisse ouverte la possibilité d'une future méthode de récupération, mais aucune n'est actuellement prévue. Si vous détenez des clés Sprout, conservez-les en sécurité.

Le chemin de récupération qui fonctionne dépend de ce que vous possédez encore et de l'endroit où se trouvent les fonds. Les phrases de récupération, les clés de dépense, les clés pour lecture seule et les fichiers de portefeuille ne sont pas interchangeables. Une phrase de récupération peut dériver les clés de portefeuille de nombreux portefeuilles, mais elle ne remplace pas toutes les clés anciennes ni tous les fichiers de portefeuille. Une clé pour lecture seule peut révéler l'activité protégée, mais elle ne peut pas autoriser une dépense.

## Sécurité et responsabilité

Il est crucial que les utilisateurs comprennent les risques liés à la manipulation des clés privées et gardent ces clés à l'abri de tout accès non autorisé. La sécurité des fonds dépend de la responsabilité de l'utilisateur à protéger ses clés privées. La récupération dépend de la possession de l'autorité de dépense correcte et d'un chemin actuellement pris en charge pour le pool qui détient les fonds. Gardez le matériel de récupération privé et ne partagez jamais de phrases de récupération, de clés de dépense ou de fichiers de portefeuille avec quiconque vous ne faites pas confiance.

## Commencez par ce que vous avez

> **Avant de commencer :** établissez d'abord **ce que vous récupérez et quel matériel de récupération vous possédez encore**. Une phrase de récupération de portefeuille actuelle ou une clé de dépense non-Sprout prise en charge peut ne nécessiter qu'une restauration normale. Le matériel plus ancien — comme une phrase de récupération Zecwallet Lite, un ancien `wallet.dat`, ou une clé de dépense autonome Sapling ou Sprout — peut nécessiter un chemin de récupération dédié.
>
> Si vous pensez que les fonds se trouvent dans **Sprout**, confirmez que vous possédez encore l'autorité de dépense avant de consacrer du temps à la récupération. Une adresse `zc...` ou du matériel de lecture seule ne suffit pas, à lui seul, pour déplacer les fonds.
>
> **YWallet ne prend plus en charge Zcash après Ironwood.** Utilisez **Zkool** pour les restaurations ordinaires non-Sprout à partir de phrases de récupération et de clés prises en charge. Utilisez **Argos** pour la récupération Zecwallet Lite, les anciens fichiers de portefeuille et les clés de dépense autonomes Sapling/Sprout. Pour Sprout, Argos est la première route à essayer ; le guide complet couvre la solution de repli du sidecar ancien.
>
> Utilisez le tableau ci-dessous en fonction de **ce que vous possédez réellement**, et non de l'outil de récupération dont vous vous souvenez.

| Vous avez | Commencez ici |
| --- | --- |
| Une phrase de récupération ou une **clé de dépense non-Sprout** prise en charge, provenant d'un portefeuille actuel ou récemment maintenu, y compris l'ancien matériel YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Une clé pour lecture seule uniquement** | Zkool peut importer des clés pour lecture seule prises en charge pour un accès en lecture seule, mais une clé pour lecture seule ne peut pas autoriser une dépense de récupération. Trouvez la phrase de récupération ou la clé de dépense correspondante. |
| Une phrase de récupération **Zecwallet Lite** de 24 mots | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite ou zcashd `wallet.dat`, ou une clé de dépense autonome Sapling / Sprout | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Au 18 septembre 2026, la v1.3.0 est la version actuelle et préférée ; utilisez la v1.2.0 ou une version ultérieure pour la récupération `wallet.dat` et Sprout. |
| Du matériel Sprout que Argos ne peut pas traiter, ou une récupération où vous souhaitez garder les composants anciens sous votre propre contrôle | Utilisez la route du sidecar ancien dans le [guide complet](/research/zec-pool-migration/view). |
| Aucune phrase de récupération ni clé de dépense fonctionnelle, mais un appareil verrouillé, un mot de passe oublié ou un disque défaillant | [Récupération professionnelle](#professional-recovery-when-you-do-not-have-the-seed). N'envoyez jamais une phrase de récupération ou une clé de dépense fonctionnelle à quelqu'un qui vous contacte sans que vous l'ayez sollicité. |

## Fonds protégés anciens : Sprout, Sapling et Orchard

D'anciens ZEC protégés peuvent devoir être migrés dans le cadre de la récupération. La route dépend du pool protégé qui détient actuellement les fonds.

### Quelle route pour quel pool

| Vos fonds se trouvent dans | Route de migration | Que faire |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Si vous avez `wallet.dat` ou une clé de dépense autonome Sprout, essayez d'abord le chemin de récupération Argos actuel. Si Argos ne convient pas, utilisez la route du sidecar ancien dans le guide complet. Sprout doit d'abord arriver dans Sapling, puis être transféré vers Ironwood. Depuis l'activation de NU7 (bloc 3 543 405), les fonds Sprout ne peuvent pas être déplacés sur Mainnet ; voir la note ci-dessus. |
| **Sapling** | **Sapling → Ironwood** | Aucun environnement de récupération Sprout n'est nécessaire. Utilisez un portefeuille actuel capable à la fois de récupérer ou de dépenser votre compte Sapling spécifique et de construire des transactions Ironwood. La prise en charge de Ironwood à elle seule ne prouve pas la prise en charge de la récupération des Sapling anciens. |
| **Orchard** | **Orchard → Ironwood** | Orchard est en sortie uniquement. Utilisez le flux de migration intégré de Orchard vers Ironwood d'un portefeuille compatible actuel. Voir [Fonds récupérés et le pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Flux de décision en cinq questions

1. **S'agit-il de Sprout ?** Une phrase de récupération seule oriente vers un chemin de récupération de l'ère Sapling/Orchard plus récente, et non vers Sprout. Une adresse `zc...`, ou un portefeuille restauré affichant un solde Sprout, oriente vers Sprout.
2. **Quel matériel de récupération possédez-vous ?** Cherchez `wallet.dat`, l'ancien ordinateur ou datadir, une sauvegarde `z_exportwallet`, ou une clé de dépense Sprout exportée. Une adresse `zc...` seule ne suffit pas.
3. **Argos ou le sidecar ancien ?** Si vous avez `wallet.dat` ou une clé de dépense autonome Sprout et souhaitez simplement récupérer les fonds, essayez d'abord [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Utilisez la route du sidecar ancien dans le guide complet si Argos ne peut pas traiter le matériel ou si vous souhaitez garder la pile de récupération complète sous votre propre contrôle.
4. **Disposez-vous déjà d'un datadir zcashd synchronisé et non élagué ?** Cela n'a d'importance que pour la route du sidecar ancien. Ne copiez les données de nœud existantes qu'après un arrêt propre ; sinon, le guide complet couvre les options d'instantané ou de reconstruction à partir de zéro.
5. **Où aboutissent les fonds ?** **Ironwood.** Sprout traverse d'abord Sapling car il n'existe pas de transaction directe unique de Sprout vers Ironwood. Ne vous arrêtez pas à Sapling.

### Guide complet de migration du pool ZEC

Pour la référence de migration complète, y compris les routes de récupération détaillées, les commandes, les frais, les exigences matérielles, les considérations de confidentialité, le dépannage et les notes de source, lisez le guide complet.

**Version 1.1 · Mise à jour le 18 septembre 2026**

[Lisez le guide complet de migration du pool ZEC dans ZecHub](/research/zec-pool-migration/view)

## Récupération de fonds avec Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) est le successeur Zcash maintenu de YWallet du même développeur. Il prend en charge les chemins de récupération protégés modernes et transparents, y compris les anciennes clés Sapling, mais **pas Sprout**.

Deux situations sont couvertes ici :

1. **Restaurer un compte** à partir d'une phrase de récupération, d'une clé privée ou d'une clé pour lecture seule
2. **Balayer les fonds** hors d'un portefeuille qui n'a jamais pris en charge que des adresses transparentes

### 1) Restaurer un compte

1. Installez Zkool depuis la [page des versions](https://github.com/hhanh00/zkool2/releases) et ouvrez-le
2. Sur le **Gestionnaire de comptes** (la page principale), appuyez sur le bouton **+** pour accéder à l'écran **Nouveau compte**
3. Saisissez un **Nom de compte** pour identifier ce compte
4. Activez **Restaurer le compte ?**. Cela fait apparaître les champs de clé et de hauteur de naissance
5. Collez votre clé dans **Clé (phrase de récupération, clé privée ou Viewing Key)**. Zkool accepte les phrases de récupération, les clés secrètes Sapling, les clés étendues transparentes et les clés pour lecture seule prises en charge. Une clé pour lecture seule est en lecture seule et ne peut pas autoriser une dépense.
6. Saisissez une **Hauteur de naissance** pour un ancien compte. Zkool ne scanne pas les blocs antérieurs à cette hauteur, alors choisissez une hauteur antérieure à la première activité du portefeuille si vous avez un doute. Une hauteur de naissance définie trop tard peut donner l'impression que de vraies transactions sont manquantes.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Enregistrez le compte, puis synchronisez-le

### Restaurer une phrase de récupération provenant d'un autre portefeuille

Si la phrase de récupération provient d'un portefeuille qui suit ZIP 316 — notamment ZODL (anciennement Zashi), Zingo ou zcashd — activez les **Options avancées** et cochez **Utiliser la monnaie interne** avant d'enregistrer.

ZIP 316 utilise une adresse interne/de monnaie distincte. Restaurer l'un de ces comptes sans **Utiliser la monnaie interne** peut donner l'impression que les sorties de monnaie sont manquantes alors que les fonds existent toujours.

Deux autres champs se trouvent sous **Options avancées** :

- **Phrase secrète supplémentaire (facultative)**, uniquement si le portefeuille d'origine en utilisait une
- **Index de compte**, si le portefeuille d'origine détenait plusieurs comptes sur une seule phrase de récupération. Les fonds peuvent se trouver sous un index différent

> **Ces deux champs n'apparaissent qu'une fois une phrase de récupération valide saisie dans le champ Clé.** Si le champ est vide, ou contient une clé privée ou une clé pour lecture seule, Zkool n'affiche que **Utiliser la monnaie interne** et **H/W Ledger**. Collez d'abord la phrase de récupération, puis ouvrez les Options avancées.

### 2) Balayer les fonds d'un portefeuille uniquement transparent

Si l'ancien portefeuille ou compte ne détenait que des **ZEC transparents**, restaurez d'abord le compte, trouvez toutes les adresses transparentes utilisées, puis déplacez les fonds vers une destination protégée actuelle que vous contrôlez. Ne partez pas du principe qu'une ancienne marque de portefeuille était toujours uniquement transparente ; certains produits ont ajouté la prise en charge des transactions protégées dans des versions ultérieures.

1. Restaurez le compte en suivant les étapes ci-dessus
2. Ouvrez le compte et allez à la page **Recevoir des fonds**
3. Appuyez sur la loupe dans la barre supérieure (**Rechercher d'autres adresses transparentes**). Les portefeuilles qui font tourner les adresses, comme Ledger et Exodus, génèrent de nombreuses adresses transparentes à partir d'une seule phrase de récupération, et cette fonction retrouve celles qui détiennent des fonds
4. **Réinitialisez et synchronisez le compte ensuite.** Les adresses nouvellement trouvées ne récupèrent leurs soldes qu'à la prochaine analyse, donc si vous sautez cette étape, on croira que le balayage n'a rien trouvé
5. Allez à la page **Envoyer**. À côté du solde, vous trouverez trois boutons d'icône. Ils n'ont pas d'étiquettes textuelles, alors survolez-les ou appuyez longuement pour voir leurs noms :
   - **Protéger une** (bouclier en contour) déplace une adresse transparente à la fois
   - **Tout protéger** (bouclier plein) déplace tout depuis toutes les adresses transparentes en une seule fois
   - **Tout déprotéger** (cadenas ouvert) va dans l'autre sens, vers une adresse transparente

> **Protéger une est le choix le plus confidentiel.** Protéger plusieurs adresses dans une seule transaction les relie publiquement comme appartenant à la même personne. Zkool le signale lui-même avant d'exécuter Tout protéger.

6. Vérifiez la transaction et envoyez-la

Tout déprotéger est utile lorsqu'on retire vers un exchange qui n'accepte que des adresses transparentes. Les boutons de protection n'apparaissent que si le compte possède une adresse protégée, et Tout déprotéger uniquement s'il possède une adresse transparente.

## Zecwallet Lite et la récupération d'anciens portefeuilles avec Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) n'est plus maintenu et son dépôt est archivé. Sa dérivation de phrase de récupération diffère de la disposition utilisée par les portefeuilles actuels, donc importer la même phrase dans un portefeuille moderne peut manquer des fonds détenus sur les adresses dérivées supplémentaires de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, est un espace de travail de récupération de bureau conçu pour ce cas et d'autres cas de récupération d'anciens portefeuilles.

Argos lit les phrases de récupération et fichiers de portefeuille Zecwallet Lite, zcashd `wallet.dat`, les clés de dépense étendues autonomes Sapling, et le matériel de dépense Sprout. Pour Sprout, une phrase de récupération Zecwallet Lite seule ne suffit pas car ces clés ont été générées séparément. Argos est un outil de récupération, pas un portefeuille du quotidien : inspectez le matériel source localement, analysez, puis balayez vers un portefeuille maintenu que vous contrôlez.

Least Authority a [audité](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) l'outil. La récupération elle-même est gratuite. Un don facultatif à Sovright peut apparaître pendant le balayage.

> **Ne saisissez jamais une phrase de récupération sur un site web.** Le site de Argos n'est que le téléchargement et le [guide d'utilisation](https://argos.sovright.com/guide.html). Les clés restent dans l'application de bureau signée. La validation est locale, par rapport à la somme de contrôle BIP-39. Le champ de la phrase de récupération se vide dès que l'analyse commence. Quiconque vous envoie un message demandant cette phrase de récupération « pour vous aider à récupérer vos fonds » est un escroc.

### Avant d'ouvrir Argos

1. Téléchargez l'application de bureau depuis le [site officiel de Argos](https://argos.sovright.com) ou la [page des versions de GitHub](https://github.com/sovright/argos/releases). Vérifiez les sommes de contrôle ou les signatures lorsqu'elles sont publiées.
2. Utilisez la version actuelle de Argos. Au 18 septembre 2026, la **v1.3.0** est la version actuelle et préférée. Utilisez la **v1.2.0 ou ultérieure pour la récupération `wallet.dat` et Sprout**. Les versions antérieures à 1.1.0 peuvent encore analyser, mais construisent des balayages pré-Ironwood que le réseau rejette ; mettez à jour et réessayez.
3. Travaillez sur une machine à laquelle vous faites confiance. Préférez le chiffrement intégral du disque. Ne partagez pas votre écran tant qu'une phrase de récupération, une phrase secrète ou une clé de dépense est visible.
4. Préparez une adresse unifiée de destination à partir d'un portefeuille maintenu que vous contrôlez, comme [ZODL](https://zodl.com/). Confirmez l'adresse dans ce portefeuille avant de la coller dans Argos.

### Récupération par phrase de récupération

1. Ouvrez Argos et choisissez **J'ai ma phrase de récupération de 24 mots**. Une récupération à partir d'une phrase de récupération n'a pas besoin de fichier de portefeuille.
2. Collez la phrase et cliquez sur **Valider la phrase de récupération**. Si le message indique que la phrase de récupération est valide, continuez.
3. Saisissez une **hauteur de bloc d'anniversaire**, ou l'estimation la plus proche de la date de création du portefeuille. Une hauteur plus ancienne est plus lente mais plus sûre qu'une estimation trop tardive.
4. Sous les contrôles du serveur, utilisez le préréglage de serveur actuel, ou saisissez des URL lightwalletd. Les URL séparées par des virgules sont essayées dans l'ordre. Exemples publics :

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Collez l'adresse unifiée de destination.
6. Cliquez sur **démarrer l'analyse**. Cela peut prendre des minutes ou des jours selon la hauteur d'anniversaire. Vous pouvez quitter et rouvrir le même espace de travail ; l'analyse reprend.
7. Lorsque l'analyse se termine, vérifiez les soldes, l'estimation des frais et la destination, puis cliquez sur **balayer**.

La diffusion d'un balayage est irréversible. Conservez le fichier de portefeuille d'origine jusqu'à ce que chaque pool concerné ait été balayé et que le portefeuille de destination affiche les fonds attendus. Une fois la récupération terminée, abandonnez les secrets anciens plutôt que de continuer à les utiliser pour une nouvelle activité.

### Fichiers de portefeuille et clés autonomes

Sur l'écran d'accueil, **J'ai un fichier de portefeuille** couvre un fichier Zecwallet Lite, un zcashd `wallet.dat`, ou des clés de dépense étendues autonomes Sapling. La récupération de clé de dépense autonome Sprout est gérée par le chemin de récupération/CLI Sprout de Argos.

Argos lit les fichiers de portefeuille sans les modifier. Si le portefeuille est chiffré, saisissez la phrase secrète lorsqu'elle est demandée ; elle est utilisée en mémoire et n'est pas écrite sur le disque. Vérifiez les nombres de clés transparentes, Sapling et Sprout avant de lancer une analyse.

Les clés pour lecture seule ne sont pas acceptées pour un balayage car elles ne peuvent pas autoriser une dépense.

### Notes Sprout

Une phrase de récupération Zecwallet Lite ne dérive pas les clés Sprout. Ces clés ont été générées séparément. Récupérez Sprout à partir d'un zcashd `wallet.dat`, ou à partir d'une clé de dépense autonome dans le CLI.

Si le fichier contient déjà des données de note dépensables et un témoin mis en cache, Argos peut proposer de **Balayer les fonds Sprout** sans analyse de chaîne. Sinon, il peut exécuter une analyse complète des blocs, reprenable, sur le réseau P2P. Cette analyse est volumineuse et lente. Le point de contrôle qu'il écrit permet de dépenser, alors protégez-le comme le portefeuille d'origine.

La valeur Sprout ne peut atterrir que dans Sapling. Une fois les fonds Sapling confirmés et dépensables, transférez-les vers **Ironwood** avec un portefeuille actuel qui prend en charge le compte Sapling récupéré. Ne vous arrêtez pas à Sapling.

## Fonds récupérés et le pool Ironwood

Depuis l'activation de la mise à niveau Ironwood (NU6.3) le 28 juillet 2026, le pool Orchard est en dépense uniquement. Aucune nouvelle valeur ne peut y entrer, et la valeur existante en sort par le sas comptable vers Ironwood.

Si vos fonds récupérés se trouvent dans Orchard, déplacez-les vers Ironwood en utilisant le **flux de migration intégré d'un portefeuille actuel**. Orchard est en sortie uniquement après NU6.3.

Zkool 6.37.0 est la version actuelle au 12 novembre 2026 et prend en charge Ironwood. Utilisez la 6.35.0 ou une version ultérieure : les versions antérieures ne connaissent pas la hauteur d'activation sur Mainnet de NU7 (bloc 3 543 405), elles construisent donc des transactions selon les règles pré-NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Sa conception de la migration est axée sur la confidentialité, mais cela n'équivaut pas à revendiquer la conformité à ZIP 318. D'autres portefeuilles actuels peuvent utiliser une migration par étapes de style ZIP 318. Suivez l'écran de migration actuel du portefeuille installé et ses notes de version plutôt que d'inventer un montant ou un calendrier manuel.

Une migration par étapes peut utiliser plusieurs transactions, le total des frais peut donc être plus élevé qu'un transfert en une seule fois.

> **Les montants de migration sont publics.** Lorsque la valeur franchit le sas comptable, le montant et la hauteur de bloc sont visibles on-chain même si l'expéditeur et le destinataire restent protégés. Utilisez la politique de migration privée/par étapes intégrée du portefeuille lorsque la confidentialité importe, et utilisez une confidentialité au niveau du réseau comme Tor ou une autre couche de confidentialité fiable le cas échéant. La confidentialité au niveau du réseau peut masquer votre lien IP ; elle ne masque pas le montant public du franchissement.

## Récupération approfondie avec ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) est un projet de récupération Zingo Labs **en cours d'élaboration**, actuellement axé sur les fichiers de portefeuille Zecwallet Lite et la migration de format de portefeuille. Son README oriente actuellement les utilisateurs de récupération de fonds vers l'option d'export **Zingolib** tant que la prise en charge complète de ZeWIF est encore en cours de développement.

Considérez-le comme un outil avancé/pour cas limites plutôt que comme le chemin de récupération par défaut. Pour les phrases de récupération Zecwallet Lite ordinaires, les fichiers de portefeuille, zcashd `wallet.dat`, et les clés de dépense autonomes prises en charge, essayez d'abord Argos. Vérifiez tout ce qui a été récupéré par ZExCavator dans un portefeuille maintenu avant de vous y fier.

## Récupération professionnelle lorsque vous n'avez pas la phrase de récupération

Si la phrase de récupération ou la clé a disparu, une restauration auto-hébergée ne peut pas démarrer. Certaines personnes dans cette situation font appel à une société de récupération professionnelle pour des mots de passe oubliés, des pannes matérielles ou des disques illisibles.

Cette voie n'est pas la même chose que de restaurer une phrase de récupération que vous possédez encore. Ne confiez pas une phrase de récupération fonctionnelle à quiconque propose de la « récupérer » pour vous. La version frauduleuse de ce service est courante.

[Unciphered](https://unciphered.com) est une société qui effectue ce travail en interne et qui a été couverte dans des médias comme Wired. Il s'agit d'un service général de récupération de crypto, et non d'un outil spécifique à Zcash, et il facture ce travail. ZecHub ne recommande aucune société de récupération. Si vous empruntez cette voie, vérifiez vous-même le domaine officiel et partez du principe que quiconque vous envoie un message en premier est un escroc.

Si vous possédez encore une phrase de récupération ou une clé de dépense fonctionnelle, commencez plutôt par un chemin de récupération auto-hébergé tel que Zkool ou Argos sur votre propre machine.

## YWallet n'est plus maintenu

YWallet a été l'outil de récupération recommandé sur cette page pendant longtemps, et de nombreux guides plus anciens y renvoient encore.

Son développeur déclare désormais que YWallet ne prend plus en charge Zcash depuis la mise à jour Ironwood et oriente les utilisateurs de Zcash vers **Zkool**, le successeur maintenu. Conservez l'ancien matériel de phrase de récupération/clé YWallet, mais ne commencez pas une nouvelle migration Zcash dans YWallet.

Si vous disposez déjà de matériel de récupération Zcash provenant de YWallet, restaurez-le dans Zkool en utilisant le chemin de phrase de récupération/clé pris en charge ci-dessus.

## Pages connexes

- [Portefeuilles](/using-zcash/wallets) - quels portefeuilles sont maintenus et leur préparation pour Ironwood, y compris Argos
- [Ironwood](/zcash-tech/ironwood) - ce que la mise à niveau a changé et pourquoi les fonds migrent
- [Mémos](/using-zcash/memos) - comment fonctionnent les mémos chiffrés
- [Clés pour lecture seule](/zcash-tech/viewing-keys) - accès en lecture seule sans pouvoir de dépense
- [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) - points de terminaison lightwalletd publics que Argos peut utiliser
- [Guide d'utilisation de Argos](https://argos.sovright.com/guide.html) - présentation officielle de Sovright
- [Naomi Brockwell sur les outils de récupération](https://x.com/naomibrockwell/status/2079146521405333526) - présentation de Argos et une note sur la récupération professionnelle
