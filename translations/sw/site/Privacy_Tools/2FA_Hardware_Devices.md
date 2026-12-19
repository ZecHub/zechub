[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# Vifaa vya Maunzi vya 2FA

Usalama wa data na faragha [privacy] ni mambo muhimu sana kwa watu binafsi na biashara. Mashambulizi ya mtandaoni na uvujaji wa data yanazidi kuwa ya kawaida, na ni muhimu kuchukua hatua za mapema ili kulinda data nyeti na kudumisha faragha yako. Hatua mojawapo ni kutumia funguo za usalama za maunzi [hardware security keys], ambazo huongeza safu nyingine ya ulinzi kwa vifaa na data yako.

## Ufunguo wa maunzi ni nini

Ufunguo wa usalama wa maunzi ni kifaa halisi kinachotumiwa kwa uthibitishaji wa vipengele viwili (2FA) ili kulinda akaunti na vifaa vyako. Hufanya kazi pamoja na jina lako la mtumiaji na nenosiri ili kuhakikisha kuwa watumiaji walioidhinishwa pekee ndio wanaoweza kufikia akaunti na data yako.

Huja katika miundo mbalimbali, kama vile vijiti vya USB, kadi za NFC au vifaa vya Bluetooth.

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Jinsi kinavyofanya kazi

Ni lazima uwashe 2FA kupitia funguo za usalama za maunzi kwenye tovuti au jukwaa linalotumia teknolojia hii, kwa mfano Binance na masoko ya kubadilishana sarafu ya Coinbase.

Ukitumia funguo za usalama za maunzi kama vile YubiKey, unachomeka tu ufunguo wa maunzi kwenye tundu la USB au Type-C kwenye kompyuta ya mezani/kompyuta mpakato au simu mahiri, kisha ufunguo huo hukamilisha uthibitishaji kwa niaba yako.

## Kwa nini uitumie

Ukitumiwa pamoja na U2F ya FIDO au FIDO2/WebAuthn, ufunguo wa usalama wa maunzi huthibitisha utambulisho kwa kutia sahihi changamoto mpya, badala ya kukutengenezea msimbo wa kuandika. Huduma huhifadhi ufunguo wa umma, ilhali ufunguo binafsi hubaki kwenye kifaa cha uthibitishaji. Vitambulisho hufungamanishwa na huduma husika, na kivinjari hukagua utambulisho wa mhusika tegemezi ili kuzuia hadaa [phishing]. Faida hizi zinaelezea uthibitishaji wa FIDO, wala si kila mbinu ambayo ufunguo unaotumia itifaki nyingi unaweza kuunga mkono. Hakikisha kuwa huduma, kivinjari, kifaa na aina ya muunganisho unaotumia vinaunga mkono mbinu unayokusudia kutumia. Tazama utangulizi wa WebAuthn wa [Yubico](https://developers.yubico.com/WebAuthn/) na mwongozo wa wasanidi programu [developer guide] wa [FIDO2/WebAuthn](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Kabla ya kununua

### Uoanifu

Hapana, funguo za usalama za maunzi huja katika miundo mingi na huenda zisioane na vifaa na mifumo yote ya uendeshaji. Kabla ya kununua ufunguo, hakikisha kuwa unaoana na kifaa na mfumo wako wa uendeshaji.

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Ufunguo mmoja, akaunti nyingi

Ndiyo, ufunguo mmoja wa usalama wa maunzi unaweza kutumika kulinda akaunti nyingi kwenye tovuti na huduma tofauti.

### Ukipoteza ufunguo wako

Ukipoteza ufunguo wako wa usalama wa maunzi, unaweza kuzuiwa kufikia akaunti zako. Inapendekezwa kuwa na ufunguo wa ziada au mbinu mbadala ya uthibitishaji ili kuepuka hali hii.

## Ulinganisho wa funguo tatu

Hii hapa ni baadhi ya mifano ya vifaa vya 2FA vinavyopatikana sokoni.

| Ufunguo | Muunganisho | Viwango | Mambo ya kujua |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C yenye adapta) au NFC | FIDO U2F na huduma nyingi | Kidogo, imara na hakipitishi maji |
| Thetis Fido U2F | USB, muundo unaokunjika | FIDO U2F pekee | Chaguo bora kwa bei; hakina Bluetooth, UAF au OTP |
| CryptoTrust OnlyKey | USB yenye kibodi iliyojengewa ndani | FIDO2 U2F, Yubico OTP, TOTP | Huhifadhi akaunti 24 za OTP, manenosiri na majina ya watumiaji; kiolesura chake si rahisi kutumia |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Imetengenezwa na Yubico, ambaye alishirikiana kuunda kiwango huria cha uthibitishaji cha U2F cha FIDO kinachotumiwa na funguo nyingi za usalama, kwa hiyo unaweza kutegemea YubiKey 5 kulinda vifaa vyako. Kama jina lake linavyodokeza, hutumia USB A (au USB C kwa kutumia adapta) au NFC.

Huoanika moja kwa moja na huduma nyingi, zikiwemo Chrome ya Google, Facebook, Dropbox, LastPass, 1Password na nyinginezo. YubiKey 5 ni kidogo, imara na chepesi—na hata hakipitishi maji.

Unaweza kusanidi YubiKey kuwa kipengele cha pili cha U2F bila tatizo lolote kwa kufuata maelekezo ya huduma na kuchomeka ufunguo kwenye tundu la USB utakapoombwa kufanya hivyo. Kugusa au kubonyeza duara la dhahabu kwenye ufunguo kutaisajili. Hivyo, utakapoingia tena, weka tu nenosiri, chomeka ufunguo na uuguse.

### Ufunguo wa Usalama wa Thetis Fido U2F

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Ikiwa unatafuta ufunguo wa usalama unaokupa thamani nzuri kwa bei yake, modeli hii ya Thetis inafaa kuwekwa kwenye orodha yako. Hauna Bluetooth iliyojengewa ndani (inapatikana kwenye modeli ya bei ya juu zaidi), na unaunga mkono kiwango cha FIDO U2F pekee, kwa hiyo hauoani na UAF au OTP. Hata hivyo, utakuwezesha kufikia tovuti kwa usalama ukitumia Chrome au Opera kama kivinjari kwenye Windows, macOS au Linux.

Kwa manufaa zaidi, ufunguo huu wa usalama wa bei nafuu una muundo mdogo unaokunjika na ganda la alumini linalozunguka, ambalo huzuia kiunganishi kuachwa wazi kwa uharibifu kinaposafirishwa. Unapatikana katika rangi tatu za kuvutia: Nyeusi, Dhahabu na Fedha.

Ganda la plastiki linaonekana imara na hudumu kiasi, lakini unapaswa kuepuka kuuweka pamoja na vitu vizito kwenye begi lako. Tundu la ufunguo si kubwa vya kutosha, kwa hiyo utakuwa na chaguo chache za kuambatisha pete za funguo au kamba za kuning’inizia.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Kama jina lake linavyodokeza, OnlyKey kina vipengele kadhaa muhimu ambavyo washindani wake hawana. Shukrani kwa kibodi iliyojengewa ndani, ambacho kinaweza kukwepa programu za kunasa vitufe zinazoingia kwenye kompyuta, kinaweza kulinda akaunti za mtandaoni iwapo kompyuta au tovuti itaathiriwa. Kinaunga mkono mbinu nyingi za 2FA, zikiwemo U2F ya FIDO 2, OTP ya Yubico na TOTP.

Ingawa si kidhibiti bora zaidi cha manenosiri kwa matumizi ya kawaida, OnlyKey kinaweza kuhifadhi akaunti 24 za OTP, manenosiri 24 na majina ya watumiaji/URL 24 kwenye ufunguo mmoja. Kipengele hiki ni muhimu sana ikiwa hupendi kukariri manenosiri mengi na ungependa ufunguo uyashughulikie kwa niaba yako.

Kinatoa vipengele kama vile hifadhi rudufu iliyosimbwa kwa njia fiche, kujifuta chenyewe (ambako hufuta kifaa baada ya majaribio fulani ya kuingiza taarifa zisizo sahihi) na uwezo wa kusasisha programu dhibiti ili kupata vipengele vipya. Kwa upande mwingine, kiolesura chake si kizuri hata kidogo.

## Ongeza ufunguo kwenye akaunti yako ya Google

Sasa kwa kuwa unajua funguo za maunzi za 2FA ni nini na jinsi zinavyofanya kazi, hivi ndivyo unavyoweza kuunganisha ufunguo wako kwenye akaunti yako ya Google.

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
