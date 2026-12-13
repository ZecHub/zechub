<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) ni kifurushi cha programu za kriptografia kinachowezesha mawasiliano salama kupitia njia zisizo salama. PGP hutumia mchanganyiko wa usimbaji fiche [encryption] na sahihi za kidijitali [digital signatures] ili kuhakikisha kwamba ni mpokeaji aliyekusudiwa pekee anayeweza kusoma ujumbe na kwamba mtumaji ndiye anayesema kuwa yeye ni.

> **Fahamu mipaka yake.** PGP husimba kwa njia fiche kiini cha ujumbe na viambatisho vyovyote. Haifichi anayewasiliana na nani wala mstari wa mada, na haitoi usiri wa mbele (forward secrecy): mtu yeyote atakayepata ufunguo wako wa faragha baadaye anaweza kusoma ujumbe wa zamani uliohifadhiwa kwenye diski. Kwa mazungumzo ya moja kwa moja, tazama [Wajumbe Salama](/privacy-tools/secure-messengers).

## Vifaa [tools]

| Kifaa | Mfumo | Maelezo |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Utekelezaji rejea wa bila malipo na ulio na msimbo huria. Kwenye Windows huja pamoja na [Gpg4win](https://www.gpg4win.org/), na kwenye macOS pamoja na [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | Usaidizi wa OpenPGP umejengewa ndani tangu toleo la 78, kwa hiyo hakuna programu ya ziada inayohitajika. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Programu-jalizi ya kivinjari isiyolipishwa na yenye msimbo huria inayoongeza PGP kwenye huduma za barua pepe za wavuti kama Gmail. |

Chaguo zaidi yameorodheshwa kwenye [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Tengeneza funguo zako

PGP hutumia jozi ya funguo: **ufunguo wa umma** unaoshiriki na **ufunguo wa faragha** unaoutunza kwa siri.

<PointList>

<PointItem n="1" title="Open your PGP software">

Tumia mojawapo ya vifaa vilivyo hapo juu.

</PointItem>

<PointItem n="2" title="Create a new key">

Bofya **Generate Key** na uweke jina lako na anwani yako ya barua pepe.

</PointItem>

<PointItem n="3" title="Choose the key type">

Kubali chaguo-msingi la kisasa (Curve25519) ikiwa programu yako inatoa chaguo hilo. Ukichagua RSA, tumia angalau biti 3072; biti 4096 ni za kawaida. Ufunguo mrefu zaidi una nguvu zaidi, lakini hadi kiwango hicho tu.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

Bofya **Generate**. Kauli ya siri utakayoweka husimba ufunguo wako wa faragha ulio kwenye diski kwa njia fiche, kwa hiyo iwe ndefu na ya kipekee.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Tumia PGP kwa barua pepe

Ili kumwandikia mtu, unahitaji **ufunguo wake wa umma**. Kifaa chako cha PGP huutumia kusimba ujumbe kwa njia fiche, na matokeo yake hayasomeki kwa mtu yeyote asiye na **ufunguo wa faragha** wa mpokeaji. Mpokeaji huufumbua kwa kutumia ufunguo wake wa faragha.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Simba barua pepe kwa njia fiche

1. Fungua programu yako ya PGP na barua pepe unayotaka kusimba kwa njia fiche.
2. Chagua ufunguo wa umma wa mpokeaji.
3. Bofya **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Fumbua barua pepe

1. Fungua programu yako ya PGP na barua pepe iliyosimbwa kwa njia fiche.
2. Bofya **Decrypt**.
3. Weka kauli yako ya siri. Ufunguo wako wa faragha hubaki kwenye hifadhi yako ya funguo; huubandiki popote.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Mbinu bora

- **Weka ufunguo wako wa faragha salama.** Huo ndio sehemu muhimu zaidi ya jozi ya funguo. Yeyote atakayeupata anaweza kusoma kila ujumbe uliosimbwa kwa kutumia ufunguo wako wa umma.
- **Ulinde kwa kauli imara ya siri.** Kauli hiyo ya siri humzuia mtu anayeiga faili ya ufunguo wako kuitumia.
- **Shiriki ufunguo wako wa umma na watu unaowaamini**, moja kwa moja au kupitia seva ya funguo ya PGP, na uthibitishe alama yake ya kidole na mmiliki kupitia njia nyingine kabla ya kuutegemea.
- **Tengeneza cheti cha kubatilisha** unapounda ufunguo na ukihifadhi nje ya mtandao, ili uweze kuacha kutumia ufunguo huo ukipotea au kuibwa.
- **Sasisha programu yako kila mara.** Masasisho hurekebisha hitilafu na masuala ya usalama.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Mahali PGP inapotumika katika Zcash

PGP pia hutumika kusaini matoleo ya baadhi ya programu za Zcash. [mwongozo wa uthibitishaji](/guides/verifying-zcash-releases) unaonyesha jinsi ya kukagua sahihi ya GPG kabla ya kuendesha faili iliyopakuliwa.
