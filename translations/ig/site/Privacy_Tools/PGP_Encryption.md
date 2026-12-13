<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) bụ ngwungwu sọftụwia cryptographic nke na-enye nkwurịta okwu echekwara site n'ọwa nkwurịta okwu na-echekwaghị. PGP na-eji ngwakọta nke Nzobe ederede [encryption] na signature dijitalụ eme ka ọ bụrụ naanị onye e zubere izigara ozi nwere ike ịgụ ya, nakwa na onye zitere ya bụ onye o kwuru na ya bụ.

> **Mara ihe ndị ọ na-enweghị ike ime.** PGP na-echekwa ederede dị n'ozi na faịlụ ọ bụla agbakwunyere na ya. Ọ naghị ezobe onye na-edegara onye, ma ọ bụ ahịrị isiokwu; ọ naghịkwa enye nzuzo na-aga n'ihu: onye ọ bụla nwetara igodo nzuzo gị n'ọdịnihu nwere ike ịgụ ozi ochie echekwara na diski. Maka mkparịta ụka ozugbo, lee [Ndị ozi nzuzo](/privacy-tools/secure-messengers).

## ngwá ọrụ [Tools]

| Ngwá ọrụ | Sistemụ | Ihe ndị ọzọ |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Ngwa ntụaka mepere emepe na akwụghị ụgwọ. Na Windows ọ na-abịa na [Gpg4win](https://www.gpg4win.org/), na macOS ọ na-abịa na [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | E tinyela nkwado OpenPGP n'ime ya kemgbe ụdị 78, ya mere achọghị sọftụwia ọzọ. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Ihe mgbakwunye ihe nchọgharị mepere emepe na akwụghị ụgwọ nke na-etinye PGP na ozi-e webụ dịka Gmail. |

E depụtara nhọrọ ndị ọzọ na [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Mepụta igodo gị

PGP na-eji ụzọ igodo abụọ arụ ọrụ: **igodo ọha** ị na-ekekọrịta, na **igodo nzuzo** ị na-edobe na nzuzo.

<PointList>

<PointItem n="1" title="Open your PGP software">

Jiri otu n'ime ngwá ọrụ ndị dị n'elu.

</PointItem>

<PointItem n="2" title="Create a new key">

Pịa **Generate Key** ma tinye aha gị na adreesị ozi-e gị.

</PointItem>

<PointItem n="3" title="Choose the key type">

Nabata nhọrọ ndabara ọgbara ọhụrụ (Curve25519) ma ọ bụrụ na sọftụwia gị na-enye ya. Ọ bụrụ na ịhọrọ RSA, jiri opekata mpe bits 3072; 4096 bụ nke a na-ejikarị. Igodo dị ogologo na-adị ike karịa, ma ọ bụ naanị ruo n'ókè ahụ.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

Pịa **Generate**. Okwuntughe ogologo ị họpụtara na-echekwa igodo nzuzo gị dị na diski, ya mere mee ka ọ dị ogologo ma bụrụ nke pụrụ iche.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Jiri PGP maka ozi-e

Iji degara mmadụ ozi, ị ga-achọ **igodo ọha** ya. Ngwá ọrụ PGP gị na-eji ya echekwa ozi ahụ, ihe si na ya apụta agaghịkwa aghọta onye ọ bụla na-enweghị **igodo nzuzo** onye e zubere izigara ya. Onye natara ozi ahụ na-eji igodo nzuzo nke ya wepụta ya.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Chekwaa ozi-e

1. Mepee sọftụwia PGP gị na ozi-e ịchọrọ ichekwa.
2. Họrọ igodo ọha onye e zubere izigara ozi ahụ.
3. Pịa **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Wepụ nchedo na ozi-e

1. Mepee sọftụwia PGP gị na ozi-e e chekwara.
2. Pịa **Decrypt**.
3. Tinye okwuntughe ogologo gị. Igodo nzuzo gị na-anọgide n'ime ebe ị na-echekwa igodo; ị naghị etinye ya ebe ọ bụla.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Omume kacha mma

- **Debe igodo nzuzo gị n'ebe nchekwa.** Ọ bụ akụkụ kacha mkpa n'ime ụzọ igodo abụọ ahụ. Onye ọ bụla nwetara ya nwere ike ịgụ ozi niile e ji igodo ọha gị chekwaa.
- **Jiri okwuntughe ogologo siri ike chebe ya.** Okwuntughe ogologo ahụ na-egbochi onye depụtaghachiri faịlụ igodo gị iji ya.
- **Kekọrịta ndị ị tụkwasịrị obi igodo ọha gị**, ozugbo ma ọ bụ site na sava igodo PGP, ma tupu i jiri ya, jiri ọwa nkwurịta okwu ọzọ nyochaa akara mkpisiaka ya na onye nwe ya.
- **Mepụta asambodo kagbuo igodo** mgbe ị na-emepụta igodo ahụ ma chekwaa ya na-anọghị na ịntanetị, ka i nwee ike ịkwụsị iji igodo ahụ ma ọ bụrụ na ọ furu efu ma ọ bụ zuru.
- **Na-emelite sọftụwia gị mgbe niile.** Mmelite na-edozi mmejọ na nsogbu nchekwa.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Ebe PGP pụtara na Zcash

A na-ejikwa PGP bịanye aka na mwepụta sọftụwia ụfọdụ Zcash. [Ntuziaka maka nyochaa](/guides/verifying-zcash-releases) na-egosi otu esi enyocha signature GPG tupu i mee ka ihe ebudatara rụọ ọrụ.
