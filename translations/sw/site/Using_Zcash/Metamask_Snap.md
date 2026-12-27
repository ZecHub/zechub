<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# MetaMask Zcash Snap Mwongozo wa Muunganisho

> Hifadhi na utume ZEC za faragha kutoka kwenye kiendelezi cha kivinjari cha MetaMask, ukitumia Snap Zcash ya ChainSafe na pochi ya wavuti ya WebZjs.

## Muhtasari

* ChainSafe Zcash Snap huongeza ZEC za faragha kwenye MetaMask kwenye kompyuta za mezani (Chrome, Edge, Firefox). Hakuna programu tofauti ya Zcash inayohitajika.
* Funguo zako za Zcash hutokana na maneno yako ya kurejesha pochi ya MetaMask. Maneno hayo sasa hulinda ETH yako na ZEC yako.
* Unasimamia ZEC kupitia pochi ya WebZjs kwenye webzjs.red.dev, wala si katika orodha ya mali ya MetaMask.
* Akaunti yako hupata anwani ya pamoja, kwa hivyo wanaokutumia hulipa katika bwawa la faragha zaidi wanalounga mkono.
* Weka fedha kwa kubadilisha (kwa mfano ETH kuwa ZEC) au kwa kutoa ZEC kutoka soko la kubadilishana sarafu kwenda kwenye anwani yako ya faragha.
* Kurejesha: Sakinisha tena MetaMask na Snap, kisha uingize maneno yako ya awali ya kurejesha pochi.

## Maelezo ya Msingi

MetaMask Snap ni programu-jalizi ndogo iliyotengwa kwenye mazingira salama, inayofundisha MetaMask blockchain mpya. Zcash Snap, iliyoundwa na ChainSafe na kukaguliwa na Hacken, huwezesha MetaMask kutoa funguo za Zcash kutoka kwenye maneno yako ya awali ya kurejesha pochi na kusaini miamala ya Zcash.

MetaMask yenyewe haionyeshi salio la ZEC. Badala yake, pochi ya wavuti ya WebZjs huunganishwa na Snap, husawazisha data na mtandao wa Zcash kupitia seva ya lightwalletd, na huonyesha anwani na salio lako. Mathibitisho ya faragha huhesabiwa kwenye kivinjari chako kwa kutumia WebAssembly, ndiyo maana utumaji unaweza kuchukua muda mfupi.

Hatua zilizo hapa chini zinaeleza jinsi ya kusakinisha Snap, kuunganisha WebZjs, kuweka fedha kwenye pochi, kutuma na kupokea, na kukagua sehemu za anwani yako ya pamoja.

## Mwongozo Kamili

Kwa maelekezo kamili ya hatua kwa hatua na maelezo ya kuona, tazama mwongozo huu wa [**YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw):

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Jinsi ya kutumia ZEC kwenye MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask sasa inasaidia **Zcash za faragha (ZEC)** kupitia **ChainSafe iliyotengeneza Zcash Snap**, na kukuwezesha kutuma, kupokea na kusimamia ZEC za faragha moja kwa moja kwenye pochi yako ya kivinjari. Imekaguliwa na **Hacken** na kuorodheshwa katika **Saraka rasmi ya Snaps ya MetaMask**, haihitaji **programu tofauti ya Zcash**—unahitaji tu MetaMask na Snap.

---

## **Mahitaji ya Awali**


