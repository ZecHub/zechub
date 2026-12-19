<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) wani kunshin software ne na sirrin rubutu wanda ke ba da amintacciyar sadarwa ta hanyoyin da ba su da tsaro. PGP yana amfani da haɗin rufaffen bayanai da tabbacin dijital don tabbatar da cewa wanda aka nufa kawai zai iya karanta saƙo, kuma mai aikawa shi ne wanda ya ce shi ne.

> **Ku san iyakokinsa.** PGP yana ɓoye jikin saƙo da duk wani abin da aka haɗa da shi. Ba ya ɓoye wanda ke rubuta wa wa, ko taken saƙo, kuma ba ya ba da kariyar ɓoyewar saƙonnin baya: duk wanda daga baya ya samu maɓallin sirrinku zai iya karanta tsoffin saƙonnin da aka adana a faifai. Don hira kai tsaye, duba [Manhajojin Saƙo Amintattu](/privacy-tools/secure-messengers).

## Kayan aikin software

| Kayan aiki | Dandali | Bayani |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Aiwatarwa ta asali ce mai kyauta kuma buɗaɗɗiyar lambar tushe. A kan Windows tana zuwa tare da [Gpg4win](https://www.gpg4win.org/), a kan macOS kuma tare da [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | Taimakon OpenPGP yana cikin manhajar tun daga sigar 78, don haka ba a buƙatar ƙarin software. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Ƙarin manhaja ce ta burauza mai kyauta kuma buɗaɗɗiyar lambar tushe wadda ke ƙara PGP zuwa imel na yanar gizo kamar Gmail. |

An jera ƙarin zaɓuɓɓuka a [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Samar da maɓallanku

PGP yana aiki da maɓallan biyu: **maɓallin jama'a** da kuke rabawa, da **maɓallin sirri** da kuke ɓoyewa.

<PointList>

<PointItem n="1" title="Buɗe software ɗin PGP ɗinku">

Ku yi amfani da ɗaya daga cikin kayan aikin da ke sama.

</PointItem>

<PointItem n="2" title="Ƙirƙiri sabon maɓalli">

Ku danna **Generate Key** sannan ku shigar da sunanku da adireshin imel ɗinku.

</PointItem>

<PointItem n="3" title="Zaɓi nau'in maɓalli">

Ku karɓi zaɓin zamani na asali (Curve25519) idan software ɗinku ta bayar da shi. Idan kuka zaɓi RSA, ku yi amfani da aƙalla bits 3072; 4096 ya zama ruwan dare. Maɓalli mai tsawo ya fi ƙarfi, amma ƙarfinsa yana da iyaka.

</PointItem>

<PointItem n="4" title="Kare shi da jimlar sirri">

Ku danna **Generate**. Jimlar sirrin da kuka saita tana ɓoye maɓallin sirrinku a faifai, saboda haka ku zaɓi mai tsawo kuma na musamman.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Amfani da PGP don imel

Don rubuta wa wani, kuna buƙatar **maɓallin jama'a** nasa. Kayan aikin PGP ɗinku yana amfani da shi don ɓoye saƙon, kuma sakamakon ba zai iya karantawa ga duk wanda ba shi da **maɓallin sirri** na wanda aka nufa. Mai karɓa yana warware ɓoyewar saƙon da maɓallin sirrinsa.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Ɓoye imel

1. Ku buɗe software ɗin PGP ɗinku da imel ɗin da kuke son ɓoyewa.
2. Ku zaɓi maɓallin jama'a na mai karɓa.
3. Ku danna **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Warware ɓoyewar imel

1. Ku buɗe software ɗin PGP ɗinku da imel ɗin da aka ɓoye.
2. Ku danna **Decrypt**.
3. Ku shigar da jimlar sirrinku. Maɓallin sirrinku zai kasance a cikin ma'ajiyar maɓallanku; kada ku manna shi a ko'ina.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Kyawawan ayyuka

- **Ku kiyaye maɓallin sirrinku.** Shi ne mafi muhimmancin ɓangaren maɓallan biyu. Duk wanda ya same shi zai iya karanta duk saƙonnin da aka ɓoye da maɓallin jama'arku.
- **Ku kare shi da jimlar sirri mai ƙarfi.** Jimlar sirrin ce ke hana wanda ya kwafi fayil ɗin maɓallinku amfani da shi.
- **Ku raba maɓallin jama'arku da mutanen da kuka amince da su**, kai tsaye ko ta uwar garken maɓallan PGP, sannan ku tabbatar da sawun maɓallin tare da mai shi ta wata hanyar kafin ku dogara da shi.
- **Ku ƙirƙiri takardar soke maɓalli** lokacin da kuka ƙirƙiri maɓallin, sannan ku adana ta ba tare da haɗin yanar gizo ba, domin ku iya dakatar da amfani da maɓallin idan ya ɓace ko aka sace.
- **Ku sabunta software ɗinku.** Sabuntawa suna gyara kurakurai da matsalolin tsaro.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Inda ake amfani da PGP a cikin Zcash

Ana kuma amfani da PGP wajen sanya sa hannun wasu fitowar software na Zcash. [jagorar tabbatarwa](/guides/verifying-zcash-releases) tana nuna yadda za a duba tabbacin dijital na GPG kafin ku gudanar da abin da aka sauke.
