[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# 2FA Ƒe Hardware Dɔwɔnu

Data ƒe dedienɔnɔ kple ɣaɣla [privacy] nye nu vevi na ame ɖekaɖeka kple dɔwɔƒewo siaa. Cyberattack kple data ƒe ɖeɖe le ɖoɖo geɖe me, eye ele vevie be nàwɔ nu tsã be nàkpɔ data siwo le vevie la ta, eye nàkpɔ wò ɣaɣla ta. Nu si wòate ŋu awɔe nye be nàzã hardware security keys, siwo tsɔ dzɔdzɔ yeye aɖe kpe ɖe ŋu be wòakpɔ wò dɔwɔnuwo kple datawo ta.

## Nu si nye hardware key

Hardware security key nye dɔwɔnu si wòate ŋu atsɔ awɔ two-factor authentication (2FA), eye wòakpɔ wò akawntwo kple dɔwɔnuwo ta. Ewɔa dɔ kple wò username kple password be wòakpɔ egbɔ be ame siwo wɔ mɔ̃e ko ate ŋu age ɖe wò akawntwo kple datawo me.

Woawo le nɔnɔme vovovowo me, abe pen drive, NFC card alo Bluetooth dɔwɔnuwo ene.

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Ale si wòwɔa dɔ

Ele be nàɖo 2FA ɖe eme tso hardware security keys dzi le website alo platform si de asi teƒe sia, abe Binance kple Coinbase gatrɔƒewo [exchange] ene.

Ne èzã hardware security keys abe YubiKey ene la, tsɔ hardware key la de USB alo Type-C ƒe mɔ̃ me le wò desktop/laptop alo smartphone dzi, eye key la awɔ verification la na wò.

## Nu ka ta nàzãe

Ne èzãe kple FIDO U2F alo FIDO2/WebAuthn la, hardware security key la tsɔ challenge yeye aɖe ƒe ŋlɔɖoɖo wɔ authentication, eye menye be wòakpɔ code aɖe si nàŋlɔ o. Service la dzraa public key, gake private key la nɔa authenticator la me. Woɖoa credentials la ɖe service la ko ŋu, eye browser la doa relying party la ƒe asixɔxɔ kpɔ be wòakpɔ phishing ta. Viɖe siawo le FIDO authentication ŋu, menye mɔ siwo katã multi-protocol key ate ŋu azãe o. Kpɔ egbɔ be wò service, browser, dɔwɔnu kple connection ƒomevi la wɔa dɔ kple mɔ si nèdi be nàzãe. Kpɔ [Yubico ƒe WebAuthn ŋgɔdonya](https://developers.yubico.com/WebAuthn/) kple [FIDO2/WebAuthn mɔ̃ ƒe ɖoɖoŋlɔla ƒe mɔfiame](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Hafi nàxɔ

### Dɔwɔnu ƒomeviwo wɔa dɔ kple wo nɛ

Ao, hardware security keys le nɔnɔme geɖewo me, eye woate ŋu maawɔ dɔ kple dɔwɔnu kple operating system siaa o. Hafi nàxɔ key aɖe la, kpɔ egbɔ be ewɔa dɔ kple wò dɔwɔnu kple operating system.

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Key ɖeka, akawnt geɖe

Ee, hardware security key ɖeka ate ŋu akpɔ akawnt geɖe ta le website kple service vovovowo dzi.

### Ne èbu wò key

Ne èbu wò hardware security key la, wò akawntwo ate ŋu aɖe mɔ wò. Woɖoa gbe be nàkpɔ key bubu si nàtsɔ aɖo ɖe te alo authentication mɔ bubu, be nàsi mɔnu sia.

## Key etɔ̃ siwo wòate ŋu asɔe

Afisiae nye 2FA Hardware ƒe kpɔɖeŋu aɖewo siwo le asitsatsa me.

| Key | Ɖoɖo kple dɔwɔnu | Standardwo | Nu si wòle be nànya |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C kple adapter) alo NFC | FIDO U2F kple service geɖe | Etsitsi sue, sesẽ, eye tsi mate ŋu awu eŋu o |
| Thetis Fido U2F | USB, eƒe ɖoɖo tsɔa nu ɖe eme | FIDO U2F ko | Asixɔxɔ nyo; Bluetooth, UAF alo OTP mele eme o |
| CryptoTrust OnlyKey | USB kple keypad si wode ɖe eme | FIDO2 U2F, Yubico OTP, TOTP | Etsɔa OTP akawnt 24, password kple usernamewo dzraa; eƒe interface mewɔ dɔ nyuie o |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Yubico, si nye FIDO U2F ƒe open authentication standard, si security key geɖewo zãna la ƒe mɔ̃ ƒe ɖoɖoŋlɔla, wòe wòna YubiKey 5 NFC le asi nyui me be wòakpɔ wò dɔwɔnuwo ta. Abe eƒe ŋkɔ si ɖo la ene, ewɔa dɔ to USB A (alo USB C kple adapter) alo NFC dzi.

Ewɔa dɔ kple service geɖe le eƒe ɖoɖo me, siwo dometɔwoe nye Google Chrome, Facebook, Dropbox, LastPass, 1Password kple bubuwo. YubiKey 5 la etsitsi sue, sesẽ, eye wòkɔ nyuie - eye tsi mate ŋu awu eŋu hã o.

Àte ŋu aɖo YubiKey abe U2F ƒe ɖoɖo evelia ene, elabena mele kuxi aɖeke me o; zã service la ƒe mɔfiamewo eye nètsɔ key la de USB ƒe teƒe la me ne wobia wò. Ne èka asi alo èzi gold circle si le key la dzi la, wòakpɔ wò key la ŋu, eye ne ège ɖe eme zi evelia la, ŋlɔ password la ko, tsɔ key la de eme, eye ka asi ɖe eŋu.

### Thetis Fido U2F Security Key

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Ne èdi security key si ƒe asixɔxɔ nyo wu la, Thetis ƒe model sia le nu siwo wòle be nàbu ŋu. Bluetooth mele eŋu o (le model si ƒe asixɔxɔ sɔ gbɔ wu me), eye eʋua FIDO U2F standard ko, eye melé UAF alo OTP ƒe dɔwɔwɔ ŋu o. Gake, ate ŋu ana wò nàge ɖe websitewo me le dedienɔnɔ me ne èzã Chrome alo Opera abe browser ene le Windows, macOS, alo Linux dzi.

Security key si ƒe asixɔxɔ nyo sia ƒe ɖoɖo tsɔa nu ɖe eme, eye eƒe aluminum ƒe akpa si wòate ŋu aɖe ɖe megbe la doa connector la ta, be wòakpɔe ta be nu aɖeke maɖo eŋu ahawɔe ŋu o. Etrɔna ɖe nyuitɔ ƒe lãme etɔ̃ me: Black, Gold kple Silver.

Eƒe plastic ƒe akpa la sesẽ, eye wòate ŋu anɔ edzi ɣeyiɣi didi, gake ele be nàkpɔ egbɔ be mètsɔe ɖo nu siwo sɔ gbɔ le wò bag me o. Hole si wode key la me la mesɔ gbɔ o, eye mɔnu siwo nàte ŋu atsɔ akpe keychain alo lanyard ɖe eŋu la sɔ gbɔ o.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Abe eƒe ŋkɔ si ɖo ene, OnlyKey le nu nyui aɖewo si eƒe futɔwo mele si o. Esia wòna keypad si wode ɖe eme, si ate ŋu aɖe keylogger siwo ge ɖe computerwo me la ɖa, eye wòakpɔ online akawntwo ta ne computer alo website aɖe meɖo dedienɔnɔ o. Ewɔa dɔ kple 2FA ƒe mɔ geɖe, siwo dometɔwoe nye FIDO 2 U2F, Yubico OTP, kple TOTP.

Ne menye password manager nyuitɔ na amewo geɖe o hã la, OnlyKey ate ŋu atsɔ OTP akawnt 24, password 24, kple username/URL 24 dzra le key ɖeka me. Esia wɔa dɔ nyuie ne mèdi be nàɖo password geɖe ɖe ŋku me o, eye èdi be key la wɔ nu sia na wò.

Ena nu siwo dometɔwoe nye backup si wòɣla, self-destruct (si ɖea dɔwɔnu la ƒe nuwo ɖa ne èɖo ŋku na dzɔgbevɔ̃ aɖe ɖe te), kple mɔ si nàzã atsɔ firmware la awɔ yeyee be nàkpɔ ɖoɖo yeye. Esi me nyo o lae nye be eƒe user interface nyo geɖe o.

## Tsɔ key kpe ɖe wò Google akawnt ŋu

Azɔ esi ènya nu siwo nye 2FA Hardware keys kple ale si wowɔa dɔ la, afisiae le mɔ si nàzã atsɔ wò key akpe ɖe wò Google akawnt ŋu.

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
