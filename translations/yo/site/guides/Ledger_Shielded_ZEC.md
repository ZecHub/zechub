<a href="https://github.com/zechub/zechub/edit/main/site/guides/Ledger_Shielded_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Itọsọna Olumulo ZEC ti a fi Ledger ṣe aabo

> Pa mọ́, gba, kí o sì fi ZEC ìkọ̀kọ̀ (Tí a dáàbò bò) ránṣẹ́ pẹ̀lú hardware wallet Ledger rẹ ní Ledger Wallet Desktop.

## Àkótán Kúkúrú

* Láti 23 Oṣù Kẹsàn-án 2026, Ledger Àpò Owó Desktop ti ń ṣe àtìlẹ́yìn fún ZEC tí a dáàbò bò. Àkáǹtì Zcash kan ní ìwọ̀ntúnwọ̀nsì Gbangba àti ìwọ̀ntúnwọ̀nsì àdáni nínú Púùlù Ironwood.
* Lórí kọ̀ǹpútà nìkan lọ́wọ́lọ́wọ́. A ti kéde pé àtìlẹ́yìn fún fóònù alágbèéká ń bọ̀ láìpẹ́.
* O nílò Nano S Plus, Nano X, Stax tàbí Flex (kì í ṣe Nano S àtilẹ̀wá), Àpò Owó Desktop Ledger tuntun jù lọ (ó kéré tán 4.25.0) àti àpù Zcash 3.12.0 tàbí tuntun jù lọ. Àwọn ẹ̀dà àtijọ́ kò lè fọwọ́ sí àwọn Ìṣípò Owó Zcash láti ìgbà NU7 (6 Oṣù Kọkànlá-àn 2026), àwọn ẹ̀dà àpù tí ó ṣáájú 3.12.0 kò sì gba ID ẹ̀ka NU8 (NU8 máa ṣiṣẹ́ ní Búlọ́ọ̀kù 3,685,000, 17 Oṣù Kejìlá 2026).
* Tẹ **Jẹ́ kí a dáàbò bò** lẹ́ẹ̀kan: Ledger rẹ máa kó viewing key jáde kí àpù kọ̀ǹpútà lè rí owó àdáni rẹ. spending key kì í jáde kúrò nínú ẹ̀rọ náà láéláé.
* Gba owó sí Àdírẹ́sì Kírípítò àdáni (u1...) nígbà tó bá ṣeé ṣe. Gbigbe ZEC láti inú ìwọ̀ntúnwọ̀nsì Gbangba rẹ sí èyí àdáni máa ń ṣiṣẹ́, ṣùgbọ́n ó so àwọn méjèèjì pọ̀.
* A máa ń ṣàyẹ̀wò gbogbo ìfiránṣẹ́ owó, a sì máa ń fọwọ́ sí i lójú ìbòjú Ledger. Ṣàyẹ̀wò àwọn Àdírẹ́sì Kírípítò níbẹ̀, lẹ́tà kọ̀ọ̀kan.

## Àlàyé Pàtàkì (Core Explanation)

Zcash ní oríṣi ìwọ̀ntúnwọ̀nsì méjì. ZEC Gbangba (Àdírẹ́sì t1) ń ṣiṣẹ́ bí Bitcoin: iye owó àti Àdírẹ́sì Kírípítò jẹ́ ohun tí gbogbo ènìyàn lè rí. ZEC Tí a dáàbò bò wà nínú Púùlù tí a dáàbò bò, níbi tí a ti ṣe Ìṣàmìpamọ́ olùránṣẹ́, olùgbà àti iye owó lórí-chain.

Ledger ń pa spending key rẹ mọ́ sínú ẹ̀rọ hardware. Láti fi ìwọ̀n owó àdáni hàn, Àpò Owó Wallet Desktop nílò Ledger Unified Full Viewing Key (UFVK). Ẹ̀rọ náà máa ń kó ọ jáde lẹ́ẹ̀kan, ètò lórí kọ̀ǹpútà sì máa ń lò ó láti ṣàyẹ̀wò blockchain fún àwọn Ẹyọ-owó Tí a dáàbò bò rẹ. viewing key lè rí ìtàn Ìṣípò Owó Tí a dáàbò bò rẹ, ṣùgbọ́n kò lè ná owó, nítorí náà tọ́jú rẹ̀ gẹ́gẹ́ bí àlàyé àdáni.

