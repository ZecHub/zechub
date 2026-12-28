<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) ni kifurushi cha programu za kriptografia kinachowezesha mawasiliano salama kupitia njia zisizo salama. PGP hutumia mchanganyiko wa usimbaji fiche (encryption) na sahihi za kidijitali ili kuhakikisha kuwa mpokeaji aliyekusudiwa pekee ndiye anayeweza kusoma ujumbe, na kwamba mtumaji ndiye anayesema kuwa yeye ni.

> **Fahamu mipaka yake.** PGP husimba fiche kiini cha ujumbe na viambatisho vyovyote. Haifichi nani anayeandikia nani, wala mstari wa mada, na haitoi usiri wa mbele: mtu yeyote atakayepata ufunguo wako binafsi baadaye anaweza kusoma ujumbe wa zamani uliohifadhiwa kwenye diski. Kwa mazungumzo ya moja kwa moja, tazama [](/privacy-tools/secure-messengers).

## Vifaa

| Kifaa | Jukwaa | Maelezo |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Utekelezaji rejea wa bure na wa chanzo huria. Kwenye Windows huja na [](https://www.gpg4win.org/), kwenye macOS huja na [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | Usaidizi wa OpenPGP umejumuishwa tangu toleo la 78, kwa hivyo hakuna programu ya ziada inayohitajika. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Programu-jalizi ya kivinjari ya bure na chanzo huria inayoongeza PGP kwenye barua pepe za wavuti kama vile Gmail. |

Chaguo zaidi yameorodheshwa kwenye [](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Tengeneza funguo zako

PGP hutumia jozi ya funguo: **ufunguo wa umma** unaoushirikisha, na **ufunguo binafsi** unaoutunza kwa siri.

<PointList>

<PointItem n="1" title="Fungua programu yako ya PGP">

Tumia mojawapo ya vifaa vilivyo hapo juu.

</PointItem>

<PointItem n="2" title="Unda ufunguo mpya">

Bofya **Tengeneza Ufunguo** kisha uweke jina lako na anwani yako ya barua pepe.

</PointItem>

<PointItem n="3" title="Chagua aina ya ufunguo">

Kubali chaguo-msingi la kisasa (Curve25519) ikiwa programu yako inatoa chaguo hilo. Ukichagua RSA, tumia angalau biti 3072; biti 4096 ni za kawaida. Ufunguo mrefu zaidi una nguvu zaidi, lakini hadi kiwango fulani tu.

</PointItem>

<PointItem n="4" title="Ukinge kwa kauli-siri">

Bofya **Tengeneza**. Kauli-siri utakayoweka husimba fiche ufunguo wako binafsi kwenye diski, kwa hiyo iwe ndefu na ya kipekee.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Tumia PGP kwa barua pepe

Ili kumwandikia mtu, unahitaji **ufunguo wake wa umma**. Kifaa chako cha PGP huitumia kusimba fiche ujumbe, na matokeo yake hayasomeki kwa mtu yeyote asiye na **ufunguo binafsi** wa mpokeaji. Mpokeaji hufumbua usimbaji huo kwa kutumia ufunguo wake binafsi.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Simba fiche barua pepe

1. Fungua programu yako ya PGP na barua pepe unayotaka kusimba fiche.
2. Chagua ufunguo wa umma wa mpokeaji.
3. Bofya **Simba Fiche**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Fumbua usimbaji wa barua pepe

1. Fungua programu yako ya PGP na barua pepe iliyosimbwa fiche.
2. Bofya **Fumbua Usimbaji**.
3. Weka kauli-siri yako. Ufunguo wako binafsi hubaki kwenye kundi lako la funguo; usiubandike popote.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Mbinu bora

- **Tunza ufunguo wako binafsi kwa usalama.** Hii ndiyo sehemu muhimu zaidi ya jozi hiyo. Yeyote anayeupata anaweza kusoma kila ujumbe uliosimbwa fiche kwa ufunguo wako wa umma.
- **Ukinge kwa kauli-siri imara.** Kauli-siri ndiyo huzuia mtu anayeiga faili ya ufunguo wako kuitumia.
- **Shirikisha ufunguo wako wa umma na watu unaowaamini**, moja kwa moja au kupitia seva ya funguo ya PGP, na uthibitishe alama yake ya kidole na mmiliki kupitia njia nyingine kabla ya kuutegemea.
- **Tengeneza cheti cha kubatilisha** unapounda ufunguo, kisha ukihifadhi nje ya mtandao ili uweze kuacha kutumia ufunguo huo ukipotea au kuibiwa.
- **Sasisha programu yako.** Masasisho hurekebisha hitilafu na masuala ya usalama.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## PGP hutumika wapi katika Zcash

PGP pia hutumika kusaini matoleo ya baadhi ya programu za Zcash. [](/guides/verifying-zcash-releases) linaonyesha jinsi ya kuthibitisha sahihi ya GPG kabla ya kuendesha upakuaji.
