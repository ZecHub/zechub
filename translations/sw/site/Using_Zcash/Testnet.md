# Zcash Testnet

## Muhtasari

- **Testnet** ni blockchain tofauti ya Zcash yenye sheria sawa na Mainnet, inayotumiwa kujaribu programu na maboresho ya mtandao bila kuhatarisha pesa.
- Sarafu zake ni **TAZ**. Hazina thamani na haziwezi kubadilishwa kwa ZEC.
- Maboresho hujaribiwa kwenye Testnet kabla hayajaanzishwa kwenye Mainnet.
- Unahitaji pochi au node ya Testnet na chanzo cha sarafu za bure ili kupata TAZ. [Zkool](/using-zcash/wallets) na Zingo! zinaorodhesha usaidizi wa Testnet kwenye ukurasa wa Wallets.
- Usitume ZEC halisi kwenye anwani ya Testnet. Mitandao hiyo miwili ni tofauti.

## Testnet ya Zcash ni Nini?

**Testnet ya Zcash** ni blockchain sambamba na mtandao mkuu halisi wa Zcash (Mainnet), inayoiga itifaki, sheria na mantiki ya miamala kwa usahihi — lakini ikiwa na tofauti mbili kuu:

1. **Sarafu hazina thamani halisi ya kifedha** — zinaitwa **TAZ**, si ZEC, na hutumiwa kwa majaribio pekee.  
2. **Maboresho ya mtandao, vifaa na programu hujaribiwa hapa kwanza** kabla ya kusambazwa kwenye blockchain halisi ya Zcash.  

Kwa maneno mengine, Testnet ni kama **mazingira ya majaribio** ambamo wasanidi programu, wakaguzi na wajenzi wanaweza kujaribu mawazo bila kuhatarisha pesa halisi.


## Kwa Nini Testnet Ipo?

Testnet ni muhimu sana kwa uendelezaji wa blockchain kwa sababu **blockchain halisi kama Zcash haiwezi kubadilishwa** — mara miamala inapothibitishwa kwenye mtandao mkuu, haiwezi kutenduliwa. Testnet hutoa **nakala salama** ya kufanyia majaribio, kujaribu na kutatua hitilafu kabla ya kusambaza kwenye Mainnet.

### Matumizi ya Testnet

#### 1. Uendelezaji na Ujumuishaji wa Programu

Wasanidi programu wanaojenga pochi, masoko ya kubadilishana sarafu, programu za uchimbaji au vifaa vya faragha wanaweza kuvijaribu kwa usalama kwenye Testnet. Uwezo wake ni pamoja na:

- Kutuma na kupokea miamala  
- Kuchimba block mpya kwa kutumia sarafu za TAZ zisizo na thamani  
- Kujenga violesura vya watumiaji na API  
- Kujaribu vipengele vya faragha vya miamala (ya uwazi dhidi ya ya faragha)  

**Mfano:**  
Vifaa kama [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) hutumia Testnet kuzalisha miamala na kujaribu utendaji wa mali za faragha za Zcash.  

**Hali halisi:**  
Msanidi wa pochi anaweza kuunganisha programu kwenye sehemu ya mwisho ya Testnet RPC na kuiga mzunguko mzima — kuunda anwani, kutuma miamala ya faragha na kuthibitisha salio — kabla ya kuanza kutumia Mainnet.

#### 2. Kujaribu Maboresho ya Mtandao

Zcash huboresha itifaki yake kuu mara kwa mara (kwa mfano NU6.3, Ironwood na NU7). Testnet huanzisha maboresho mapya **kabla ya Mainnet**, na kuwawezesha wasanidi programu na jumuiya kutambua na kurekebisha hitilafu.

**Mfano:**  
Sheria mpya ya makubaliano au aina mpya ya muamala husambazwa kwanza kwenye Testnet. Baada ya majaribio kufanikiwa, huanzishwa kwenye Mainnet katika urefu wa block uliopangwa mapema.

#### 3. Kujaribu Utekelezaji wa Node