Àwọn ìgbésẹ̀ tó wà ní ìsàlẹ̀ yìí ṣàlàyé fífi ohun èlò Zcash sí i, fífi àkọọ́lẹ̀ kún un, ṣíṣe ìwọ̀ntúnwọ̀nsì àṣírí ṣiṣẹ́, gbígba owó, dídáàbò bo ZEC Gbangba àti fífi owó ránṣẹ́ láti inú ìwọ̀ntúnwọ̀nsì àṣírí.

## Àkópọ̀

Ní ọjọ́ 23 oṣù kẹsàn-án ọdún 2026, Ledger fi ZEC tí a fi ààbò ìbílẹ̀ ṣe kún Ledger Wallet Desktop. Àkọọ́lẹ̀ Zcash kan báyìí ní ìwọ́ntúnwọ̀nsì tí ó ṣe kedere àti ìwọ́ntúnwọ̀nsì ìkọ̀kọ̀ nínú adágún Ironwood Zcash's. Àwọn kọ́kọ́rọ́ ìkọ̀kọ̀ rẹ dúró lórí Ledger, gbogbo ìṣòwò ni a sì ń ṣe àtúnyẹ̀wò àti ìfọwọ́sowọ́pọ̀ lórí ẹ̀rọ náà.

**Ojú-iṣẹ́ kọ̀ǹpútà nìkan.** Ìkéde Ledger's sọ pé ZEC tí a dáàbò bo “wà lórí Ledger Wallet Desktop nìkan. Àtìlẹ́yìn fóònù kò sí ní àkókò yìí, ṣùgbọ́n ó ń bọ̀ láìpẹ́.” Àpù kọ̀ǹpútà náà fi àkíyèsí kan náà hàn. A ṣàyẹ̀wò rẹ̀ ní ọjọ́ 15 Oṣù Kẹ̀wàá 2026.

## Ìmúrasílẹ̀

