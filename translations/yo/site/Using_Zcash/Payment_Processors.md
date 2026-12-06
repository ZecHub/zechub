<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Payment Àwọn Olùṣàkóso Ìsanwó

Àwọn ọ̀nà láti gba ZEC gẹ́gẹ́ bí oníṣòwò, tí a fi wé ara wọn ní ẹ̀gbẹ́gbẹ́. A ṣàyẹ̀wò gbogbo àkọsílẹ̀ lòdì sí ojúlé àti API ti olùpèsè fúnra rẹ̀ ní **29 Oṣù Keje 2026**, àyàfi Zcash Payment Service, tí a fi kún un ní **1 Oṣù kọkànlá 2026**.

Àtìlẹ́yìn fún àwọn ohun-ìní Àṣírí máa ń yí padà léraléra, nítorí náà ọjọ́ ìjẹ́rìí tirẹ̀ wà lórí ìlà kọ̀ọ̀kan. Tí o bá ń ka èyí lẹ́yìn ọ̀pọ̀lọpọ̀ oṣù, ṣàyẹ̀wò ojúlé olùpèsè kí o tó so ó mọ́ ètò rẹ.

<div class="processor-table">

| Olùṣàkóso Ìsanwó | Ìtọ́jú Owó | ZEC Tí a dáàbò bò | Ṣíṣe àgbàlejò fúnra rẹ | Owó Nẹ́tíwọ́ọ̀kì oníṣòwò | Àwọn agbègbè / KYC | Tí a jẹ́rìí |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Kì í ṣe ti olùtọ́jú | Bẹ́ẹ̀ ni, Orchard nípasẹ̀ Àwọn Àdírẹ́sì Àpapọ̀ | Bẹ́ẹ̀ ni, orísun ṣíṣí | 1% fún ìsanwó kọ̀ọ̀kan, ọ̀fẹ́ bí o bá gbàlejò fúnra rẹ | Kò sí KYC, a kò sọ agbègbè | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Kì í ṣe ti olùtọ́jú, viewing key nìkan | Bẹ́ẹ̀ ni, Tí a dáàbò bò nìkan (Sapling, Orchard, UA) | Bẹ́ẹ̀ ni, orísun ṣíṣí | Kò sí, owó Nẹ́tíwọ́ọ̀kì nìkan ni o san | Àgbáyé, kò sí KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Kì í ṣe ti olùtọ́jú, incoming viewing key nìkan | Bẹ́ẹ̀ ni, Tí a dáàbò bò nìkan (Sapling àti Orchard) | Bẹ́ẹ̀ ni, fún ẹni tó gbàlejò fúnra rẹ nìkan, orísun ṣíṣí | Kò sí, owó Nẹ́tíwọ́ọ̀kì nìkan ni o san | Kò sí àkáǹtì, kò sí KYC | 2026-11-01 |
| [ZGo](https://zgo.cash/) | Kì í ṣe ti olùtọ́jú | Bẹ́ẹ̀ ni, Sapling àti Orchard | Rárá, iṣẹ́ tí a gbàlejò | Ìgbà iṣẹ́ tí a ti san tẹ́lẹ̀, a kò tẹ iye owó jáde | A kò sọ KYC, a kò sọ agbègbè | 2026-07-29 |
| [Flexa](https://flexa.co/) | Oníbàárà ló ń tọ́jú owó rẹ̀, oníṣòwò gba owó fiat | Oníbàárà ná owó láti inú adágún Tí a dáàbò bò; a kò ṣe àkọsílẹ̀ nípa apá tó ń gba a | Rárá | 1% fún ìsanwó kọ̀ọ̀kan | US àti àwọn orílẹ̀-èdè 37 SEPA, ZEC ní EU kò tíì jẹ́rìí | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Kì í ṣe ti olùtọ́jú ní ìbẹ̀rẹ̀ | Rárá, Àdírẹ́sì Gbangba nìkan | Rárá | 0.5%, tàbí 1% pẹ̀lú ìyípadà owó | Àgbáyé àyàfi níbi tí òfin ti fòfin de, kò sí KYC láti bẹ̀rẹ̀ | 2026-07-29 |
| [Plisio — ìsanwó dá dúró](https://plisio.net/) | Ti olùtọ́jú, bí ó tilẹ̀ jẹ́ pé ìpolówó wọn sọ ohun mìíràn | A kò ṣe àkọsílẹ̀ | Rárá | 0.5% API, 1.5% àmì funfun | Kò sí KYC láti gba | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Ti olùtọ́jú, kì í ṣe lórí chain | Rárá, a kọ àwọn ìdókòwò tí a dáàbò bò | Rárá | Gbigbe láàárín àwọn Àpò Owó ọ̀fẹ́, àwọn ìsanwó jáde 0.8% | A dí agbègbè kan, ZEC kò sí mọ́ ní FR, ES, IT, PL | 2026-07-29 |

</div>

### Ìtumọ̀ àwọn ọwọ̀n

**Ìtọ́jú Owó** túmọ̀ sí bóyá olùṣàkóso ìsanwó náà ń di ZEC rẹ mú. Kì í ṣe ti olùtọ́jú túmọ̀ sí pé ó lọ sí Àpò Owó tí ìwọ ń ṣàkóso.

**ZEC Tí a dáàbò bò** túmọ̀ sí bóyá o lè gba ìsanwó sínú Púùlù Tí a dáàbò bò. Gbangba nìkan túmọ̀ sí pé iye àti àwọn Àdírẹ́sì wà ní gbangba lórí blockchain.

**Ṣíṣe àgbàlejò fúnra rẹ** túmọ̀ sí bóyá o lè ṣiṣẹ́ sọ́fítíwè náà fúnra rẹ, láìsí ilé-iṣẹ́ kankan láàárín.

**Owó Nẹ́tíwọ́ọ̀kì oníṣòwò** kò ní owó Nẹ́tíwọ́ọ̀kì Zcash nínú rẹ̀, nítorí ẹnì kan máa ń san án ní gbogbo ìgbà.

Níbi tí olùpèsè kò ti tẹ ohun kan jáde, àkọsílẹ̀ náà sọ pé …a kò sọ… tàbí …a kò ṣe àkọsílẹ̀… dípò kí a máa sọ àsọtẹ́lẹ̀. Èyí kò túmọ̀ sí …kò sí….

### Èwo ni kí o yàn

Fún Àṣírí àti ìṣàkóso tó pọ̀ jù, lo **BTCPay Server**, **CipherPay** tí o gbàlejò fúnra rẹ, tàbí **Zcash Payment Service** bí o bá lè fi kóòdù díẹ̀ kún ojúlé rẹ. Gbogbo wọn mẹ́tẹ̀ẹ̀ta jẹ́ Tí a dáàbò bò, orísun wọn ṣíṣí, wọn kò sì di owó kankan mú fún ọ.

Fún gbígba ìsanwó ní ṣọ́ọ̀bù dípò lórí ayélujára, lo **Flexa**.

Fún ọ̀nà ìsanwó tí a gbàlejò tí àwọn ìsanwó Gbangba bá ṣeé gbà, lo **NOWPayments**. **Plisio** ti dá ìsanwó dúró (wo ìfitónilétí ọjọ́ tí a fi sí àkọsílẹ̀ rẹ̀ ní ìsàlẹ̀), nítorí náà má ṣe yàn án lọ́wọ́lọ́wọ́.

Ohun kan láti tún sọ ni pé: olùṣàkóso ìsanwó tí ó jẹ́ Gbangba nìkan máa ń tẹ iye ìsanwó àti Àdírẹ́sì kọ̀ọ̀kan jáde lórí blockchain. Pẹ̀lú olùṣàkóso ìsanwó kankan tí a gbàlejò tí kì í ṣe ti olùtọ́jú, o fún wọn ní viewing key rẹ, nítorí náà ilé-iṣẹ́ náà lè rí àwọn ìsanwó rẹ bó tilẹ̀ jẹ́ pé kò lè ná wọn. Gbigbalejò fúnra rẹ nìkan ni ọ̀nà láti yẹra fún èyí.

<div class="processor-note">

**Ìkìlọ̀ iṣẹ́ ZGo, 29 Oṣù Keje 2026.** Backend ZGo ní api.zgo.cash dá HTTP 503 padà lórí gbogbo endpoint nígbà tí a ń ṣàyẹ̀wò ojúewé yìí. A kò kọ iṣẹ́ náà sílẹ̀, olùtọ́jú rẹ̀ sì ń ṣiṣẹ́ nínú àwùjọ ní oṣù yìí, ṣùgbọ́n jẹ́rìí pé iṣẹ́ náà ń ṣiṣẹ́ kí o tó gbẹ́kẹ̀ lé e.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="Àmì CipherPay" class="processor-logo" />
- **Irú Àtìlẹ́yìn**: Tí a dáàbò bò (Orchard, nípasẹ̀ Àwọn Àdírẹ́sì Àpapọ̀)
- **Àpèjúwe**: Gba Zcash láàárín ìṣẹ́jú díẹ̀, Kì í ṣe ti olùtọ́jú, Kò gba dátà oníbàárà, Kò sí alárinà.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="Àmì CipherPay" width="200" hidden />

O fún CipherPay ní kọ́kọ́rọ́ wíwo nìkan, nítorí náà àwọn ìsanwó lọ tààrà sí Àpò Owó tirẹ, kò sì di owó mú rí. Ó máa ń lo Àdírẹ́sì tuntun fún invoice kọ̀ọ̀kan.

Orchard nìkan. Kò sí Sapling tàbí àtìlẹ́yìn Gbangba, bí ó tilẹ̀ jẹ́ pé README ibi ìpamọ́ kóòdù mẹ́nuba Sapling.

Ó jẹ́ 1% fún ìsanwó kọ̀ọ̀kan, kò sì náni rárá bí o bá ṣiṣẹ́ ẹ fúnra rẹ. Gbogbo rẹ̀ jẹ́ orísun ṣíṣí, gẹ́gẹ́ bí fáìlì alakomeji Rust pẹ̀lú SQLite tàbí gẹ́gẹ́ bí àwòrán Docker. Kò sí KYC, àwọn olùra kò sì nílò àkáǹtì.

Àwọn ìsopọ̀ rẹ̀ bo Shopify, WooCommerce, REST API, ibi ìsanwó tí a gbàlejò, àwọn ìjápọ̀ ìsanwó àti QR fún ìsanwó ojúkojú.

Àwọn ohun méjì láti ronú lé lórí. Ó bẹ̀rẹ̀ ní Oṣù Kejì 2026, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. Ní ipele tí a gbàlejò, olùṣiṣẹ́ ni ó di viewing key rẹ mú, nítorí náà ó lè rí àwọn ìsanwó rẹ. Gbigbalejò fúnra rẹ yọ èyí kúrò. Àwọn ìsanwó Tí a dáàbò bò tún máa ń parí tán, nítorí náà fún ìsanpadà, oníbàárà gbọ́dọ̀ fún ọ ní Àdírẹ́sì kan.

**Ọjọ́ tí a jẹ́rìí kẹ́yìn:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="Àmì BTCPay Server" class="processor-logo" />
- **Irú Àtìlẹ́yìn**: Tí a dáàbò bò nìkan (Sapling, Orchard, Àdírẹ́sì Àpapọ̀)
- **Àpèjúwe**: BTCPay Server jẹ́ olùṣàkóso ìsanwó owó oní-nọ́ńbà tí orísun rẹ̀ ṣíṣí, tí a gbàlejò fúnra ẹni.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="Àmì BTCPay Server" width="200" hidden />

Èyí ni àṣàyàn tó lágbára jù lọ ní ti ìtọ́jú owó. Backend Àpò Owó rẹ̀ kàn ń wò nìkan, kò sì di seed tàbí kọ́kọ́rọ́ àṣírí mú, nítorí náà bó tilẹ̀ jẹ́ pé ẹnì kan wọ server náà láìgbọ́dọ̀, kò lè ná owó rẹ.

Tí a dáàbò bò nìkan, ó bo Sapling, Orchard àti Àwọn Àdírẹ́sì Àpapọ̀. Kò sí àṣàyàn Gbangba, nítorí náà má ṣe gbèrò lórí rẹ̀.

Láti fi í sórí ẹ̀rọ, o nílò fork btcpay-zcash Docker lórí ẹ̀ka feat/zec, pẹ̀lú viewing key tí a kó jáde láti inú Àpò Owó bíi Zkool tàbí Zingo. Ní àkọ́kọ́, ó bá lightwalletd tó jìnnà sọ̀rọ̀, tàbí o lè ṣiṣẹ́ Zebra àti lightwalletd fúnra rẹ.

Ààlà kan láti mọ̀ nípa rẹ̀: plugin náà ń lo Àpò Owó Zcash kan ṣoṣo fún gbogbo ṣọ́ọ̀bù tó wà lórí àpẹẹrẹ kan, nítorí náà má ṣe ṣiṣẹ́ ẹ lórí server tí a pín. Wọ́n ń ṣiṣẹ́ lórí Àpò Owó fún ṣọ́ọ̀bù kọ̀ọ̀kan.

Sọfítíwè náà fúnra rẹ̀ kò ní owó. O san owó Nẹ́tíwọ́ọ̀kì Zcash àti iye owó àgbàlejò rẹ.

**Ọjọ́ tí a jẹ́rìí kẹ́yìn:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Irú Àtìlẹ́yìn**: Tí a dáàbò bò nìkan (Sapling àti Orchard)
- **Àpèjúwe**: Olùṣàkóso ìsanwó Zcash payment ọ̀fẹ́ tí a gbàlejò fúnra ẹni fún àwọn oníṣòwò lórí ayélujára, tí a ń ṣiṣẹ́ gẹ́gẹ́ bí àpótí Docker tàbí tí a fi sínú crate Rust.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Olùṣàkóso ìsanwó ọ̀fẹ́, orísun ṣíṣí (MIT) tí Andrew Arnott ṣe, ẹni tó ti ń lò ó fún ìsanwó gidi nínú app tirẹ̀.

Ó máa ń di incoming viewing key (UIVK) nìkan mú. Ó lè rí ìsanwó tó dé ṣùgbọ́n kò lè ná wọn, nítorí náà bó tilẹ̀ jẹ́ pé ẹnì kan wọ server náà láìgbọ́dọ̀, kò lè gbé owó rẹ. Kọ́kọ́rọ́ náà dúró lórí server tirẹ, nítorí náà kò sí ilé-iṣẹ́ tó rí àwọn ìsanwó rẹ pẹ̀lú.

Ìsanwó kọ̀ọ̀kan máa ń ní Àdírẹ́sì àpapọ̀ tuntun pẹ̀lú àwọn olùgbà Sapling àti Orchard, kò sì ní ti Gbangba. Àwọn ìsanwó lọ tààrà sí Àpò Owó tirẹ.

Kò sí owó, kò sí àkáǹtì, kò sì sí ìwọ̀n lílo. O san owó Nẹ́tíwọ́ọ̀kì Zcash àti iye owó àgbàlejò rẹ.

A gbàlejò fúnra ẹni nìkan: àpótí Docker kan, tàbí crate Rust kan nínú app tí o ti ń ṣiṣẹ́. Ó ka chain láti inú server lightwalletd tí o bá yàn, nítorí náà o kò nílò Nódù Kíkún.

Ṣíṣe é tán nílò kóòdù, kì í ṣe plugin. Ojúlé rẹ béèrè lọ́wọ́ iṣẹ́ náà fún Àdírẹ́sì ìsanwó àti kóòdù QR nígbà ìsanwó, iṣẹ́ náà sì sọ fún ojúlé rẹ nígbà tí owó bá dé nípasẹ̀ àwọn webhook tí a fọwọ́ sí. Oníbàárà npm wà fún àwọn backend JavaScript àti TypeScript, àti [ọjà àpẹẹrẹ](https://github.com/nerdcash/zcash-payment-demo-store) orísun ṣíṣí láti fi ṣe àwòkọ́. Kò sí plugin Shopify tàbí WooCommerce, nítorí náà o nílò ìṣàkóso kóòdù ojúlé rẹ, tàbí Olùdàgbàsókè Sọ́fítíwè tó ní í.

Àwọn ohun láti ronú lé lórí. Ó ṣẹ̀ṣẹ̀ bẹ̀rẹ̀: ibi ìkópamọ́ náà bẹ̀rẹ̀ ní Oṣù Kẹfà 2026, oníbàárà npm wà ní ẹ̀yà 0.1, kò tíì sí àwọn ìtújáde tí a fi àmì sí, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. API rẹ̀ kò ní ìwọlé tirẹ̀, nítorí náà fi í sí nẹ́tíwọ́ọ̀kì àdáni, má sì ṣí i sí ayélujára láéláé. Bákan náà, gẹ́gẹ́ bí ìsanwó Tí a dáàbò bò èyíkéyìí, fún ìsanpadà, oníbàárà gbọ́dọ̀ fún ọ ní Àdírẹ́sì kan.

**Ọjọ́ tí a jẹ́rìí kẹ́yìn:** 2026-11-01

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="Àmì ZGo" class="processor-logo" />
- **Irú Àtìlẹ́yìn**: Tí a dáàbò bò (Sapling àti Orchard)
- **Àpèjúwe**: ZGo jẹ́ pèpéle ìsanwó ẹlẹ́rọ́nì tó ń gbé owó láti ọ̀dọ̀ oníbàárà rẹ tààrà sí ọ, láìsí ẹni kẹta kankan.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="Àmì ZGo" width="200" hidden />

Ibi ìsanwó tí o ń ṣiṣẹ́ nínú ẹ̀rọ aṣàwákiri, nítorí náà kọ̀ǹpútà alágbèéká, tábìlẹ́ẹ̀tì tàbí fóònù lè di ibi ìsanwó. Plugin WooCommerce àti REST API tún wà. Vergara Technologies ló ṣe é, owó ìtìlẹ́yìn Zcash Community Grants sì ni ó fi ṣètìlẹ́yìn fún un, títí kan ìyípadà láti zcashd sí Zebra.

Owó lọ láti ọ̀dọ̀ oníbàárà tààrà sí Àpò Owó rẹ, kò sí ẹni tó wà láàárín.

Tí a dáàbò bò, ó bo Sapling àti Orchard nípasẹ̀ Àwọn Àdírẹ́sì Àpapọ̀, ó sì ń tẹ̀lé ZIP 321. Kò sí orísun tó wà lọ́wọ́lọ́wọ́ tó sọ pé ó ń bójú tó Àdírẹ́sì Gbangba, nítorí náà ojúewé yìí kò sọ bẹ́ẹ̀ mọ́.

O kò lè gbàlejò rẹ̀ fúnra rẹ gan-an. ZGo ló ń ṣàkóso ètò ìṣiṣẹ́ Zcash fún ọ, kò sì tẹ ìtọ́sọ́nà fífi sori ẹrọ jáde. Orísun náà wà ní gbangba lórí server Git ti olùtọ́jú fúnra rẹ, bí ó tilẹ̀ jẹ́ pé ẹ̀dà GitLab tí àwọn ènìyàn sábà máa ń rí jẹ́ ẹ̀dà 2022 tí kò tíì ṣe àtúnṣe.

Kò tún jẹ́ ọ̀fẹ́. ZGo ń ta àwọn ìgbà iṣẹ́ tí a ti san tẹ́lẹ̀, ó sì nílò ìgbà iṣẹ́ Pro fún WooCommerce, ṣùgbọ́n ojúewé iye owó kò ṣeé dé bá lọ́wọ́lọ́wọ́, nítorí náà a kò tọ́ka sí iye kankan níbí.

**Ọjọ́ tí a jẹ́rìí kẹ́yìn:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Àmì Flexa" class="processor-logo" />
- **Irú Àtìlẹ́yìn**: Oníbàárà ná owó láti inú àdírẹ́sì tí a dáàbò bò; a kò ṣe àkọsílẹ̀ nípa apá tó ń gba a
- **Àpèjúwe**: Flexa jẹ́ nẹ́tíwọ́ọ̀kì ìsanwó tó jẹ́ kí àwọn oníbàárà ná àwọn ohun-ìní oní-nọ́ńbà, títí kan Zcash, ní àwọn ilé ìtajà pẹ̀lú Àpò Owó tí wọ́n ń tọ́jú fúnra wọn.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Àmì Flexa" width="200" hidden />

Flexa kì í ṣe ọ̀nà ìsanwó ní ojúlé, nítorí náà kì í ṣe swap fún àwọn yòókù níbí. Oníbàárà ṣí Àpò Owó tó ní Flexa bíi Zodl, ó fi kóòdù ìgbà kan ṣoṣo hàn, ṣọ́ọ̀bù náà sì ṣàyẹ̀wò rẹ̀. Kò sí invoice ZEC tàbí plugin ìṣòwò lórí ayélujára.

Oníbàárà ń tọ́jú owó tirẹ̀ títí di àkókò tí ó bá san. Ìwọ gẹ́gẹ́ bí oníṣòwò kò gba ZEC rí. Flexa ló ń sanwó fún ọ ní owó orílẹ̀-èdè tí o yàn, nítorí náà àwọn wọ́n ló ń bójú tó apá kírípítò náà.

Ìkéde ti Flexa fúnra rẹ̀ ṣàpèjúwe ìsopọ̀ Zcash gẹ́gẹ́ bí sísan pẹ̀lú ZEC tí a dáàbò bò. A kò tẹ irú Àdírẹ́sì tí Flexa ń gba owó sí jáde níbikíbi.

Owó náà jẹ́ 1% fún ìsanwó kọ̀ọ̀kan, ìyípadà owó àti ìtọ́jú owó sì wà nínú rẹ̀ láìsí owó àfikún.

Ó ń ṣiṣẹ́ ní United States àti, láti Oṣù Keje 2026, ní àwọn orílẹ̀-èdè àti agbègbè 37 SEPA. A kò sọ bóyá a lè ná ZEC ní pàtó ní Europe.

**Ọjọ́ tí a jẹ́rìí kẹ́yìn:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="Àmì NOWPayments" class="processor-logo processor-logo-wide" />
- **Irú Àtìlẹ́yìn**: Gbangba nìkan
- **Àpèjúwe**: NOWPayments jẹ́ ọ̀nà ìsanwó kírípítò tó jẹ́ kí àwọn oníṣòwò gba Zcash payments àti ẹ̀bùn lọ́nà rọrùn.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="Àmì NOWPayments" width="200" hidden />

Kò ṣe àtìlẹ́yìn fún Tí a dáàbò bò. Ìwé ìtọ́sọ́nà wọn sọ pé kí o ṣètò Àdírẹ́sì Gbangba fún Zcash, ZEC sì ni owó oní-nọ́ńbà kan ṣoṣo tí wọ́n yà sọ́tọ̀ báyìí. Gbogbo ìsanwó tí o bá gbà wà ní gbangba lórí blockchain.

Kì í ṣe ti olùtọ́jú ní ìbẹ̀rẹ̀. FAQ wọn sọ pé wọn kì í tọ́jú owó, wọn kì í sì í di àwọn kọ́kọ́rọ́ àdáni mú rí. Ìwọ̀ntúnwọ̀nsì ìtọ́jú owó àṣàyàn wà, nítorí náà ṣàyẹ̀wò ètò àkáǹtì rẹ bí o bá fẹ́ rí i dájú.

Owó jẹ́ 0.5% fún ìsanwó tààrà, tàbí 1% fún ìsanwó owó-oríṣiríṣi, iye tí a dì mọ́, tàbí ìsanwó tí …olùlò san owó… pẹ̀lú owó Nẹ́tíwọ́ọ̀kì lórí rẹ̀.

Ó wà káàkiri àgbáyé àyàfi níbi tí òfin ti fòfin de. O kò nílò KYC láti bẹ̀rẹ̀ sí í gba kírípítò; KYC wà fún yíyọ owó fiat nìkan.

**Ọjọ́ tí a jẹ́rìí kẹ́yìn:** 2026-07-29

---

## [Plisio](https://plisio.net/) <img src="/content-images/plisio-wordmark.png" alt="Àmì Plisio" class="processor-logo processor-logo-wide" />

> **Ìsanwó dá dúró — a ṣàyẹ̀wò ní 12 Oṣù kọkànlá 2026.** Ojúewé Plisio[ojúewé àkọ́kọ́](https://plisio.net/) sọ pé ìsanwó tí ń wọlé àti jáde dá dúró fún ìgbà díẹ̀ nígbà tí iṣẹ́ àtúnṣe ń lọ lọ́wọ́. Bá olùpèsè sọ̀rọ̀ kí o tó fi owó ránṣẹ́. Ojúewé rẹ̀ tó kan Zcash pàtó ń dá 404 padà lọ́wọ́lọ́wọ́; èyí kò fi hàn pé a ti yọ ZEC kúrò. A ṣe àtúnyẹ̀wò àwọn àlàyé nípa owó, ìtọ́jú owó àti àtìlẹ́yìn Àdírẹ́sì ní 29 Oṣù Keje 2026, a kò sì tún jẹ́rìí wọn.

- **Irú Àtìlẹ́yìn**: Gbangba (a kò ṣe àkọsílẹ̀)
- **Àpèjúwe**: Plisio jẹ́ ọ̀nà ìsanwó owó oní-nọ́ńbà tó ti ṣe àtòjọ àtìlẹ́yìn Zcash. Ṣíṣe ìsanwó dá dúró lọ́wọ́lọ́wọ́; wo ìfitónilétí ọjọ́ tí a fi sí òkè.
- **URL**: [Plisio](https://plisio.net/)
<img src="/content-images/plisio-wordmark.png" alt="Àmì Plisio" width="200" hidden />

Ka a sí ti olùtọ́jú. Ìpolówó Plisio pè é ní kì í ṣe ti olùtọ́jú, ṣùgbọ́n àwọn ojúewé ìrànlọ́wọ́ tirẹ̀ ṣàpèjúwe ìwọ̀ntúnwọ̀nsì tí a tọ́jú lórí pèpéle náà, ìtọ́jú tútù àti ìlànà yíyọ owó. A kò lè jẹ́rìí sí ẹ̀sùn pé kì í ṣe ti olùtọ́jú.

Plisio kò sọ irú Àdírẹ́sì Zcash tí ó ń lò rí, nítorí náà rò pé ó jẹ́ Gbangba títí ẹnì kan yóò fi jẹ́rìí sí ohun mìíràn.

Àpò Owó náà jẹ́ ọ̀fẹ́, ọ̀nà ìsanwó àti API sì jẹ́ 0.5%, White Label sì jẹ́ 1.5%. White Label túmọ̀ sí àtúnṣe àmì iṣẹ́ tí wọ́n gbàlejò, kì í ṣe gbigbalejò fúnra rẹ.

O kò nílò KYC láti gba ìsanwó, a kò sì tẹ àkójọ àwọn orílẹ̀-èdè tí a dí jáde.

**Ọjọ́ tí a jẹ́rìí kẹ́yìn:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Àmì Binance Pay" class="processor-logo" />
- **Irú Àtìlẹ́yìn**: Gbangba nìkan, a kọ àwọn ìdókòwò Tí a dáàbò bò
- **Àpèjúwe**: Binance Pay jẹ́ pèpéle ìsanwó owó oní-nọ́ńbà tó ń ṣe àtìlẹ́yìn fún Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Àmì Binance Pay" width="200" hidden />

Binance kọ ZEC tí a fi ránṣẹ́ láti inú Àdírẹ́sì Tí a dáàbò bò. Ìkọ̀ yẹn ni ìdí tí a fi dá Àdírẹ́sì TEX sílẹ̀.

Gbogbo rẹ̀ jẹ́ ti olùtọ́jú. Àwọn ìsanwó ń lọ láìsí chain láàárín àwọn Àpò Owó Binance Pay, o sì nílò àkáǹtì Binance tí a ti jẹ́rìí.

Gbigbe láàárín Àpò Owó sí Àpò Owó jẹ́ ọ̀fẹ́, àwọn ìsanwó jáde oníṣòwò jẹ́ 0.8% pẹ̀lú ààlà 5 USD, àwọn oníṣòwò Mini Program sì san 1%.

Ṣàyẹ̀wò bóyá ó wà ní agbègbè rẹ kí o tó gbẹ́kẹ̀ lé e. A kò pèsè Binance Pay ní àwọn orílẹ̀-èdè àti ilé-iṣẹ́ kan, a ti yọ ZEC kúrò fún àwọn olùlò ní France, Spain, Italy àti Poland láti 2023, iṣẹ́ ní EEA sì ti bàjẹ́ lábẹ́ MiCA.

**Ọjọ́ tí a jẹ́rìí kẹ́yìn:** 2026-07-29

---

### Kò gba ZEC mọ́

A ti ṣe àtòjọ àwọn méjèèjì yìí níbí tẹ́lẹ̀. A ṣàyẹ̀wò àkójọ owó ìsinsìnyí ti olùpèsè kọ̀ọ̀kan ní 29 Oṣù Keje 2026, Zcash kò sì sí nínú àwọn méjèèjì mọ́.

**CoinPayments** kò ṣe àtòjọ ZEC nínú àkójọ owó v2 rẹ̀, àkójọ àtijọ́ rẹ̀, tàbí API owó ìsinsìnyí rẹ̀, àpilẹ̀kọ Zcash rẹ̀ sì ń darí sí ojúewé àkọ́kọ́ báyìí.

**CoinGate** kò ṣe àtòjọ ZEC lórí ojúewé àwọn owó tí ó ṣe àtìlẹ́yìn fún tàbí nínú API gbangba rẹ̀. A kò kéde pé a yọ ọ́ kúrò, nítorí náà a kò mọ ìdí àti ọjọ́ náà.

Bí èyíkéyìí bá tún mú Zcash padà, fi í kún un lẹ́ẹ̀kan sí i pẹ̀lú ọjọ́ ìjẹ́rìí tuntun.

### Bí a ṣe lè pa ojúewé yìí mọ́ ní pípé

Àtìlẹ́yìn fún owó Àṣírí máa ń yí padà, nítorí náà bí àyẹ̀wò rẹ̀ tó ṣẹ̀ṣẹ̀ jù ni ojúewé yìí ṣe pé tó. Nígbà tí o bá ń ṣe àtúnyẹ̀wò rẹ̀:

1. Ṣàyẹ̀wò àkójọ owó tàbí API ti olùpèsè fúnra rẹ̀. Àkójọ ẹnikẹta kò tíì pé fún àwọn olùṣàkóso ìsanwó méjèèjì tí a yọ kúrò lókè yìí.
2. Ṣàyẹ̀wò irú Àdírẹ́sì Zcash tí a ń ṣe àtìlẹ́yìn fún. …Ó ṣe àtìlẹ́yìn fún Zcash… sábà máa ń túmọ̀ sí Àdírẹ́sì Gbangba nìkan.
3. Ṣàtúnṣe ọjọ́ tí a jẹ́rìí sí nínú tábìlì àti apá olùpèsè náà.
