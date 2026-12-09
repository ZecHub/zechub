<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) kunshin manhajar ƙirƙirar sirri ne da ke samar da amintacciyar sadarwa ta hanyoyin da ba su da tsaro. PGP yana amfani da haɗin rufaffen bayanai (encryption) da tabbacin dijital (digital signatures) don tabbatar da cewa wanda aka nufa ne kaɗai zai iya karanta saƙo, kuma mai aikawa shi ne wanda ya ce shi ne.

> **Ku san iyakokinsa.** PGP yana ɓoye jikin saƙo da duk wani abin da aka haɗa da shi. Ba ya ɓoye wanda ke rubuta wa wa, ko layin batun saƙo, kuma ba ya samar da kariyar sirri ta saƙonnin da suka gabata: duk wanda daga baya ya samu maɓallin sirrinku zai iya karanta tsofaffin saƙonnin da aka adana a faifai. Don tattaunawa kai tsaye, duba [Manhajojin Saƙonni Masu Tsaro](/privacy-tools/secure-messengers).

## Kayan aikin software

| Kayan aiki | Dandali | Bayani |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Babbar manhajar aiwatarwa mai buɗaɗɗen tushe kuma kyauta. A kan Windows tana zuwa da [Gpg4win](https://www.gpg4win.org/), a kan macOS kuma tana zuwa da [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | An saka tallafin OpenPGP a ciki tun daga sigar 78, don haka ba a buƙatar ƙarin manhaja. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Ƙarin manhajar burauza kyauta ce mai buɗaɗɗen tushe wadda ke ƙara PGP ga saƙonnin yanar gizo kamar Gmail. |

An jera ƙarin zaɓuɓɓuka a [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Samar da maɓallan ku

PGP yana aiki da maɓallai biyu: **maɓallin jama'a** da kuke rabawa, da **maɓallin sirri** da kuke ɓoyewa.

<PointList>

<PointItem n="1" title="Open your PGP software">

Ku yi amfani da ɗaya daga cikin kayan aikin da ke sama.

</PointItem>

<PointItem n="2" title="Create a new key">

Ku danna **Generate Key** sannan ku shigar da sunanku da adireshin imel ɗinku.

</PointItem>

<PointItem n="3" title="Choose the key type">

Ku karɓi zaɓin zamani na asali (Curve25519) idan manhajarku tana bayar da shi. Idan kun zaɓi RSA, ku yi amfani da aƙalla bit 3072; bit 4096 ya zama ruwan dare. Maɓalli mafi tsawo ya fi ƙarfi, amma sai dai zuwa wani iyaka.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

Ku danna **Generate**. Kalmar sirrin kariya (passphrase) da kuka saita tana ɓoye maɓallin sirrinku a faifai, don haka ku zaɓi mai tsawo kuma na musamman.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Amfani da PGP don imel

Don rubuta wa wani, kuna buƙatar **maɓallin jama'arsa**. Kayan aikin PGP ɗinku yana amfani da shi wajen ɓoye saƙon, kuma sakamakon ba zai iya karantawa ga kowa ba sai wanda ke da **maɓallin sirrin** wanda aka aika wa saƙon. Mai karɓa yana buɗe ɓoyayyen saƙon da maɓallin sirrinsa.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Ɓoye imel

1. Ku buɗe manhajar PGP da imel ɗin da kuke son ɓoyewa.
2. Ku zaɓi maɓallin jama'a na mai karɓa.
3. Ku danna **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Buɗe imel da aka ɓoye

1. Ku buɗe manhajar PGP da imel ɗin da aka ɓoye.
2. Ku danna **Decrypt**.
3. Ku shigar da kalmar sirrinku. Maɓallin sirrinku yana nan a cikin ma'ajiyar maɓallan ku; ba kwa buƙatar manna shi a ko'ina.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Muhimman matakai

- **Ku kiyaye maɓallin sirrinku.** Shi ne mafi muhimmancin ɓangaren maɓallan biyun. Duk wanda ya same shi zai iya karanta duk saƙonnin da aka ɓoye da maɓallin jama'arku.
- **Ku tsare shi da kalmar sirri mai ƙarfi.** Kalmar sirrin ce ke hana wanda ya kwafi fayil ɗin maɓallinku amfani da shi.
- **Ku raba maɓallin jama'arku da mutanen da kuka amince da su**, kai tsaye ko ta sabar maɓallan PGP, sannan ku tabbatar da sawun maɓallin tare da mai shi ta wata hanyar daban kafin ku dogara da shi.
- **Ku samar da takardar soke maɓalli** lokacin da kuka ƙirƙiri maɓallin, sannan ku adana ta ba tare da haɗin yanar gizo ba, domin ku iya soke maɓallin idan ya ɓace ko aka sace.
- **Ku sabunta manhajarku akai-akai.** Sabuntawa suna gyara kurakurai da matsalolin tsaro.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Inda PGP ke bayyana a cikin Zcash

Ana kuma amfani da PGP wajen sanya tabbacin dijital ga wasu fitowar manhajojin Zcash. [Jagorar tabbatarwa](/guides/verifying-zcash-releases) tana nuna yadda za a duba tabbacin dijital na GPG kafin ku kunna abin da kuka sauke.
