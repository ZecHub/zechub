# MetaMask Zcash Snap Ìtọ́sọ́nà Ìṣọ̀kan

Lo ZEC tí a dáàbò bò àti tí ó jẹ́ ti ìkọkọ láti inú MetaMask. Zcash Snap, tí ChainSafe kọ́, tí Hacken ṣe àyẹ̀wò rẹ̀, tí a sì tò sí inú Ìwé Àkójọ Snaps òṣìṣẹ́ MetaMask, ń fi àwọn àkọọ́lẹ̀ Zcash kún Àpò Owó rẹ tó ti wà tẹ́lẹ̀. O kò nílò sọ́fítíwẹ̀ Zcash ọ̀tọ̀.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## Kí o tó bẹ̀rẹ̀

- **MetaMask lórí kọ̀ǹpútà.** Àfikún fún Chrome, Edge tàbí Firefox, pẹ̀lú ẹ̀yà [tó ṣẹ̀ṣẹ̀ jáde jù](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) kí Snaps lè ṣiṣẹ́.
- **Ọ̀rọ̀ ìmúpadàbọ̀ tí o ṣe àfìdí rẹ̀ sílẹ̀ (recovery phrase).** Snap ń lo MetaMask àkọọ́lẹ̀ rẹ láti mú àwọn kọ́kọ́rọ́ Zcash rẹ jáde.
- **Ìsopọ̀ tó dúró ṣinṣin.** Àpò Owó náà nílò láti bá Nẹ́tíwọ́ọ̀kì (network) Zcash mu.
- **Owó.** ETH láti ṣe swap fún ZEC, tàbí ZEC tí o yọ kúrò lórí Pẹpẹ Pàṣípààrọ̀ (exchange).

> **Dáàbò bo ọ̀rọ̀ ìmúpadàbọ̀ rẹ.** Ó ń ṣàkóso ETH rẹ àti ZEC rẹ.

## 1. Fi Zcash Snap sí ẹ̀rọ

