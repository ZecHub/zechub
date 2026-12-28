<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) jẹ́ àkójọpọ̀ sọ́fítíwè kíríptógíràfì tí ó ń pèsè ìbánisọ̀rọ̀ tó ní ààbò lórí àwọn ọ̀nà ìbánisọ̀rọ̀ tí kò ní ààbò. PGP ń lo àpapọ̀ Ìṣàmìpamọ́ (encryption) àti Àwọn Àmì-ìfọwọ́sí Kíríptógíràfì (digital signatures) láti rí i dájú pé olùgbà tí a fẹ́ nìkan ló lè ka ìfiránṣẹ́ náà àti pé olùránṣẹ́ náà ni ẹni tí ó sọ pé òun jẹ́.

> **Mọ àwọn ààlà rẹ̀.** PGP ń ṣe Ìṣàmìpamọ́ ara ìfiránṣẹ́ àti gbogbo àfikún. Kò fi ẹni tó ń kọ̀wé sí ẹni hàn pamọ́, kò sì fi àkọlé kókó ìfiránṣẹ́ pamọ́; kò sì pèsè àṣírí ìfiránṣẹ́ fún ọjọ́ iwájú: ẹnikẹ́ni tó bá gba kọ́kọ́rọ́ àdáni rẹ lẹ́yìn náà lè ka àwọn ìfiránṣẹ́ àtijọ́ tí a fi pamọ́ sínú disiki. Fún ìjíròrò lọ́wọ́lọ́wọ́, wo [Àwọn Olùránṣẹ́ Àṣírí Ààbò](/privacy-tools/secure-messengers).

## Àwọn Irinṣẹ́

