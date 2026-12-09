<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) jẹ́ àpò sọ́fítíwẹ́à Kíríptógíràfì tó ń pèsè ìbánisọ̀rọ̀ tó ní ààbò lórí àwọn ọ̀nà ìbánisọ̀rọ̀ tí kò ní ààbò. PGP ń lo àpapọ̀ Ìṣàmìpamọ́ (encryption) àti Àmì-ìfọwọ́sí Kíríptógíràfì (digital signatures) láti rí i dájú pé ẹni tí a fẹ́ fi ìfiránṣẹ́ ránṣẹ́ sí nìkan ló lè kà á, àti pé ẹni tó fi ránṣẹ́ ni ẹni tó sọ pé òun ni.

> **Mọ àwọn ààlà rẹ̀.** PGP ń fi ara ìfiránṣẹ́ àti gbogbo àfikún rẹ̀ pamọ́. Kò fi ẹni tó ń kọ̀wé àti ẹni tí wọ́n ń kọ̀wé sí pamọ́, bẹ́ẹ̀ ni kò fi àkọlé ìfiránṣẹ́ pamọ́, kò sì pèsè àṣírí ìfiránṣẹ́ síwájú (forward secrecy): ẹnikẹ́ni tó bá rí kọ́kọ́rọ́ àṣírí rẹ lẹ́yìn náà lè ka àwọn ìfiránṣẹ́ àtijọ́ tí a fi pamọ́ sórí disiki. Fún ìfọ̀rọ̀wérọ̀ tààrà, wo [Àwọn Ohun Èlò Ìfọ̀rọ̀wérọ̀ Àṣírí](/privacy-tools/secure-messengers).

## Àwọn Irinṣẹ́

