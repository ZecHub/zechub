<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Jagorar Haɗa MetaMask Zcash Snap

> Riƙe kuma aika ZEC masu kariya ta sirri daga ƙarin manhajar burauzar MetaMask, ta amfani da Zcash Snap na ChainSafe da wallet ɗin yanar gizo na WebZjs.

## A Taƙaice

* ChainSafe Zcash Snap yana ƙara ZEC masu kariya ta sirri zuwa MetaMask a kwamfutar tebur (Chrome, Edge, Firefox). Ba a buƙatar wata manhajar Zcash dabam.
* Ana samar da makullin Zcash ɗinku daga jumlolin dawowa da wallet na MetaMask. Wannan jimla ɗaya yanzu tana kare ETH ɗinku da ZEC ɗinku.
* Kuna sarrafa ZEC ta wallet ɗin WebZjs a webzjs.chainsafe.dev, ba cikin jerin kadarorin MetaMask ba.
* Asusunku yana samun adireshin bai ɗaya, don haka masu aikawa suna biyan ku ta pool mafi kariya ta sirri da suke tallafawa.
* Ku cika wallet ɗin ta hanyar yin swap (misali, ETH zuwa ZEC) ko cire ZEC daga wani dandali na cinikin kudaden dijital zuwa adireshin karbar kudi mai kariya ta sirri.
* Maido da wallet: sake shigar da MetaMask da Snap, sannan ku shigo da jumlolin dawowa da wallet ɗin da kuke da su.

## Babban Bayani

MetaMask Snap ƙarin manhaja ce ƙarama mai zaman kanta a keɓaɓɓen yanayi, wadda ke koya wa MetaMask sabuwar sarkar tubalan. Zcash Snap, wanda ChainSafe ya gina kuma Hacken ta tantance, yana ba MetaMask damar samar da makullan Zcash daga jumlolin dawowa da wallet ɗinku na yanzu da kuma sanya hannu kan mu'amalar kudi ta Zcash.

MetaMask da kansa ba ya nuna ma'aunin ZEC. Maimakon haka, wallet ɗin yanar gizo na WebZjs yana haɗuwa da Snap, yana daidaita bayanai da hanyar sadarwar Zcash ta uwar garken lightwalletd, sannan yana nuna adireshoshinku da ma'auninku. Ana lissafa proofs masu kariya ta sirri a cikin burauzarku da WebAssembly, shi ya sa aika kuɗi kan ɗauki ɗan lokaci.

Matakan da ke ƙasa sun ƙunshi shigar da Snap, haɗa WebZjs, cika wallet da kuɗi, aikawa da karɓa, da kuma duba sassan adireshin bai ɗaya.

## Cikakkiyar Jagora

