<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Jagorar Haɗa MetaMask Zcash Snap

> Riƙe da aika ZEC masu kariya ta sirri daga ƙarin MetaMask na burauza, ta amfani da Zcash Snap na ChainSafe da wallet ɗin yanar gizo na WebZjs.

## A Taƙaice

* ChainSafe Zcash Snap yana ƙara ZEC masu kariya ta sirri zuwa MetaMask a kwamfutar tebur (Chrome, Edge, Firefox). Ba a buƙatar wata manhajar Zcash ta daban.
* Ana samo makullin Zcash ɗinku daga jumlolin dawowa da wallet na MetaMask. Yanzu wannan jumla ɗaya ce ke kare duka ETH ɗinku da ZEC ɗinku.
* Kuna sarrafa ZEC ta wallet ɗin WebZjs a webzjs.red.dev, ba cikin jerin kadarorin MetaMask ba.
* Asusunku yana samun adireshin bai ɗaya, don haka masu aikawa za su biya ku ta pool mafi sirri da suke tallafawa.
* Ku saka kuɗi a ciki ta hanyar swap (misali ETH zuwa ZEC) ko ta hanyar cire ZEC daga dandali na cinikin kudaden dijital zuwa adireshin karbar kudi ɗinku mai kariya ta sirri.
* Maido da asusu: sake girka MetaMask da Snap, sannan ku shigo da jumlolin dawowa da wallet ɗinku da kuke da su.

## Bayani na Asali

MetaMask Snap ƙaramin ƙari ne mai aiki a keɓe, wanda ke koya wa MetaMask amfani da sabuwar sarkar tubalan. Zcash Snap, wanda ChainSafe suka ƙera kuma Hacken ta tantance shi, yana ba MetaMask damar samo makullan Zcash daga jumlolin dawowa da wallet ɗinku da kuke da su, da kuma sanya hannu kan mu'amalar kudin Zcash.

MetaMask kansa ba ya nuna ma'aunin ZEC. Maimakon haka, wallet ɗin yanar gizo na WebZjs yana haɗuwa da Snap, yana daidaita bayanai da hanyar sadarwar Zcash ta uwar garken lightwalletd, sannan ya nuna adireshoshinku da ma'auninku. Ana lissafa proofs masu kariya ta sirri a burauzarku ta amfani da WebAssembly, shi ya sa aika kuɗi kan ɗauki ɗan lokaci.

Matakan da ke ƙasa sun ƙunshi girka Snap, haɗa WebZjs, saka kuɗi a wallet, aikawa da karɓa, da duba sassan adireshin bai ɗayanku.

## Cikakkiyar Jagora