| Irinṣẹ́ | Pẹpẹ | Àwọn Àlàyé |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Ìmúṣẹ́ àpẹẹrẹ orísun-ìmọ̀ ọ̀fẹ́. Lórí Windows ó wà pẹ̀lú [Gpg4win](https://www.gpg4win.org/), lórí macOS ó sì wà pẹ̀lú [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | Ìtìlẹ́yìn OpenPGP ti wà nínú rẹ̀ láti ẹ̀yà 78, nítorí náà kò sí sọ́fítíwẹ́à àfikún tí a nílò. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Àfikún ẹ̀rọ aṣàwárí ọ̀fẹ́, orísun-ìmọ̀ tó fi PGP kún ìmeèlì ayélujára bíi Gmail. |

A ti to àwọn àṣàyàn míì sílẹ̀ ní [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Ṣẹ̀dá àwọn kọ́kọ́rọ́ rẹ

PGP ń lo méjì kọ́kọ́rọ́: **kọ́kọ́rọ́ gbogbogbò** tí o máa ń pín, àti **kọ́kọ́rọ́ àṣírí** tí o máa ń pa mọ́.

<PointList>

<PointItem n="1" title="Open your PGP software">

Lo ọ̀kan lára àwọn irinṣẹ́ tó wà lókè.

</PointItem>

<PointItem n="2" title="Create a new key">

Tẹ **Generate Key** kí o sì tẹ orúkọ àti àdírẹ́sì ìmeèlì rẹ sí i.

</PointItem>

<PointItem n="3" title="Choose the key type">

Tẹ́wọ́ gba àṣàyàn àìyípadà òde òní (Curve25519) tí sọ́fítíwẹ́à rẹ bá fún ọ ní àǹfààní náà. Tí o bá yan RSA, lo ó kéré tán bítì 3072; 4096 wọ́pọ̀. Kọ́kọ́rọ́ tó gùn sí i lágbára sí i, ṣùgbọ́n àǹfààní yẹn ní ààlà.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

Tẹ **Generate**. Ọ̀rọ̀ aṣínà gígùn (passphrase) tí o ṣètò máa ń fi kọ́kọ́rọ́ àṣírí rẹ pamọ́ sínú ìṣàmìpamọ́ lórí disiki, nítorí náà jẹ́ kí ó gùn, kí ó sì yàtọ̀ sí àwọn mìíràn.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Lo PGP fún ìmeèlì

Láti kọ̀wé sí ẹnì kan, o nílò **kọ́kọ́rọ́ gbogbogbò** rẹ̀. Ohun èlò PGP rẹ máa ń lò ó láti fi ìfiránṣẹ́ náà pamọ́ sínú ìṣàmìpamọ́, èyí sì máa ń jẹ́ kí ó di ohun tí kò ṣeé kà fún ẹnikẹ́ni tí kò ní **kọ́kọ́rọ́ àṣírí** ẹni tí a fi ránṣẹ́ sí. Ẹni tó gba ìfiránṣẹ́ náà máa ń tú ìṣàmìpamọ́ rẹ̀ sílẹ̀ pẹ̀lú kọ́kọ́rọ́ àṣírí tirẹ̀.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Fi ìmeèlì pamọ́ sínú ìṣàmìpamọ́

1. Ṣí sọ́fítíwẹ́à PGP rẹ àti ìmeèlì tí o fẹ́ fi pamọ́ sínú ìṣàmìpamọ́.
2. Yan kọ́kọ́rọ́ gbogbogbò ẹni tí o ń fi ìmeèlì ránṣẹ́ sí.
3. Tẹ **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Tú ìṣàmìpamọ́ ìmeèlì sílẹ̀

1. Ṣí sọ́fítíwẹ́à PGP rẹ àti ìmeèlì tí a fi pamọ́ sínú ìṣàmìpamọ́.
2. Tẹ **Decrypt**.
3. Tẹ ọ̀rọ̀ aṣínà gígùn rẹ sí i. Kọ́kọ́rọ́ àṣírí rẹ máa dúró sínú àpò kọ́kọ́rọ́ rẹ; o kò nílò láti lẹ̀ ẹ mọ́ ibikíbi.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Àwọn ìṣe tó dára jù

- **Pa kọ́kọ́rọ́ àṣírí rẹ mọ́ ní ààbò.** Ó jẹ́ apá tó ṣe pàtàkì jù lọ nínú méjì kọ́kọ́rọ́ náà. Ẹnikẹ́ni tó bá rí i lè ka gbogbo ìfiránṣẹ́ tí a fi kọ́kọ́rọ́ gbogbogbò rẹ pamọ́ sínú ìṣàmìpamọ́.
- **Dáàbò bo ó pẹ̀lú ọ̀rọ̀ aṣínà gígùn tó lágbára.** Ọ̀rọ̀ aṣínà gígùn náà ló máa ń dí ẹnikẹ́ni tó bá ṣe ẹ̀dà fáìlì kọ́kọ́rọ́ rẹ lọ́wọ́ láti lò ó.
- **Pín kọ́kọ́rọ́ gbogbogbò rẹ pẹ̀lú àwọn ènìyàn tí o gbẹ́kẹ̀ lé**, tààràtà tàbí nípasẹ̀ olupin kọ́kọ́rọ́ PGP, kí o sì fi ìka-àmì rẹ wé ti ẹni tó ni ín nípasẹ̀ ọ̀nà mìíràn kí o tó gbẹ́kẹ̀ lé e.
- **Ṣẹ̀dá ìwé-ẹ̀rí ìfagilé** nígbà tí o bá ṣẹ̀dá kọ́kọ́rọ́ náà, kí o sì tọ́jú rẹ̀ ní ibi tí kò sí lórí ayélujára, kí o lè fi kọ́kọ́rọ́ náà sílẹ̀ bí ó bá sọnù tàbí tí wọ́n bá jí i.
- **Máa ṣe àfikún sí sọ́fítíwẹ́à rẹ dé àkókò.** Àwọn àfikún máa ń ṣàtúnṣe àwọn àṣìṣe àti ìṣòro ààbò.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Ibi tí PGP ti máa ń farahàn nínú Zcash

PGP tún ni a fi ń fọwọ́ sí àwọn ìtújáde sọ́fítíwẹ́à Zcash kan. [Ìtọ́sọ́nà ìmúdájú](/guides/verifying-zcash-releases) náà ṣàlàyé bí a ṣe lè ṣàyẹ̀wò Àmì-ìfọwọ́sí Kíríptógíràfì GPG kí o tó ṣiṣẹ́ fáìlì tí o gba.
