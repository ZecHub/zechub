# Zcash Testnet

## Taƙaitaccen bayani

- **Testnet** wani Zcash sarkar tubalan [blockchain] ne dabam mai bin ƙa’idoji iri ɗaya da Mainnet, wanda ake amfani da shi wajen gwada manhajoji da sabunta dokokin Zcash ba tare da haɗarin asarar kuɗi ba.
- Kuɗaɗensa su ne **TAZ**. Ba su da ƙima, kuma ba za a iya musanya su da ZEC ba.
- Ana gwada sabuntawa a Testnet kafin a kunna su a Mainnet.
- Kuna buƙatar wallet ko node na Testnet da gidan rabon kuɗin gwaji [faucet] don samun TAZ. [Zkool](/using-zcash/wallets) da Zingo! sun bayyana tallafin Testnet a shafin Wallets.
- Kada ku aika ainihin ZEC zuwa adireshin karɓar kuɗi na Testnet. Cibiyoyin sadarwar biyu dabam suke.

## Menene Testnet na Zcash?

**Zcash Testnet** sarkar tubalan [blockchain] ce mai tafiya a layi ɗaya da babban cibiyar sadarwar Zcash ta ainihi (Mainnet), wadda ke maimaita ainihin ƙa’idojin yarjejeniya, dokoki, da tsarin mu'amalar kudi [transaction] — amma tana da manyan bambance-bambance guda biyu:

1. **Kuɗaɗen ba su da ainihin ƙimar kuɗi** — ana kiransu **TAZ**, ba ZEC ba, kuma gwaji kawai ake amfani da su.  
2. **Ana fara gwada sabunta dokokin Zcash, kayan aikin software, da manhajoji a nan** kafin a tura su zuwa sarkar tubalan Zcash ta ainihi.  

A wasu kalmomi, Testnet kamar **wurin gwaji ne ko mahallin gwaje-gwaje** inda masu habbaka manhaja, masu tantancewa, da magina za su iya gwada ra’ayoyi ba tare da haɗarin asarar kuɗi na ainihi ba.


## Me Ya Sa Ake Da Testnet?

Testnet na da muhimmanci ga haɓaka sarkar tubalan domin **sarkokin tubalan na ainihi kamar Zcash ba sa sauyawa** — da zarar an tabbatar da mu'amalar kudi a babban cibiyar sadarwa, ba za a iya soke su ba. Testnet na samar da **kwafi mai aminci** don gwaji, tantancewa, da gyara kurakurai kafin a tura fasaloli zuwa Mainnet.

### Amfanin Testnet

#### 1. Haɓaka Manhajoji da Haɗa Su

Masu habbaka manhaja da ke gina wallets, dandalan cinikin kudaden dijital, manhajojin hakar kudaden dijital, ko kayan aikin kare sirri za su iya gwada su cikin aminci a Testnet. Abubuwan da za a iya yi sun haɗa da:

- Aika da karɓar mu'amalolin kudi  
- Hakar sabbin tubalan bayanai da kuɗaɗen TAZ marasa ƙima  
- Gina mu’amalar mai amfani da APIs  
- Gwada fasalolin sirrin kudi na mu'amalar kudi (na bayyane ga jama'a ko Mai kariya ta sirri)  

**Misali:**  
Kayan aikin software kamar [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) suna amfani da Testnet don samar da mu'amalolin kudi da gwada ayyukan kadarorin Zcash masu kariya ta sirri.  

**Misali na zahiri:**  
Mai habbaka manhajar wallet zai iya haɗa manhajar da wurin RPC na Testnet ya kuma kwaikwayi dukkan matakan aiki — samar da adireshoshin karɓar kuɗi, aika mu'amalolin kudi masu kariya ta sirri, da tabbatar da ma’aunin kuɗi — kafin ya fara aiki a Mainnet.

#### 2. Gwajin Sabunta Dokokin Cibiyar Sadarwa

Zcash tana sabunta muhimman ƙa’idojin yarjejeniyarta lokaci-lokaci (misali NU6.3, Ironwood, da NU7). Ana kunna sabbin sabuntawa a Testnet **kafin Mainnet**, don ba masu habbaka manhaja da al’umma damar ganowa da gyara kurakurai.

**Misali:**  
Ana fara aika sabuwar ƙa’idar yarjejeniya ko nau’in mu'amalar kudi zuwa Testnet. Bayan an yi nasarar gwada ta, ana kunna ta a Mainnet a tsayin tubalin bayanai da aka ƙayyade tun da farko.

#### 3. Gwajin Aiwatar da Nodes

