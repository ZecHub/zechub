<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) nye cryptographic software package si wɔa nɔnɔme si le dediee be ameawo naɖo ka ɖe wo nɔewo dzi le mɔ siwo menye dediee o dzi. PGP zã ɣaɣlaŋlɔŋlɔ [encryption] kple asidede agbalẽ te [signature] siwo le digital me ƒe ɖoɖo, be ɖeɖe ame si woɖo nu ɖo na la koe woate ŋu axlẽ nyawo, eye be ame si dɔe ɖo la nye ame si wòle be yeanye.

> **Kpɔa eƒe mɔkpɔkpɔwo.** PGP ɣla nyagblɔɖi ƒe ŋutilã kple nu siwo woɖo kpe eŋu. Eŋla ame si le ŋlɔm na ame ka, alo nyagblɔɖi ƒe taɖodzinu la o, eye megana forward secrecy o: ne ame aɖe kpe wò private key le etsɔ megbe la, ate ŋu axlẽ nyagblɔɖi xoxo siwo wòɖe ɖe disk dzi. Ne èle nuƒoƒo le ɖoɖo me la, kpɔ [Secure Messengers](/privacy-tools/secure-messengers).

## dɔwɔnu [Tools]

| Dɔwɔnu | Platform | Notes |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Dɔwɔnu si le free, eye eƒe code le open-source me, si nye reference implementation. Le Windows la, eƒe package me le [Gpg4win](https://www.gpg4win.org/), eye le macOS la, eƒe package me le [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | Woŋlɔ OpenPGP ɖe eme tso version 78, eye mele be woaxɔ software bubu aɖeke o. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Browser ƒe add-on si free, eye eƒe code le open-source me, si kpe PGP ɖe webmail abe Gmail ene. |

Wòate ŋu akpɔ mɔ bubuwo le [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Wɔ wò keys

PGP zã key eve ƒe ha: **public key** si nàma ame bubuwo, kple **private key** si nàɣla.

<PointList>

<PointItem n="1" title="Ɖe wò PGP software ɖe eme">

Zã dɔwɔnu ɖeka tso esiwo le etame.

</PointItem>

<PointItem n="2" title="Wɔ key yeye">

Zi **Generate Key** dzi, eye ŋlɔ wò ŋkɔ kple wò email gaɖoƒe ƒe dzesi [address].

</PointItem>

<PointItem n="3" title="Tia key ƒomevi">

Ne wò software na wò mɔ la, zã modern default (Curve25519). Ne ètia RSA la, zã bit 3072 alo si wu; 4096 nye nu si wozãna. Key si lolo wu la sesẽ wu, gake va se ɖe afisia ko.

</PointItem>

<PointItem n="4" title="De passphrase ɖe eŋu">

Zi **Generate** dzi. Passphrase si nàɖo la ɣla wò private key le disk dzi, eya ta wɔe be wò passphrase nadidi eye wòanye tɔwò ko.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Zã PGP na email

Ne èle ŋlɔm na ame aɖe la, ehia be nàxɔ eƒe **public key**. Wò PGP dɔwɔnu zãe be yeatsɔ ɣaɣlaŋlɔŋlɔ wɔ nyagblɔɖi la, eye ne wowɔe vɔ la, ame si mele recipient la **private key** o la mate ŋu axlẽe o. Recipient la ɣaɣlaŋlɔŋlɔ tɔe le eya ŋutɔ ƒe private key zazã me.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### ɣla email

1. Ɖe wò PGP software kple email si nèdi be nàɣla la ɖe eme.
2. Tia recipient la ƒe public key.
3. Zi **Encrypt** dzi.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### ɣaɣlaŋlɔŋlɔ email

1. Ɖe wò PGP software kple email si woɣla la ɖe eme.
2. Zi **Decrypt** dzi.
3. Ŋlɔ wò passphrase. Wò private key anɔ wò keyring me; mele be nàpastee ɖe teƒe aɖeke o.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Mɔ siwo nyo wu

- **Ɖo ŋku ɖe wò private key nu nyuie.** Eyae nye key eve ƒe ha la me nu si vevie wu. Ame sia ame si xɔe la ate ŋu axlẽ nyagblɔɖi ɖe sia ɖe si woɣla na wò public key.
- **Tsɔ passphrase sesẽ wɔ eŋu dedie.** Passphrase lae wɔa be ame si copy wò key file la mate ŋu azãe o.
- **Ma wò public key na ame siwo nèka ɖe dzi**, le wo ŋkume alo le PGP keyserver dzi, eye de dzesi eƒe fingerprint kple eƒe ta la le mɔ bubu dzi hafi nàɖo ŋu eŋu.
- **Wɔ revocation certificate ne èwɔa key la**, eye ɖoe ɖe offline, ale be nàte ŋu aɖe key la ɖa ne bu alo fia.
- **Zã wò software si le yeyem.** Updates doa bug kple dedieɖe ƒe nyawo ɖa.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Teƒe siwo wòakpɔ PGP le Zcash

PGP nye mɔ si wozãna hã be woasign software releases aɖewo siwo nye Zcash tɔ. [verification guide](/guides/verifying-zcash-releases) la fia ale si nàte ŋu akpɔ GPG ƒe asidede agbalẽ te hafi nàwɔ download la dɔ.