- Ẹ̀rọ Ledger tó ń lo àpù Zcash: Nano S Plus, Nano X, Stax tàbí Flex. A kò ṣe àpù Zcash tó wà lọ́wọ́lọ́wọ́ fún Nano S àtilẹ̀wá.
- Ẹ̀yà tuntun ti Ledger Wallet Desktop, ó kéré tán 4.25.0, tí a gbà láti [ledger.com](https://www.ledger.com) nìkan. Tí a dáàbò bò ZEC dé ní 4.21, ṣùgbọ́n 4.25.0 ni ẹ̀yà àkọ́kọ́ tó ń fọwọ́ sí lábẹ́ ẹ̀ka Ìfohùnṣọ̀kan NU7 pẹ̀lú ID ẹ̀ka (branch ID) [ledger-live#23671](https://github.com/LedgerHQ/ledger-live/pull/23671). NU7 ṣiṣẹ́ ní Búlọ́ọ̀kù 3,543,405 ní ọjọ́ 6 Oṣù Kọkànlá ọdún 2026. 4.33.0 ni ẹ̀yà àkọ́kọ́ tí olùfọwọ́sí Zcash rẹ̀ ([device-signer-kit-zcash 0.12.0](https://github.com/LedgerHQ/device-sdk-ts/blob/main/packages/signer/signer-zcash/CHANGELOG.md)) ní àtìlẹ́yìn ID ẹ̀ka NU8. Ledger kò tíì tẹ ìwọ̀n tó kéré jù fún Desktop jáde fún NU8, nítorí náà ṣe ìmúdójúìwọ̀n sí ẹ̀yà tuntun jù lọ. A ya àwọn àwòrán ojú-ìbòjú inú ìtọ́sọ́nà yìí pẹ̀lú 4.24.0.
- Àpù Zcash ẹ̀yà 3.12.0 tàbí tuntun jù lọ lórí Ledger rẹ. 3.10.0 ni ẹ̀yà àkọ́kọ́ tó gba ID ẹ̀ka Ìfohùnṣọ̀kan ti NU7, àti 3.12.0 ni àkọ́kọ́ tó gba ti NU8 ([app changelog](https://github.com/LedgerHQ/app-zcash/blob/main/CHANGELOG.md)). A kọ ìtọ́sọ́nà yìí pẹ̀lú ẹ̀yà 3.9.4.
- Iye díẹ̀ ti ZEC láti fi dán an wò. A ṣe gbogbo ìgbésẹ̀ tó wà ní ìsàlẹ̀ lórí mainnet pẹ̀lú 0.001 ZEC. Ìṣípò Owó kọ̀ọ̀kan ń ná Owó Nẹ́tíwọ́ọ̀kì díẹ̀ (0.00015 ZEC nínú ìdánwò wa).
- Ọ̀rọ̀ ìgbàpadà rẹ tó ní ọ̀rọ̀ 24 dúró lórí bébà. Má ṣe tẹ̀ ẹ́ sínú kọ̀ǹpútà tàbí pín in.

## Ìtọ́sọ́nà Ìgbésẹ̀-ní-Ìgbésẹ̀ (Ledger Wallet Desktop)

**1. Fi sori ẹrọ tabi ṣe imudojuiwọn ohun elo Zcash**
- Ṣí Àpò Ledger, so mọ́ra kí o sì ṣí Lédì rẹ Ledger, kí o sì ṣí **Lédì Ledger**. Jẹ́ kí ìsopọ̀ náà wà lórí ẹ̀rọ náà.
- Wa **Zcash** ninu katalogi ohun elo naa, lẹhinna tẹ **Fi sori ẹrọ**, tabi **Mu dojuiwọn** ti o ba ti fi sii tẹlẹ.
- Ṣí àpù Zcash lórí Ledger. Ìbòjú náà kà pé "Zcash ti ṣetán". Yí lọ sí ọ̀tún sí **Àlàyé àpù** láti ṣàyẹ̀wò ẹ̀yà náà.

**2. Fi àkọọ́lẹ̀ Zcash kan kún un**
- Nínú Àpò Ìpamọ́ Ledger, yan **Fi àkọọ́lẹ̀ kún**. Nínú **Yan ohun ìní**, wá Zcash kí o sì yan **Zcash (ZEC)**, kìí ṣe àmì ìfọwọ́sowọ́pọ̀ bíi Binance-Peg Zcash Token.
- Pẹ̀lú àpù Zcash tí ó ṣí lórí Ledger, Ledger Wallet rí àkọọ́lẹ̀ rẹ. Fi àmì sí i lábẹ́ **Yan àwọn àkọọ́lẹ̀ tí o fẹ́ fi kún** kí o sì tẹ **Confirm**.
- Ojú ìwé àkọ́ọ́lẹ̀ náà fi **Ìwọ̀n tó wà** hàn, **Ìwọ̀n tó hàn gbangba** àti **Ìwọ̀n tó jẹ́ ti ara ẹni**, pẹ̀lú bọ́tìnì **Enable shield** kan.

![Zcash account in Ledger Wallet Desktop showing the desktop-only notice, transparent and private balances, and the Enable shielded button](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-01-account-desktop-only.png)

**3. Mu iwọntunwọnsi ikọkọ ṣiṣẹ**
- Tẹ **Enabled sealed**. Fèrèsé **Enable Zcash private balance** ní ìgbésẹ̀ mẹ́rin: Ọjọ́ ìbí, UFVK, Ẹ̀rọ àti Ìjẹ́rìísí.
- **Ọjọ́ Ìbí:** Fún àkọọ́lẹ̀ tuntun, pa gíga ọjọ́ ìbí mọ́ ní ọjọ́ òní. Fi àmì sí "Àkọọ́lẹ̀ yìí tí a gbà ní ààbò ZEC nígbà àtijọ́" tí o bá mọ̀ pé ó ti rí bẹ́ẹ̀, nítorí wíwo láti inú block 0 lè gba àkókò gígùn.
- **UFVK àti Ẹ̀rọ:** Àpò ìpamọ́ Ledger ń béèrè lọ́wọ́ Ledger rẹ láti kó Unified Full Viewing Key (UFVK) rẹ jáde. Ka àwọn ìbòjú lórí ẹ̀rọ náà kí o sì fọwọ́ sí i. Tí o bá rí "ìsopọ̀ ẹ̀rọ tí ó sọnù", rí i dájú pé àpù Zcash ṣí sílẹ̀, fọwọ́ sí i kíákíá kí o sì tẹ **Tún gbìyànjú**.
- Tí o bá rí **UFVK tí a kó wọlé dáadáa**, tẹ **Bẹ̀rẹ̀ ìfọwọ́sowọ́pọ̀**. Nígbà tí ìfọwọ́sowọ́pọ̀ bá parí, bọ́tìnì náà yóò yípadà sí **Ìwọ̀ntúnwọ̀nsì** pẹ̀lú àkókò "Ìfọwọ́sowọ́pọ̀ Kẹ́yìn".
- Kọ́kọ́rọ́ ìwo náà dúró lórí kọ̀ǹpútà rẹ. Ó lè rí owó tí o fi pamọ́ ṣùgbọ́n kò le ná wọn.

![Enable Zcash private balance window showing UFVK successfully imported and the Start sync button](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-02-ufvk-imported.png)

**4. Gba ZEC kí o sì ṣàyẹ̀wò àwọn àdírẹ́sì méjèèjì lórí Ledger**
- Tẹ **Gba** kí o sì yan àkọọ́lẹ̀ Zcash rẹ. Àpò Ledger fi **Àdírẹ́sì fún Zcash 1** hàn (tí ó ṣe kedere, tí ó bẹ̀rẹ̀ pẹ̀lú t1) àti àdírẹ́sì ìkọ̀kọ̀ fún Zcash 1** (tí ó bẹ̀rẹ̀ pẹ̀lú u1). Àwọn àdírẹ́sì ìṣáájú ṣì wúlò.
- Ledger rẹ fi “Ṣàyẹ̀wò àwọn àdírẹ́sì Zcash ” hàn, **Àdírẹ́sì ìkọ̀kọ̀** lórí ojú ìwé méjì, lẹ́yìn náà **Àdírẹ́sì gbogbogbò**. Fi gbogbo ohun kikọ wé ojú ìbojú kí o tó pín àdírẹ́sì méjèèjì, lẹ́yìn náà jẹ́rìí lórí ẹ̀rọ náà.
- Mo fẹ́ àdírẹ́sì ìkọ̀kọ̀ náà; lo èyí tí ó hàn gbangba nìkan nígbà tí olùránṣẹ́ náà kò bá ní ohunkóhun láti fi ránṣẹ́.

![Ledger Wallet Receive window showing the transparent address and the private address for Zcash 1](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-03-receive-addresses.png)

![Ledger device screens: Verify Zcash addresses, Private address in two pages, then Public Address](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-04-device-verify-addresses.png)

**5. Gbe ZEC ti o han gbangba sinu iwọntunwọnsi ikọkọ rẹ**
- Tẹ **Firanṣẹ**. Labẹ **Gbigbe ara ẹni**, yan **Firanṣẹ si iwọntunwọnsi ikọkọ**.
- Tẹ iye kan sii tabi lo 25%, 50%, 75% tabi **Post**. Ṣayẹwo owo nẹtiwọọki naa, lẹhinna tẹ **Review**.
- Lórí Ledger, gbé ìgbésẹ̀ wọ̀nyí: "Ṣe àtúnyẹ̀wò ìṣòwò láti fi ZEC", "Gbé láti àdírẹ́sì gbogbogbò sí àdáni", iye owó náà, àdírẹ́sì ìjáde ní ojú ìwé méjì, owó náà àti gígùn ìparí rẹ̀. Ṣàyẹ̀wò pé àdírẹ́sì ìjáde náà bá àdírẹ́sì ìkọ̀kọ̀ rẹ mu láti ìgbésẹ̀ 4, lẹ́yìn náà tẹ àwọn bọ́tìnì méjèèjì lórí **Wọlé ìṣòwò**.
- Àpò ìpamọ́ Ledger fi hàn pé **Ìṣòwò tí a fi ránṣẹ́**. Nínú àwọn àlàyé ìṣòwò náà, irú rẹ̀ ni **Ìkọ̀kọ̀ (Ironwood)**.
- Àpò ìfowópamọ́ Ledger sọ pé ìfowópamọ́ ara-ẹni so owó ààbò rẹ pọ̀ mọ́ àdírẹ́sì gbogbogbò rẹ. Gbígbà sí àdírẹ́sì àdáni rẹ tààrà kò ní jẹ́ kí wọ́n sopọ̀ mọ́ra.

![Send ZEC window in Ledger Wallet with the Self transfer option Send to private balance](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-05-send-to-private-balance.png)

![Ledger device review screens for moving ZEC from the transparent balance to the private address, ending with Sign transaction and Transaction signed](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-06-device-review-shielding.png)

- Lẹ́yìn tí ìṣòwò náà bá ti jẹ́rìí sí i, ìwọ̀n tí ó hàn gbangba yóò dínkù, ìwọ̀n ìkọ̀kọ̀ yóò sì ga sí i. Àwọn owó tuntun tí a dáàbò bò yóò fi hàn pé wọ́n “ń dàgbà” títí tí wọ́n yóò fi ní ìdánilójú tó láti ná.

![Zcash account after shielding: transparent balance reduced, private balance increased and shown as maturing](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-07-balances-after-shielding.png)

**6. Fi ZEC ranṣẹ lati inu iṣuna ikọkọ rẹ**
- Nígbà tí ìwọ́n ìyókù àdáni bá ti ṣeé ná, tẹ **Firanṣẹ** kí o sì ṣètò **Gbigbe láti** sí **Ìwọ̀n ìyókù àdáni**.
- Lẹ́ àdírẹ́sì olùgbà náà kí o sì tẹ iye owó náà sí i. O lè fi **Memo (àṣàyàn)** tí ó tó 512 baiti kún un, èyí tí olùgbà nìkan ló lè kà.
- Ṣe àtúnyẹ̀wò olùgbà, iye àti owó tí ó wà lórí Ledger, lẹ́yìn náà tẹ àwọn bọ́tìnì méjèèjì lórí **Wọlé sí ìṣòwò**.

![Sent transaction from the private balance in Ledger Wallet transaction details](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-08-private-send.png)

## Ó dára láti mọ̀

- Tí a dáàbò bò ZEC lórí Ledger wà lórí kọ̀ǹpútà fún báyìí nìkan (a ṣàyẹ̀wò rẹ̀ ní ọjọ́ 15 Oṣù Kẹwàá ọdún 2026).
- Ìwọ̀ntúnwọ̀nsì ìkọ̀kọ̀ Ledger Wallet ń lo Púùlù Ironwood.
- Ledger sọ pé o lè pín àǹfààní wíwo ìtàn Ìṣípò Owó rẹ pẹ̀lú olùdámọ̀ràn owó orí. Ẹnikẹ́ni tó bá ní viewing key rẹ lè rí ìtàn Tí a dáàbò bò rẹ, nítorí náà pín in mọ̀ọ́mọ̀.
- A ya àwòrán àwọn ìbòjú ẹ̀rọ inú ìtọ́sọ́nà yìí pẹ̀lú Speculos emulator ti Ledger (Nano S Plus), tó ń ṣiṣẹ́ pẹ̀lú Zcash app 3.9.4, tí a so mọ́ Ledger Wallet Desktop 4.24.0 lórí mainnet Zcash. Ledger gidi ń ṣiṣẹ́ pẹ̀lú app kan náà, ó sì ń fi àwọn ìbòjú kan náà hàn. Àwọn ẹ̀yà méjèèjì ti wà tẹ́lẹ̀ kí NU7 tó jáde, nítorí náà fi àwọn ẹ̀yà tí a tò sí abẹ́ Preparation sori ẹ̀rọ.

## Ìrànlọ́wọ́ Àfikún

- [Tuntun ninu Apamọwọ Ledger: Atilẹyin Zcash ti a daabobo Native Shielded](https://www.ledger.com/blog-native-shielded-zcash-support) (Ledger's)
- [Ile-iṣẹ Iranlọwọ Ledger](https://support.ledger.com)
- [Ojú ìwé àwọn àpò owó ZecHub](/using-zcash/wallets)
- [Àwọn Adágún Tí A Dáàbò Bo](/using-zcash/shielded-pools) àti [Àwọn Kọ́kọ́rọ́ Wíwo](/zcash-tech/viewing-keys) lórí ZecHub
- Aṣayan apamọwọ ohun elo miiran: [Keystone Zashi Itọsọna olumulo](/guides/keystone-zashi)