Node inayodumishwa ya Zcash ni **Zebra** (node inayotumia Rust na kudumishwa na Zcash Foundation), na pochi inayodumishwa ni [Zallet](https://github.com/zcash/zallet). `zcashd`, utekelezaji wa awali wa node, ulifikia kusimamishwa kwa usaidizi wake wa kiotomatiki tarehe 18 Julai 2026 na haidumishwi tena — tazama mwongozo wa uhamishaji kutoka [zcashd kwenda Zebra na Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet huwezesha majaribio ya node katika hali halisi bila hatari ya kifedha.

Wasanidi wa node wanaweza:

- Kuthibitisha usambazaji wa block  
- Kujaribu violesura vya RPC  
- Kuchunguza tabia ya node inapokabiliwa na mzigo  
- Kujaribu mwingiliano na programu za uchimbaji  

#### 4. Kujifunza na Elimu

Wanaoanza wanaweza kujifunza vipengele vya Zcash kama uchimbaji, kuunda miamala ya faragha na kutumia Anwani Zilizounganishwa.  
Mafunzo na nyaraka za jumuiya hutoa ufikiaji wa **vyanzo vya sarafu za bure vya Testnet, vivinjari na miongozo**.


## Matumizi Halisi ya Testnet

### 1. Majaribio ya Wasanidi (Pochi / Programu)

- Unganisha kwenye Testnet ya Zcash  
- Omba TAZ kutoka kwenye chanzo cha sarafu za bure  
- Tuma miamala ya faragha  
- Hakiki faragha na uthabiti wa kiolesura cha mtumiaji  

Hakuna ZEC halisi itakayopotea hata makosa yakitokea.

### 2. Majaribio ya Ujumuishaji wa Soko la Kubadilishana Sarafu

- Endesha node ya Testnet  
- Tumia sehemu za mwisho za JSON-RPC za Zebrad kuchakata miamala  
- Jaribu mantiki ya kiotomatiki ya kuweka amana na kutoa fedha  

Hii huhakikisha msimbo salama wa uzalishaji na kuzuia hasara ya kifedha.

### 3. Majaribio ya Usanidi wa Uchimbaji

- Tumia violezo vya uchimbaji  
- Jaribu uthibitishaji wa block  
- Chunguza zawadi za uchimbaji (TAZ pekee)  
- Rekebisha utendaji wa uchimbaji  

Hii huzuia kusimama kwa huduma au kupoteza mapato unapohamia Mainnet.

### 4. Utafiti wa Kitaaluma / Itifaki

Watafiti wanaweza kujaribu ubunifu kama **uthibitishaji usiohitaji hali**, **uboreshaji wa thibitisho la maarifa sifuri**, au majaribio mengine ya itifaki kwa kutumia Testnet.  
Watumiaji wa kiwango cha juu wanaweza pia kuendesha **Testnet maalum au mazingira ya regtest** kwa majaribio maalum.


## Tofauti Kuu Kati ya Mainnet na Testnet

| Kipengele               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Thamani ya sarafu        | ZEC halisi         | TAZ (hakuna thamani ya kifedha)  |
| Hatari                  | Hatari ya kifedha   | Salama kwa majaribio         |
| Maboresho ya itifaki     | Uzalishaji       | Kuanzishwa mapema         |
| Zawadi za uchimbaji        | Utoaji halisi    | Zawadi za majaribio pekee         |
| Matumizi ya mtandao       | Miamala ya moja kwa moja| Majaribio na uendelezaji  |

## Dhana Potofu za Kawaida

- **Sarafu za Testnet zina thamani** -> Si kweli, TAZ hazina thamani.  
- **Kupoteza sarafu za Testnet kuna umuhimu** -> Si kweli, hakuna thamani halisi inayopotea.  
- **Testnet na Mainnet zinafanana** -> Si kweli. Testnet inaweza kuwekwa upya na hailindwi kiuchumi kama Mainnet.

---

## TAZ ni Nini?

**TAZ** ni toleo la Testnet la sarafu za Zcash:  

- Si pesa halisi; haziwezi kubadilishwa kwa ZEC au sarafu ya kawaida  
- Hutumiwa kwa majaribio, uendelezaji na kujifunza  
- Hufuata sheria zote za Zcash: zinaweza kutumwa, kuchimbwa na kutumiwa kwenye anwani za faragha  

**Mfano:**  
Msanidi programu anaweza kutuma 100 TAZ kutoka anwani moja ya Testnet kwenda nyingine ili kujaribu kipengele cha pochi bila kuhatarisha ZEC halisi.  

Fikiria TAZ kama **“pesa za kuchezea” za Testnet ya Zcash**.


## Vyanzo vya Sarafu za Bure ni Nini?

**Chanzo cha sarafu za bure** ni huduma inayotoa sarafu za TAZ bila malipo kwa ajili ya majaribio:

- Kwa kawaida huwa tovuti au API  
- Watumiaji hutoa anwani ya Testnet; chanzo hutuma kiasi kidogo cha TAZ  
- Huzuia hitaji la kuchimba TAZ mwenyewe  

**Mfano:**  
1. Tembelea chanzo cha sarafu za bure cha Testnet (kwa mfano [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Weka anwani yako ya Testnet  
3. Omba TAZ  
4. Pokea TAZ mara tu muamala utakapothibitishwa, kisha anza majaribio  

Vyanzo vya sarafu za bure huja na kuondoka. Ukurasa wa [Faucets](/using-zcash/faucets) unaorodhesha vile vinavyojulikana na wiki.

**Kwa nini ni muhimu:**  
- Majaribio salama bila kuhatarisha ZEC  
- Ufikivu kwa wanaoanza na wasanidi programu  
- Utengenezaji wa mifano ya haraka ya pochi, masoko ya kubadilishana sarafu na programu



## Pochi za Zkool na Zingo!

### Zkool

- Pochi yenye akaunti nyingi kwa watumiaji wa Zcash wa kiwango cha juu  
- Inasaidia maneno ya kurejesha pochi, funguo za kutazama, anwani za uwazi na za faragha  
- Inaweza kuunganishwa kwenye Mainnet, Testnet au Regtest kupitia full node au seva za lightwallet

### Zingo!

- Pochi ya simu inayolenga faragha na urahisi  
- Inasaidia anwani za faragha na anwani zilizounganishwa  
- Inaorodhesha usaidizi wa Testnet kwenye ukurasa wa [Wallets](/using-zcash/wallets)

## Kuwasha Testnet kwenye Pochi

### Pochi ya Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Testnet ya Zkool"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Vidokezo:**  
- Pochi inaweza kuwashwa upya unapobadilisha mitandao  
- Akaunti za Mainnet za ZEC haziathiriwi  
- Tumia seva ya lightwallet ya Testnet ukiombwa

### Pochi ya Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Testnet ya Zingo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Baada ya kuwashwa, pochi zinaweza kutuma na kupokea TAZ, kujaribu miamala ya faragha na kufanya majaribio kwa usalama.


## Baada ya Kuwasha Testnet

- Miamala hufanya kazi kama ilivyo kwenye Mainnet, lakini kwa kutumia **TAZ zisizo na thamani**  
- Miamala ya faragha, anwani nyingi na vipengele vya faragha vinaweza kujaribiwa  
- Wasanidi programu wanaweza kutatua hitilafu na kujaribu vipengele bila kuhatarisha ZEC halisi


## Muhtasari wa Haraka

- **Testnet ya Zcash** ni mazingira salama ya majaribio kwa ajili ya kujenga, kujaribu na kufanya majaribio  
- Matumizi: majaribio ya wasanidi, majaribio ya node, ujumuishaji wa masoko ya kubadilishana sarafu, utafiti na elimu  
- **Sarafu za TAZ** hutumika badala ya ZEC na hazina thamani halisi  
- Testnet ni muhimu kabla ya kusambaza vipengele kwenye Mainnet

## Kurasa zinazohusiana

- [Faucets](/using-zcash/faucets): mahali pa kupata TAZ
- [Wallets](/using-zcash/wallets): pochi zenye usaidizi wa Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ya kuendesha kwa ajili ya Testnet
- [Zcash Maboresho ya Mtandao](/start-here/network-upgrades): mambo yanayojaribiwa kabla ya Mainnet
