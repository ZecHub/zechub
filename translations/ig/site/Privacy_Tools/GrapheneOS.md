<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS bụ sistemụ arụmọrụ (operating system) ekwentị mkpanaaka mepere emepe (open-source) nke na-abụghị nke òtù na-erite uru, nke lekwasịrị anya na Nzuzo (privacy) na nchekwa (security). Ọ na-arụ ngwa ekwentị kwa ụbọchị nke Android, mana ọ na-eme ka akụkụ ndị mwakpo na-achọkarị sie ike: ebe a na-ekewapụ ngwa (app sandbox), ihe nchebe megide iji oghere nchebe eme ihe n'ụzọ ọjọọ (exploit mitigations) na usoro ikike, n’emeghị ka ekwentị sie ike iji. Maka onye ọrụ Zcash, ọ bụ ezigbo ntọala maka ijide akụ ekwentị n’onwe gị: jikọta ya na e-akpa ego (wallet) nke e chebere echebe (shielded) nke a na-elekọta nke ọma, yana omume ọrụ dị mma.

> **Ngwaọrụ akwadoro.** GrapheneOS na-arụnyere naanị na ekwentị Google Pixel akwadoro. Motorola kwupụtara mmekorita ya na GrapheneOS Foundation na MWC 2026 ([Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), mana akpọbeghị aha ekwentị ọ bụla. Lelee [ibe nrụnye gọọmentị](https://grapheneos.org/install/web) maka ndepụta dị ugbu a tupu ịzụta ngwaọrụ.

## Ihe ị ga-enweta

- **Ebe siri ike e ji ekewapụ ngwa.** A na-ekewapụ ngwa n’ebe ibe ha nọ nke ọma karịa na Android nkịtị, nke na-egbochi ngwa e mebiri emebi ịnweta ọtụtụ ihe.
- **Ihe nchebe megide iji oghere nchebe eme ihe n'ụzọ ọjọọ.** Ime ka nchekwa ebe nchekwa sie ike na nchedo sitere n’aka compiler na-ebelata ụdị adịghị ike ndị a na-ahụkarị.
- **Mbuutụ a kwadoro.** Igodo nke ngwaike na-akwado na-eme ka ekwentị lelee na e mebeghị mgbanwe n’amaghị ama na sistemụ arụmọrụ.
- **Ikike e kewara nke ọma.** Ị na-achịkwa ihe ngwa ọ bụla nwere ike ịnweta, gụnyere ikike Network na Sensors maka ngwa nke ọ bụla, dashboard Nzuzo na-egosikwa ihe ngwa ji.
- **Nchedo ọdụ ụgbọ USB.** A na-amachibido ojiji ọdụ ụgbọ USB mgbe ekwentị kpọchiri akpọchi, nke na-eme ka mwakpo nyocha na nke e ji eriri eme, bụ́ ndị a na-ejikarị, ghara ime.
- **Nzobe ederede na ndabara.** A na-ezobe ebe nchekwa ngwaọrụ ozugbo i nwetara ya.
- **Mmelite nchekwa ngwa ngwa.** A na-ewepụta ndozi nchebe mgbe niile, ka ngwaọrụ gị wee nọrọ nso n’ihe nchebe kachasị ọhụrụ.
- **Ihe nchọgharị siri ike na ngwa ole na ole etinyere tupu oge eruo.** Ihe nchọgharị ndabara, Vanadium, bụ nke e wuru maka nchekwa na igbochi nsuso, a na-etinyekwa obere ngwanrọ n’ime sistemụ ka ebe mwakpo nwere ike isi bịa dịrị ntakịrị.

## Wụnye GrapheneOS

Jiri naanị ntuziaka nrụnye gọọmentị. E nwere ụzọ 2 akwadoro:

| Ụzọ | Nke kacha mma maka | Ntuziaka |
| --- | --- | --- |
| WebUSB installer | Ọtụtụ mmadụ; ọ na-arụ ọrụ n’ihe nchọgharị akwadoro | [Ntuziaka nrụnye site na web](https://grapheneos.org/install/web) |
| Ahịrị iwu | Ndị ọrụ teknụzụ chọrọ njikwa zuru oke | [Ntuziaka nrụnye CLI](https://grapheneos.org/install/cli) |

Ụzọ abụọ a chọrọ Pixel akwadoro, eriri USB (A ma ọ bụ C) na ohere nchekwa efu zuru ezu na kọmputa. Ndepụta sistemụ arụmọrụ na ihe nchọgharị akwadoro na-agbanwe na mwepụta nke ọ bụla, ya mere gụọ ihe achọrọ n’ibe gọọmentị ([web](https://grapheneos.org/install/web#prerequisites), [CLI](https://grapheneos.org/install/cli#prerequisites)) kama ịdabere n’ihe e dere ebe a. A naghị atụ aro ụzọ ahịrị iwu ma ọ bụrụ na ị maghị iji ya nke ọma.

## Omume ọma

**Ngwaọrụ ahụ**

- Na-emelite sistemụ arụmọrụ mgbe niile, ma tinye PIN ma ọ bụ paswọọdụ siri ike nke pụrụ iche.
- Jiri ihuenyo mkpọchi echekwara kama ịhapụ ekwentị ka ọ ghe oghe.
- Na-edobe nkwado ndabere oge niile ma ọ bụrụ na ekwentị efuo ma ọ bụ mebie.
- Emela root ekwentị ma ọ bụ kpọghee bootloader karịa ihe installer chọrọ; ime otú ahụ na-eme ka ihe nchebe ndị a dị n’elu ghara ịdị irè nke ọma.

**Ngwa na akaụntụ**

- Kenye ngwa ọ bụla naanị ikike ọ chọrọ, ma na-enyocha ha site n’oge ruo n’oge.
- Na-etinye ngwa sitere n’ebe ị nwere ike ịchọpụta na ha bụ eziokwu, ma wepụ ndị ị naghịzi eji ma ọ bụ tụkwasị obi.
- Gbanye nkwenye ihe abụọ na akaụntụ ịntanetị gị; [igodo nchekwa ngwaike](/privacy-tools/2fa-hardware-devices) bụ nhọrọ kacha sie ike.
- Na-enyocha ntọala ndabara ma dozie ha ka ha kwekọọ n’ihe ịchọrọ gbasara Nzuzo.

**Netwọk na ebe ị nọ**

- Kpachara anya mgbe ị na-eji Wi-Fi ọha, ma jiri VPN mgbe ọ dị gị mkpa.
- Machibido ngwa nke ọ bụla ịnweta ebe ị nọ.
- Were njikọ na faịlụ mgbakwunye ndị a na-atụghị anya ha dị ka ihe nwere ike ịbụ aghụghọ izu ohi ozi.

**Obodo ndị ọrụ**

- Ndị otu GrapheneOS na ọgbakọ ya bụ ebe kacha mma ị ga-enweta mmelite na ndụmọdụ gbasara nchekwa: [kpọtụrụ ndị otu ahụ](https://grapheneos.org/contact).

## Ibe ndị metụtara ya

- [Ngwa ozi echekwara](/privacy-tools/secure-messengers): nkwurịta okwu nzuzo n’ụdị ngwaọrụ e mere ka o sie ike
- [Nzobe ederede PGP](/privacy-tools/pgp-encryption): ozi-e e zoro ezo na exchange faịlụ
- [VPN na DVPN](/privacy-tools/vpn-and-dvpn): Nzuzo n’ogo netwọk n’ekwentị mkpanaaka
- [Ihe nchọgharị weebụ](/privacy-tools/web-browsers): ịhọrọ na ime ka ihe nchọgharị ekwentị mkpanaaka sie ike
