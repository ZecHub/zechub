# Zcash Testnet

## Menene Testnet na Zcash?

**Testnet na Zcash** sarkar blockchain ce mai tafiya a layi ɗaya da babban network na ainihi na Zcash (Mainnet), tana maimaita ainihin ƙa’idoji, dokoki, da tsarin mu'amalar kudi—amma tana da manyan bambance-bambance guda biyu:

1. **Kuɗaɗen ba su da darajar kuɗi ta ainihi**—ana kiransu **TAZ**, ba ZEC ba, kuma ana amfani da su ne kawai don gwaji.  
2. **Ana fara gwada sabunta dokokin Zcash, kayan aikin software, da manhaja a nan** kafin a tura su zuwa sarkar blockchain ta ainihi ta Zcash.  

A taƙaice, Testnet kamar **wurin gwaji ne ko yanayin gwaji** inda masu habbaka manhaja, masu binciken tsaro, da masu gina manhaja za su iya gwada ra’ayoyi ba tare da haɗarin asarar kuɗi na ainihi ba.


## Me Ya Sa Ake Da Testnet?

Testnet na da matuƙar muhimmanci ga habbaka blockchain, domin **sarkokin blockchain na ainihi kamar Zcash ba sa sauyawa**—da zarar an tabbatar da mu'amalar kudi a babban network, ba za a iya soke su ba. Testnet na samar da **kwafi mai aminci** don gwadawa, tantancewa, da gyara kurakuran fasali kafin a tura su zuwa Mainnet.

### Amfanin Testnet

#### 1. Habbaka Manhaja da Haɗa Tsaruka

Masu habbaka manhaja da ke gina wallet, dandalan musayar kuɗi, manhajojin hakar kudaden dijital, ko kayan aikin kare sirri za su iya gwada su a kan Testnet cikin aminci. Abubuwan da za a iya yi sun haɗa da:

- Aika da karɓar mu'amalar kudi  
- Hakar sabbin tubalan bayanai da kuɗaɗen TAZ marasa daraja  
- Gina mu’amalar mai amfani da API  
- Gwada fasalolin sirrin mu'amalar kudi (bayyane ga jama'a ko Mai kariya ta sirri)  

**Misali:**  
Kayan aikin software kamar [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) suna amfani da Testnet don samar da mu'amalar kudi da gwada ayyukan kadarorin sirri na Zcash.  

**Yanayin amfani na ainihi:**  
Mai habbaka manhajar wallet zai iya haɗa manhaja da adireshin RPC na Testnet, ya kwaikwayi cikakken tsarin rayuwa—ƙirƙirar adireshoshin karɓar kuɗi, aika mu'amalar kudi masu kariya ta sirri, da tabbatar da ma’aunin kuɗi—kafin ya fara aiki a Mainnet.

#### 2. Gwada Sabunta Dokokin Network

Zcash na sabunta muhimman dokokin yarjejeniya lokaci-lokaci (misali, NU6.1, NU6.2 da Ironwood). Ana kunna sabbin sabuntawa a Testnet **kafin Mainnet**, don masu habbaka manhaja da al’umma su gano kurakurai su gyara su.

**Misali:**  
Ana fara tura sabuwar dokar yarjejeniyar nodes ko sabon nau’in mu'amalar kudi zuwa Testnet. Bayan gwaji mai nasara, ana kunna ta a Mainnet a tsayin tubalan bayanai da aka ƙayyade tun farko.

#### 3. Gwada Aiwatar da Node

