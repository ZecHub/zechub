<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) bụ ngwungwu sọftụwia cryptographic nke na-enye nkwurịta okwu echekwara site n’ọwa nkwurịta okwu na-enweghị nchekwa. PGP na-eji ngwakọta nke Nzobe ederede (encryption) na signature dijitalụ iji hụ na ọ bụ naanị onye e zigaara ozi nwere ike ịgụ ya nakwa na onye zitere ya bụ onye o kwuru na ọ bụ.

> **Mara oke ya.** PGP na-ezo ahụ ozi na mgbakwunye ọ bụla. Ọ naghị ezobe onye na-edegara onye, ma ọ bụ ahịrị isiokwu, ọ naghị enye nzuzo n’ihu (forward secrecy): onye ọ bụla mechara nweta igodo nzuzo gị nwere ike ịgụ ozi ochie echekwara na diski. Maka mkparịta ụka ozugbo, lee [Ndị ozi nzuzo](/privacy-tools/secure-messengers).

## Ngwá ọrụ

| Ngwá ọrụ | Sisitemu | Ihe ndị a ga-amata |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Mmejuputa ntụaka na-emeghe koodu ma bụrụ n’efu. Na Windows ọ na-abịa na [Gpg4win](https://www.gpg4win.org/), na macOS ọ na-abịa na [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | E tinyela nkwado OpenPGP n’ime ya kemgbe ụdị 78, ya mere a chọghị sọftụwia ọzọ. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Ihe mgbakwunye ihe nchọgharị na-emeghe koodu ma bụrụ n’efu, nke na-etinye PGP na ozi-e weebụ dịka Gmail. |

Edepụtara nhọrọ ndị ọzọ na [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Mepụta igodo gị

PGP na-arụ ọrụ na ụzọ igodo abụọ: **igodo ọha** ị na-ekerịta, na **igodo nzuzo** ị na-edobe na nzuzo.

<PointList>

<PointItem n="1" title="Mepee sọftụwia PGP gị">

Jiri otu n’ime ngwá ọrụ ndị dị n’elu.

</PointItem>

<PointItem n="2" title="Mepụta igodo ọhụrụ">

Pịa **Generate Key** ma tinye aha gị na Adreesị ozi-e gị.

</PointItem>

<PointItem n="3" title="Họrọ ụdị igodo">

Nabata nke ndabara ọgbara ọhụrụ (Curve25519) ma ọ bụrụ na sọftụwia gị enye ya. Ọ bụrụ na ịhọrọ RSA, jiri opekata mpe bit 3072; bit 4096 bụ ihe a na-ahụkarị. Igodo dị ogologo na-esi ike karị ịgbawa, mana ọ bụ naanị ruo n’ókè ahụ.

</PointItem>

<PointItem n="4" title="Jiri okwuntughe chebe ya">

Pịa **Generate**. Okwuntughe ị debere na-ezo igodo nzuzo gị na diski, ya mere mee ka ọ dị ogologo ma bụrụ nke pụrụ iche.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Jiri PGP maka ozi-e

Iji degara mmadụ ozi, ị chọrọ **igodo ọha** ya. Ngwá ọrụ PGP gị na-eji ya ezobe ozi ahụ, ihe si na ya pụta agaghị agụ onye ọ bụla na-enweghị **igodo nzuzo** onye e zigaara ya. Onye natara ya na-eji igodo nzuzo nke ya wepụ ihe nzobe ahụ.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Zoe ozi-e

1. Mepee sọftụwia PGP gị na ozi-e ịchọrọ izobe.
2. Họrọ igodo ọha onye ị na-ezigara ozi.
3. Pịa **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Wepụ ihe nzobe ozi-e

1. Mepee sọftụwia PGP gị na ozi-e e zoro ezo.
2. Pịa **Decrypt**.
3. Tinye okwuntughe gị. Igodo nzuzo gị na-anọgide n’ebe a na-edobe igodo; ị naghị eṅomi ma ọ bụ mado ya ebe ọ bụla.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Omume kacha mma

- **Debe igodo nzuzo gị n’ebe nchekwa.** Ọ bụ akụkụ kacha mkpa n’ime ụzọ igodo abụọ ahụ. Onye ọ bụla nwetara ya nwere ike ịgụ ozi niile e zoro site na iji igodo ọha gị.
- **Jiri okwuntughe siri ike chebe ya.** Okwuntughe ahụ na-egbochi onye depụtaghachiri faịlụ igodo gị iji ya.
- **Kekọrịta ndị ị tụkwasịrị obi igodo ọha gị**, ozugbo ma ọ bụ site na sava igodo PGP, ma jiri ụzọ nkwurịta okwu ọzọ chọpụta akara mkpisiaka ya n’aka onye nwe ya tupu ị tụkwasị ya obi.
- **Mepụta asambodo kagbuo igodo** mgbe ị na-emepụta igodo ahụ ma debe ya n’ebe na-anọghị n’ịntanetị, ka i nwee ike ịkwụsị iji igodo ahụ ma ọ bụrụ na ọ furu efu ma ọ bụ zuo ya.
- **Mee ka sọftụwia gị dị ọhụrụ.** Mmelite na-edozi njehie na nsogbu nchekwa.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Ebe PGP pụtara na Zcash

A na-ejikwa PGP bịanye aka na mwepụta sọftụwia ụfọdụ nke Zcash. [Ntuziaka maka nkwenye](/guides/verifying-zcash-releases) na-egosi otu esi enyocha signature GPG tupu ị mee ihe nbudata.