Don cikakken bayani kan matakai da na gani, ku kalli wannan [**jagorar YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Yadda ake amfani da ZEC a kan MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

Yanzu MetaMask yana tallafa wa **Zcash masu kariya ta sirri (ZEC)** ta hanyar **ChainSafe Zcash Snap da suka ƙera**, yana ba ku damar aikawa, karɓa da sarrafa ZEC masu sirri kai tsaye a wallet ɗin burauzarku. **Hacken** ta tantance shi, kuma an jera shi a **Jerin Snaps na hukuma na MetaMask**, kuma **ba ya buƙatar manhajar Zcash ta daban** - MetaMask da Snap kawai.

---

## **Abubuwan da ake buƙata**


> [**Ƙarin MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (na kwamfutar tebur kawai) - Chrome, Edge, ko Firefox.
> Asusun MetaMask - An adana jumlolin dawowa da wallet lafiya; Snap yana samo makullan Zcash daga gare su.  
> Haɗin Intanet Mai Ɗorewa - Don daidaita bayanai da hanyar sadarwar Zcash.  
> Kuɗi - ETH don yin swap zuwa ZEC ko ZEC daga dandali na cinikin kudaden dijital.

> **Shawara:** Ku kare jumlolin dawowa da wallet na MetaMask - su ne ke sarrafa ETH ɗinku da ZEC.

---

## **1. Sanya Zcash Snap**

1. Je zuwa [**Jerin Snaps na MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Nemi [**"Zcash Wallet na WebZjs"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) ko [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Danna **Sanya/Ƙara zuwa MetaMask**.
4. Amince da izini kamar:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Babu Hanyar Sadarwa da za a Ƙara**

Ba kwa buƙatar ƙara hanyar sadarwar Zcash a cikin MetaMask. Fom ɗin **Ƙara Hanyar Sadarwa** na MetaMask yana karɓar wuraren RPC irin na Ethereum (EVM) kawai, kuma yana duba ID ɗin chain na kowannensu. Zcash ba shi da ɗaya daga cikinsu, don haka ana ƙin uwar garken Zcash da saƙon "Could not fetch chain ID. Is your RPC URL correct?". Snap da wallet ɗin WebZjs suna haɗuwa da Zcash da kansu.

Wallet ɗin WebZjs yana isa ga Zcash ta hanyar `https://zjs.zec.rocks/mainnet`, uwar garken lightwalletd mai dacewa da WebZjs (gRPC-web), wadda [zec.rocks](https://zec.rocks) (@emersonian) ke gudanarwa. Don testnet, ku yi amfani da `https://zjs.zec.rocks/testnet`. Idan kuna gudanar da wallet ɗin yanar gizo na WebZjs da kanku, wannan ita ce ƙimar da za ku saita a matsayin `LIGHTWALLETD_PROXY`.

---

## **3. Haɗa da Wallet ɗin WebZjs**

1. Ziyarci [webzjs.red.dev](https://webzjs.red.dev), shafin wallet ɗin da aka jera wa wannan Snap a cikin Jerin Snaps na MetaMask. Tsohon shafin webzjs.chainsafe.dev yana neman wani Snap dabam wanda MetaMask ya ƙi girkawa ("The snap is not on the allowlist").  
2. Danna **Haɗa MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Amince da haɗin.  
4. Duba taƙaitaccen bayanin asusun Zcash ɗinku, wanda ya haɗa da:
   - Adireshoshin bai ɗaya da adireshin bayyane ga jama'a

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Jira har sai an gama daidaita bayanai.




---

## **4. Saka Kuɗi a Wallet Ɗinku**

> **Yi swap ETH -> ZEC** - Ku yi amfani da ayyuka kamar **LeoDex** sannan ku aika zuwa adireshin karbar kudi ɗinku mai kariya ta sirri.  
> **Cire Kuɗi daga Dandali na Cinikin Kudaden Dijital** - Ku cire ZEC ɗin da kuka saya zuwa adireshin karbar kudi ɗinku na WebZjs mai kariya ta sirri.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Ku yi amfani da adireshoshin (z) masu kariya ta sirri don **cikakken sirrin kudi**.

---

## **5. Aika / Karɓar ZEC**

1. A cikin **WebZjs**, je zuwa **Canja Ma'auni**.  
2. Shigar da:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Tabbatar da mu'amalar kudin a cikin MetaMask (ku sanya hannu kan mu'amalar kudin).  
5. Kuɗin da aka karɓa za su bayyana a cikin WebZjs bayan an tabbatar da su.

---

## **6. Tabbatarwa / Magance Matsaloli**

> Ku duba **WebZjs** don ganin sabbin ma'aunai **(MetaMask bai jera ZEC kai tsaye ba)** .  
> Idan matsaloli suka faru:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Shawarar Tsaro:** Ku girka **Wallet ɗin Zcash WebZjs Snap da aka tantance** daga Jerin Snaps na MetaMask kawai; ku duba izini kafin amincewa.

---

## **7. Duba Sassan Adireshi**

1. Je zuwa sashen **Karɓa** - za a nuna Adireshin Bai Ɗaya ta tsohuwa.  
2. Kwafi Adireshin Bai Ɗaya sannan ku ziyarci [Zcash Mai Binciken Tubalin Bayanan](https://mainnet.zcashexplorer.app/).  
3. Manna Adireshin Bai Ɗaya a cikin akwatin bincike.  
4. Yanzu za ku ga dukkan sassan Adireshin Bai Ɗaya, waɗanda suka haɗa da:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Ƙarin Bayani**

> Ku yi amfani da [**sabuwar sigar MetaMask**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) - sigar da aka fitar ga jama'a tana tallafa wa Snaps.  
> Proofs masu kariya ta sirri na iya ɗaukar lokaci; WebAssembly yana yin lissafin a cikin burauza.  
> Maido da asusu yana da sauƙi; ku girka MetaMask da Snap, sannan ku shigo da seed ɗinku da kuke da shi.  
> Snap yana saita **ZEC masu kariya ta sirri** ta tsohuwa; adireshoshin bayyane ga jama'a **ba su ne abin da aka fi mayar da hankali a kai ba**.  
> Ku yi amfani da [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) don tabbatar da mu'amalar kudi.
