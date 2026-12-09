[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# Ngwaọrụ ngwaike 2FA

Nchekwa data na Nzuzo [privacy] bụ ihe dị ezigbo mkpa nye ndị mmadụ n’otu n’otu na azụmahịa. Mwakpo cyber na ntapu data na-adịwanye ọtụtụ, ya mere ọ dị mkpa ime ihe tupu oge eruo iji chekwaa data dị nro ma nọgide na-echekwa Nzuzo gị. Otu n’ime ihe ndị a bụ iji igodo nchekwa ngwaike [hardware security key], nke na-enye nchebe ọzọ iji chekwaa ngwaọrụ na data gị.

## Ihe igodo ngwaike bụ

Igodo nchekwa ngwaike bụ ngwaọrụ anụ ahụ a na-eji eme nkwenye ihe abụọ [two-factor authentication] (2FA) iji chekwaa akaụntụ na ngwaọrụ gị. Ọ na-arụkọ ọrụ na aha njirimara na paswọọdụ gị iji hụ na ọ bụ naanị ndị ọrụ e nyere ikike nwere ike ịnweta akaụntụ na data gị.

Ha na-adị n’ụdị dị iche iche, dịka draịva mkpịsị aka, kaadị NFC ma ọ bụ ngwaọrụ Bluetooth.

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Otú o si arụ ọrụ

Ị ga-eme ka 2FA site na iji igodo nchekwa ngwaike rụọ ọrụ n’ebe nrụọrụ weebụ ma ọ bụ n’elu ikpo okwu na-akwado teknụzụ a, dịka Binance na exchange Coinbase.

Site na iji igodo nchekwa ngwaike dịka YubiKey, naanị ihe ị ga-eme bụ itinye igodo ngwaike ahụ n’ọdụ USB ma ọ bụ Type-C dị na kọmputa desktọpụ/laptọọpụ ma ọ bụ ekwentị gị; igodo ahụ ga-emecha nkwenye ahụ maka gị.

## Ihe mere ị ga-eji jiri ya

Mgbe ejiri ya na FIDO U2F ma ọ bụ FIDO2/WebAuthn, igodo nchekwa ngwaike na-akwado njirimara gị site n’ịbanye aka n’ihe ịma aka ọhụrụ, kama imepụta koodu ka ị pịnye. Ọrụ ahụ na-edobe igodo ọha, ebe igodo nzuzo na-anọ n’ime ngwaọrụ nkwenye ahụ. A na-ejikọta nzere na ọrụ ahụ, ihe nchọgharị ahụ na-enyochakwa njirimara onye na-arịọ nkwenye ka o gbochie aghụghọ phishing. Uru ndị a na-akọwa nkwenye FIDO, ọ bụghị usoro ọ bụla igodo nwere ọtụtụ usoro nwere ike ịkwado. Lelee na ọrụ gị, ihe nchọgharị, ngwaọrụ na ụdị njikọ gị na-akwado usoro ị chọrọ iji. Hụ [Yubico nkọwa mmalite WebAuthn](https://developers.yubico.com/WebAuthn/) na ntuziaka onye mmepụta [developer] [FIDO2/WebAuthn](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Tupu ịzụta

### Ndakọrịta

Ee e, igodo nchekwa ngwaike na-adị n’ọtụtụ ụdị, ụfọdụ nwere ike ghara ịrụ ọrụ na ngwaọrụ na sistemụ arụmọrụ niile. Tupu ịzụta igodo, gbaa mbọ hụ na ọ dakọtara na ngwaọrụ gị na sistemụ arụmọrụ gị.

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Otu igodo, ọtụtụ akaụntụ

Ee, enwere ike iji otu igodo nchekwa ngwaike chekwaa ọtụtụ akaụntụ n’ebe nrụọrụ weebụ na ọrụ dị iche iche.

### Ọ bụrụ na igodo gị efuo

Ọ bụrụ na igodo nchekwa ngwaike gị efuo, akaụntụ gị nwere ike igbochi gị ịbanye na ha. A na-atụ aro ka ị nwee igodo ndabere ma ọ bụ ụzọ nkwenye ọzọ ka ị ghara ịdaba n’ọnọdụ a.

## Tụnyere igodo atọ

Lee ụfọdụ ọmụmaatụ ngwaike 2FA ndị a na-ere n’ahịa.

| Igodo | Njikọ | Ụkpụrụ | Ihe kwesịrị ịma |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C nwere ihe nkwụnye) ma ọ bụ NFC | FIDO U2F na ọtụtụ ọrụ | Obere, na-adịgide adịgide ma ghara imebi n’ime mmiri |
| Thetis Fido U2F | USB, ụdị a na-apịaji | FIDO U2F naanị | Uru kacha mma; enweghị Bluetooth, UAF ma ọ bụ OTP |
| CryptoTrust OnlyKey | USB nwere bọtịnụ mkpịsị ọnụ ọgụgụ dị n’ime ya | FIDO2 U2F, Yubico OTP, TOTP | Na-echekwa akaụntụ OTP 24, paswọọdụ na aha njirimara; ihu eji arụ ọrụ ya adịghị mfe |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Yubico rụpụtara ya; ọ bụkwa onye rụkọrọ ọrụ n’ịmepụta ụkpụrụ nkwenye mepere emepe FIDO U2F nke ọtụtụ igodo nchekwa na-eji. Ya mere, ịnọ n’aka YubiKey 5 NFC ga-enyere aka ichekwa ngwaọrụ gị. Dị ka aha ya na-egosi, ọ na-arụ ọrụ site na USB A (ma ọ bụ USB C ma jiri ihe nkwụnye) ma ọ bụ NFC.

Ọ na-arụkọ ọrụ ozugbo na ọtụtụ ọrụ, gụnyere Google Chrome, Facebook, Dropbox, LastPass, 1Password na ndị ọzọ. YubiKey 5 pere mpe, na-adịgide adịgide ma dị fechaa—ọ naghịkwa emebi n’ime mmiri.

Ị nwere ike ịhazi YubiKey ka ọ bụrụ ihe nke abụọ maka U2F n’enweghị nsogbu, ma ọ bụrụ na i soro ntuziaka ọrụ ahụ ma tinye igodo ahụ n’oghere USB mgbe a gwara gị. Ịmetụ ma ọ bụ ịpị okirikiri ọlaedo dị n’igodo ahụ ga-edebanye igodo gị. Ya mere, oge ọzọ ị banyere, naanị tinye paswọọdụ, tinye igodo ahụ, metụkwa ya aka.

### Igodo Nchekwa Thetis Fido U2F

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Ọ bụrụ na ị na-achọ igodo nchekwa bara ezigbo uru n’ọnụ ahịa ya, ụdị a nke Thetis kwesịrị ịdị na ndepụta gị. O nweghị Bluetooth dị n’ime ya (ọ dị n’ụdị dị ọnụ karịa), ọ na-akwado naanị ụkpụrụ FIDO U2F, ya mere ọ naghị arụkọ ọrụ na UAF ma ọ bụ OTP. Otú ọ dị, ọ ga-enye gị ohere ịbanye na ebe nrụọrụ weebụ n’enweghị nsogbu ma ọ bụrụ na ị na-eji Chrome ma ọ bụ Opera dị ka ihe nchọgharị na Windows, macOS, ma ọ bụ Linux.

Nke bara uru bụ na igodo nchekwa a dị ọnụ ala, pere mpe ma na-apịaji; o nwere mkpuchi aluminom na-atụgharị nke na-egbochi njikọ ya imebi mgbe ị na-ebufe ya. Ọ dị n’agba atọ mara mma: Oji, Ọlaedo na Ọlaọcha.

Mkpuchi rọba ya siri ike ma yie ka ọ ga-adịte aka, mana ị kwesịrị izere itinye ya n’akpa gị na ihe ndị dị arọ. Oghere e mere n’igodo ahụ iji tinye ihe eriri pere mpe nke ukwuu, ya mere nhọrọ ị nwere iji tinye ya na agbụ igodo ma ọ bụ eriri n’olu ga-adị ole na ole.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Dị ka aha ya na-egosi, OnlyKey nwere ụfọdụ atụmatụ bara uru ndị asọmpi ya na-enweghị. N’ihi bọtịnụ mkpịsị ọnụ ọgụgụ dị n’ime ya, nke nwere ike igbochi mmemme na-edekọ mkpịsị igodo ị pịara nke nwere ike ịbanye na kọmputa, ọ nwere ike ichekwa akaụntụ ịntanetị ma ọ bụrụ na emebie kọmputa ma ọ bụ ebe nrụọrụ weebụ. Ọ na-akwado ọtụtụ ụzọ 2FA, gụnyere FIDO 2 U2F, Yubico OTP na TOTP.

Ọ bụ ezie na ọ bụghị ihe kacha mma maka ijikwa paswọọdụ n’ụzọ ndị mmadụ na-ejikarị eme ihe, OnlyKey nwere ike ịchekwa akaụntụ OTP 24, paswọọdụ 24 na aha njirimara/URL 24 n’otu igodo. Atụmatụ a bara ezigbo uru ma ọ bụrụ na ị chọghị iburu ọtụtụ paswọọdụ n’isi, ma chọọ ka igodo ahụ lekọta ha maka gị.

Ọ na-enye atụmatụ dịka ndabere ezoro ezo, mbibi onwe ya (nke na-ehichapụ ngwaọrụ ahụ ma ọ bụrụ na e mee ọtụtụ mbọ na-ezighi ezi), na ike imelite firmware iji nweta atụmatụ ọhụrụ. N’akụkụ ọjọọ, ihu eji arụ ọrụ ya adịghị mma ma ọlị.

## Tinye igodo na akaụntụ Google gị

Ugbu a ị matara ihe igodo ngwaike 2FA bụ na otú ha si arụ ọrụ, lee otu ị ga-esi jikọta igodo gị na akaụntụ Google gị.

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
