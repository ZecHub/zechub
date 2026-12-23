# Zcash Testnet

## Taƙaitaccen bayani

- **Testnet** [Testnet] wata Zcash sarkar tubalan ce dabam mai bin ƙa'idoji iri ɗaya da Mainnet, ana amfani da ita don gwada manhajoji da sabunta dokokin cibiyar sadarwa ba tare da jefa kuɗi cikin haɗari ba.
- Kuɗaɗenta su ne **TAZ**. Ba su da ƙima kuma ba za a iya musanya su da ZEC ba.
- Ana gwada sabuntawa a Testnet kafin a kunna su a Mainnet.
- Kuna buƙatar wallet ko node na Testnet da gidan rabon kudin gwaji [faucet] don samun TAZ. [Zkool](/using-zcash/wallets) da Zingo! sun jera tallafin Testnet a shafin Wallets.
- Kada ku aika ZEC na gaske zuwa adireshin karbar kudi na Testnet. Cibiyoyin sadarwar biyu dabam suke.

## Mene ne Zcash Testnet?

**Zcash Testnet** wata sarkar tubalan ce da ke tafiya a layi daya da babbar cibiyar sadarwar Zcash ta gaske (Mainnet), tana kwaikwayon ainihin ƙa'idojin fasaha, ƙa'idoji da tsarin mu'amalar kudi — sai dai tana da muhimman bambance-bambance guda biyu:

1. **Kuɗaɗen ba su da ƙimar kuɗi ta gaske** — ana kiran su **TAZ**, ba ZEC ba, kuma don gwaji kawai ake amfani da su.  
2. **Ana fara gwada sabunta dokokin cibiyar sadarwa, kayan aikin software da manhajoji a nan** kafin a tura su zuwa sarkar tubalan Zcash ta gaske.  

A taƙaice, Testnet kamar **wurin gwaji ne ko yanayin gwaji** inda masu habbaka manhaja, masu bincike da masu gina manhajoji za su gwada ra'ayoyi ba tare da jefa kuɗi na gaske cikin haɗari ba.


## Me Ya Sa Ake da Testnet?

Testnet na da muhimmanci wajen habbaka sarkar tubalan domin **sarkar tubalan na gaske kamar Zcash ba ta canzawa** — da zarar an tabbatar da mu'amalar kudi a babbar cibiyar sadarwa, ba za a iya soke su ba. Testnet tana samar da **kwafin aminci** don gwaji, bincike da gyara kurakurai kafin a tura sabbin fasaloli zuwa Mainnet.

### Amfanin Testnet

#### 1. Habbaka Manhajoji da Haɗa Su

Masu habbaka manhaja da ke gina wallet, dandalan cinikin kudaden dijital, manhajojin hakar kudaden dijital ko kayan aikin kare sirri na iya gwada su cikin aminci a Testnet. Abubuwan da za a iya yi sun haɗa da:

- Aika da karɓar mu'amalar kudi  
- Hakar sababbin tubalan bayanai da kuɗaɗen gwaji TAZ marasa ƙima  
- Gina mu'amalar mai amfani da API  
- Gwada fasalolin sirrin mu'amalar kudi (na bayyane ga jama'a ko masu kariya ta sirri)  

**Misali:**  
Kayan aikin software kamar [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) suna amfani da Testnet don ƙirƙirar mu'amalar kudi da gwada ayyukan kadarorin kariya ta sirri na Zcash.  

**Misali daga zahirin amfani:**  
Mai habbaka wallet zai iya haɗa manhajarsa da adireshin RPC na Testnet, sannan ya kwaikwayi dukkan zagayen aiki — ƙirƙirar adireshoshin karbar kudi, aika mu'amalar kudi masu kariya ta sirri, da tabbatar da ma'aunin kuɗi — kafin a fara amfani da ita a Mainnet.

#### 2. Gwada Sabunta Dokokin Cibiyar Sadarwa

Zcash na sabunta ainihin ƙa'idojin fasaharsa lokaci zuwa lokaci (misali NU6.3, Ironwood, da NU7). Ana kunna sabbin sabuntawa a Testnet **kafin Mainnet**, domin masu habbaka manhaja da al'umma su gano kurakurai su gyara su.

**Misali:**  
Ana fara aika sabuwar ƙa'idar yarjejeniyar nodes ko nau'in mu'amalar kudi zuwa Testnet. Bayan an yi nasarar gwada ta, ana kunna ta a Mainnet a wani tsayin tubalan bayanai da aka ƙayyade tun farko.

#### 3. Gwada Aiwatar da Node