Node ɗin da Zcash ke kula da shi shi ne **Zebra** (node da aka gina bisa Rust, wanda Zcash Foundation ke kula da shi), kuma wallet ɗin da ake kula da shi shi ne [Zallet](https://github.com/zcash/zallet). `zcashd`, ainihin aiwatar da node ɗin, ya kai ƙarshen tallafin kansa ta atomatik a ranar 18 Yuli 2026, kuma ba a ƙara kula da shi—duba jagorar ƙaura daga [zcashd zuwa Zebra da Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet na ba da damar gwada node a yanayin aiki na ainihi ba tare da haɗarin kuɗi ba.

Masu habbaka node za su iya:

- Tabbatar da yaɗuwar tubalan bayanai  
- Gwada mu’amalar RPC  
- Sa ido kan halayen node a lokacin da yake ƙarƙashin nauyi  
- Gwada hulɗar manhajojin hakar kudaden dijital  

#### 4. Koyo da Ilmantarwa

Masu farawa za su iya koyon fasalolin Zcash, kamar hakar kudaden dijital, ƙirƙirar mu'amalar kudi masu kariya ta sirri, da amfani da Unified Addresses.  
Koyarwa da takardun bayanai na al’umma suna ba da damar amfani da **gidajen rabon kuɗin Testnet, masu bincike, da jagorori**.


## Amfanin Testnet a Ainihi

### 1. Gwajin Mai Habbaka Manhaja (Wallet / App)

- Haɗa zuwa Testnet na Zcash  
- Nemi TAZ daga gidan rabon kuɗi  
- Aika mu'amalar kudi masu kariya ta sirri  
- Tabbatar da sirrin kudi da daidaiton UI  

Ba a rasa ZEC na ainihi ko da an yi kuskure.

### 2. Gwajin Haɗa Dandali na Musayar Kuɗi

- Gudanar da node na Testnet  
- Yi amfani da wuraren ƙarshe na Zebrad JSON-RPC don sarrafa mu'amalar kudi  
- Gwada tsarin sarrafa saka kuɗi da cire kuɗi ta atomatik  

Wannan yana tabbatar da amincin lambar shirin samarwa kuma yana hana asarar kuɗi.

### 3. Gwajin Saita Hakar Kuɗaɗen Dijital

- Yi amfani da samfuran hakar kuɗi  
- Gwada ingancin tubalin bayanai  
- Sa ido kan lada daga hakar kuɗi (na TAZ kawai)  
- Daidaita aikin hakar kuɗi  

Yana hana tsaikon aiki ko asarar kuɗin shiga yayin ƙaura zuwa Mainnet.

### 4. Binciken Ilimi / Yarjejeniya

Masu bincike za su iya gwada sababbin dabaru kamar **tabbatarwa ba tare da yanayi ba**, **inganta proof na zero-knowledge**, ko wasu gwaje-gwajen yarjejeniya ta amfani da Testnet.  
Manyan masu amfani kuma za su iya gudanar da **Testnet na musamman ko yanayin regtest** don gwaje-gwaje na musamman.


## Muhimman Bambance-Bambance Tsakanin Mainnet da Testnet

| Siffa               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Darajar kuɗaɗe        | ZEC na ainihi         | TAZ (ba su da darajar kuɗi)  |
| Haɗari                  | Haɗarin kuɗi   | Aminci don gwaji         |
| Sabunta dokokin yarjejeniya     | Aiki na samarwa       | Kunna da wuri         |
| Ladan hakar kuɗi        | Bayarwa ta ainihi    | Ladan gwaji kawai         |
| Amfanin network       | Mu'amalar kudi kai tsaye| Gwaji da habbaka manhaja  |

## Ra’ayoyin da Ba Daidai Ba

- **Kuɗaɗen Testnet suna da daraja** -> Ƙarya ce, TAZ ba su da daraja.  
- **Rasa kuɗaɗen Testnet yana da muhimmanci** -> Ƙarya ce, ba a rasa wata daraja ta ainihi.  
- **Testnet da Mainnet iri ɗaya ne** -> Ƙarya ce, Testnet na sake farawa akai-akai kuma ba a tsare shi ta fuskar tattalin arziki kamar Mainnet.

---

## Menene TAZ?

**TAZ** sigar Testnet ce ta kuɗaɗen Zcash:  

- Ba kuɗi na ainihi ba ne; ba za a iya musanya su da ZEC ko kuɗin fiat ba  
- Ana amfani da su don gwaji, habbaka manhaja, da koyo  
- Suna bin duk dokokin Zcash: ana iya aikawa, hakar su, da amfani da su a adireshoshin da ke da kariyar sirri  

**Misali:**  
Mai habbaka manhaja zai iya aika 100 TAZ daga wani adireshin Testnet zuwa wani don gwada fasalin wallet ba tare da haɗarin asarar ZEC na ainihi ba.  

Ku ɗauki TAZ a matsayin **…kuɗin wasa… na Testnet na Zcash**.


## Menene Gidajen Raba Kuɗi?

**Gidan rabon kuɗi** sabis ne da ke bayar da kuɗaɗen TAZ kyauta don gwaji:

- Yawanci shafukan yanar gizo ne ko API  
- Masu amfani suna bayar da adireshin Testnet; gidan rabon kuɗin yana aika ɗan ƙaramin adadin TAZ  
- Yana kawar da buƙatar hakar TAZ da hannu  

**Misali:**  
1. Ziyarci gidan rabon kuɗin Testnet (misali, [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Shigar da adireshinka na Testnet  
3. Nemi TAZ  
4. Karɓi TAZ nan take don fara gwaji  

**Dalilin muhimmancinsa:**  
- Gwaji cikin aminci ba tare da haɗarin asarar ZEC ba  
- Sauƙaƙa wa masu farawa da masu habbaka manhaja samun dama  
- Ƙirƙirar samfurin farko cikin sauri don wallet, dandalan musayar kuɗi, da manhajoji  



## Wallets na Zkool da Zingo!

### Zkool

- Wallet mai asusu da yawa don ƙwararrun masu amfani da Zcash  
- Yana tallafa wa jumlolin dawowa da wallet, viewing key, adireshoshin bayyane ga jama'a da masu kariya ta sirri  
- Yana iya haɗuwa da Mainnet, Testnet, ko Regtest ta hanyar full node ko sabar lightwallet

### Zingo!

- Wallet na wayar hannu da aka mayar da hankali kan sirrin kudi da sauƙin amfani  
- Yana tallafa wa adireshoshin masu kariya ta sirri da Unified Addresses  
- An sabunta shi don tallafa wa dokokin Testnet (ciki har da Testnet na NU6)

## Kunna Testnet a Wallets

### Wallet na Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Testnet na Zkool"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Shawarwari:**  
- Wallet na iya sake farawa yayin sauya network  
- Ba a shafar asusun ZEC na Mainnet  
- Yi amfani da sabar lightwallet ta Testnet idan aka nema

### Wallet na Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Testnet na Zingo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Da zarar an kunna su, wallet za su iya aikawa da karɓar TAZ, gwada mu'amalar kudi masu kariya ta sirri, da yin gwaje-gwaje cikin aminci.


## Bayan Kunna Testnet

- Mu'amalar kudi tana aiki kamar ta Mainnet, amma da **TAZ marasa daraja**  
- Ana iya gwada mu'amalar kudi masu kariya ta sirri, adireshoshin da yawa, da fasalolin sirrin kudi  
- Masu habbaka manhaja za su iya gyara kurakurai da gwada fasaloli ba tare da haɗarin asarar ZEC na ainihi ba


## Taƙaitaccen Bayani

- **Testnet na Zcash** wuri ne mai aminci don gina manhaja, gwadawa, da yin gwaje-gwaje  
- Amfaninsa: gwajin manhaja, gwajin node, haɗa dandalan musayar kuɗi, bincike, da ilmantarwa  
- Ana amfani da **kuɗaɗen TAZ** maimakon ZEC, kuma ba su da darajar ainihi  
- Testnet na da muhimmanci kafin a fara amfani da fasaloli a Mainnet