1. Ṣí [MetaMask Ìtọ́sọ́nà Snaps](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Wá **Zcash Àpò Owó Tí a dáàbò bò** (tí a tún ṣe àtòkọ rẹ̀ sí **WebZjs Zcash Snap**) tí ChainSafe ṣe àtẹ̀jáde rẹ̀.
3. Tẹ **Fi kún MetaMask**.
4. Ṣàyẹ̀wò kí o sì fọwọ́ sí àwọn àṣẹ ìyọ̀nda náà: **Ṣàkóso àwọn àkọọ́lẹ̀ Zcash** àti **Fi dátà pamọ́ sórí ẹ̀rọ rẹ**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Fi nẹ́tíwọ́ọ̀kì kún un (àṣàyàn)

Fífi nẹ́tíwọ́ọ̀kì kún un jẹ́ àṣàyàn. Ó fún MetaMask ní àwọn àlàyé nẹ́tíwọ́ọ̀kì àti àwọn ìjápọ̀ olùṣàwárí. Nínú MetaMask, yan **Fi nẹ́tíwọ́ọ̀kì kún un** kí o sì tẹ àwọn iye tó wà ní ìsàlẹ̀ yìí.

**BNB Smart Chain**

| Ààyè | Iye |
| --- | --- |
| Orúkọ | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| ID Chain | 56 |
| Àmì | BNB |
| Olùṣàwárí Búlọ́ọ̀kù (block explorer) | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Ààyè | Iye |
| --- | --- |
| Orúkọ | Zcash Mainnet |
| URL RPC | `https://zjs.zec.rocks` |
| Àmì | ZEC |

`https://zjs.zec.rocks` jẹ́ Sẹ́fà lightwalletd tó bá WebZjs mu (gRPC-web), tí zec.rocks (@emersonian) ń ṣiṣẹ́. Fún testnet, lo `https://zjs.zec.rocks/testnet`. Tí o bá ń gbàlejò Àpò Owó wẹ́ẹ̀bù WebZjs fúnra rẹ, ṣètò iye yìí sí `LIGHTWALLETD_PROXY`.

## 3. Sopọ̀ mọ́ Àpò Owó WebZjs

1. Lọ sí [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Tẹ **Sopọ̀ mọ́ MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Fọwọ́ sí ìsopọ̀ náà nínú MetaMask.
4. Ṣàyẹ̀wò àkópọ̀ àkọọ́lẹ̀ rẹ, èyí tó fi Àdírẹ́sì Ìṣọ̀kan (Unified Address) rẹ àti Àdírẹ́sì Gbangba (Transparent address) rẹ hàn.
5. Dúró kí ìmúṣiṣẹpọ̀ parí kí o tó lo Àpò Owó náà.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Fi owó sínú Àpò Owó rẹ

- **Ṣe swap ETH fún ZEC.** Lo iṣẹ́ kan bíi LeoDex, kí o sì fi ZEC ránṣẹ́ sí Àdírẹ́sì rẹ tí a dáàbò bò.
- **Yọ owó kúrò lórí Pẹpẹ Pàṣípààrọ̀.** Fi ZEC tí o rà ránṣẹ́ sí Àdírẹ́sì rẹ WebZjs tí a dáàbò bò.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Máa lo ààbò ìpamọ́.** Lo Àdírẹ́sì rẹ tí a dáàbò bò fún Àṣírí pípé.

## 5. Firanṣẹ́ àti gba ZEC

1. Nínú WebZjs, ṣí **Gbigbe Ìwọ̀ntúnwọ̀nsì**.
2. Tẹ **Àdírẹ́sì olùgbà tí a dáàbò bò** àti **iye** náà.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Jẹ́rìí sí Ìṣípò Owó (transaction) náà nípa fífi ọwọ́ sí i nínú MetaMask.

Owó tí o gbà yóò hàn nínú WebZjs nígbà tí a bá jẹ́rìí sí Ìṣípò Owó náà.

## 6. Ṣàyẹ̀wò kí o sì yanjú ìṣòro

MetaMask kò ṣe àtòkọ ZEC ní tààràtà, nítorí náà ṣàyẹ̀wò **WebZjs** fún ìwọ̀ntúnwọ̀nsì tuntun rẹ. Tí nǹkan kan bá lọ́nà àìtọ́:

- Jẹ́rìí pé o fi ChainSafe Snap òṣìṣẹ́ sí ẹ̀rọ.
- Ṣàyẹ̀wò pé àwọn ètò nẹ́tíwọ́ọ̀kì rẹ tọ́.
- Ṣàyẹ̀wò pé ọ̀nà Àdírẹ́sì náà tọ́.
- Tún sopọ̀ nípa lílo **Sopọ̀ mọ́ Snap** tí ó bá yẹ.

> **Ìmọ̀ràn ààbò.** Fi ChainSafe Snap tí a ṣe àyẹ̀wò rẹ̀ nìkan sí ẹ̀rọ, kí o sì ṣàyẹ̀wò àwọn àṣẹ ìyọ̀nda rẹ̀ kí o tó fọwọ́ sí wọn.

## 7. Ṣàyẹ̀wò àwọn apá Àdírẹ́sì rẹ

1. Ṣí apá **Gbà**. Àdírẹ́sì Ìṣọ̀kan rẹ máa ń hàn níbẹ̀ ní àtìgbàdégbà.
2. Daakọ rẹ, kí o sì lẹ̀ mọ́ ọ sínú ọ̀pá ìṣàwárí ti [ZecBlock](https://zecblock.com).
3. Olùṣàwárí náà ṣe àtòkọ gbogbo àwọn apá Àdírẹ́sì Ìṣọ̀kan náà: **Orchard**, **Sapling** àti àwọn Àdírẹ́sì Gbangba.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Ó dára láti mọ̀

- Ẹ̀rí proof tí a dáàbò bò lè gba àkókò díẹ̀. WebAssembly ń ṣe ìṣírò náà nínú ẹ̀rọ aṣàwárí rẹ.
- Ìmúpadàbọ̀ rọrùn: fi MetaMask àti Snap sí ẹ̀rọ, lẹ́yìn náà kó ọ̀rọ̀ ìmúpadàbọ̀ rẹ tó ti wà tẹ́lẹ̀ wọlé.
- Snap máa ń yan ZEC tí a dáàbò bò gẹ́gẹ́ bí àtìgbàdégbà. Àwọn Àdírẹ́sì Gbangba kì í ṣe ohun tí ó dá lé.
- Lo [zecblock.com](https://zecblock.com) láti jẹ́rìí sí àwọn Ìṣípò Owó.