Node ɗin da Zcash ke kulawa da shi shi ne **Zebra** (node mai tushe daga Rust wanda Zcash Foundation ke kulawa da shi), wallet ɗin da ake kulawa da ita kuma ita ce [Zallet](https://github.com/zcash/zallet). `zcashd`, ainihin aiwatar da node na farko, ya kai ƙarshen tallafin kansa ta atomatik a ranar 18 ga Yuli, 2026, kuma ba a ƙara kula da shi ba — duba jagorar ƙaura daga [zcashd zuwa Zebra da Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet tana ba da damar gwada nodes a yanayi na zahiri ba tare da haɗarin kuɗi ba.

Masu habbaka manhajar node za su iya:

- Tabbatar da yadda tubalan bayanai ke bazuwa  
- Gwada mu'amalar RPC  
- Lura da halayen node a ƙarƙashin nauyi  
- Gwada hulɗar manhajojin hakar kudaden dijital  

#### 4. Koyo da Ilimi

Masu farawa za su iya koyon fasalolin Zcash, kamar hakar kudaden dijital, ƙirƙirar mu'amalar kudi masu kariya ta sirri da amfani da Unified Addresses.  
Koyarwa da takardun bayanai na al'umma suna ba da damar amfani da **gidajen rabon kudin gwaji na Testnet, masu binciken sarkar tubalan da jagorori**.


## Amfanin Testnet na Zahiri

### 1. Gwajin Mai Habbaka Manhaja (Wallet / Manhaja)

- Haɗa zuwa Testnet na Zcash  
- Nemi TAZ daga gidan rabon kudin gwaji  
- Aika mu'amalar kudi masu kariya ta sirri  
- Tabbatar da sirrin kudi da daidaiton mu'amalar mai amfani  

Ba a rasa ZEC na gaske ko da an yi kuskure.

### 2. Gwajin Haɗa Dandali na Cinikin Kudaden Dijital

- Gudu da node na Testnet  
- Yi amfani da wuraren ƙarshe na JSON-RPC na Zebrad don sarrafa mu'amalar kudi  
- Gwada tsarin ajiya da cire kuɗi na atomatik  

Hakan yana tabbatar da amincin lambar da za a yi amfani da ita, kuma yana hana asarar kuɗi.

### 3. Gwajin Saita Hakar Kudaden Dijital

- Yi amfani da samfuran hakar kudaden dijital  
- Gwada tantance tubalan bayanai  
- Lura da ladan hakar kudaden dijital (TAZ kawai)  
- Daidaita ingancin hakar kudaden dijital  

Hakan yana hana katsewar aiki ko asarar kuɗin shiga yayin sauyawa zuwa Mainnet.

### 4. Binciken Ilimi / Ƙa'idojin Fasaha

Masu bincike za su iya gwada sabbin dabaru kamar **tantancewa ba tare da adana yanayi ba**, **inganta proof na zero-knowledge**, ko wasu gwaje-gwajen ƙa'idojin fasaha ta amfani da Testnet.  
Masu amfani da ƙwarewa kuma za su iya gudanar da **Testnet na musamman ko yanayin regtest** don gwaje-gwaje na musamman.


## Muhimman Bambance-bambance Tsakanin Mainnet da Testnet

| Fasali               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Ƙimar kuɗaɗe        | ZEC na gaske         | TAZ (ba su da ƙimar kuɗi)  |
| Haɗari                  | Haɗarin kuɗi   | Aminci don gwaji         |
| Sabunta ƙa'idojin fasaha     | Amfani na zahiri       | Kunna da wuri         |
| Ladan hakar kudaden dijital        | Samarwa na gaske    | Ladan gwaji kawai         |
| Amfanin cibiyar sadarwa       | Mu'amalar kudi kai tsaye| Gwaji da habbaka manhaja  |

## Ra'ayoyin da Ba Su Da Tushe

- **Kuɗaɗen Testnet suna da wani ƙima** -> Ƙarya ce, TAZ ba su da ƙima.  
- **Asarar kuɗaɗen Testnet na da illa** -> Ƙarya ce, ba a rasa wata ƙima ta gaske.  
- **Testnet da Mainnet iri ɗaya ne** -> Ƙarya ce. Ana iya sake saita Testnet, kuma ba ta da kariyar tattalin arziki irin ta Mainnet.

---

## Mene ne TAZ?

**TAZ** sigar kuɗaɗen Zcash ce ta Testnet:  

- Ba kuɗi na gaske ba ne; ba za a iya musanya su da ZEC ko kuɗin fiat ba  
- Ana amfani da su wajen gwaji, habbaka manhaja da koyo  
- Suna bin duk ƙa'idojin Zcash: ana iya aikawa, hako su, da amfani da su a adireshoshin masu kariya ta sirri  

**Misali:**  
Mai habbaka manhaja zai iya aika 100 TAZ daga wani adireshin karbar kudi na Testnet zuwa wani don gwada fasalin wallet ba tare da jefa ZEC na gaske cikin haɗari ba.  

Ku ɗauki TAZ a matsayin **“kuɗin wasa” na Testnet na Zcash**.


## Menene Gidajen Rabon Kudin Gwaji?

**Gidan rabon kudin gwaji** sabis ne da ke bayar da kuɗaɗen TAZ kyauta domin gwaji:

- Yawanci shafukan yanar gizo ne ko API  
- Masu amfani suna ba da adireshin karbar kudi na Testnet; gidan rabon kudin gwaji ya aika ɗan adadin TAZ  
- Yana kawar da buƙatar hako TAZ da hannu  

**Misali:**  
1. Ziyarci gidan rabon kudin gwaji na Testnet (misali [fauzec.com](https://fauzec.com/))  
2. Shigar da adireshin karbar kudi na Testnet  
3. Nemi TAZ  
4. Karɓi TAZ bayan an tabbatar da mu'amalar kudi, sannan ku fara gwaji  

Gidajen rabon kudin gwaji suna zuwa su tafi. Shafin [Faucets](/using-zcash/faucets) ya jera waɗanda wiki ta sani.

**Dalilin muhimmancinsa:**  
- Gwaji cikin aminci ba tare da jefa ZEC cikin haɗari ba  
- Sauƙaƙa wa masu farawa da masu habbaka manhaja samun dama  
- Ƙirƙirar samfuran farko cikin sauri don wallet, dandalan cinikin kudaden dijital da manhajoji



## Wallets na Zkool da Zingo!

### Zkool

- Wallet mai asusu da yawa ga masu amfani da Zcash masu ƙwarewa  
- Tana tallafa wa jumlolin dawowa da wallet, viewing key, da adireshoshin karbar kudi bayyane ga jama'a da masu kariya ta sirri  
- Tana iya haɗawa da Mainnet, Testnet ko Regtest ta full nodes ko sabarori na lightwallet

### Zingo!

- Wallet ta wayar hannu da ta mayar da hankali kan sirrin kudi da sauƙin amfani  
- Tana tallafa wa adireshoshin karbar kudi masu kariya ta sirri da na Unified  
- Tana jera tallafin Testnet a shafin [Wallets](/using-zcash/wallets)

## Kunna Testnet a Cikin Wallets

### Wallet ta Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Shawarwari:**  
- Wallet na iya sake farawa yayin sauya cibiyar sadarwa  
- Ba a shafar asusun ZEC na Mainnet  
- Yi amfani da sabar lightwallet ta Testnet idan aka tambaye ku

### Wallet ta Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Da zarar an kunna, wallet za ta iya aikawa da karɓar TAZ, gwada mu'amalar kudi masu kariya ta sirri, da gudanar da gwaje-gwaje cikin aminci.


## Bayan Kunna Testnet

- Mu'amalar kudi tana aiki kamar ta Mainnet, sai dai da **TAZ marasa ƙima**  
- Ana iya gwada mu'amalar kudi masu kariya ta sirri, adireshoshin karbar kudi da yawa, da fasalolin sirrin kudi  
- Masu habbaka manhaja za su iya gyara kurakurai da gwada fasaloli ba tare da jefa ZEC na gaske cikin haɗari ba


## Taƙaitaccen Bayani

- **Zcash Testnet** amintaccen wurin gwaji ne don ginawa, gwadawa da gudanar da gwaje-gwaje  
- Amfaninta: gwajin manhajoji, gwajin node, haɗa dandali na cinikin kudaden dijital, bincike da ilimi  
- Ana amfani da **kuɗaɗen TAZ** maimakon ZEC, kuma ba su da ƙima ta gaske  
- Testnet na da muhimmanci kafin a tura fasaloli kai tsaye zuwa Mainnet

## Shafuka masu alaƙa

- [Faucets](/using-zcash/faucets): wurin samun TAZ
- [Wallets](/using-zcash/wallets): wallets masu tallafin Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ɗin da za a gudanar don Testnet
- [Zcash Sabunta Dokokin Cibiyar Sadarwa](/start-here/network-upgrades): abin da ake gwadawa kafin Mainnet
