# Zcash Récupération de fonds depuis un portefeuille

> **NU7 activé sur Mainnet le 6 novembre 2026 (UTC), au bloc 3,543,405.** Il interdit les transactions de version 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), et les fonds Sprout ne peuvent être dépensés que dans des transactions de version 4. La migration hors du pool Sprout historique ne fonctionne donc plus.
>
> **Sprout est désormais gelé.** Les outils existants ne peuvent plus transférer les fonds Sprout vers Sapling, des adresses transparentes ou toute autre destination. ZIP 2003 ne détruit pas les fonds Sprout et laisse ouverte la possibilité d’une méthode de récupération future, mais aucune n’est prévue pour le moment. Si vous détenez des clés Sprout, gardez-les en lieu sûr.

La méthode de récupération qui vous convient dépend de ce que vous avez encore et de l’endroit où se trouvent les fonds. Les phrases de récupération, les clés de dépense, les clés pour lecture seule et les fichiers de portefeuille ne sont pas interchangeables. Une phrase de récupération peut dériver les clés de portefeuille de nombreux portefeuilles, mais elle ne remplace pas toutes les clés historiques ni tous les fichiers de portefeuille. Une clé pour lecture seule peut révéler l’activité protégée, mais ne permet pas d’autoriser une dépense.

## Sécurité et responsabilité

Il est essentiel que vous compreniez les risques liés à la gestion des clés privées et que vous les protégiez contre tout accès non autorisé. La sécurité des fonds dépend de votre responsabilité à protéger vos clés privées. La récupération nécessite l’autorité de dépense appropriée et une méthode actuellement prise en charge pour le pool qui détient les fonds. Gardez vos données de récupération privées et ne partagez jamais vos phrases de récupération, vos clés de dépense ou vos fichiers de portefeuille avec une personne en qui vous n’avez pas confiance.

## Commencez par ce que vous avez

> **Avant de commencer :** déterminez d’abord **ce que vous récupérez et quelles données de récupération vous avez encore**. Une phrase de récupération actuelle ou une clé de dépense prise en charge qui n’est pas Sprout peut nécessiter une simple restauration. Les anciennes données, comme une phrase de récupération Zecwallet Lite, un `wallet.dat` historique ou une clé de dépense Sapling ou Sprout autonome, peuvent nécessiter une méthode de récupération dédiée.
>
> Si vous pensez que les fonds se trouvent dans **Sprout**, vérifiez que vous avez toujours l’autorité de dépense avant de consacrer du temps à leur récupération. Une adresse `zc...` ou des données de lecture seules ne suffisent pas pour transférer les fonds.
>
> **YWallet ne prend plus en charge Zcash depuis Ironwood.** Utilisez **Zkool** pour les restaurations ordinaires non-Sprout à partir de phrases de récupération et de clés prises en charge. Utilisez **Argos** 2.0.0 ou une version ultérieure pour la récupération Zecwallet Lite, les anciens fichiers de portefeuille et les clés de dépense Sapling autonomes. Les fonds Sprout ne peuvent plus être transférés depuis NU7 (voir la note ci-dessus) ; Argos identifie toujours les enregistrements Sprout dans un fichier de portefeuille, mais ne les analyse ni ne les dépense plus.
>
> Utilisez le tableau ci-dessous en fonction de **ce que vous avez réellement**, et non de l’outil de récupération dont vous vous souvenez.

