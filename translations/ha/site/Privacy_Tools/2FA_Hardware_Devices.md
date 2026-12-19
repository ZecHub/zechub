[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# Na'urorin Tsaro na Kayan Aiki na 2FA [2FA Hardware Devices]

Tsaron bayanai da sirrin kudi (privacy) muhimman al'amura ne ga mutane da kamfanoni baki ɗaya. Hare-haren yanar gizo da fallasa bayanai suna ƙara zama ruwan dare, kuma yana da muhimmanci ku ɗauki matakan kariya tun da wuri don kare bayanai masu muhimmanci da kiyaye sirrinku. Ɗaya daga cikin irin waɗannan matakan shi ne amfani da maɓallan tsaro na zahiri (hardware security keys), waɗanda ke ƙara wani matakin kariya don kare na'urorinku da bayananku.

## Menene maɓallin tsaro na zahiri

Maɓallin tsaro na zahiri wata na'ura ce ta zahiri da ake amfani da ita don tantancewa ta matakai biyu (2FA), domin kare asusunku da na'urorinku. Yana aiki tare da sunan mai amfani da kalmar sirrinku don tabbatar da cewa masu amfani da aka ba izini kaɗai za su iya shiga asusunku da bayananku.

Suna zuwa da siffofi iri-iri, kamar faifan USB, katunan NFC ko na'urorin Bluetooth.

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Yadda yake aiki

Dole ne ku kunna 2FA ta amfani da maɓallan tsaro na zahiri a gidan yanar gizo ko dandalin da ke tallafa wa wannan fasaha, misali Binance da dandalan cinikin kudaden dijital na Coinbase.

Da maɓallan tsaro na zahiri kamar YubiKey, kawai sai ku saka maɓallin tsaro a tashar USB ko Type-C ta kwamfutar tebur/kwamfutar tafi-da-gidanka ko wayoyinku, sai maɓallin ya kammala tantancewar a madadinku.

## Dalilin amfani da shi

Idan aka yi amfani da maɓallin tsaro na zahiri tare da U2F na FIDO ko FIDO2/WebAuthn, yana tantancewa ta hanyar sanya hannu kan ƙalubale sabo, maimakon samar muku da lambar da za ku rubuta. Sabis ɗin yana riƙe da maɓallin jama'a, yayin da maɓallin sirri yake nan a kan na'urar tantancewa. Ana keɓe takardun shaidar shiga ga kowane sabis, kuma burauzar tana tantance asalin mai dogaro don dakile satar bayanan shiga ta hanyar yaudara. Waɗannan fa'idodin suna bayyana tantancewa ta FIDO, ba kowace hanya da maɓalli mai tallafa wa ladubba da dama zai iya amfani da ita ba. Ku tabbatar cewa sabis ɗinku, burauzarku, na'urarku da nau'in haɗin yanar gizonku suna tallafa wa hanyar da kuke son amfani da ita. Ku duba gabatarwar [Yubico ta WebAuthn](https://developers.yubico.com/WebAuthn/) da jagorar mai habbaka manhaja (developer) ta [FIDO2/WebAuthn](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Abubuwan da za ku yi la'akari da su kafin saye

### Daidaituwa

A'a, maɓallan tsaro na zahiri suna zuwa da tsare-tsare da dama, kuma mai yiwuwa ba za su dace da dukkan na'urori da manhajojin aiki ba. Kafin ku sayi maɓalli, ku tabbatar cewa ya dace da na'urarku da manhajar aikinku.

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Maɓalli ɗaya, asusu da yawa

Eh, ana iya amfani da maɓallin tsaro guda ɗaya don kare asusu da dama a shafukan yanar gizo da sabis daban-daban.

### Idan kun rasa maɓallinku

Idan kun rasa maɓallin tsaro na zahirinku, akwai haɗarin a hana ku shiga asusunku. Ana ba da shawarar ku tanadi maɓallin ajiya ko wata hanyar tantancewa don guje wa wannan yanayin.

## Kwatanta maɓallai uku

Ga wasu misalan kayan aikin 2FA da ake samu a kasuwa.

| Maɓalli | Haɗi | Ka'idoji | Abin da ya kamata ku sani |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C da adafta) ko NFC | FIDO U2F da sabis da dama | Ƙarami, mai ɗorewa kuma mai hana ruwa shiga |
| Thetis Fido U2F | USB, mai lanƙwasawa | FIDO U2F kawai | Mafi araha; ba shi da Bluetooth, UAF ko OTP |
| CryptoTrust OnlyKey | USB mai madannai a ciki | FIDO2 U2F, Yubico OTP, TOTP | Yana adana asusun OTP 24, kalmomin sirri da sunayen masu amfani; tsarin amfani da shi bai da sauƙi |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Kamfanin Yubico ne ya ƙera shi; shi ne kuma ɗaya daga cikin masu haɓaka daidaitaccen buɗaɗɗen tsarin tantancewa na FIDO U2F da maɓallan tsaro da dama ke amfani da shi. Saboda haka, kuna cikin aminci idan kuka dogara da YubiKey 5 NFC don kare na'urorinku. Kamar yadda sunansa ya nuna, yana aiki ta amfani da USB A (ko USB C da adafta) ko NFC.

Yana dacewa kai tsaye da sabis da dama, ciki har da Google Chrome, Facebook, Dropbox, LastPass, 1Password da sauransu. YubiKey 5 ƙarami ne, mai ɗorewa kuma marar nauyi — har ma yana hana ruwa shiga.

Kuna iya saita YubiKey a matsayin matakin tantancewa na biyu na U2F ba tare da wata matsala ba, ta bin umarnin sabis ɗin da saka maɓallin cikin ramin USB idan aka buƙace ku. Taɓawa ko danna da'irar zinariya da ke kan maɓallin zai yi rajistar maɓallinku. Saboda haka, a lokacin shiga na gaba, kawai ku shigar da kalmar sirri, ku saka maɓallin, sannan ku taɓa shi.

### Maɓallin Tsaro na Thetis Fido U2F

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Idan kuna neman maɓallin tsaro mai inganci kuma mai araha, ya kamata ku saka wannan samfurin na Thetis cikin jerin zaɓuɓɓukanku. Ba shi da Bluetooth a ciki (ana samunsa a wani samfurin da ya fi tsada), kuma yana tallafa wa daidaitaccen tsarin FIDO U2F kawai, don haka bai dace da UAF ko OTP ba. Duk da haka, zai ba ku damar shiga shafukan yanar gizo cikin aminci idan kuna amfani da Chrome ko Opera a matsayin burauza a kan Windows, macOS ko Linux.

Abin farin ciki, wannan maɓallin tsaro mai araha yana da ƙaramin tsari mai lanƙwasawa da kuma murfin aluminum mai juyawa, wanda ke hana mahaɗinsa fuskantar lahani yayin jigilar shi. Ana samunsa da launuka uku masu kyau: Baƙi, Zinariya da Azurfa.

Murfin filastik ɗin yana da ƙarfi kuma mai ɗorewa gwargwadon hali, amma ya kamata ku guji saka shi tare da abubuwa masu nauyi a cikin jakarku. Ramin rataya da ke kan maɓallin bai isa girma ba, don haka zaɓuɓɓukan da za ku iya amfani da su wajen haɗa sarƙar maɓalli ko igiyar rataya za su yi kaɗan.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Kamar yadda sunansa ya nuna, OnlyKey yana da wasu fasaloli masu amfani da abokan hamayyarsa ba su da su. Godiya ga madannai da ke cikinsa, wanda zai iya kauce wa masu satar maɓallan da ke shiga kwamfutoci, yana iya kiyaye asusun yanar gizo cikin aminci idan an kutsa cikin kwamfuta ko gidan yanar gizo. Yana tallafa wa hanyoyi da dama na 2FA, ciki har da FIDO 2 U2F, Yubico OTP da TOTP.

Ko da yake ba shi ne manajan kalmomin sirri mafi dacewa da amfani na yau da kullum ba, OnlyKey na iya adana asusun OTP 24, kalmomin sirri 24 da sunayen masu amfani/URLs 24 a maɓalli guda. Wannan fasali yana da amfani ƙwarai idan ba ku son haddace kalmomin sirri da dama kuma kuna son maɓallin ya kula da su a madadinku.

Yana da fasaloli kamar ajiyar bayanai cikin rufaffen bayanai, lalata kai (wanda ke goge na'urar bayan an yi ƙoƙarin shigar da bayanan da ba daidai ba sau fiye da adadin da aka ƙayyade), da kuma damar sabunta manhajar na'urar don samun sabbin fasaloli. Amma abin takaici, tsarin mu'amalarsa bai yi kyau ba sam.

## Ƙara maɓalli a asusunku na Google

Yanzu da kuka san menene maɓallan kayan aikin 2FA da yadda suke aiki, ga yadda za ku haɗa maɓallinku da asusunku na Google.

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Google Account - Manage Account](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Google Security Settings](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![2-Step Verification Screen](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Show More Options](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>
