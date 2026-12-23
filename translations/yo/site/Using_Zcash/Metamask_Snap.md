<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# MetaMask Zcash Snap Ìtọ́sọ́nà Ìṣọ̀kan

> Di mọ́ ZEC Tí a dáàbò bò, kí o sì fi ránṣẹ́ láti inú àfikún aṣàwákiri MetaMask, nípa lílo ChainSafe’s Zcash Snap àti Àpò Owó wẹ́ẹ̀bù WebZjs.

## TL;DR

* ChainSafe Zcash Snap ń fi ZEC Tí a dáàbò bò kún MetaMask lórí kọ̀ǹpútà (Chrome, Edge, Firefox). Kò sí ìṣètò sọ́fítíwè Zcash mìíràn tó yẹ.
* A máa ń yọ àwọn kọ́kọ́rọ́ Zcash rẹ láti inú gbólóhùn ìmúpadàbọ̀ MetaMask rẹ. Gbólóhùn kan náà yìí ló ń dáàbò bo ETH rẹ àti ZEC rẹ báyìí.
* O ń ṣàkóso ZEC nípasẹ̀ Àpò Owó WebZjs ní webzjs.red.dev, kì í ṣe nínú àkójọ ohun-ìní tirẹ̀ MetaMask.
* Àdírẹ́sì àpapọ̀ kan ni àkọọ́lẹ̀ rẹ yóò rí gbà, nítorí náà àwọn tó ń fi owó ránṣẹ́ sí ọ yóò san án sí Púùlù tó ní àṣírí jù lọ tí wọ́n lè lò.
* Fi owó sínú rẹ nípa swap (fún àpẹẹrẹ, ETH sí ZEC) tàbí nípa yíyọ ZEC kúrò ní ilé paṣípààrọ̀ sí àdírẹ́sì rẹ tí a dáàbò bò.
* Ìmúpadàbọ̀: tún MetaMask àti Snap ṣe ìṣètò, lẹ́yìn náà kó gbólóhùn ìmúpadàbọ̀ tó wà tẹ́lẹ̀ wọlé.

## Àlàyé Pàtàkì

MetaMask Snap jẹ́ àfikún kékeré tí a fi sí àyíká ìdáàbòbò, tó ń kọ́ MetaMask nípa blockchain tuntun kan. Zcash Snap, tí ChainSafe kọ́ tí Hacken sì ṣe àyẹ̀wò rẹ̀, ń jẹ́ kí MetaMask yọ àwọn kọ́kọ́rọ́ Zcash láti inú gbólóhùn ìmúpadàbọ̀ tó ti wà tẹ́lẹ̀ rẹ, kí o sì fọwọ́ sí àwọn ìṣípò Owó Zcash.

MetaMask fúnra rẹ̀ kì í fi ìwọ̀ntúnwọ̀nsì ZEC hàn. Dípò bẹ́ẹ̀, Àpò Owó wẹ́ẹ̀bù WebZjs so mọ́ Snap, ó bá nẹ́tíwọ́ọ̀kì Zcash mu nípasẹ̀ olupin lightwalletd, ó sì fi àwọn àdírẹ́sì àti ìwọ̀ntúnwọ̀nsì rẹ hàn. A ṣe ìṣirò proof tí a dáàbò bò nínú aṣàwákiri rẹ pẹ̀lú WebAssembly; ìdí nìyẹn tí fífi ránṣẹ́ fi lè gba àkókò díẹ̀.

Àwọn ìgbésẹ̀ tó wà ní ìsàlẹ̀ yìí ṣàlàyé bí a ṣe ń fi Snap sí i, so WebZjs pọ̀, fi owó sínú Àpò Owó, fi ránṣẹ́ àti gba owó, àti ṣàyẹ̀wò àwọn apá àdírẹ́sì àpapọ̀ rẹ.

## Ìtọ́sọ́nà Kíkún