| Vous avez | Commencez ici |
| --- | --- |
| Une phrase de récupération ou une **clé de dépense non-Sprout** prise en charge, issue d’un portefeuille actuel ou récemment maintenu, y compris d’anciennes données YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| Une **clé pour lecture seule uniquement** | Zkool peut importer les clés pour lecture seule prises en charge afin de permettre un accès en lecture seule, mais une telle clé ne peut pas autoriser une dépense de récupération. Trouvez la phrase de récupération ou la clé de dépense correspondante. |
| Une phrase de récupération de 24 mots **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite ou zcashd `wallet.dat`, ou une clé de dépense Sapling autonome | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Utilisez [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) ou une version ultérieure : c’est la version NU7, et l’équipe Argos demande aux utilisateurs de la version 1.6.1 ou antérieure de procéder à la mise à niveau avant tout nouveau balayage. |
| Données Sprout (un solde `zc...` dans un `wallet.dat`, ou une clé de dépense Sprout) | Aucun outil ne peut les transférer depuis NU7 ; consultez la note en haut de cette page. Gardez-les en lieu sûr. L’ancienne méthode du sidecar décrite dans le [guide complet](/research/zec-pool-migration/view) ne fonctionne plus sur Mainnet. |
| Aucune phrase de récupération ni clé de dépense fonctionnelle, mais un appareil verrouillé, un mot de passe oublié ou un disque défectueux | [Récupération professionnelle](#professional-recovery-when-you-do-not-have-the-seed). N’envoyez jamais une phrase de récupération ou une clé de dépense fonctionnelle à une personne qui vous contacte sans que vous l’ayez sollicitée. |

## Fonds protégés historiques : Sprout, Sapling et Orchard

Il peut être nécessaire de migrer les anciens fonds protégés ZEC dans le cadre de leur récupération. La méthode dépend du pool protégé qui détient actuellement les fonds.

### Quelle méthode selon le pool

| Vos fonds se trouvent dans | Méthode de migration | Que faire |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (impossible désormais) | Depuis l’activation de NU7 (bloc 3,543,405), les fonds Sprout ne peuvent plus être transférés sur Mainnet ; consultez la note ci-dessus. Gardez votre clé de dépense `wallet.dat` ou Sprout en lieu sûr. Argos 2.0.0 a supprimé l’analyse et la dépense de Sprout, et l’ancienne méthode du sidecar dépend des transactions de version 4 interdites par NU7. |
| **Sapling** | **Sapling → Ironwood** | Aucun environnement de récupération Sprout n’est nécessaire. Utilisez un portefeuille actuel qui peut récupérer ou dépenser votre compte Sapling spécifique et construire des transactions Ironwood. La prise en charge de Ironwood à elle seule ne garantit pas la prise en charge de la récupération Sapling historique. |
| **Orchard** | **Orchard → Ironwood** | Orchard ne permet que les transferts sortants. Utilisez la fonction de migration intégrée d’un portefeuille actuel compatible pour transférer de Orchard vers Ironwood. Consultez [Fonds récupérés et le pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Arbre de décision en cinq questions

1. **S’agit-il de Sprout ?** Une phrase de récupération seule indique une méthode de récupération ultérieure, de l’époque Sapling/Orchard, et non Sprout. Une adresse `zc...` ou un portefeuille restauré qui signale un solde Sprout indique Sprout.
2. **Quelles données de récupération avez-vous ?** Cherchez `wallet.dat`, l’ancien ordinateur ou répertoire de données, une sauvegarde `z_exportwallet` ou une clé de dépense Sprout exportée. Une adresse `zc...` seule ne suffit pas.
3. **Argos ou l’ancien sidecar ?** Pour Sprout, aucune des deux méthodes ne fonctionne depuis NU7 : gardez les clés et arrêtez-vous ici. Pour des fonds transparents, Sapling ou Orchard dans un `wallet.dat`, ou pour une phrase de récupération ou un fichier Zecwallet Lite, ou encore une clé de dépense Sapling autonome, utilisez [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ou une version ultérieure.
4. **Disposez-vous déjà d’un répertoire de données zcashd synchronisé et non élagué ?** Cela ne concerne que l’ancienne méthode du sidecar. Copiez les données existantes du nœud uniquement après un arrêt propre ; sinon, le guide complet explique les options de téléchargement d’un instantané ou de configuration depuis zéro.
5. **Où les fonds aboutissent-ils ?** **Ironwood.** Sprout transite d’abord par Sapling, car il n’existe pas de transaction directe unique de Sprout vers Ironwood. Ne vous arrêtez pas à Sapling.

### Guide complet de migration du pool ZEC

Pour consulter le guide de référence complet sur la migration, qui comprend les méthodes de récupération détaillées, les commandes, les frais, les exigences matérielles, les questions de confidentialité, le dépannage et les notes sur les sources, lisez le guide complet.

**Version 1.1 · Mise à jour le 18 septembre 2026**

[Consultez le guide complet de migration du pool ZEC dans ZecHub](/research/zec-pool-migration/view)

## Récupération de fonds avec Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) est le successeur Zcash maintenu de YWallet, créé par le même développeur. Il prend en charge les méthodes de récupération transparentes et protégées modernes, y compris les clés Sapling historiques, mais **pas Sprout**.

Cette page couvre deux situations :

1. **Restaurer un compte** à partir d’une phrase de récupération, d’une clé privée ou d’une clé pour lecture seule
2. **Balayer les fonds** d’un portefeuille qui n’a jamais pris en charge que les adresses transparentes

### 1) Restaurer un compte

1. Installez Zkool depuis la [page des versions](https://github.com/hhanh00/zkool2/releases) et ouvrez-le
2. Sur la page **Gestionnaire de comptes** (la page principale), appuyez sur le bouton **+** pour accéder à l’écran **Nouveau compte**
3. Saisissez un **Nom de compte** pour identifier ce compte
4. Activez **Restaurer le compte ?**. Les champs de clé et de hauteur de naissance s’affichent
5. Collez votre clé dans **Clé (phrase de récupération, clé privée ou Viewing Key)**. Zkool accepte les phrases de récupération, les clés secrètes de Sapling, les clés étendues transparentes et les clés pour lecture seule prises en charge. Une clé pour lecture seule ne permet que de consulter et ne peut pas autoriser une dépense.
6. Saisissez une **Hauteur de naissance** pour un ancien compte. Zkool ne scanne pas les blocs antérieurs à cette hauteur. En cas de doute, choisissez une hauteur antérieure à la première activité du portefeuille. Une hauteur de naissance trop récente peut donner l’impression que des transactions réelles sont manquantes.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Enregistrez le compte, puis synchronisez-le

### Restaurer une phrase de récupération provenant d’un autre portefeuille

Si la phrase de récupération provient d’un portefeuille qui suit ZIP 316, notamment ZODL (anciennement Zashi), Zingo ou zcashd, activez **Advanced Options** (options avancées), puis **Use Internal Change** (utiliser l’adresse interne de rendu de monnaie) avant d’enregistrer.

ZIP 316 utilise une adresse interne/de rendu de monnaie distincte. Si vous restaurez l’un de ces comptes sans activer **Use Internal Change**, les sorties de rendu de monnaie peuvent sembler manquantes alors que les fonds existent toujours.

Deux autres champs se trouvent dans **Advanced Options** :

- **Extra Passphrase (optional)** (phrase secrète supplémentaire, facultative), uniquement si le portefeuille d’origine en utilisait une
- **Account Index** (indice du compte), si le portefeuille d’origine contenait plusieurs comptes associés à une même phrase de récupération. Les fonds peuvent se trouver sous un autre indice

> **Ces deux champs n’apparaissent que si le champ Key contient une phrase de récupération valide.** Si le champ est vide ou contient une clé privée ou une clé pour lecture seule, Zkool affiche uniquement **Use Internal Change** et **H/W Ledger**. Collez d’abord la phrase de récupération, puis ouvrez Advanced Options.

### 2) Balayer les fonds d’un portefeuille uniquement transparent

Si l’ancien portefeuille ou compte ne contenait que des ZEC transparents, restaurez d’abord le compte, trouvez toutes les adresses transparentes utilisées, puis transférez les fonds vers une destination protégée actuelle que vous contrôlez. Ne supposez pas qu’une ancienne marque de portefeuille a toujours été uniquement transparente ; certains produits ont ajouté la prise en charge des adresses protégées dans des versions ultérieures.

1. Restaurez le compte en suivant les étapes ci-dessus
2. Ouvrez le compte et accédez à la page **Receive Funds** (recevoir des fonds)
3. Appuyez sur la loupe dans la barre supérieure (**Find other transparent addresses** ; trouver d’autres adresses transparentes). Les portefeuilles qui font tourner les adresses, comme Ledger et Exodus, en génèrent de nombreuses à partir d’une seule phrase de récupération. Cette fonction trouve celles qui détiennent des fonds
4. **Réinitialisez le compte et synchronisez-le ensuite.** Les nouvelles adresses trouvées ne récupèrent leurs soldes qu’à la prochaine analyse. Si vous sautez cette étape, le balayage semblera n’avoir rien trouvé
5. Accédez à la page **Send** (envoyer). À côté du solde, vous trouverez trois boutons représentés par des icônes. Ils ne portent aucun libellé : survolez-les ou faites un appui long pour voir leur nom :
   - **Shield One** (bouclier contour) transfère une adresse transparente à la fois
   - **Shield All** (bouclier plein) transfère en une fois tout ce qui se trouve sur les adresses transparentes
   - **Unshield All** (cadenas ouvert) effectue l’opération inverse, vers une adresse transparente

> **L’option Shield One protège davantage votre confidentialité.** Le fait de protéger plusieurs adresses dans une seule transaction les relie publiquement comme appartenant à la même personne. Zkool vous en avertit avant de lancer Shield All.

6. Vérifiez la transaction et envoyez-la

Unshield All est utile lorsque vous retirez des fonds vers un exchange qui n’accepte que les adresses transparentes. Les boutons de protection n’apparaissent que si le compte possède une adresse protégée, et Unshield All seulement s’il possède une adresse transparente.

## Zecwallet Lite et récupération d’anciens portefeuilles avec Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) n’est plus maintenu et son dépôt est archivé. Sa dérivation de phrase de récupération diffère de la structure utilisée par les portefeuilles actuels ; importer la même phrase dans un portefeuille moderne peut donc ne pas retrouver les fonds détenus sur les adresses supplémentaires dérivées par Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, est un environnement de récupération pour ordinateur conçu pour ce cas et d’autres situations de récupération d’anciens portefeuilles.

Argos lit les phrases de récupération et fichiers de portefeuille Zecwallet Lite, les zcashd `wallet.dat`, ainsi que les clés de dépense étendues Sapling autonomes, et en récupère les fonds transparents, Sapling et Orchard. Depuis la version 2.0.0, il n’analyse ni ne dépense plus Sprout : lorsqu’un fichier de portefeuille contient des enregistrements Sprout, Argos les identifie, explique la restriction NU7 et récupère les autres clés. Argos est un outil de récupération, pas un portefeuille à utiliser au quotidien : examinez les données sources localement, lancez l’analyse, puis balayez les fonds vers un portefeuille maintenu que vous contrôlez.

Least Authority [audité](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) l’outil. La récupération elle-même est gratuite. Un don facultatif à Sovright peut vous être proposé pendant le balayage.

> **Ne saisissez jamais une phrase de récupération sur un site Web.** Le site Argos ne sert qu’au téléchargement et à la consultation du [guide de l’utilisateur](https://argos.sovright.com/guide.html). Les clés restent dans l’application de bureau signée. La validation est effectuée localement à partir de la somme de contrôle BIP-39. Le champ de la phrase de récupération est effacé dès que l’analyse commence. Toute personne qui vous écrit pour demander cette phrase « afin de vous aider à récupérer vos fonds » cherche à vous escroquer.

### Avant d’ouvrir Argos

1. Téléchargez l’application de bureau depuis le [site officiel de Argos](https://argos.sovright.com) ou la [page des versions de GitHub](https://github.com/sovright/argos/releases). Vérifiez les sommes de contrôle ou les signatures lorsqu’elles sont publiées.
2. Utilisez **Argos 2.0.0 ou une version ultérieure**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 novembre 2026) met à jour le calendrier de consensus pour NU7, notamment la sélection de la branche de transaction, l’expiration et les limites d’actions protégées, et divise les balayages volumineux en lots. Les utilisateurs de la version 1.6.1 ou antérieure doivent procéder à la mise à niveau avant tout nouveau balayage. Si une récupération a été interrompue sur une ancienne version, gardez le portefeuille d’origine et les anciennes données de récupération : la mise à jour ne rend pas valides les anciennes transactions signées. Vérifiez l’état de la transaction enregistrée, puis lancez une nouvelle analyse et examinez la proposition avant de relancer le balayage.
3. Travaillez sur une machine de confiance. Privilégiez le chiffrement intégral du disque. Ne partagez pas votre écran lorsqu’une phrase de récupération, une phrase secrète ou une clé de dépense est visible.
4. Préparez une adresse unifiée de destination provenant d’un portefeuille maintenu que vous contrôlez, tel que [ZODL](https://zodl.com/). Vérifiez l’adresse dans ce portefeuille avant de la coller dans Argos.

### Récupération avec une phrase de récupération

1. Ouvrez Argos et choisissez **I have my 24-word seed phrase** (j’ai ma phrase de récupération de 24 mots). La récupération à partir d’une phrase de récupération ne nécessite pas de fichier de portefeuille.
2. Collez la phrase et cliquez sur **Validate seed** (valider la phrase de récupération). Si la phrase est déclarée valide, continuez.
3. Saisissez la **hauteur de naissance du bloc**, ou l’estimation la plus proche de la date de création du portefeuille. Une hauteur antérieure ralentit l’opération, mais évite les risques d’une estimation trop récente.
4. Dans les paramètres du serveur, utilisez le préréglage du serveur actuel ou saisissez des URL lightwalletd. Les URL séparées par des virgules sont essayées dans l’ordre. Exemples publics :

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Collez l’adresse unifiée de destination.
6. Cliquez sur **start scan** (commencer l’analyse). L’opération peut durer de quelques minutes à plusieurs jours selon la hauteur de naissance. Vous pouvez quitter l’espace de travail et le rouvrir ; l’analyse reprendra.
7. Une fois l’analyse terminée, vérifiez les soldes, l’estimation des frais et la destination, puis cliquez sur **sweep** (balayer).

La diffusion d’un balayage est irréversible. Gardez le fichier de portefeuille d’origine jusqu’à ce que chaque pool concerné ait été balayé et que le portefeuille de destination affiche les fonds attendus. Une fois la récupération terminée, cessez d’utiliser les anciens secrets pour de nouvelles activités.

### Fichiers de portefeuille et clés autonomes

Sur l’écran d’accueil, l’option **I have a wallet file** (j’ai un fichier de portefeuille) concerne les fichiers Zecwallet Lite, les zcashd `wallet.dat` ou les clés de dépense étendues Sapling autonomes. Les clés de dépense Sprout autonomes ne peuvent plus être balayées (voir les [Sproutnotes](#sprout-notes)).

Argos lit les fichiers de portefeuille sans les modifier. Si le portefeuille est chiffré, saisissez la phrase secrète lorsque vous y êtes invité ; elle est utilisée en mémoire et n’est pas écrite sur le disque. Vérifiez le nombre de clés transparentes, Sapling et Sprout avant de lancer une analyse.

Les clés pour lecture seule ne sont pas acceptées pour un balayage, car elles ne permettent pas d’autoriser une dépense.

### Notes sur Sprout

La version 1.x de Argos pouvait rechercher les notes Sprout et les balayer vers Sapling. NU7 interdit les transactions de version 4, le seul format permettant de dépenser les fonds Sprout ; [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) a donc supprimé l’analyse et la dépense de Sprout. L’importation du portefeuille identifie toujours les enregistrements Sprout et explique cette restriction tout en récupérant les clés prises en charge.

Si vous détenez des fonds Sprout, gardez la `wallet.dat`, la clé de dépense Sprout et tout point de contrôle permettant les dépenses qu’une ancienne version de Argos a écrit. ZIP 2003 ne détruit pas les fonds Sprout et laisse ouverte la possibilité d’une méthode de récupération future, même si aucune n’est prévue.

## Fonds récupérés et le pool Ironwood

Depuis l’activation de la mise à niveau Ironwood (NU6.3) le 28 juillet 2026, le pool Orchard ne permet que les dépenses. Aucune nouvelle valeur ne peut y entrer et la valeur existante en sort par le sas comptable vers Ironwood.

Si vos fonds récupérés se trouvent dans Orchard, transférez-les vers Ironwood à l’aide du **flux de migration intégré au portefeuille actuel**. Orchard ne permet que les sorties depuis NU6.3.

Zkool 6.37.0 est la version actuelle au 12 novembre 2026 et prend en charge Ironwood. Utilisez la version 6.35.0 ou ultérieure : les versions antérieures ne connaissent pas la hauteur d’activation de Mainnet de NU7 (bloc 3,543,405) et créent donc des transactions selon les règles antérieures à NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Sa conception de migration privilégie la confidentialité, mais ne revient pas à revendiquer la conformité à ZIP 318. D’autres portefeuilles actuels peuvent utiliser une migration par étapes de type ZIP 318. Suivez l’écran de migration et les notes de version actuels du portefeuille installé au lieu d’inventer un montant ou un calendrier manuels.

Une migration par étapes peut nécessiter plusieurs transactions, ce qui peut faire augmenter le total des frais par rapport à un transfert unique.

> **Les montants migrés sont publics.** Lorsque la valeur franchit le sas comptable, le montant et la hauteur du bloc sont visibles on-chain, même si l’expéditeur et le destinataire restent protégés. Si la confidentialité est importante, utilisez la politique de migration privée par étapes intégrée au portefeuille, ainsi qu’une protection de la confidentialité au niveau du réseau, telle que Tor ou une autre couche de confidentialité de confiance, le cas échéant. La confidentialité au niveau du réseau peut masquer le lien avec votre adresse IP ; elle ne masque pas le montant public du transfert.

## Récupération avancée avec ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) est un projet de récupération Zingo Labs **en cours de développement**, actuellement axé sur les fichiers de portefeuille Zecwallet Lite et la migration de format de portefeuille. Son fichier README recommande actuellement aux personnes qui cherchent à récupérer des fonds d’utiliser l’option d’exportation **Zingolib**, tandis que la prise en charge complète de ZeWIF est encore en développement.

Considérez-le comme un outil avancé réservé aux cas particuliers, et non comme la méthode de récupération par défaut. Pour les phrases de récupération Zecwallet Lite ordinaires, les fichiers de portefeuille, les zcashd `wallet.dat` et les clés de dépense autonomes prises en charge, essayez d’abord Argos. Vérifiez tout ce que vous récupérez avec ZExCavator dans un portefeuille maintenu avant de vous y fier.

## Récupération professionnelle si vous n’avez pas la phrase de récupération

Si vous avez perdu la phrase de récupération ou la clé, vous ne pouvez pas lancer une restauration autonome. Certaines personnes dans cette situation font appel à une entreprise spécialisée dans la récupération, en cas de mot de passe oublié, de panne matérielle ou de disque illisible.

Cette méthode ne revient pas à restaurer une phrase de récupération que vous possédez encore. Ne communiquez jamais une phrase de récupération fonctionnelle à quelqu’un qui propose de la « récupérer » pour vous. Les arnaques liées à ce type de service sont fréquentes.

[Unciphered](https://unciphered.com) est une entreprise qui effectue ce travail en interne et dont des médias comme Wired ont parlé. Elle propose des services généraux de récupération de cryptomonnaies, et non un outil spécifique à Zcash, et facture ses services. ZecHub ne recommande aucune entreprise de récupération. Si vous choisissez cette méthode, vérifiez vous-même le domaine officiel et partez du principe que toute personne qui vous contacte d’abord par message privé est une arnaqueuse ou un arnaqueur.

Si vous possédez toujours une phrase de récupération ou une clé de dépense fonctionnelle, commencez plutôt par une méthode de récupération autonome, comme Zkool ou Argos sur votre propre machine.

## YWallet n’est plus maintenu

YWallet a longtemps été l’outil de récupération recommandé sur cette page, et de nombreux anciens guides le mentionnent encore.

Son développeur indique désormais que YWallet ne prend plus en charge Zcash depuis la mise à jour Ironwood et recommande aux personnes qui utilisent Zcash de passer à **Zkool**, son successeur maintenu. Conservez les anciennes phrases de récupération et clés YWallet, mais n’entamez pas de nouvelle migration Zcash dans YWallet.

Si vous possédez déjà des données de récupération Zcash provenant de YWallet, restaurez-les dans Zkool en suivant la méthode prise en charge pour les phrases de récupération et les clés décrite ci-dessus.

## Pages connexes

- [Portefeuilles](/using-zcash/wallets) - quels portefeuilles sont maintenus et leur Ironwood état de préparation, notamment Argos
- [Ironwood](/zcash-tech/ironwood) - ce que la mise à niveau a changé et pourquoi les fonds migrent
- [Mémos](/using-zcash/memos) - comment fonctionnent les mémos chiffrés
- [Viewing Keys](/zcash-tech/viewing-keys) - accès en lecture seule sans pouvoir de dépense
- [Nœuds lightwallet](/zcash-tech/lightwallet-nodes) - points de terminaison publics lightwalletd utilisables par Argos
- [Argos guide de l’utilisateur](https://argos.sovright.com/guide.html) - guide officiel de Sovright
- [Naomi Brockwell sur les outils de récupération](https://x.com/naomibrockwell/status/2079146521405333526) - Argos guide et note sur la récupération professionnelle