| Irinṣẹ́ | Pẹpẹ | Àwọn Àlàyé |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Ìmúṣẹ́ ìtọ́kasí orísun-ṣíṣí ọ̀fẹ́. Lórí Windows ó wà pẹ̀lú [Gpg4win](https://www.gpg4win.org/), lórí macOS ó sì wà pẹ̀lú [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | A ti ṣe àtìlẹ́yìn fún OpenPGP sínú rẹ̀ láti ẹ̀yà 78, nítorí náà kò sí sọ́fítíwéà àfikún tí a nílò. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Àfikún aṣàwákiri orísun-ṣíṣí ọ̀fẹ́ tó ń fi PGP kún ìmeèlì wẹ́ẹ̀bù bíi Gmail. |

A ṣe àkójọ àwọn àṣàyàn síwájú sí i ní [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Ṣẹ̀dá àwọn kọ́kọ́rọ́ rẹ

PGP ń ṣiṣẹ́ pẹ̀lú méjì kọ́kọ́rọ́: **kọ́kọ́rọ́ gbogbogbò** tí o máa ń pín, àti **kọ́kọ́rọ́ àdáni** tí o máa ń pa mọ́.

<PointList>

<PointItem n="1" title="Ṣí sọ́fítíwéà PGP rẹ">

Lo ọ̀kan lára àwọn irinṣẹ́ tó wà lókè.

</PointItem>

<PointItem n="2" title="Ṣẹ̀dá kọ́kọ́rọ́ tuntun">

Tẹ **Ṣẹ̀dá Kọ́kọ́rọ́** kí o sì tẹ orúkọ àti àdírẹ́sì ìmeèlì rẹ wọlé.

</PointItem>

<PointItem n="3" title="Yan irú kọ́kọ́rọ́">

Gba èyí tí a ṣètò sílẹ̀ gẹ́gẹ́ bí àṣàyàn òde òní (Curve25519) bí sọ́fítíwéà rẹ bá fún ọ ní àṣàyàn náà. Tí o bá yan RSA, lo ó kéré tán 3072 bits; 4096 wọ́pọ̀. Kọ́kọ́rọ́ tó gùn sí i lágbára sí i, ṣùgbọ́n ó máa ń dé ibi tí gígùn àfikún kò ti ní àǹfààní mọ́.

</PointItem>

<PointItem n="4" title="Fi ọ̀rọ̀ aṣínà dáàbò bo ó">

Tẹ **Ṣẹ̀dá**. Ọ̀rọ̀ aṣínà tí o ṣètò máa ń ṣe Ìṣàmìpamọ́ kọ́kọ́rọ́ àdáni rẹ lórí disiki, nítorí náà ṣe é gùn, kí ó sì yàtọ̀.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Lo PGP fún ìmeèlì

Láti kọ̀wé sí ẹnì kan, o nílò **kọ́kọ́rọ́ gbogbogbò** wọn. Irinṣẹ́ PGP rẹ máa ń lò ó láti ṣe Ìṣàmìpamọ́ ìfiránṣẹ́ náà, àbájáde rẹ̀ kò sì ṣeé kà fún ẹnikẹ́ni tí kò ní **kọ́kọ́rọ́ àdáni** olùgbà náà. Olùgbà náà máa ń tú Ìṣàmìpamọ́ rẹ̀ pẹ̀lú kọ́kọ́rọ́ àdáni tirẹ̀.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Ṣe Ìṣàmìpamọ́ ìmeèlì

1. Ṣí sọ́fítíwéà PGP rẹ àti ìmeèlì tí o fẹ́ ṣe Ìṣàmìpamọ́ rẹ̀.
2. Yan kọ́kọ́rọ́ gbogbogbò olùgbà náà.
3. Tẹ **Ṣe Ìṣàmìpamọ́**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Tú Ìṣàmìpamọ́ ìmeèlì

1. Ṣí sọ́fítíwéà PGP rẹ àti ìmeèlì tí a ti ṣe Ìṣàmìpamọ́ rẹ̀.
2. Tẹ **Tú Ìṣàmìpamọ́**.
3. Tẹ ọ̀rọ̀ aṣínà rẹ wọlé. Kọ́kọ́rọ́ àdáni rẹ yóò dúró sínú òrùka kọ́kọ́rọ́ rẹ; o kò nílò láti lẹ̀ é mọ́ ibikíbi.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Àwọn ìṣe tó dára jù

- **Pa kọ́kọ́rọ́ àdáni rẹ mọ́ ní ààbò.** Ó jẹ́ apá tó ṣe pàtàkì jù lọ nínú méjì kọ́kọ́rọ́ náà. Ẹnikẹ́ni tó bá rí i lè ka gbogbo ìfiránṣẹ́ tí a fi kọ́kọ́rọ́ gbogbogbò rẹ ṣe Ìṣàmìpamọ́.
- **Fi ọ̀rọ̀ aṣínà tó lágbára dáàbò bo ó.** Ọ̀rọ̀ aṣínà náà ló ń dí ẹnikẹ́ni tó bá ṣe ẹ̀dà fáìlì kọ́kọ́rọ́ rẹ lọ́wọ́ láti lò ó.
- **Pín kọ́kọ́rọ́ gbogbogbò rẹ pẹ̀lú àwọn ẹni tí o gbẹ́kẹ̀lé**, tààrà tàbí nípasẹ̀ olupin kọ́kọ́rọ́ PGP, kí o sì ṣàyẹ̀wò àtẹ̀jáde ìka rẹ̀ pẹ̀lú ẹni tó ni ín nípasẹ̀ ọ̀nà ìbánisọ̀rọ̀ mìíràn kí o tó gbẹ́kẹ̀ lé e.
- **Ṣẹ̀dá ìwé-ẹ̀rí ìfagilé** nígbà tí o bá ṣẹ̀dá kọ́kọ́rọ́ náà, kí o sì fi pamọ́ síta ayélujára, kí o lè dá kọ́kọ́rọ́ náà dúró bí ó bá sọnù tàbí tí wọ́n jí i.
- **Máa ṣe àfikún sí sọ́fítíwéà rẹ.** Àwọn àfikún máa ń ṣàtúnṣe àwọn àṣìṣe àti ìṣòro ààbò.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Ibi tí PGP ti fara hàn nínú Zcash

PGP tún ni ọ̀nà tí a fi ń fọwọ́sí àwọn ìtújáde sọ́fítíwéà kan ti Zcash. [Ìtọ́sọ́nà ìmúdájú](/guides/verifying-zcash-releases) ṣàlàyé bí a ṣe lè ṣàyẹ̀wò àmì ìfọwọ́sí GPG kí o tó ṣiṣẹ́ fáìlì ìgbàsílẹ̀ náà.