Node ɗin da Zcash ke kulawa da shi shi ne **Zebra** (node ɗin da aka gina bisa Rust kuma Zcash Foundation ke kulawa da shi), wallet ɗin da ake kula da shi kuma shi ne [Zallet](https://github.com/zcash/zallet). `zcashd`, aiwatar da node na asali, ya kai ƙarshen tallafin sa ta atomatik a ranar 18 ga Yuli, 2026, kuma ba a ƙara kula da shi — duba jagorar ƙaura daga [zcashd zuwa Zebra da Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet na ba da damar gwada nodes a yanayi na gaske ba tare da haɗarin kuɗi ba.

Masu habbaka manhajojin node za su iya:

- Tabbatar da yaɗuwar tubalan bayanai  
- Gwada mu’amalar RPC  
- Lura da yadda node ke aiki a ƙarƙashin nauyi  
- Gwada hulɗar manhajojin hakar kudaden dijital  

#### 4. Koyo da Ilimi

Masu farawa za su iya koyon fasalolin Zcash kamar hakar kudaden dijital, ƙirƙirar mu'amalolin kudi masu kariya ta sirri, da amfani da Unified Addresses.  
Koyarwar al’umma da takardun bayani suna ba da damar samun **gidajen rabon kuɗin gwaji na Testnet, masu bincike, da jagorori**.


## Amfanin Testnet na Ainihi

### 1. Gwajin Mai Habbaka Manhaja (Wallet / App)

- Haɗa da Testnet na Zcash  
- Nemi TAZ daga gidan rabon kuɗin gwaji  
- Aika mu'amalolin kudi masu kariya ta sirri  
- Tabbatar da sirrin kudi da daidaiton UI  

Ba a rasa ainihin ZEC ko da an yi kuskure.

### 2. Gwajin Haɗa Dandali na Cinikin Kuɗaɗen Dijital

- Gudanar da node na Testnet  
- Yi amfani da wuraren JSON-RPC na Zebrad don sarrafa mu'amalolin kudi  
- Gwada tsarin ajiya da cire kuɗi ta atomatik  

Wannan yana tabbatar da amincin lambar da za a yi amfani da ita a samarwa, kuma yana hana asarar kuɗi.

### 3. Gwajin Saita Hakar Kuɗaɗen Dijital

- Yi amfani da samfuran hakar kuɗaɗen dijital  
- Gwada tantance tubalan bayanai  
- Lura da ladar hakar kuɗaɗen dijital (TAZ kawai)  
- Daidaita ingancin hakar kuɗaɗen dijital  

Wannan yana hana katsewar aiki ko asarar kuɗin shiga lokacin ƙaura zuwa Mainnet.

### 4. Binciken Ilimi / Yarjejeniya

Masu bincike za su iya gwada sabbin abubuwa kamar **tantancewa ba tare da yanayi ba**, **inganta proof na zero-knowledge**, ko wasu gwaje-gwajen yarjejeniya ta amfani da Testnet.  
Masu amfani na ci gaba kuma za su iya gudanar da **Testnets na musamman ko mahallin regtest** don gwaje-gwaje na musamman.


## Muhimman Bambance-bambance Tsakanin Mainnet da Testnet

| Siffa                  | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Ƙimar kuɗaɗe          | Ainihin ZEC       | TAZ (ba su da ƙimar kuɗi) |
| Haɗari                | Haɗarin kuɗi     | Amintacce don gwaji       |
| Sabunta dokokin yarjejeniya | Ana amfani da su | Ana kunna su da wuri      |
| Ladar hakar kuɗaɗen dijital | Bayarwa ta ainihi | Ladar gwaji kawai         |
| Amfanin cibiyar sadarwa | Mu'amalolin kudi kai tsaye | Gwaji da haɓakawa |

## Fahimta Ba Daidai Ba Da Aka Saba Yi

- **Kuɗaɗen Testnet suna da wani ƙima** -> Ƙarya ce, TAZ ba su da ƙima.  
- **Rasa kuɗaɗen Testnet yana da illa** -> Ƙarya ce, ba a rasa wani kuɗi na ainihi ba.  
- **Testnet da Mainnet iri ɗaya ne** -> Ƙarya ce. Ana iya sake saita Testnet, kuma ba a tabbatar da tsaron tattalin arzikinta kamar Mainnet ba.

---

## Menene TAZ?

**TAZ** sigar Testnet ce ta kuɗaɗen Zcash:  

- Ba kuɗi na ainihi ba ne; ba za a iya musanya su da ZEC ko kuɗin fiat ba  
- Ana amfani da su don gwaji, haɓakawa, da koyo  
- Suna bin duk ƙa’idojin Zcash: ana iya aikawa da su, yin hakarsu, da amfani da su a adireshoshin masu kariya ta sirri  

**Misali:**  
Mai habbaka manhaja zai iya aika 100 TAZ daga wani adireshin karɓar kuɗi na Testnet zuwa wani don gwada fasalin wallet ba tare da haɗarin ainihin ZEC ba.  

Ku ɗauki TAZ a matsayin **…kuɗin wasa… na Testnet na Zcash**.


## Menene Gidajen Rabon Kuɗin Gwaji?

**Gidan rabon kuɗin gwaji** sabis ne da ke bayar da kuɗaɗen TAZ kyauta don gwaji:

- Yawanci shafukan yanar gizo ne ko APIs  
- Masu amfani suna bayar da adireshin karɓar kuɗi na Testnet; gidan rabon kuɗin gwaji ya aika ɗan adadin TAZ  
- Yana kawar da buƙatar yin hakar TAZ da hannu  

**Misali:**  
1. Ziyarci gidan rabon kuɗin gwaji na Testnet (misali, [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Shigar da adireshin karɓar kuɗi na Testnet  
3. Nemi TAZ  
4. Karɓi TAZ da zarar an tabbatar da mu'amalar kudin, sannan ku fara gwaji  

Gidajen rabon kuɗin gwaji suna zuwa suna tafiya. Shafin [Faucets](/using-zcash/faucets) ya lissafa waɗanda wiki ɗin ya sani.

**Dalilin muhimmancinsa:**  
- Gwaji cikin aminci ba tare da haɗarin ZEC ba  
- Sauƙaƙa samun dama ga masu farawa da masu habbaka manhaja  
- Ƙirƙirar samfurin farko cikin sauri don wallets, dandalan cinikin kuɗaɗen dijital, da apps  



## Wallets na Zkool da Zingo!

### Zkool

- Wallet mai asusu da yawa don ƙwararrun masu amfani da Zcash  
- Yana tallafa wa jumlolin dawowa da wallet, viewing keys, da adireshoshin karɓar kuɗi na bayyane da masu kariya ta sirri  
- Zai iya haɗuwa da Mainnet, Testnet, ko Regtest ta amfani da full nodes ko sabar lightwallet

### Zingo!

- Wallet na wayar hannu da aka mayar da hankali kan sirrin kudi da sauƙin amfani  
- Yana tallafa wa adireshoshin masu kariya ta sirri da unified  
- An jera tallafin Testnet a shafin [Wallets](/using-zcash/wallets)

## Kunna Testnet a Wallets

### Wallet na Zkool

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
- Wallet na iya sake farawa yayin sauya cibiyoyin sadarwa  
- Ba a shafar asusun Mainnet ZEC  
- Yi amfani da sabar lightwallet ta Testnet idan an tambaye ku

### Wallet na Zingo!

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


Da zarar an kunna shi, wallets za su iya aikawa da karɓar TAZ, gwada mu'amalolin kudi masu kariya ta sirri, da yin gwaje-gwaje cikin aminci.


## Bayan Kunna Testnet

- Mu'amalolin kudi suna aiki kamar na Mainnet, amma da **TAZ marasa ƙima**  
- Ana iya gwada mu'amalolin kudi masu kariya ta sirri, adireshoshin karɓar kuɗi da yawa, da fasalolin sirrin kudi  
- Masu habbaka manhaja za su iya gano kurakurai da gwada fasaloli ba tare da haɗarin ainihin ZEC ba


## Taƙaitaccen Bayani

- **Testnet na Zcash** amintaccen mahallin gwaji ne don ginawa, tantancewa, da gwaje-gwaje  
- Amfaninsa sun haɗa da gwajin masu habbaka manhaja, gwajin node, haɗa dandalan cinikin kuɗaɗen dijital, bincike, da ilimi  
- Ana amfani da **kuɗaɗen TAZ** maimakon ZEC, kuma ba su da ƙima ta ainihi  
- Testnet na da muhimmanci kafin a tura fasaloli zuwa Mainnet kai tsaye

## Shafuka masu alaƙa

- [Faucets](/using-zcash/faucets): inda za a sami TAZ
- [Wallets](/using-zcash/wallets): wallets masu tallafin Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ɗin da za a gudanar don Testnet
- [Zcash Sabunta Dokokin Cibiyar Sadarwa](/start-here/network-upgrades): abubuwan da ake gwadawa kafin Mainnet
