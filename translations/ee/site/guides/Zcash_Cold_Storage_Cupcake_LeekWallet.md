# Zcash cold storage kple Cupcake kple LeekWallet

## TL;DR

- Zã telefon si ŋu nèwɔ ɖeɖe le offline, si me Cupcake le, kple nuɖoɖo bubu si me Cake Wallet le, eye nàwɔ QR ko ŋuɖoɖo.
- Wɔ LeekWallet Zcash abe testnet dɔwɔwɔ ene. Android kplɔla ƒe app ƒa kple USB alo Bluetooth, eye wòna QR signing si le dzɔdzɔm fifia.
- Dzra recovery words ɖe offline, eye srɔ̃ nuɖoɖo ƒe ŋgɔgbeɖoɖo hafi nàtsɔ wo dome ɖeka dzi.

Cold storage dzra safui siwo ate ŋu azã wò ZEC le nuɖoɖo bubu ŋu. Online wallet kpɔ wò balance, eye wòwɔ transactionwo ɖoɖo. Èle wo ŋu kpɔm, eye nèɖe mɔ na spend ɖesiaɖe le signer la dzi hafi online wallet la ate ŋu aɖoe ɖe network la me.

| Signer | Online companion | Ɖoɖo kae nàzã |
| --- | --- | --- |
| Cupcake le Android telefon alo iPhone si nètsɔ ɖoɖo sia ŋu | Cake Wallet le Android, iPhone alo iPad dzi | QR ko ƒe ɖoɖo si zã telefon bubu. Ele be nàxɔ Cupcake 1.2.0 kple Cake Wallet 6.5.4 alo esi wu. [Supported versions](https://docs.cakewallet.com/cupcake/zcash) |
| LeekWallet Zcash le ESP32-S3 CAM board dzi | Dɔwɔƒe la ƒe LeekWallet Zcash Android fork | Build si le experimental me, eye wòle nusrɔ̃ kple testnet ŋu. Eƒe ɖoɖo si woŋlɔ ɖe agbalẽ me la, USB alo Bluetooth ƒe kpekpeɖeŋu zã hafi nàwɔ QR signing. |

Companion la xɔ viewing key be yeate ŋu adi wò transactionwo, eye wòawɔ gaɖoƒe ƒe dzesi siwo nàxɔ ga ɖo. Ame sia ame si xɔ key la ate ŋu anya wò wallet ƒe dɔwɔwɔwo. Na ame si le ga ɖem na wò la gaɖoƒe ƒe dzesi si me wòxɔe le. Dzra pairing QR kple viewing key ɣaɣla. [Zcash unified viewing keys](https://zips.z.cash/zip-0316)

## Ɖo Cupcake ɖeɖe

### Wɔ gakotoku la le telefon offline dzi

1. Ɖe Cupcake si wòxɔ le official site la ɖe telefon si nètsɔ ɖoɖo sia ŋu, si ƒe camera wɔa dɔ, eye operating system si wòzã la le supported me. Ɖe Cake Wallet ɖe nuɖoɖo bubu dzi. Ne Cupcake ɖoɖe vɔ la, ɖe signer's SIM la ɖa ne ele esi, ɖo airplane mode ɖe eŋu, eye kpɔe be Wi-Fi kple Bluetooth ku. Ɖe telefon la ɖe offline tegbee tso esia dzi. [Cupcake downloads](https://cupcakewallet.com/) · [Cake Wallet releases](https://github.com/cake-tech/cake_wallet/releases)
2. Le Cupcake me, tia **Zcash (ZEC)**, eye tia **Create new wallet**. Ɖo PIN alo password, eye ŋlɔ 12 recovery words siwo app la ɖe fia la le woƒe ɖoɖo me. Wɔ app la ƒe backup check. Dzra wo ɖe offline le teƒe si le dedie. Foto, cloud note alo chat ƒe copy ɖea wò gazazãsafuiwo ɖe online system dzi. [Cupcake setup](https://docs.cakewallet.com/cupcake/getting-started)
3. Ɖe seed passphrase la ƒe ɖoɖo ku, ne menye be wòwɔ ɖoɖo be nàdzra eye nàtrɔe vɛ̃ o. Ne èɖe edzi la, recovery hia passphrase si nyo ŋutɔ, capitalization hã kpena, kple recovery words la. Device PIN la ʋua app la. Ŋlɔ ɣeyiɣi si nèwɔe le ŋgɔ la ƒe ɣeyiɣi si ɖe nɔnɔme me, kple recovery nyawo, be nàte ŋu atia scan date si sɔ ŋu le etsɔ. [Cupcake Zcash options](https://docs.cakewallet.com/cupcake/zcash)

### Kpe Cake Wallet kple xɔ ZEC

1. Le Cupcake menu me, ʋu **Link to Cake Wallet**. Le online device la dzi, yi **Wallets → Restore Wallet → Cupcake App** eye scan pairing QR la tso telefon offline la ŋu. Esia ʋu viewing key la ɖe eme. Ŋlɔ recovery words ko le offline signer la dzi. [Cupcake pairing steps](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Ɖo restore date la ɖe ŋkeke sue aɖewo hafi nèwɔ wallet la. Ne ètrɔ wallet xoxo ɖe Cupcake me la, zã ŋkeke si le transaction gbãtɔ ŋgɔ. Ne date la le megbe wu, ate ŋu aɖe ga xoxo ɖa. Ne èɖe height la le zero, esia ƒe ŋkeke susu wu. Na Cake Wallet sync. [Cupcake scan date](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Ɖu **Receive** le account Cupcake si wòkpe ɖe Cake Wallet dzi. Zã **Shielded** na amesi si zãna sender si wòate ŋu azã Ironwood. Zã **Unified** ne sender la di shielded ɖoɖo si wòate ŋu azã kple eya, eye ka ɖe edzi be wallet etea ŋu aɖo ga ɖe edzi. **Public** nye gaɖoƒe ƒe dzesi si le transparent. Hafi nàɖo ga la, kpɔ destination la ƒe nu blibo le sending app la me, eye nàte la kple gaɖoƒe ƒe dzesi si le paired account la me. Ɖo ga sue si nàte ŋu akpɔnu le test me, eye lɔ confirmation la. [Cupcake address types](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Ɖo ga sue la ɖa

1. Ne Cake Wallet ƒe sync wu la, wɔ gaɖoɖo sue aɖe ɖe gaɖoƒe ƒe dzesi si nèkpɔa dzi. Kpɔ gaɖoƒe ƒe dzesi la, gaƒoƒo la kple network adzɔ la. Send confirmation le Cake Wallet dzi ʋua QR si fɔna la na Cupcake be wòascane.
2. Zã Cupcake ƒe scanner la be wòaxɔ QR animation la ƒe nu blibo. Le Cupcake ƒe confirmation screen la dzi la, te destination la kple gaɖoƒe ƒe dzesi si nèdi be nàɖo ga ɖo. Kpɔ gaƒoƒo la kple adzɔ la hafi nàsign. Tutui ne nu aɖe trɔ.
3. Le Cake Wallet me zã **Scan QR Code** be wòaxɔ animation signed si tso Cupcake. Cake Wallet ɖoa ga la ɖe network la me ne scan la wu. Kpɔ confirmation la le Cake Wallet, eye kpɔe be ga la va ɖo gakotoku si xɔe la me. [Cupcake send walkthrough](https://docs.cakewallet.com/cupcake/zcash#send-zec)

Ne èxɔ ga le gaɖoƒe ƒe dzesi si le public la dzi la, Cake Wallet ɖea ga mawo fia ɖe eme. Ɖu unshielded funds ƒe nya la, eye dze shielding gɔme. Kpɔ self-transfer la kple adzɔ la le Cupcake, sign eŋu, eye scan response la ɖe Cake Wallet me. Lɔ confirmation hafi nàzã ga tso balance shielded la me. [Cupcake shielding walkthrough](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Wɔ LeekWallet hena testnet

LeekWallet nye signer si wòwɔa ɖokuiwò, eye audit maɖeɖe aɖeke mewɔe o. Firmware `v0.1.0` ɖea flash encryption kple secure boot ƒe ɖoɖo ku. Ne ame aɖe xɔ board la ƒe dzɔdzɔ le asi me la, ate ŋu akpɔ flash la, eye PIN la nɔa nu ƒe dedienɔnɔ sue ko le mɔ ma dzi. Zã test seed yeye, eye dzra ga si wòle dzra ɖe build sia ŋu o. October companion builds la va tso ŋgɔ na NU7 network upgrade. Hafi nàwɔ on-chain test la, kpɔ compatibility notes la be companion yeyea le esi. Zã simulator la ŋgɔ ne October companion ko le asi na wò. [Project status](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 compatibility notes](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### Ɗo signer la ƒo, kpɔ eŋu, eye ɖo eŋu

1. Hena original OLED build la, zã ESP32-S3-N16R8 CAM board si ƒe OV5640 camera kple SH1107 128 × 128 I²C OLED si ƒe kɔta le 1.5-inch, EC11 rotary encoder kple Cancel button le. Zã pin table la be nàkpɔ board si ŋu wòle, eye ɖo modules la ƒe ŋusẽ ɖe 3.3 V. Ɖe board la ɖa hafi nàtrɔ wiring. [OLED build wiring](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Kpɔ firmware si sɔ na board kple display ma ŋu. Kpɔ signature la le release checksum list la, eye te download la kple hash si wo sign. Ɖo board la si meli nu aɖeke me o kple USB, eye zã project la ƒe flasher nyawo. Provisioning image la ɖea wallet siwo woŋlɔ dzra ɖa. Ne board la le wo si xoxo la, ka ɖe edzi be wò recovery backup la le dedie, eye zã update nyawo si sɔ na board ma pɛ. [Release verification guide](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Provision and update images](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Ɖe board la ɖa tso computer la ŋu ne flashing wu. Zã nu si na ŋusẽ ɖe edzi le eŋu kple QR. Tia **New Wallet** le board la dzi, wɔ seed yeye, eye ŋlɔe ɖe offline. Ɖo PIN ne èzã wallet si wòle dzra ɖe eŋu. Ɖe board la kple companion la ɖe testnet dzi le dɔ sia katã me. [Firmware overview](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Kpe testnet companion la, eye kpɔ send la ŋu

1. Zã 64-bit Android **LeekWallet Zcash (testnet)** app si tso project la ƒe ZODL fork me. `3.17.0-leek.2` prerelease la ɖoa pairing ƒe kuxi si le `leek.1` me. Kpɔ app la te ɖe companion la ƒe release information signed la ŋu. [Android releases](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [App verification guide](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. Ɖo **LeekWallet** abe hardware wallet ene le companion la me. Tia USB On-The-Go cable alo Bluetooth hena ɖoɖo, kpɔe be digit 6 la sɔ le screen evea dzi, eye ɖe mɔ le board la dzi. Companion la ʋua watch-only account si scan start height le eŋu. [Android pairing instructions](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. Le wallet si wòkpe ɖe eŋu ƒe Receive screen la me, zã **Verify on device** ne wòle kpeɖeŋu me, eye te gaɖoƒe ƒe dzesi si board la ɖe fia la kple esi le telefon la dzi. Hena test kple build si sɔ kple network la, zã testnet ga (TAZ). Lɔ companion la ƒe sync wu. [LeekWallet receive verification](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. Hena experimental QR signing la, ɖe USB data la ɖa, eye ɖe Bluetooth ku. Tso LeekWallet account si wòkpe ɖe eŋu me, wɔ test send, eye tia QR le signing screen la dzi. Ɖe telefon la ɖe teƒe ma ɖo be board la ƒe camera nate ŋu axɔ animated transaction si medzi sign o. Kpɔ output ɖesiaɖe le board la dzi hafi nàɖe mɔ. Scan board la ƒe QR si trɔ la ɖe telefon la me. Companion la tsɔ signatures la ɖe edzi, wòwɔ transaction la ƒe proof, eye wòɖoe ɖe network la me. Kpɔ testnet wallet si xɔ ga la ŋgɔ hafi nàwɔ send bubu. [LeekWallet signing flow](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android QR support](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

Ne releases siwo le wò asime la mate ŋu aɖo ga ɖe testnet me o la, srɔ̃ ɖoɖo sia kple project la ƒe board simulated si zãa public test keys. Dzra recovery words siwo le agbalẽŋlɔ nu ɖe simulatorwo, companion apps kple browserwo me o. [LeekWallet simulator](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Kpɔ recovery ŋgɔ hafi nàxɔ cold storage dzi

Ŋlɔ signer kple network si nèzã, wallet ƒe ŋkeke si nèwɔe alo block height, kple account ne signer la zãa account geɖe. Le signer offline bubu dzi la, srɔ̃ be yètrɔ wallet la tso recovery words kple passphrase si menye nu hia o me. Ka ɖe edzi be wòɖea account ma ke fia hafi nàɖo ga geɖe ɖe eŋu. Ne online device la koe nèbu la, trɔ companion la vɛ̃ le wò pairing kple signer la me, eye scan le wallet la ƒe ŋkeke gbãtɔ dzi. Zã signer si wɔa dɔ la ɖeka o be nàtsɔ recovery akpɔ.

*Ɖoɖo siwo le kplɔɖeŋu sia me la tso release notes, project documentation kple source review me.*

## Agbalẽ siwo sɔ

- [Zcash wallets](/using-zcash/wallets)
- [Shielded cold signing](/zcash-tech/shielded-cold-signing)
