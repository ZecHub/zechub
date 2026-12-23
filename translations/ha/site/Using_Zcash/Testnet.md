# Zcash Testnet

## Taƙaitaccen bayani

- **Testnet** [Testnet] wata sarkar tubalan dabam ce ta Zcash, mai bin dokoki iri ɗaya da Mainnet, ana amfani da ita don gwada manhajoji da sabunta dokokin hanyar sadarwa ba tare da jefa kuɗi cikin haɗari ba.
- Tsabar kuɗinta su ne **TAZ**. Ba su da ƙima kuma ba za a iya musayar su da ZEC ba.
- Ana gwada sabuntawa a Testnet kafin a kunna su a Mainnet.
- Kuna buƙatar wallet ko node na Testnet da gidan rabon kudin gwaji don samun TAZ. [Zkool](/using-zcash/wallets) da Zingo! sun nuna tallafin Testnet a shafin Wallets.
- Kada ku aika ainihin ZEC zuwa adireshin Testnet. Hanyoyin sadarwar biyu dabam suke.

## Menene Testnet na Zcash?

**Testnet na Zcash** ita ce sarkar tubalan da ke tafiya a layi daya da babbar hanyar sadarwar ainihin Zcash (Mainnet), kuma tana kwaikwayon ainihin ƙa'idoji, dokoki, da tsarin mu'amalar kudi, amma tana da manyan bambance-bambance guda biyu:

1. **Tsabar kuɗi ba su da ainihin ƙimar kuɗi** — ana kiransu **TAZ**, ba ZEC ba, kuma ana amfani da su don gwaji kawai.  
2. **Ana fara gwada sabunta dokokin hanyar sadarwa, kayan aikin software, da manhajoji a nan** kafin a fitar da su a ainihin sarkar tubalan ta Zcash.  

A takaice, Testnet kamar **filin gwaji ko muhallin gwaji** ne inda masu habbaka manhaja, masu tantancewa, da masu gini za su gwada ra'ayoyi ba tare da jefa ainihin kuɗi cikin haɗari ba.


## Me Ya Sa Akwai Testnet?

Testnet na da matuƙar muhimmanci ga habaka sarkar tubalan domin **ba za a iya sauya sarkar tubalan na ainihi kamar Zcash ba** — da zarar an tabbatar da mu'amalar kudi a babbar hanyar sadarwa, ba za a iya soke su ba. Testnet tana samar da **kwafi mai aminci** don gwaji da gyara fasaloli kafin a fitar da su a Mainnet.

### Amfanin Testnet

#### 1. Habaka Manhaja da Haɗa Tsaruka

Masu habbaka manhaja da ke gina wallet, dandalan cinikin kudaden dijital, manhajar hakar kudaden dijital, ko kayan aikin kare sirri za su iya gwada su a Testnet cikin aminci. Abubuwan da za a iya yi sun haɗa da:

- Aika da karɓar mu'amalar kudi  
- Haƙo sabbin tubalan bayanai da tsabar kuɗin TAZ marasa ƙima  
- Gina mu'amalar mai amfani da APIs  
- Gwada fasalolin sirrin mu'amalar kudi (na bayyane ga jama'a ko Mai kariya ta sirri)  

**Misali:**  
Kayan aikin kamar [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) na amfani da Testnet don ƙirƙirar mu'amalar kudi da gwada ayyukan kadarorin kariya ta sirri na Zcash.  

**Misali na zahiri:**  
Mai habbaka manhajar wallet zai iya haɗa manhajar da ƙarshen RPC na Testnet ya kwaikwayi dukkan matakan aiki — ƙirƙirar adireshoshin karbar kudi, aika mu'amalar kudi masu kariya ta sirri, da tabbatar da ma'aunin kuɗi — kafin fara amfani da ita a Mainnet.

#### 2. Gwada Sabunta Dokokin Hanyar Sadarwa

Zcash na sabunta ainihin ƙa'idojinta lokaci-lokaci (misali NU6.3, Ironwood, da NU7). Ana kunna sabuntawa a Testnet **kafin Mainnet**, don bai wa masu habbaka manhaja da al'umma damar gano kwari da gyara su.

**Misali:**  
Da farko ana tura sabuwar dokar yarjejeniyar nodes ko nau'in mu'amalar kudi zuwa Testnet. Bayan an yi nasarar gwada ta, ana kunna ta a Mainnet a wani tsayin tubalin bayanai da aka ƙayyade tun farko.