> [**Kiendelezi cha MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (kompyuta za mezani pekee)—Chrome, Edge, au Firefox.
> Akaunti ya MetaMask—maneno ya kurejesha pochi yamehifadhiwa salama; Snap hutengeneza funguo za Zcash kutokana nayo.  
> Muunganisho thabiti wa Intaneti—kwa kusawazisha data na mtandao wa Zcash.  
> Fedha—ETH ya kubadilisha kuwa ZEC au ZEC kutoka soko la kubadilishana sarafu.

> **Kidokezo:** Linda maneno yako ya kurejesha pochi ya MetaMask—yanadhibiti ETH na ZEC.

---

## **1. Sakinisha Zcash Snap**

1. Nenda kwenye [**Saraka ya Snaps ya MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Tafuta [**"Pochi ya Zcash WebZjs"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) au [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Bofya **Sakinisha/Ongeza kwenye MetaMask**.
4. Idhinisha ruhusa kama vile:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Hakuna Mtandao wa Kuongeza**

Huhitaji kuongeza mtandao wa Zcash kwenye MetaMask. Fomu ya **Ongeza Mtandao** ya MetaMask hukubali tu sehemu za mwisho za RPC za mtindo wa Ethereum (EVM) na hukagua kila moja ili kupata kitambulisho cha mnyororo. Zcash haina mojawapo, kwa hivyo seva ya Zcash hukataliwa kwa ujumbe "Could not fetch chain ID. Is your RPC URL correct?". Snap na pochi ya WebZjs huunganishwa na Zcash zenyewe.

Pochi ya WebZjs hufikia Zcash kupitia `https://zjs.zec.rocks/mainnet`, seva ya lightwalletd inayooana na WebZjs (gRPC-web), inayoendeshwa na [zec.rocks](https://zec.rocks) (@emersonian). Kwa testnet, tumia `https://zjs.zec.rocks/testnet`. Ukiendesha pochi ya wavuti ya WebZjs mwenyewe, weka thamani hii kama `LIGHTWALLETD_PROXY`.

---

## **3. Unganisha kwenye Pochi ya WebZjs**

1. Tembelea [webzjs.red.dev](https://webzjs.red.dev), tovuti ya pochi iliyoorodheshwa kwa Snap hii katika Saraka ya Snaps ya MetaMask. Tovuti ya zamani ya webzjs.chainsafe.dev inaomba Snap tofauti ambayo MetaMask inakataa kusakinisha ("The snap is not on the allowlist").  
2. Bofya **Unganisha MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Idhinisha muunganisho.  
4. Tazama muhtasari wa akaunti yako ya Zcash, unaojumuisha:
   - Anwani za pamoja na anwani ya uwazi

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Subiri usawazishaji wa data ukamilike.




---

## **4. Weka Fedha Kwenye Pochi Yako**

> **Badilisha ETH kuwa ZEC**—Tumia huduma kama **LeoDex** na utume kwenye anwani yako ya faragha.  
> **Kutoa kutoka Soko la Kubadilishana Sarafu**—Toa ZEC ulizonunua kwenda kwenye anwani yako ya faragha ya WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Tumia anwani za faragha (z) kwa **faragha kamili**.

---

## **5. Tuma / Pokea ZEC**

1. Katika **WebZjs**, nenda kwenye **Hamisha Salio**.  
2. Weka:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Thibitisha muamala katika MetaMask (saini muamala).  
5. Fedha zilizopokelewa zitaonekana kwenye WebZjs baada ya uthibitisho.

---

## **6. Thibitisha / Tatua Matatizo**

> Angalia **WebZjs** ili kuona salio lililosasishwa **(MetaMask haijaorodhesha ZEC moja kwa moja)**.  
> Matatizo yakitokea:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Dokezo la Usalama:** Sakinisha tu **Pochi ya Zcash WebZjs Snap iliyokaguliwa** kutoka kwenye Saraka ya Snaps ya MetaMask; kagua ruhusa kabla ya kuidhinisha.

---

## **7. Kagua Vipengele vya Anwani**

1. Nenda kwenye sehemu ya **Pokea**—Anwani yako ya Pamoja itaonyeshwa kwa chaguomsingi.  
2. Nakili Anwani ya Pamoja kisha tembelea [Zcash Kichunguzi cha Blockchain](https://mainnet.zcashexplorer.app/).  
3. Bandika Anwani yako ya Pamoja kwenye sehemu ya kutafutia.  
4. Sasa utaona vipengele vyote vya Anwani ya Pamoja, ambavyo ni pamoja na:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Maelezo ya Ziada**

> Tumia [**toleo la hivi punde la MetaMask**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)—toleo la umma linaunga mkono Snaps.  
> Mathibitisho ya faragha yanaweza kuchukua muda; WebAssembly hufanya hesabu ndani ya kivinjari.  
> Kurejesha ni rahisi: Sakinisha MetaMask na Snap, kisha uingize maneno yako ya awali ya kurejesha pochi.  
> Snap hutumia **ZEC za faragha** kwa chaguomsingi; anwani za uwazi **si lengo kuu**.  
> Tumia [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) kuthibitisha miamala.