Fún ìtọ́sọ́nà kíkún àti àlàyé àwòrán, wo ìtọ́sọ́nà [**YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw) yìí: 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Bí a ṣe ń lo ZEC lórí MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask ti ń ṣe àtìlẹ́yìn fún **Zcash Tí a dáàbò bò (ZEC)** nípasẹ̀ **ChainSafe Zcash Snap**, èyí tó jẹ́ kí o fi ZEC aládàáni ránṣẹ́, gba wọlé, kí o sì ṣàkóso wọn tààrà nínú Àpò Owó aṣàwákiri rẹ. **Hacken** ṣe àyẹ̀wò rẹ̀, a sì ṣe àkójọ rẹ̀ nínú **Àkójọ Snaps òṣìṣẹ́ ti MetaMask**; kò nílò **sọ́fítíwè Zcash mìíràn** - MetaMask àti Snap nìkan ni ó nílò.

---

## **Àwọn Ohun Tó Ṣáájú**


> [**Àfikún MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (kọ̀ǹpútà nìkan) - Chrome, Edge, tàbí Firefox.
> MetaMask Àkọọ́lẹ̀ - Dáàbò bo gbólóhùn Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ; Snap yọ àwọn kọ́kọ́rọ́ Zcash láti inú rẹ.  
> Ìsopọ̀ Íńtánẹ́ẹ̀tì Dúróṣinṣin - Fún mímúṣiṣẹpọ̀ pẹ̀lú nẹ́tíwọ́ọ̀kì Zcash.  
> Owó - ETH láti ṣe swap sí ZEC tàbí ZEC láti ilé paṣípààrọ̀.

> **Ìmọ̀ràn:** Dáàbò bo gbólóhùn ìmúpadàbọ̀ MetaMask rẹ - ó ń ṣàkóso ETH àti ZEC rẹ.

---

## **1. Fi Zcash Snap Sì I**

1. Lọ sí [**Àkójọ Snaps MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Wá [**“Zcash Àpò Owó WebZjs”**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) tàbí [**“WebZjs Zcash Snap”**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Tẹ **Fi Sì I/Fi Kún MetaMask**.
4. Fọwọ́ sí àwọn àṣẹ ìyọ̀nda bíi:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Kò Sí Nẹ́tíwọ́ọ̀kì Tí A Ó Fi Kún Un**

O kò nílò láti fi nẹ́tíwọ́ọ̀kì Zcash kún MetaMask. Fọ́ọ̀mù **Fi Nẹ́tíwọ́ọ̀kì Kún** ti MetaMask gba àwọn ibi ìparí RPC irú Ethereum (EVM) nìkan, ó sì ń ṣàyẹ̀wò chain ID ti ọ̀kọ̀ọ̀kan. Zcash kò ní èyíkéyìí nínú wọn, nítorí náà a kọ olupin Zcash sílẹ̀ pẹ̀lú ìfiránṣẹ́ “Kò lè gba chain ID. Ṣé URL RPC rẹ tọ́?”. Snap àti Àpò Owó WebZjs ń so mọ́ Zcash fúnra wọn.

Àpò Owó WebZjs ń dé ọ̀dọ̀ Zcash nípasẹ̀ `https://zjs.zec.rocks/mainnet`, olupin lightwalletd tó bá WebZjs mu (gRPC-web), tí [zec.rocks](https://zec.rocks) (@emersonian) ń ṣiṣẹ́. Fún testnet, lo `https://zjs.zec.rocks/testnet`. Bí o bá ń ṣiṣẹ́ Àpò Owó wẹ́ẹ̀bù WebZjs fúnra rẹ, èyí ni iye tí o gbọ́dọ̀ ṣètò fún `LIGHTWALLETD_PROXY`.

---

## **3. So Mọ́ Àpò Owó WebZjs**

1. Ṣèbẹ̀wò sí [webzjs.red.dev](https://webzjs.red.dev), ojúlé Àpò Owó tí a ṣe àkójọ rẹ̀ fún Snap yìí nínú Àkójọ Snaps MetaMask. Ojúlé webzjs.chainsafe.dev àtijọ́ ń béèrè fún Snap mìíràn tí MetaMask kọ̀ láti fi sí i (“Snap náà kò sí lórí àkójọ ìfọwọ́sí”).  
2. Tẹ **So Mọ́ MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Fọwọ́ sí ìsopọ̀ náà.  
4. Wo àkótán àkọọ́lẹ̀ Zcash rẹ, èyí tó ní:
   - Àwọn àdírẹ́sì àpapọ̀ àti Àdírẹ́sì Gbangba nínú

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Dúró kí ìmúṣiṣẹpọ̀ parí.




---

## **4. Fi Owó Sínú Àpò Owó Rẹ**

> **Ṣe swap ETH -> ZEC** - Lo àwọn iṣẹ́ bíi **LeoDex**, kí o sì fi ránṣẹ́ sí àdírẹ́sì rẹ tí a dáàbò bò.  
> **Yíyọ Owó Kúrò ní Ilé Paṣípààrọ̀** - Yọ ZEC tí o rà sí àdírẹ́sì rẹ tí a dáàbò bò WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Lo àwọn àdírẹ́sì tí a dáàbò bò (z) fún **àṣírí pípé**.

---

## **5. Fi ZEC Ránṣẹ́ / Gba Wọlé**

1. Nínú **WebZjs**, lọ sí **Gbe Ìwọ̀ntúnwọ̀nsì**.  
2. Tẹ àwọn wọ̀nyí sínú:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Jẹ́rìí sí ìṣípò Owó nínú MetaMask (fọwọ́ sí ìṣípò Owó náà).  
5. Owó tí o gbà yóò hàn nínú WebZjs lẹ́yìn ìmúdájú.

---

## **6. Ṣàyẹ̀wò / Ṣàtúnṣe Ìṣòro**

> Ṣàyẹ̀wò **WebZjs** fún ìwọ̀ntúnwọ̀nsì tuntun **(MetaMask kò tíì ṣe àkójọ ZEC tààrà)** .  
> Bí ìṣòro bá ṣẹlẹ̀:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Ìmọ̀ràn Ààbò:** Fi **Àpò Owó Zcash WebZjs Snap tí a ṣe àyẹ̀wò rẹ̀** nìkan sí i láti inú Àkójọ Snaps MetaMask; ṣàyẹ̀wò àwọn àṣẹ ìyọ̀nda kí o tó fọwọ́ sí wọn.

---

## **7. Ṣàyẹ̀wò Àwọn Apá Àdírẹ́sì**

1. Lọ sí apá **Gba** - Àdírẹ́sì Àpapọ̀ rẹ yóò hàn níbẹ̀ láìsí pé o ṣe ohunkóhun.  
2. Daakọ Àdírẹ́sì Àpapọ̀ náà, kí o sì ṣèbẹ̀wò sí [Zcash Àwákiri Búlọ́ọ̀kù](https://mainnet.zcashexplorer.app/).  
3. Lẹ̀ àdírẹ́sì Àpapọ̀ rẹ sínú àpótí ìwá kiri.  
4. O máa rí gbogbo àwọn apá Àdírẹ́sì Àpapọ̀ náà, èyí tó ní:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Àwọn Àfikún Àkíyèsí**

> Lo [**ẹ̀dà MetaMask tuntun jù lọ**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) - ìtújáde fún gbogbo ènìyàn ń ṣe àtìlẹ́yìn fún Snaps.  
> Proof tí a dáàbò bò lè gba àkókò; WebAssembly ló ń ṣe ìṣirò náà nínú aṣàwákiri.  
> Ìmúpadàbọ̀ rọrùn, fi MetaMask àti Snap sí i, lẹ́yìn náà kó Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ tó ti wà tẹ́lẹ̀ wọlé.  
> Snap ń ṣe àtìlẹ́yìn fún **ZEC Tí a dáàbò bò** ní pàtàkì; àwọn àdírẹ́sì gbangba **kì í ṣe ohun tí a dojú kọ**.  
> Lo [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) fún ìmúdájú ìṣípò Owó.
