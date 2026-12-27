<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Payment Àwọn Olùṣiṣẹ́ Ìsanwó

Àwọn ọ̀nà láti gba ZEC gẹ́gẹ́ bí oníṣòwò, tí a fi wé ara wọn ní ẹ̀gbẹ́gbẹ́. A ṣàyẹ̀wò gbogbo àkọsílẹ̀ nípasẹ̀ ojúlé àti API olùpèsè fúnra rẹ̀ ní **29 July 2026**, àfi Zcash Payment Service, tí a fi kún un ní **1 November 2026**, àti PetraPay, tí a fi kún un ní **9 December 2026**.

Ìtìlẹ́yìn fún àwọn ohun ìní Àṣírí máa ń yípadà lọ́pọ̀ ìgbà, nítorí náà ọjọ́ ìmúdájú tirẹ̀ wà lórí ìlà kọ̀ọ̀kan. Tí o bá ń ka èyí ní oṣù mélòó kan lẹ́yìn náà, ṣàyẹ̀wò ojúlé olùpèsè kí o tó ṣepọ̀ mọ́ ọn.

<div class="processor-table">

| Olùṣiṣẹ́ Ìsanwó | Ìtọ́jú | Tí a dáàbò bò ZEC | Ṣiṣẹ́ lórí olupin tirẹ | Owó oníṣòwò | Àwọn agbègbè / KYC | A fìdí rẹ̀ múlẹ̀ |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Kì í ṣe ti olùtọ́jú | Bẹ́ẹ̀ni, Orchard nípasẹ̀ Unified Addresses | Bẹ́ẹ̀ni, orísun rẹ̀ ṣí sílẹ̀ | 1% fún ìsanwó kọ̀ọ̀kan, ọ̀fẹ́ tí o bá gbàlejò rẹ̀ fúnra rẹ | Kò sí KYC, a kò sọ agbègbè | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Kì í ṣe ti olùtọ́jú, viewing key nìkan | Bẹ́ẹ̀ni, ohun tí a dáàbò bò nìkan (Sapling, Orchard, UA) | Bẹ́ẹ̀ni, orísun rẹ̀ ṣí sílẹ̀ | Kò sí, ìwọ nìkan ni o san Owó Nẹ́tíwọ́ọ̀kì | Kárí ayé, kò sí KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Kì í ṣe ti olùtọ́jú, incoming viewing key nìkan | Bẹ́ẹ̀ni, ohun tí a dáàbò bò nìkan (Sapling àti Orchard) | Bẹ́ẹ̀ni, gbígbàlejò fúnra rẹ̀ nìkan, orísun rẹ̀ ṣí sílẹ̀ | Kò sí, ìwọ nìkan ni o san Owó Nẹ́tíwọ́ọ̀kì | Kò sí àkọọ́lẹ̀, kò sí KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Kì í ṣe ti olùtọ́jú | Bẹ́ẹ̀ni, Orchard nìkan, Àdírẹ́sì tuntun fún ìsanwó kọ̀ọ̀kan | Bẹ́ẹ̀ni, orísun rẹ̀ ṣí sílẹ̀ (MIT) | Kò sí owó oníṣòwò, iye tí oníbàárà rí ní àfojúsùn rẹ̀ ní owó swap | Kò sí àkọọ́lẹ̀, kò sí KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Kì í ṣe ti olùtọ́jú | Bẹ́ẹ̀ni, Sapling àti Orchard | Rárá, iṣẹ́ tí a gbàlejò | Ìgbà iṣẹ́ tí a ti sanwó tẹ́lẹ̀, a kò tẹ iye owó jáde | A kò sọ pé KYC wà, a kò sọ agbègbè | 2026-07-29 |
| [Flexa](https://flexa.co/) | Oníbàárà ló pa owó rẹ̀ mọ́, oníṣòwò sì gba ìsanwó ní owó ìjọba | Oníbàárà ń ná owó tí a dáàbò bò, a kò ṣàlàyé apá tí ń gbà á | Rárá | 1% fún ìsanwó kọ̀ọ̀kan | US àti àwọn orílẹ̀-èdè 37 SEPA, ZEC ní EU kò tíì jẹ́rìí | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Kì í ṣe ti olùtọ́jú ní ìbẹ̀rẹ̀ | Rárá, Àdírẹ́sì Gbangba nìkan | Rárá | 0.5%, tàbí 1% pẹ̀lú ìyípadà owó | Kárí ayé àyàfi níbi tí a ti fòfin de, kò sí KYC láti bẹ̀rẹ̀ | 2026-07-29 |
| Plisio — ìsanwó ti dá dúró, ojúlé kò sí | Ti olùtọ́jú, bó tilẹ̀ jẹ́ pé ìpolówó sọ bẹ́ẹ̀ | A kò ṣàkọsílẹ̀ | Rárá | 0.5% API, 1.5% white label | Kò sí KYC láti gba owó | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Ti olùtọ́jú, off-chain | Rárá, a kọ àwọn owó tí a fi sílẹ̀ ní ààyè tí a dáàbò bò | Rárá | Àpò Owó sí Àpò Owó ọ̀fẹ́, 0.8% fún ìsanwó jáde | A dín agbègbè kù, ZEC kò sí mọ́ ní FR, ES, IT, PL | 2026-07-29 |

</div>

### Ìtumọ̀ àwọn ọwọ̀n

**Ìtọ́jú** túmọ̀ sí bóyá olùṣiṣẹ́ ìsanwó náà di ZEC rẹ mú. Kì í ṣe ti olùtọ́jú túmọ̀ sí pé ó lọ sí Àpò Owó tí ìwọ ń ṣàkóso.

**Tí a dáàbò bò ZEC** túmọ̀ sí bóyá a lè sanwó sí ọ sínú Púùlù tí a dáàbò bò. Gbangba nìkan túmọ̀ sí pé iye owó àti Àdírẹ́sì Kírípítò wà ní gbangba lórí blockchain.

**Ṣiṣẹ́ lórí olupin tirẹ** túmọ̀ sí bóyá o lè ṣiṣẹ́ sọ́fítíwè náà fúnra rẹ, láìsí ilé-iṣẹ́ kankan láàárín.

**Owó oníṣòwò** kò ní Zcash Owó Nẹ́tíwọ́ọ̀kì, tí ẹnì kan máa ń san ní gbogbo ọ̀ràn.

Níbi tí olùpèsè kò ti tẹ ìsọfúnni kan jáde, àkọọ́lẹ̀ náà máa sọ pé “a kò sọ” tàbí “a kò ṣàkọsílẹ̀,” dípò kí a máa ṣe àfojúsùn. Èyí kò túmọ̀ sí “kò sí.”

### Èwo ni o yẹ kí o yan

Fún Àṣírí àti ìṣàkóso tó pọ̀ jù, lo **BTCPay Server**, **CipherPay** tí o gbàlejò fúnra rẹ, tàbí **Zcash Payment Service** tí o bá lè fi díẹ̀ koodu kún ojúlé rẹ. Gbogbo wọn ni a dáàbò bò, orísun wọn ṣí sílẹ̀, wọn kò sì di owó kankan mú fún ọ.

Fún gbígba ìsanwó ní ṣọ́ọ̀bù dípò lórí ayélujára, lo **Flexa**.

Fún ẹnu-ọ̀nà ìsanwó tí a gbàlejò tí ìsanwó Gbangba bá ṣeé gbà, lo **NOWPayments**. **Plisio** ti dá ìsanwó dúró, ojúlé rẹ̀ kò sì ṣí mọ́ (wo ìkéde tó ní ọjọ́ tó wà nínú àkọọ́lẹ̀ rẹ̀ ní ìsàlẹ̀), nítorí náà má ṣe yàn án.

Ohun kan tí ó yẹ kí a tún sọ ni pé: olùṣiṣẹ́ ìsanwó tí Gbangba nìkan ni ń tẹ gbogbo iye ìsanwó àti Àdírẹ́sì Kírípítò jáde ní gbangba lórí blockchain. Pẹ̀lú olùṣiṣẹ́ ìsanwó kankan tí a gbàlejò tí kì í ṣe ti olùtọ́jú, o máa fún un ní viewing key rẹ, nítorí náà ilé-iṣẹ́ náà lè rí ìsanwó rẹ bó tilẹ̀ jẹ́ pé kò lè ná wọn. Gbigbàlejò fúnra rẹ ni ọ̀nà kan ṣoṣo láti yẹra fún èyí.

<div class="processor-note">

**Ìkìlọ̀ iṣẹ́ ZGo, 29 July 2026.** Backend ZGo tó wà ní api.zgo.cash dá HTTP 503 padà lórí gbogbo endpoint nígbà tí a ń ṣàyẹ̀wò ojúewé yìí. A kò kọ iṣẹ́ náà sílẹ̀, olùtọ́jú rẹ̀ sì ń ṣiṣẹ́ láàárín àwùjọ ní oṣù yìí, ṣùgbọ́n jẹ́rìí pé iṣẹ́ náà ń ṣiṣẹ́ kí o tó gbẹ́kẹ̀ lé e.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" class="processor-logo" />
- **Irú Ìtìlẹ́yìn**: Tí a dáàbò bò (Orchard, nípasẹ̀ Unified Addresses)
- **Àpèjúwe**: Gba Zcash láàárín ìṣẹ́jú díẹ̀, Kì í ṣe ti olùtọ́jú, Kò sí dátà olùrà, Kò sí alárinà.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" width="200" hidden />

O fún CipherPay ní viewing key tí a lè fi wò nìkan, nítorí náà ìsanwó máa ń lọ tààrà sí Àpò Owó tirẹ, kò sì di owó kankan mú. Ó máa ń lo Àdírẹ́sì tuntun fún invoice kọ̀ọ̀kan.

Orchard nìkan. Kò sí Sapling tàbí ìtìlẹ́yìn Gbangba, bí ó tilẹ̀ jẹ́ pé README ibi ìpamọ́ koodu mẹ́nuba Sapling.

Ó jẹ́ 1% fún ìsanwó kọ̀ọ̀kan, kò sì ná ohunkóhun rárá tí o bá ṣiṣẹ́ rẹ fúnra rẹ. Gbogbo rẹ̀ jẹ́ orísun ṣíṣí, gẹ́gẹ́ bí binary Rust pẹ̀lú SQLite tàbí gẹ́gẹ́ bí àwòrán Docker. Kò sí KYC, àwọn olùrà kò sì nílò àkọọ́lẹ̀.

Àwọn ìṣọ̀kan rẹ̀ bo Shopify, WooCommerce, REST API, ìsanwó tí a gbàlejò, àwọn ìjápọ̀ ìsanwó àti QR fún ìsanwó ojúkojú.

Ohun méjì ló yẹ kí o ronú lé lórí. A ṣe ìfilọ́lẹ̀ rẹ̀ ní February 2026, kò sì sí àyẹ̀wò ààbò tí a tẹ jáde. Ní ipele tí a gbàlejò, olùṣiṣẹ́ ni ó di viewing key rẹ mú, nítorí náà ó lè rí ìsanwó rẹ. Gbigbàlejò fúnra rẹ máa ń mú ìṣòro yẹn kúrò. Ìsanwó tí a dáàbò bò tún máa ń parí tán, nítorí náà fún ìsanpadà, olùrà gbọ́dọ̀ fún ọ ní Àdírẹ́sì kan.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" class="processor-logo" />
- **Irú Ìtìlẹ́yìn**: Tí a dáàbò bò nìkan (Sapling, Orchard, Unified Address)
- **Àpèjúwe**: BTCPay Server jẹ́ olùṣiṣẹ́ ìsanwó cryptocurrency orísun ṣíṣí tí a gbàlejò fúnra ẹni.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" width="200" hidden />

Èyí ni àṣàyàn tó lágbára jù lọ nípa ìtọ́jú. Backend Àpò Owó rẹ̀ kì í ṣe ohun tí a lè ná, kò sì di seed tàbí kọ́kọ́rọ́ aṣírí mú, nítorí náà bí ẹnì kan bá ti gba olupin náà, kò lè ná owó rẹ.

Tí a dáàbò bò nìkan, ó bo Sapling, Orchard àti Unified Addresses. Kò sí àṣàyàn àtìlẹ́yìn Gbangba, nítorí náà má ṣe gbèrò pé ó wà.

Láti fi í sórí ẹrọ, o nílò ẹ̀ka btcpay-zcash Docker lórí ẹ̀ka feat/zec, pẹ̀lú viewing key tí a kó jáde láti inú Àpò Owó bíi Zkool tàbí Zingo. Ní ìbẹ̀rẹ̀, ó máa ń bá lightwalletd tó jìnnà sọ̀rọ̀, tàbí o lè ṣiṣẹ́ Zebra àti lightwalletd fúnra rẹ.

Ààlà kan ni pé: plugin náà máa ń lo Àpò Owó Zcash kan ṣoṣo fún gbogbo ṣọ́ọ̀bù tó wà lórí àpẹẹrẹ kan, nítorí náà má ṣe ṣiṣẹ́ rẹ lórí olupin tí ẹlòmíràn tún ń lò. Wọ́n ń ṣiṣẹ́ lórí Àpò Owó lọ́tọ̀ọ̀tọ̀ fún ṣọ́ọ̀bù kọ̀ọ̀kan.

Sọ́fítíwè náà fúnra rẹ̀ kò ní owó. O san Owó Nẹ́tíwọ́ọ̀kì Zcash àti iye owó gbígbàlejò rẹ.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Irú Ìtìlẹ́yìn**: Tí a dáàbò bò nìkan (Sapling àti Orchard)
- **Àpèjúwe**: Olùṣiṣẹ́ Zcash payment ọ̀fẹ́ tí a gbàlejò fúnra rẹ fún àwọn oníṣòwò lórí ayélujára, tí a ń ṣiṣẹ́ gẹ́gẹ́ bí àpótí Docker tàbí tí a fi sínú app gẹ́gẹ́ bí crate Rust.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Olùṣiṣẹ́ MIT ọ̀fẹ́, orísun rẹ̀ ṣí sílẹ̀, Andrew Arnott ló ṣe é, ó sì ti ń lò ó fún ìsanwó gidi nínú app tirẹ̀.

Incoming viewing key (UIVK) nìkan ni ó máa ń di mú. Ó lè rí ìsanwó tó dé ṣùgbọ́n kò lè ná wọn, nítorí náà bí ẹnì kan bá ti gba olupin náà, kò lè gbé owó rẹ kúrò. Kọ́kọ́rọ́ náà wà lórí olupin tirẹ, nítorí náà kò sí ilé-iṣẹ́ tó lè rí ìsanwó rẹ pẹ̀lú.

Checkout kọ̀ọ̀kan máa ń gba Unified Address tuntun pẹ̀lú àwọn receiver Sapling àti Orchard, láìsí receiver Gbangba. Ìsanwó máa ń lọ tààrà sí Àpò Owó tirẹ.

Kò sí owó, àkọọ́lẹ̀ tàbí ìwọ̀n lílò. O san Owó Nẹ́tíwọ́ọ̀kì Zcash àti owó gbígbàlejò rẹ.

A gbàlejò rẹ fúnra rẹ nìkan: àpótí Docker kan, tàbí crate Rust kan nínú app tí o ti ń ṣiṣẹ́ tẹ́lẹ̀. Ó ka chain láti inú olupin lightwalletd tí o yàn, nítorí náà o kò nílò Nódù Kíkún.

Ṣíṣe é tán nílò koodu, kì í ṣe plugin. Ojúlé rẹ máa ń béèrè àdírẹ́sì ìsanwó àti koodu QR lọ́wọ́ iṣẹ́ náà nígbà checkout, iṣẹ́ náà sì máa ń sọ fún ojúlé rẹ nígbà tí owó bá dé nípasẹ̀ àwọn webhook tí a ti fọwọ́ sí. Client npm kan wà fún àwọn backend JavaScript àti TypeScript, àti [demo store](https://github.com/nerdcash/zcash-payment-demo-store) orísun ṣíṣí kan tí o lè ṣe àfarawé. Kò sí plugin Shopify tàbí WooCommerce, nítorí náà o nílò láti ṣàkóso koodu ojúlé rẹ, tàbí Olùdàgbàsókè Sọ́fítíwè tó lè ṣe é.

Ohun tó yẹ kí o ronú lé lórí. Ó ṣì jẹ́ tuntun: ibi ìpamọ́ koodu rẹ̀ bẹ̀rẹ̀ ní June 2026, client npm wà ní ẹ̀dà 0.1, kò tíì sí ìtújáde tí a fi àmì sí, kò sì sí àyẹ̀wò ààbò tí a tẹ jáde. API rẹ̀ kò ní ìwọlé tirẹ̀, nítorí náà fi í sí nẹ́tíwọ́ọ̀kì aládàáni, má sì ṣí i sí ayélujára láé. Bákan náà, bí ó ti rí pẹ̀lú gbogbo ìsanwó tí a dáàbò bò, fún ìsanpadà, olùrà gbọ́dọ̀ fún ọ ní Àdírẹ́sì kan.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Irú Ìtìlẹ́yìn**: Tí a dáàbò bò nìkan (Orchard)
- **Àpèjúwe**: Ẹnu-ọ̀nà ìsanwó tí kì í ṣe ti olùtọ́jú, níbi tí àwọn oníbàárà ti lè san owó pẹ̀lú token tó lé ní 190, oníṣòwò sì gba ZEC tí a dáàbò bò.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Àwọn oníbàárà lè san pẹ̀lú USDC, ETH, SOL, BTC tàbí token mìíràn, swap NEAR Intents sì ń fi ZEC tí a dáàbò bò ránṣẹ́ sí Àpò Owó tirẹ. Àwọn oníbàárà tún lè san ZEC tí a dáàbò bò tààrà pẹ̀lú QR ZIP-321. PetraPay sọ pé kò di owó tàbí kọ́kọ́rọ́ mú láé, àwọn ìwé ìtọ́sọ́nà rẹ̀ àti koodu (MIT) orísun ṣíṣí sì fìdí èyí múlẹ̀.

O fún un ní àkójọpọ̀ Unified Addresses láti inú Àpò Owó rẹ, invoice tàbí checkout kọ̀ọ̀kan sì máa ń lo tuntun kan. Kò béèrè viewing key láé. Ó gba àwọn Àdírẹ́sì tó ní receiver Orchard nìkan, ó sì kọ àwọn ti Sapling nìkan àti àwọn Gbangba.

O lè ta ọjà nípasẹ̀ invoice, àwọn ìjápọ̀ ìsanwó tí a lè tún lò, checkout tí a gbàlejò, bọ́tìnì npm “San pẹ̀lú PetraPay”, REST API pẹ̀lú àwọn webhook tí a fọwọ́ sí, tàbí app títà ní ibi ìtajà Android kan tó lè tẹ ìwé-ẹ̀rí jáde. Àwọn àkọọ́lẹ̀ jẹ́ àwọn kọ́kọ́rọ́ tí a mú jáde láti inú ọ̀rọ̀-ìkọ̀kọ̀ ọ̀rọ̀ 12 tí a tọ́jú sínú browser, nítorí náà kò sí ímeèlì, ọ̀rọ̀ aṣínà tàbí KYC. O tún lè ṣiṣẹ́ àpẹẹrẹ tirẹ.

Oníṣòwò máa ń gba iye gangan tí a sọ fún checkout. A fi owó swap àti Owó Nẹ́tíwọ́ọ̀kì sínú àfojúsùn tí oníbàárà rí, àpẹẹrẹ tí a gbàlejò sì lè fi owó iṣẹ́ kun un, èyí tí a máa fi hàn nínú àfojúsùn náà.

Ohun tó yẹ kí o ronú lé lórí. Ó ṣì jẹ́ tuntun: ibi ìpamọ́ koodu rẹ̀ bẹ̀rẹ̀ ní September 2026, package npm sì wà ní ẹ̀dà 0.1.0. Apá swap náà hàn ní gbangba lórí chain ti ẹni tó sanwó àti lórí olùṣàwárí NEAR Intents, ṣùgbọ́n olùgbà tí a dáàbò bò tí a sì lò lẹ́ẹ̀kan ṣoṣo máa ń dènà kí a tó so àwọn ìsanwó rẹ pọ̀. README rẹ̀ sọ pé a ṣàyẹ̀wò ìsanwó Orchard pẹ̀lú àfojúsùn gidi, ṣùgbọ́n wọn kò tíì ṣe ìsanwó láti ìbẹ̀rẹ̀ dé òpin pẹ̀lú owó tí a fi sílẹ̀. Kò sí àyẹ̀wò ààbò tí a tẹ jáde. Bákan náà, bí ó ti rí pẹ̀lú gbogbo ìsanwó tí a dáàbò bò, fún ìsanpadà, olùrà gbọ́dọ̀ fún ọ ní Àdírẹ́sì kan.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" class="processor-logo" />
- **Irú Ìtìlẹ́yìn**: Tí a dáàbò bò (Sapling àti Orchard)
- **Àpèjúwe**: ZGo jẹ́ pèẹpẹ ìsanwó ẹ̀rọ itanna tó ń lọ tààrà láti ọ̀dọ̀ oníbàárà sí ọ, láìsí ẹnikẹ́ta kankan.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" width="200" hidden />

Ibi ìsanwó tí o ń ṣiṣẹ́ nínú browser ni, nítorí náà kọ̀ǹpútà alágbèéká, tablet tàbí fóònù lè di ibi tí a ti ń sanwó. Plugin WooCommerce àti REST API tún wà. Vergara Technologies ló kọ́ ọ, Zcash Community Grants sì ni ó pèsè owó ìnáwó, títí kan ìyípadà láti zcashd sí Zebra.

Owó máa ń lọ láti ọ̀dọ̀ oníbàárà tààrà sí Àpò Owó rẹ, láìsí ẹnikẹ́ni láàárín.

A ti dáàbò bò ó, ó sì bo Sapling àti Orchard nípasẹ̀ Unified Addresses, ó sì tẹ̀lé ZIP 321. Kò sí orísun tó wà lọ́wọ́lọ́wọ́ tó sọ pé ó lè lo àwọn Àdírẹ́sì Gbangba, nítorí náà ojúewé yìí kò tún sọ bẹ́ẹ̀ mọ́.

O kò lè gbàlejò rẹ fúnra rẹ ní ti gidi. ZGo ló ń ṣiṣẹ́ amáyédẹrùn Zcash fún ọ, kò sì tẹ ìtọ́sọ́nà fífi sori ẹrọ jáde. Orísun koodu náà wà ní gbangba lórí Git server ti olùtọ́jú fúnra rẹ̀, bó tilẹ̀ jẹ́ pé ẹ̀dà GitLab tí ọ̀pọ̀ ènìyàn sábà máa ń rí jẹ́ àwòkọ àtijọ́ ti 2022.

Kò tún jẹ́ ọ̀fẹ́. ZGo ń ta àwọn ìgbà iṣẹ́ tí a ti sanwó tẹ́lẹ̀, ó sì nílò ìgbà iṣẹ́ Pro fún WooCommerce, ṣùgbọ́n ojúewé iye owó kò sí lọ́wọ́lọ́wọ́, nítorí náà a kò sọ iye kankan níbí.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Flexa logo" class="processor-logo" />
- **Irú Ìtìlẹ́yìn**: Oníbàárà ń ná owó tí a dáàbò bò, a kò ṣàkọsílẹ̀ apá tí ń gbà á
- **Àpèjúwe**: Flexa jẹ́ nẹ́tíwọ́ọ̀kì ìsanwó tó jẹ́ kí àwọn oníbàárà ná àwọn ohun ìní ẹ̀rọ, títí kan Zcash, ní àwọn ibi títà ọjà láti inú Àpò Owó tí wọ́n ń ṣàkóso fúnra wọn.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Flexa logo" width="200" hidden />

Flexa kì í ṣe ẹnu-ọ̀nà checkout, nítorí náà kì í ṣe swap fún àwọn yòókù níbí. Oníbàárà ṣí Àpò Owó tó ṣeé lò pẹ̀lú Flexa bíi Zodl, ó fi koodu ìgbà kan ṣoṣo hàn, ṣọ́ọ̀bù náà sì ṣàyẹ̀wò rẹ̀. Kò sí invoice ZEC tàbí plugin e-commerce.

Oníbàárà pa owó tirẹ̀ mọ́ títí di àkókò tí ó fi sanwó. Ìwọ gẹ́gẹ́ bí oníṣòwò kì í gba ZEC rárá. Flexa ń sanwó fún ọ ní owó tí o yàn, nítorí náà àwọn ọ̀ràn cryptocurrency wà lọ́wọ́ wọn.

Ìkéde ti Flexa fúnra rẹ̀ ṣàpèjúwe ìṣọ̀kan Zcash gẹ́gẹ́ bí sísanwó pẹ̀lú ZEC tí a dáàbò bò. A kò tẹ irú Àdírẹ́sì tí Flexa ń gba owó sí jáde ní ibikíbi.

Owó náà jẹ́ 1% fún ìsanwó kọ̀ọ̀kan, ó sì ní ìyípadà owó àti ìtọ́jú láìsí owó àfikún.

Ó ń ṣiṣẹ́ ní United States àti, láti July 2026, ní àwọn orílẹ̀-èdè àti agbègbè SEPA 37. A kò sọ bóyá a lè ná ZEC pàtó ní Europe.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" class="processor-logo processor-logo-wide" />
- **Irú Ìtìlẹ́yìn**: Gbangba nìkan
- **Àpèjúwe**: NOWPayments jẹ́ ẹnu-ọ̀nà ìsanwó crypto tó jẹ́ kí àwọn oníṣòwò gba Zcash payments àti ọrẹ ní ìrọ̀rùn.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" width="200" hidden />

Kò sí ìtìlẹ́yìn fún ohun tí a dáàbò bò. Ìwé ìtọ́sọ́nà wọn sọ fún ọ láti ṣètò Àdírẹ́sì Gbangba fún Zcash, ZEC sì ni owó ẹyọ kan ṣoṣo tí wọ́n sọ ní pàtó ní ọ̀nà yẹn. Gbogbo ìsanwó tí o bá gba wà ní gbangba lórí blockchain.

Kì í ṣe ti olùtọ́jú ní ìbẹ̀rẹ̀. FAQ wọn sọ pé wọn kì í tọ́jú owó, wọn kì í sì di kọ́kọ́rọ́ aṣírí mú láé. Ìwọ̀ntúnwọ̀nsì ìtọ́jú àṣàyàn wà, nítorí náà ṣàyẹ̀wò ètò àkọọ́lẹ̀ rẹ bí o bá fẹ́ dájú.

Owó jẹ́ 0.5% fún ìsanwó tààrà, tàbí 1% fún owó púpọ̀, iye tí a dì mú, tàbí ìsanwó tí “olùlò san owó”, pẹ̀lú Owó Nẹ́tíwọ́ọ̀kì lórí rẹ̀.

Ó wà káàkiri àgbáyé àyàfi níbi tí òfin ti fòfin de. O kò nílò KYC láti bẹ̀rẹ̀ gbígba cryptocurrency, ṣùgbọ́n o nílò rẹ̀ láti yọ owó ìjọba jáde.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Plisio logo" class="processor-logo processor-logo-wide" />

> **Ojúlé kò sí — a ṣàyẹ̀wò rẹ̀ ní 16 December 2026.** plisio.net kò tún fara hàn nínú DNS, nítorí náà a ti yọ àwọn ìjápọ̀ sí i kúrò lójúewé yìí. Nígbà tí a ṣàyẹ̀wò ojúlé náà gbẹ̀yìn, ní 12 November 2026, ojúewé ìbẹ̀rẹ̀ rẹ̀ sọ pé ìsanwó tó ń wọlé àti tó ń jáde ti dá dúró fún ìgbà díẹ̀ nígbà tí iṣẹ́ ìmúpadàbọ̀sípò ń lọ lọ́wọ́. Má ṣe fi owó ránṣẹ́ sí Plisio àyàfi tí ojúlé olùpèsè bá tún wà, tí ó sì jẹ́rìí pé ìsanwó ti tún bẹ̀rẹ̀. A ṣe àtúnyẹ̀wò àwọn àlàyé owó, ìtọ́jú àti ìtìlẹ́yìn Àdírẹ́sì tó wà ní ìsàlẹ̀ gbẹ̀yìn ní 29 July 2026, a kò sì tún jẹ́rìí wọn.

- **Irú Ìtìlẹ́yìn**: Gbangba (a kò ṣàkọsílẹ̀)
- **Àpèjúwe**: Plisio jẹ́ ẹnu-ọ̀nà ìsanwó cryptocurrency tó ti ṣe àkójọ ìtìlẹ́yìn Zcash. Ṣíṣe ìsanwó ti dá dúró, ojúlé náà kò sì sí lọ́wọ́lọ́wọ́; wo ìkéde tó ní ọjọ́ tó wà lókè.
- **URL**: plisio.net (kò sí lọ́wọ́lọ́wọ́)
<img src="/content-images/plisio-wordmark.png" alt="Plisio logo" width="200" hidden />

Ka a sí ti olùtọ́jú. Ìpolówó Plisio pè é ní èyí tí kì í ṣe ti olùtọ́jú, ṣùgbọ́n àwọn ojúewé ìrànlọ́wọ́ tirẹ̀ ṣàpèjúwe ìwọ̀ntúnwọ̀nsì tí a tọ́jú lórí pèẹpẹ, ibi ìpamọ́ tútù àti ìlànà yíyọ owó. A kò lè fìdí àsọyé pé kì í ṣe ti olùtọ́jú múlẹ̀.

Plisio kò sọ irú Àdírẹ́sì Zcash tí ó ń lò rí, nítorí náà gbà pé Gbangba ni títí ẹnì kan yóò fi jẹ́rìí òdìkejì.

Àpò Owó náà jẹ́ ọ̀fẹ́, ẹnu-ọ̀nà àti API sì jẹ́ 0.5%, White Label sì jẹ́ 1.5%. White Label jẹ́ àtúnṣe orúkọ iṣẹ́ tí wọ́n gbàlejò, kì í ṣe gbígbàlejò fúnra rẹ.

O kò nílò KYC láti gba ìsanwó, a kò sì tẹ àkójọ àwọn orílẹ̀-èdè tí a dín kù jáde.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" class="processor-logo" />
- **Irú Ìtìlẹ́yìn**: Gbangba nìkan, a kọ àwọn owó tí a fi ránṣẹ́ láti ibi tí a dáàbò bò
- **Àpèjúwe**: Binance Pay jẹ́ pèẹpẹ ìsanwó cryptocurrency tó ń ṣe àtìlẹ́yìn fún Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" width="200" hidden />

Binance kọ ZEC tí a fi ránṣẹ́ láti àwọn Àdírẹ́sì tí a dáàbò bò. Ìkọ̀ yẹn ni ìdí tí a fi dá àwọn Àdírẹ́sì TEX sílẹ̀.

Ó jẹ́ ti olùtọ́jú pátápátá. Ìsanwó máa ń lọ off-chain láàárín Àpò Owó Binance Pay, o sì nílò àkọọ́lẹ̀ Binance tí a ti jẹ́rìí.

Ìfiranṣẹ́ láti Àpò Owó sí Àpò Owó jẹ́ ọ̀fẹ́, ìsanwó oníṣòwò jáde jẹ́ 0.8% tí ààlà rẹ̀ jẹ́ 5 USD, àwọn oníṣòwò Mini Program sì san 1%.

Ṣàyẹ̀wò bóyá iṣẹ́ náà wà níbi tí o wà kí o tó gbẹ́kẹ̀ lé e. Binance Pay kò sí ní àwọn orílẹ̀-èdè àti ilé-iṣẹ́ kan, ZEC kò sì sí fún àwọn olùlò ní France, Spain, Italy àti Poland láti ọdún 2023, iṣẹ́ ní EEA sì ti ní ìdàrúdàpọ̀ lábẹ́ MiCA.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

---

### Kò tún gba ZEC mọ́

A ti ṣe àkójọ àwọn méjèèjì yìí níbí tẹ́lẹ̀. A ṣàyẹ̀wò àkójọ owó ẹyọ tí olùpèsè kọ̀ọ̀kan ní lórí ayélujára ní 29 July 2026, Zcash kò sì sí mọ́ nínú àwọn méjèèjì.

**CoinPayments** kò ṣe àkójọ ZEC nínú àkójọ owó ẹyọ v2 rẹ̀, àkójọ àtijọ́ rẹ̀, tàbí API owó ẹyọ rẹ̀ tó wà lórí ayélujára, àpilẹ̀kọ Zcash rẹ̀ sì ń darí sí ojúewé ìbẹ̀rẹ̀ báyìí.

**CoinGate** kò ṣe àkójọ ZEC lórí ojúewé owó ẹyọ tí ó ń ṣe àtìlẹ́yìn fún tàbí nínú API gbogbogbò rẹ̀. A kò kéde pé a ti yọ ọ́ kúrò, nítorí náà a kò mọ ìdí àti ọjọ́ rẹ̀.

Tí ọ̀kan nínú wọn bá tún mú Zcash padà, fi í kún un lẹ́ẹ̀kansi pẹ̀lú ọjọ́ ìmúdájú tuntun.

### Ṣíṣe ojúewé yìí ní àtúnṣe tó péye

Ìtìlẹ́yìn fún owó ìpamọ́ máa ń yípadà, nítorí náà bí a ṣe ṣàyẹ̀wò rẹ̀ gbẹ̀yìn ló pinnu bí ojúewé yìí ṣe pé tó. Nígbà tí o bá ń ṣe àtúnyẹ̀wò rẹ̀:

1. Ṣàyẹ̀wò àkójọ owó ẹyọ tàbí API ti olùpèsè fúnra rẹ̀. Àwọn àkójọ ẹnikẹta kò tíì ní ìsọfúnni tuntun fún àwọn olùṣiṣẹ́ ìsanwó méjèèjì tí a yọ kúrò lókè.
2. Ṣàyẹ̀wò irú Àdírẹ́sì Zcash tí a ń ṣe àtìlẹ́yìn fún. “Ó ṣe àtìlẹ́yìn fún Zcash” sábà máa ń túmọ̀ sí Àdírẹ́sì Gbangba nìkan.
3. Ṣe àtúnṣe ọjọ́ ìmúdájú nínú tábìlì àti nínú abala olùpèsè náà.