#### 3. Gwada Aiwatarwar Node

Node ɗin da Zcash ke kula da shi shi ne **Zebra** (node mai tushe daga Rust wanda Zcash Foundation ke kula da shi), wallet ɗin da ake kula da shi kuma shi ne [Zallet](https://github.com/zcash/zallet). `zcashd`, wato ainihin aiwatarwar node ta farko, ta kai ga dakatar da tallafi ta atomatik a ranar 18 ga Yuli 2026 kuma ba a kula da ita kuma — duba jagorar ƙaura daga [zcashd zuwa Zebra da Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet tana ba da damar gwada nodes a yanayi na ainihi ba tare da haɗarin kuɗi ba.

Masu habbaka node za su iya:

- Tabbatar da yaɗuwar tubalan bayanai  
- Gwada mu'amalar RPC  
- Lura da yadda node ke aiki idan an ɗora masa aiki  
- Gwada hulɗar manhajar hakar kudaden dijital  

#### 4. Koyo da Ilmantarwa

Masu farawa za su iya koyon fasalolin Zcash kamar hakar kudaden dijital, ƙirƙirar mu'amalar kudi masu kariya ta sirri, da amfani da Unified Addresses.  
Koyarwa da takardun al'umma suna ba da damar amfani da **gidajen rabon kudin gwaji na Testnet, masu bincike, da jagorori**.


## Amfanin Testnet na Zahiri

### 1. Gwajin Mai Habbaka Manhaja (Wallet / App)

- Haɗa zuwa Testnet na Zcash  
- Nemi TAZ daga gidan rabon kudin gwaji  
- Aika mu'amalar kudi masu kariya ta sirri  
- Tabbatar da sirrin kudi da daidaiton mu'amalar mai amfani  

Ba za a rasa ainihin ZEC ko da an yi kuskure ba.

### 2. Gwajin Haɗa Dandalan Cinikin Kudaden Dijital

- Kunna node na Testnet  
- Yi amfani da ƙarshen JSON-RPC na Zebrad don sarrafa mu'amalar kudi  
- Gwada tsarin sarrafa ajiya da cire kuɗi ta atomatik  

Wannan yana tabbatar da amincin lambar da za a yi amfani da ita a samarwa, kuma yana hana asarar kuɗi.

### 3. Gwajin Saita Hakar Kudaden Dijital

- Yi amfani da samfuran hakar kudaden dijital  
- Gwada ingancin tubalan bayanai  
- Lura da ladan hakar kudaden dijital (na TAZ kawai)  
- Daidaita aikin hakar kudaden dijital  

Wannan yana hana katsewar aiki ko asarar kuɗin shiga yayin ƙaura zuwa Mainnet.

### 4. Binciken Ilimi / Ƙa'idoji

Masu bincike za su iya gwada sabbin abubuwa kamar **tabbatarwa ba tare da yanayi ba**, **inganta proof na zero-knowledge**, ko wasu gwaje-gwajen ƙa'idoji ta amfani da Testnet.  
Masu amfani na gaba-gaba kuma za su iya tafiyar da **Testnet na musamman ko muhallin regtest** don gwaje-gwaje na musamman.


## Muhimman Bambance-bambance Tsakanin Mainnet da Testnet

| Sifa               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Ƙimar tsabar kuɗi        | Ainihin ZEC         | TAZ (ba ta da ƙimar kuɗi)  |
| Haɗari                  | Haɗarin kuɗi   | Aminci don gwaji         |
| Sabunta ƙa'idoji     | Na samarwa       | Kunna da wuri         |
| Ladan hakar kudaden dijital        | Bayarwa ta ainihi    | Ladan gwaji kawai         |
| Amfanin hanyar sadarwa       | Mu'amalar kudi kai tsaye| Gwaji da habakawa  |

## Fahimtar da Aka Yi Kuskure Akai-akai

- **Tsabar kuɗin Testnet suna da ƙima** -> Ƙarya ce, TAZ ba su da ƙima ko kaɗan.  
- **Rasa tsabar kuɗin Testnet yana da illa** -> Ƙarya ce, ba a rasa wani kuɗi mai ƙima ba.  
- **Testnet da Mainnet iri ɗaya ne** -> Ƙarya ce. Ana iya sake saita Testnet kuma ba a tabbatar da tsaron tattalin arzikinta kamar Mainnet ba.

---

## Menene TAZ?

**TAZ** sigar Testnet ce ta tsabar kuɗin Zcash:  

- Ba ainihin kuɗi ba ne; ba za a iya musanya shi da ZEC ko kuɗin fiat ba  
- Ana amfani da shi don gwaji, habakawa, da koyo  
- Yana bin duk dokokin Zcash: ana iya aikawa, haƙowa, da amfani da shi a adireshoshin kariya ta sirri  

**Misali:**  
Mai habbaka manhaja zai iya aika 100 TAZ daga adireshin karbar kudi ɗaya na Testnet zuwa wani don gwada fasalin wallet ba tare da jefa ainihin ZEC cikin haɗari ba.  

Ku ɗauki TAZ a matsayin **“kuɗin wasa” na Testnet na Zcash**.


## Menene Gidajen Rabon Kudin Gwaji?

**Gidan rabon kudin gwaji** sabis ne da ke bayar da tsabar kuɗin TAZ kyauta don gwaji:

- Yawanci shafukan yanar gizo ne ko APIs  
- Masu amfani suna bayar da adireshin Testnet; gidan rabon kudin gwaji yana aika ɗan adadin TAZ  
- Yana kawar da buƙatar haƙo TAZ da hannu  

**Misali:**  
1. Ziyarci gidan rabon kudin gwaji na Testnet (misali [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Shigar da adireshin Testnet ɗinku  
3. Nemi TAZ  
4. Karɓi TAZ bayan an tabbatar da mu'amalar kudi, sannan ku fara gwaji  

Gidajen rabon kudin gwaji kan bayyana su kuma kan ɓace. Shafin [Faucets](/using-zcash/faucets) ya lissafa waɗanda wiki ɗin ya sani.

**Dalilin muhimmancinsa:**  
- Gwaji cikin aminci ba tare da jefa ZEC cikin haɗari ba  
- Sauƙaƙa samun dama ga masu farawa da masu habbaka manhaja  
- Ƙirƙirar samfuran farko cikin sauri don wallet, dandalan cinikin kudaden dijital, da manhajoji



## Wallets na Zkool da Zingo!

### Zkool

- Wallet mai asusu da yawa don masu amfani da Zcash na gaba-gaba  
- Yana tallafa wa jumlolin dawowa da wallet, viewing keys, da adireshoshin karbar kudi na bayyane ga jama'a da masu kariya ta sirri  
- Ana iya haɗa shi da Mainnet, Testnet, ko Regtest ta full nodes ko sabar lightwallet

### Zingo!

- Wallet na wayar hannu da ya mayar da hankali kan sirrin kudi da sauƙin amfani  
- Yana tallafa wa adireshoshin karbar kudi masu kariya ta sirri da unified  
- Ya nuna tallafin Testnet a shafin [Wallets](/using-zcash/wallets)

## Kunna Testnet a Cikin Wallets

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
- Wallet na iya sake farawa lokacin sauya hanyar sadarwa  
- Ba a shafar asusun Mainnet na ZEC  
- Yi amfani da sabar lightwallet ta Testnet idan an nema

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


Bayan kunnawa, wallet na iya aikawa da karɓar TAZ, gwada mu'amalar kudi masu kariya ta sirri, da yin gwaje-gwaje cikin aminci.


## Bayan Kunna Testnet

- Mu'amalar kudi tana aiki kamar ta Mainnet amma da **TAZ marasa ƙima**  
- Ana iya gwada mu'amalar kudi masu kariya ta sirri, adireshoshin karbar kudi da yawa, da fasalolin sirrin kudi  
- Masu habbaka manhaja na iya gano kurakurai da gwada fasaloli ba tare da jefa ainihin ZEC cikin haɗari ba


## Takaitaccen Bayani

- **Testnet na Zcash** muhallin gwaji ne mai aminci don ginawa, gwadawa, da gudanar da gwaje-gwaje  
- Amfaninsa: gwajin manhajoji, gwajin nodes, haɗa dandalan cinikin kudaden dijital, bincike, da ilimi  
- Ana amfani da **tsabar kuɗin TAZ** maimakon ZEC kuma ba su da ainihin ƙima  
- Testnet na da matuƙar muhimmanci kafin fitar da fasaloli kai tsaye a Mainnet

## Shafuka Masu Alaƙa

- [Faucets](/using-zcash/faucets): inda za a samo TAZ
- [Wallets](/using-zcash/wallets): wallet masu tallafin Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ɗin da za a tafiyar da shi don Testnet
- [Zcash Network Upgrades](/start-here/network-upgrades): abin da ake gwadawa kafin Mainnet