Don ganin cikakken bayani kan matakan da kuma misali na gani, ku kalli wannan [**jagorar YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Yadda ake amfani da ZEC a kan Metamask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask yanzu yana tallafa wa **Zcash masu kariya ta sirri (ZEC)** ta hanyar **ChainSafe-ɗin da Zcash Snap suka haɓaka**, yana ba ku damar aikawa, karɓa, da sarrafa ZEC masu sirri kai tsaye cikin wallet ɗin burauzarku. **Hacken** ta tantance shi kuma an jera shi a **Jerin Snaps na hukuma na MetaMask**; ba ya buƙatar **wata manhajar Zcash dabam** - MetaMask da Snap kaɗai ake buƙata.

---

## **Abubuwan da ake buƙata**


> [**Ƙarin manhajar MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (na kwamfutar tebur kawai) - Chrome, Edge, ko Firefox.
> Asusun MetaMask - An adana jumlolin dawowa da wallet; Snap yana samar da makullan Zcash daga gare su.  
> Haɗin Intanet mai ƙarfi - Don daidaita bayanai da hanyar sadarwar Zcash.  
> Kuɗi - ETH don yin swap zuwa ZEC ko ZEC daga dandali na cinikin kudaden dijital.

> **Shawara:** Ku kare jumlolin dawowa da wallet na MetaMask - suna sarrafa ETH da ZEC.

---

## **1. Shigar da Zcash Snap**

1. Je zuwa **Jerin Snaps na MetaMask**[](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Nemo [**"Zcash Wallet na WebZjs"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) ko [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Danna **Shigar/Ƙara zuwa MetaMask**.
4. Amince da izini kamar:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. (Na zaɓi) Ƙara Hanyar Sadarwar Zcash**

A cikin MetaMask, zaɓi **Ƙara Hanyar Sadarwa** sannan ku shigar da:

Don **SmartChain na BNB**;
```markdown
-  Name: BNB Smart Chain
-  RPC URL: https://bsc-dataseed.binance.org
-  Chain ID: 56
-  Symbol: BNB
-  Block Explorer URL: https://bscscan.com
```
Wannan yana ba da damar nuna bayanan hanyar sadarwa da hanyoyin mahaɗin mai bincike.
![Add-a-custom-Net....](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

Don **Babban Hanyar Sadarwar Zcash**;
```markdown
- Name: Zcash Mainnet  
- RPC URL: https://zjs.zec.rocks 
- Symbol: ZEC
```
`https://zjs.zec.rocks` uwar garken lightwalletd ne mai jituwa da WebZjs (gRPC-web), wanda [zec.rocks](https://zec.rocks) (@emersonian) ke sarrafawa. Don testnet, ku yi amfani da `https://zjs.zec.rocks/testnet`. Idan kuna tafiyar da wallet ɗin yanar gizo na WebZjs da kanku, wannan ita ce ƙimar da za ku saita wa `LIGHTWALLETD_PROXY`.

---

## **3. Haɗa da Wallet ɗin ChainSafe WebZjs**

1. Ziyarci [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).  
2. Danna **Haɗa MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Amince da haɗin.  
4. Duba taƙaitaccen bayani kan asusun Zcash ɗinku, wanda ya haɗa da:
   - Adireshoshin bai ɗaya da adireshin bayyane ga jama'a

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Jira har sai an kammala daidaita bayanai.




---

## **4. Cika Wallet ɗinku**

> **Yin swap ETH -> ZEC** - Ku yi amfani da ayyuka kamar **LeoDex** sannan ku aika kuɗin zuwa adireshin karbar kudi mai kariya ta sirri.  
> **Cire kuɗi daga dandali na cinikin kudaden dijital** - Ku cire ZEC da kuka saya zuwa adireshin karbar kudi mai kariya ta sirri na WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Ku yi amfani da adireshoshin (z) masu kariya ta sirri don samun **cikakken sirrin kudi**.

---

## **5. Aika / Karɓar ZEC**

1. A cikin **WebZjs**, je zuwa **Canja Ma'auni**.  
2. Shigar da:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Tabbatar da mu'amalar kudi a cikin MetaMask (ku sanya wa mu'amalar kudin hannu).  
5. Kuɗin da aka karɓa za su bayyana a cikin WebZjs bayan tabbatarwa.

---

## **6. Tabbatarwa / Magance Matsaloli**

> Ku duba **WebZjs** don ganin ma'aunin kuɗi da aka sabunta **(MetaMask bai jera ZEC kai tsaye ba)** .  
> Idan matsala ta taso:
  ```
  - Confirm you have the official ChainSafe Snap.  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Shawarar Tsaro:** Ku shigar da **ChainSafe Snap da aka tantance** kawai; ku duba izini kafin amincewa.

---

## **7. Duba Sassan Adireshi**

1. Je zuwa sashen **Karɓa** - Adireshin bai ɗaya naku zai bayyana kai tsaye.  
2. Kwafi Adireshin bai ɗaya sannan ku ziyarci **Mai Binciken Block na Zcash**[](https://mainnet.zcashexplorer.app/).  
3. Manna Adireshin bai ɗaya a sandar bincike.  
4. Yanzu za ku ga dukkan sassan Adireshin bai ɗaya, waɗanda suka haɗa da:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Ƙarin Bayani**

> Ku yi amfani da **sabuwar sigar MetaMask**[](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) - sigar da aka fitar ga jama'a tana tallafa wa Snaps.  
> Proofs masu kariya ta sirri na iya ɗaukar lokaci, WebAssembly ne ke yin lissafin a cikin burauza.  
> Maido da wallet yana da sauƙi, ku shigar da MetaMask da Snap, sannan ku shigo da jumlolin dawowa da wallet ɗin da kuke da su.  
> Snap yana zaɓar **ZEC mai kariya ta sirri** kai tsaye; adireshoshin bayyane ga jama'a **ba su ne abin da aka fi mayar da hankali a kai ba**.  
> Ku yi amfani da [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) don tabbatar da mu'amalar kudi.
