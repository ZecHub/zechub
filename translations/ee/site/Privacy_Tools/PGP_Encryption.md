<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) nyea ɖɔwɔnu si wɔa kɔdɔ wɔ nya ɣaɣlaŋlɔŋlɔ me, eye wòna be wòate ŋu ado go ɖe mɔ siwo me dedie mele o dzi. PGP zã ɣaɣlaŋlɔŋlɔ kple asidede agbalẽ te siwo le digital me ƒe nɔnɔme be wòakpɔ egbɔ be nuŋlɔɖi la ɖo ame si wòle be wòaxɔe la ko gbɔ, eye be ame si dɔe ɖo lae nye ame si wògblɔ be yewoe.

> **Se nu siwo wòate ŋu awɔ o.** PGP ɣla nuŋlɔɖi ƒe akpa si ŋu wòŋlɔ nya la kple nu siwo wòtsɔ kpe ɖe eŋu. Eɣla ame si ŋlɔ na ame ka o, alo taƒoƒo la, eye wòna forward secrecy hã o: ame sia ame si te ŋu kpɔ wò asidede agbalẽ te ɣaɣlaɖoɖo la emegbe ate ŋu axlẽ nya siwo xɔ ɖe diski dzi. Be wòatsɔ awɔ dɔmeƒoƒo si le fifia, kpɔ [Dɔmeƒoƒo Dɔwɔnu siwo ɣla Nya](/privacy-tools/secure-messengers).

## Dɔwɔnu

| Dɔwɔnu | Platform | Notes |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Dɔwɔnu si me fexexe mele o, eye wò nye open-source ƒe ŋgɔgbeɖeɖe. Le Windows la, eƒe me le [Gpg4win](https://www.gpg4win.org/), eye le macOS la, eƒe me le [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | OpenPGP ɖoɖo le eme tso version 78, eyata software bubu aɖeke hia o. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Browser ƒe add-on si me fexexe mele o, eye wò nye open-source, eye wòtsɔa PGP kpe ɖe webmail abe Gmail ene ŋu. |

Wòakpɔ mɔ bubuwo le [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Wɔ wò mɔxexlẽ ŋkɔwo

PGP zã mɔxexlẽ ƒe sɔ: **ŋkɔ si le kɔkɔe** si wòna ame bubuwo, kple **ŋkɔ si le vɔvɔ̃ me** si wòɣla.

<PointList>

<PointItem n="1" title="Ʋu wò PGP software">

Zã dɔwɔnu ɖeka le esiwo le dzi la me.

</PointItem>

<PointItem n="2" title="Wɔ mɔxexlẽ yeye">

Zi **Generate Key** dzi, eye ŋlɔ wò ŋkɔ kple email gaɖoƒe ƒe dzesi.

</PointItem>

<PointItem n="3" title="Tia mɔxexlẽ ƒe nɔnɔme">

Lɔ̃ nɔnɔme yeye si wò nye default (Curve25519) ne wò software la ɖo wò nu. Ne wòtia RSA la, zã bits 3072 ƒe susɔe; 4096 nye nu si wò ŋu wòna. Mɔxexlẽ si didi la lolo wu, gake ne wò ɖo va se ɖe te ma dzi ko.

</PointItem>

<PointItem n="4" title="Tsɔ passphrase ɣlae">

Zi **Generate** dzi. Passphrase si wòna la ɣla wò ŋkɔ si le vɔvɔ̃ me la ɖe diski dzi, eyata wɔe didi eye wònyo ɖeka.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Zã PGP na email

Be wòŋlɔ na ame aɖe la, wòhiã eƒe **ŋkɔ si le kɔkɔe**. Wò PGP dɔwɔnu zãe be wòɣla nya la, eye ame si me **ŋkɔ si le vɔvɔ̃ me** tɔ o la mate ŋu axlẽe o. Ame si xɔe la ɖea ɣaɣlaɖoɖo la ɖe eme kple eƒe ŋkɔ si le vɔvɔ̃ me.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Ɣla email

1. Ʋu wò PGP software kple email si wòle be wòɣla.
2. Tia ame si wòle be wòaxɔe ƒe ŋkɔ si le kɔkɔe.
3. Zi **Encrypt** dzi.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Ɖe email ɣaɣlaɖoɖo la ɖe eme

1. Ʋu wò PGP software kple email si wòɣla.
2. Zi **Decrypt** dzi.
3. Ŋlɔ wò passphrase. Wò ŋkɔ si le vɔvɔ̃ me la nɔa wò keyring me; mètsɔa ɖo afi aɖeke o.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Nɔnɔme nyuiwo

- **Kpɔ wò ŋkɔ si le vɔvɔ̃ me la ŋu.** E nye akpa vevitɔ le sɔa me. Ame sia ame si kpɔe la ate ŋu axlẽ nya sia nya si wòɣla kple wò ŋkɔ si le kɔkɔe la.
- **Tsɔ passphrase sesẽ aɣlae.** Passphrase lae wɔa be ame si kopia wò mɔxexlẽ ƒe fail la mate ŋu azãe o.
- **Na wò ŋkɔ si le kɔkɔe la ame siwo ŋu wò lé dzi se**, ŋutɔŋutɔ alo le PGP keyserver dzi, eye kpɔ eƒe fingerprint kple eƒe etɔ to mɔ bubu dzi hafi nètsɔe zã.
- **Wɔ revocation certificate** ne wòwɔ mɔxexlẽ la, eye ɣlae le afi si mele internet dzi o, ale be wòate ŋu aɖe mɔxexlẽ la ɖa ne wòbu alo wòfie.
- **Zã wò software yeyewo.** Updates ɖea bugwo kple dedie ƒe nuvɔ̃wo ɖa.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Afikae wòkpɔa PGP le Zcash

PGP hã nye mɔ̃ siwo me wozãna ana Zcash software releases ŋu asidede agbalẽ te. [verification guide](/guides/verifying-zcash-releases) fia ale si nàdzɔ GPG asidede agbalẽ te hafi nàwɔ dɔ kple nu si wòɖe ɖe anyi la.
