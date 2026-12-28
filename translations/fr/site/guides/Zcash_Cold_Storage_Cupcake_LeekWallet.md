# Zcash stockage à froid avec Cupcake et LeekWallet

## En bref

- Utilisez un téléphone hors ligne dédié avec Cupcake et un second appareil avec Cake Wallet pour une configuration reposant uniquement sur les QR codes.
- Configurez LeekWallet Zcash comme projet de testnet. L’application compagnon Android se connecte par USB ou Bluetooth et propose la signature par QR code à titre expérimental.
- Sauvegardez vos mots de récupération hors ligne et entraînez-vous à restaurer le portefeuille avant de vous fier à l’une ou l’autre configuration.

Le stockage à froid conserve les clés permettant de dépenser vos ZEC sur un appareil séparé. Un portefeuille en ligne vérifie votre solde et prépare les transactions. Vous examinez et approuvez chaque dépense sur le signataire avant que le portefeuille en ligne puisse la diffuser.

| Signataire | Application compagnon en ligne | Configuration à utiliser |
| --- | --- | --- |
| Cupcake sur un téléphone Android dédié ou un iPhone | Cake Wallet sur Android, iPhone ou iPad | Une configuration reposant uniquement sur les QR codes avec un téléphone de rechange. Nécessite Cupcake 1.2.0 et Cake Wallet 6.5.4 ou une version ultérieure. [Versions prises en charge](https://docs.cakewallet.com/cupcake/zcash) |
| LeekWallet Zcash sur une carte CAM ESP32-S3 | Le fork Android LeekWallet Zcash du projet | Une version expérimentale destinée à l’apprentissage et au testnet. La configuration documentée se connecte par USB ou Bluetooth avant d’essayer la signature par QR code. |

L’application compagnon reçoit une clé pour lecture seule afin de repérer vos transactions et de générer des adresses de réception. Toute personne qui obtient cette clé peut connaître l’activité de votre portefeuille. Communiquez une adresse de réception à la personne qui vous paie. Gardez le QR code d’association et la clé pour lecture seule privés. [Zcash clés de visualisation unifiées](https://zips.z.cash/zip-0316)

## Configurer Cupcake

### Créer le portefeuille sur le téléphone hors ligne

1. Installez Cupcake depuis le site officiel sur un téléphone dédié, doté d’un appareil photo fonctionnel et d’un système d’exploitation pris en charge. Installez Cake Wallet sur un autre appareil. Une fois Cupcake installé, retirez la carte SIM du signataire s’il en possède une, activez le mode avion et vérifiez que le Wi-Fi et Bluetooth sont désactivés. Gardez le téléphone hors ligne à partir de ce moment. [Cupcake téléchargements](https://cupcakewallet.com/) · [Cake Wallet versions](https://github.com/cake-tech/cake_wallet/releases)
2. Dans Cupcake, sélectionnez **Zcash (ZEC)**, puis choisissez **Créer un nouveau portefeuille**. Définissez un code PIN ou un mot de passe et notez dans l’ordre les 12 mots de récupération affichés. Effectuez la vérification de sauvegarde de l’application. Conservez les mots hors ligne dans un endroit sûr. Une photo, une note dans le cloud ou une copie dans une conversation expose vos clés de dépense à un système en ligne. [Cupcake configuration](https://docs.cakewallet.com/cupcake/getting-started)
3. Laissez la configuration de la phrase secrète de la graine désactivée, sauf si vous avez prévu comment la sauvegarder et la récupérer. Si vous l’activez, la récupération nécessite la phrase secrète exacte, en respectant les majuscules, ainsi que les mots. Le code PIN de l’appareil déverrouille l’application. Notez une date de création approximative avec les informations de récupération afin de pouvoir définir une date de début de scan appropriée plus tard. [Cupcake Zcash options](https://docs.cakewallet.com/cupcake/zcash)

### Associer Cake Wallet et recevoir ZEC

1. Dans le menu de Cupcake, ouvrez **Associer à Cake Wallet**. Sur l’appareil en ligne, accédez à **Portefeuilles → Restaurer le portefeuille → Application Cupcake** et scannez le QR code d’association directement depuis le téléphone hors ligne. Cette opération importe la clé pour lecture seule. Ne saisissez les mots de récupération que sur le signataire hors ligne. [Cupcake étapes d’association](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Définissez la date de restauration quelques jours avant la création du portefeuille. Si vous avez restauré un portefeuille existant sur Cupcake, choisissez une date antérieure à sa première transaction. Une date trop récente risque d’ignorer des fonds plus anciens. Laisser la hauteur à zéro rallonge considérablement l’opération. Laissez Cake Wallet se synchroniser. [Cupcake date de scan](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Ouvrez **Recevoir** dans le compte Cupcake associé sur Cake Wallet. Utilisez **Protégée** pour un expéditeur compatible avec Ironwood. Utilisez **Unifiée** si l’expéditeur a besoin de l’option protégée compatible, et vérifiez que son portefeuille peut envoyer à cette adresse. **Publique** correspond à une adresse transparente. Avant l’envoi, comparez l’adresse de destination complète affichée dans l’application d’envoi à celle du compte associé. Commencez par un petit dépôt que vous pouvez vous permettre de dépenser pour un test, puis attendez la confirmation. [Cupcake types d’adresses](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Envoyer un montant de test

1. Une fois la synchronisation de Cake Wallet terminée, préparez un petit envoi vers une adresse que vous contrôlez. Vérifiez l’adresse, le montant et les frais de réseau. La confirmation d’envoi sur Cake Wallet ouvre un QR code animé que Cupcake doit scanner.
2. Utilisez le scanner de Cupcake pour lire l’animation complète. Sur l’écran de confirmation de Cupcake, comparez la destination à l’adresse à laquelle vous vouliez envoyer les fonds. Vérifiez le montant et les frais avant de signer. Annulez si quelque chose ne correspond pas.
3. Dans Cake Wallet, utilisez **Scanner le QR code** pour lire l’animation signée depuis Cupcake. Cake Wallet diffuse la transaction une fois le scan terminé. Vérifiez la confirmation dans Cake Wallet et assurez-vous que les fonds sont arrivés dans le portefeuille destinataire. [Cupcake guide d’envoi](https://docs.cakewallet.com/cupcake/zcash#send-zec)

Si vous recevez des fonds sur une adresse publique, Cake Wallet affiche ces fonds séparément. Ouvrez la notification concernant les fonds non protégés et lancez leur protection. Vérifiez le transfert vers vous-même et les frais sur Cupcake, signez la transaction, puis scannez la réponse dans Cake Wallet. Attendez la confirmation avant de dépenser les fonds du solde protégé. [Cupcake guide de protection](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Configurer un LeekWallet pour le testnet

LeekWallet est un signataire à monter soi-même qui n’a fait l’objet d’aucun audit indépendant. Le micrologiciel `v0.1.0` laisse le chiffrement de la mémoire flash et le démarrage sécurisé désactivés. Une personne ayant accès physiquement à la carte peut lire sa mémoire flash, et le code PIN n’offre qu’une protection limitée dans ce cas. Utilisez une nouvelle graine de test et ne conservez pas vos économies sur cette version. Les versions de l’application compagnon d’octobre sont antérieures à la mise à niveau du réseau NU7. Consultez les notes de compatibilité pour vérifier qu’une version mise à jour de l’application compagnon est disponible avant tout test on-chain. Si vous ne disposez que de l’application compagnon d’octobre, commencez par le simulateur. [État du projet](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 notes de compatibilité](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### Assembler, vérifier et initialiser le signataire

1. Pour la version d’origine OLED, utilisez la carte CAM ESP32-S3-N16R8 avec son appareil photo OV5640 et un écran SH1107 128 × 128 de 1.5 pouces, à interface I²C OLED, un encodeur rotatif EC11 et un bouton d’annulation. Suivez le tableau des broches correspondant à la carte exacte et alimentez ses modules en 3.3 V. Débranchez la carte avant de modifier le câblage. [OLED câblage de la carte](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Vérifiez le micrologiciel prévu pour cette carte et cet écran. Vérifiez la signature figurant sur la liste des sommes de contrôle de la version, puis comparez votre téléchargement à son empreinte signée. Connectez la carte vide par USB et suivez les instructions du projet pour flasher le micrologiciel. L’image de provisionnement efface les portefeuilles enregistrés. Pour une carte déjà utilisée, confirmez que votre sauvegarde de récupération est disponible et suivez les instructions de mise à jour correspondant à cette carte exacte. [Guide de vérification des versions](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Images de provisionnement et de mise à jour](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Après le flashage, déconnectez la carte de l’ordinateur. Pour utiliser les QR codes, alimentez-la avec une source autonome. Sélectionnez **Nouveau portefeuille** sur la carte, générez une nouvelle graine et notez-la hors ligne. Définissez un code PIN si vous utilisez l’option de portefeuille enregistré. Gardez la carte et l’application compagnon sur le testnet pendant tout cet exercice. [Présentation du micrologiciel](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Associer l’application compagnon au testnet et examiner un envoi

1. Utilisez l’application Android **LeekWallet Zcash (testnet)** 64 bits issue du fork ZODL du projet. La préversion `3.17.0-leek.2` corrige un problème d’association dans `leek.1`. Vérifiez l’application à l’aide des informations de version signées de l’application compagnon. [Android versions](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [Guide de vérification de l’application](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. Ajoutez **LeekWallet** comme portefeuille matériel dans l’application compagnon. Choisissez un câble USB On-The-Go ou Bluetooth pour la configuration, vérifiez que les six chiffres correspondent sur les deux écrans, puis approuvez sur la carte. L’application compagnon importe un compte en lecture seule avec sa hauteur de début de scan. [Android instructions d’association](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. Dans l’écran Recevoir du portefeuille associé, utilisez **Vérifier sur l’appareil** lorsque la connexion est active, puis comparez l’adresse affichée sur la carte à celle du téléphone. Pour un test avec une version compatible avec le réseau, utilisez des pièces de testnet (TAZ). Attendez que l’application compagnon ait terminé sa synchronisation. [LeekWallet vérification de l’adresse de réception](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. Pour essayer la signature par QR code expérimentale, déconnectez les données USB et laissez Bluetooth désactivé. Depuis le compte LeekWallet associé, préparez un envoi de test et choisissez QR sur l’écran de signature. Gardez le téléphone immobile pour que l’appareil photo de la carte puisse lire la transaction non signée animée. Examinez chaque sortie sur la carte avant d’accepter. Scannez le QR code de réponse de la carte avec le téléphone. L’application compagnon applique les signatures, prouve la transaction et la diffuse. Vérifiez le portefeuille destinataire sur le testnet avant d’essayer un autre envoi. [LeekWallet processus de signature](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android prise en charge des QR codes](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

Si les versions disponibles ne peuvent pas envoyer sur le testnet, explorez le processus avec la carte simulée du projet et ses clés de test publiques. Ne saisissez jamais vos vrais mots de récupération dans des simulateurs, des applications compagnons ou des navigateurs. [LeekWallet simulateur](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Vérifier la récupération avant de vous fier au stockage à froid

Notez le signataire et le réseau utilisés, la date de création du portefeuille ou sa hauteur de bloc, ainsi que le compte si le signataire en utilise plusieurs. Sur un signataire hors ligne de rechange, entraînez-vous à restaurer le portefeuille à partir des mots et de la phrase secrète facultative. Vérifiez que le même compte est recréé avant d’y déposer davantage de fonds. Si vous perdez seulement l’appareil en ligne, recréez l’application compagnon en l’associant de nouveau au signataire et en relançant le scan à partir de la date d’origine du portefeuille. Évitez d’effacer le seul signataire fonctionnel pour tester la récupération.

*Les procédures de ce guide s’appuient sur les notes de version, la documentation du projet et l’examen du code source.*

## Pages associées

- [Zcash portefeuilles](/using-zcash/wallets)
- [Signature protégée à froid](/zcash-tech/shielded-cold-signing)
