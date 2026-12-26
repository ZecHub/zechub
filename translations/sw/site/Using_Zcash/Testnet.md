# Zcash Testnet

## Muhtasari

- **Testnet** ni blockchain tofauti ya Zcash yenye sheria sawa na Mainnet, inayotumiwa kujaribu programu na maboresho ya mtandao bila kuhatarisha pesa.
- Sarafu zake ni **TAZ**. Hazina thamani na haziwezi kubadilishwa kuwa ZEC.
- Maboresho hujaribiwa kwenye Testnet kabla ya kuanza kutumika kwenye Mainnet.
- Unahitaji pochi au node ya Testnet na chanzo cha sarafu za bure ili kupata TAZ. [Zkool](/using-zcash/wallets) na Zingo! zimeorodhesha usaidizi wa Testnet kwenye ukurasa wa Pochi.
- Usitume ZEC halisi kwenye anwani ya Testnet. Mitandao hii miwili ni tofauti.

## Testnet ya Zcash ni Nini?

**Testnet ya Zcash** ni blockchain inayofanana na mtandao mkuu halisi wa Zcash (Mainnet), inayotekeleza itifaki, sheria na mantiki ya miamala sawa kabisa, lakini ikiwa na tofauti mbili kuu:

1. **Sarafu hazina thamani halisi ya kifedha** — huitwa **TAZ**, si ZEC, na hutumiwa kwa majaribio pekee.  
2. **Maboresho ya mtandao, vifaa na programu hujaribiwa hapa kwanza** kabla ya kusambazwa kwenye blockchain halisi ya Zcash.  

Kwa maneno mengine, Testnet ni kama **mazingira ya majaribio** ambapo wasanidi programu, wakaguzi na wajenzi wanaweza kujaribu mawazo bila kuhatarisha pesa halisi.


## Kwa Nini Testnet Ipo?

Testnet ni muhimu kwa uundaji wa blockchain kwa sababu **blockchain halisi kama Zcash haiwezi kubadilishwa** — miamala ikishathibitishwa kwenye mtandao mkuu, haiwezi kutenduliwa. Testnet hutoa **nakala salama** ya kujaribia, kupima na kutatua hitilafu za vipengele kabla ya kuvisambaza kwenye Mainnet.

### Matumizi ya Testnet

#### 1. Uundaji na Uunganishaji wa Programu

Wasanidi programu wanaounda pochi, masoko ya kubadilishana sarafu, programu za uchimbaji au zana za faragha wanaweza kuzijaribu kwa usalama kwenye Testnet. Uwezo wake ni pamoja na:

- Kutuma na kupokea miamala  
- Kuchimba block mpya zenye sarafu za TAZ zisizo na thamani  
- Kuunda violesura vya watumiaji na API  
- Kujaribu vipengele vya faragha vya miamala (ya uwazi dhidi ya ya faragha)  

**Mfano:**  
Vifaa kama [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) hutumia Testnet kuunda miamala na kujaribu utendaji wa mali za faragha za Zcash.  

**Hali halisi:**  
Msanidi wa pochi anaweza kuunganisha programu kwenye kituo cha Testnet RPC na kuiga mchakato mzima — kuunda anwani, kutuma miamala ya faragha na kuthibitisha salio — kabla ya kuanza kuitumia kwenye Mainnet.

#### 2. Kujaribu Maboresho ya Mtandao

Zcash huboresha itifaki yake kuu mara kwa mara (kwa mfano NU6.3, Ironwood na NU7). Testnet huwasha maboresho mapya **kabla ya Mainnet**, na kuwawezesha wasanidi programu na jumuiya kutambua na kurekebisha hitilafu.

**Mfano:**  
Sheria mpya ya makubaliano au aina mpya ya muamala huanzishwa kwanza kwenye Testnet. Baada ya majaribio kufanikiwa, huanza kutumika kwenye Mainnet katika urefu wa block uliopangwa mapema.

#### 3. Kujaribu Utekelezaji wa Node

Node inayodumishwa ya Zcash ni **Zebra** (node inayotumia Rust na kudumishwa na Zcash Foundation), na pochi inayodumishwa ni [Zallet](https://github.com/zcash/zallet). `zcashd`, utekelezaji wa awali wa node, ulifikia kusimamishwa kwake kwa usaidizi wa kiotomatiki tarehe 18 Julai 2026 na haidumishwi tena — tazama mwongozo wa uhamishaji kutoka [zcashd kwenda Zebra na Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet huwezesha majaribio ya node katika hali halisi bila hatari ya kifedha.

Wasanidi wa node wanaweza:

- Kuthibitisha usambazaji wa block  
- Kujaribu violesura vya RPC  
- Kuchunguza tabia ya node inapokabiliwa na mzigo  
- Kujaribu mwingiliano wa programu za uchimbaji  

#### 4. Kujifunza na Elimu

Wanaoanza wanaweza kujifunza vipengele vya Zcash kama vile uchimbaji, kuunda miamala ya faragha na kutumia Anwani Zilizounganishwa.  
Mafunzo na nyaraka za jumuiya hutoa ufikiaji wa **vyanzo vya sarafu za bure vya Testnet, vichunguzi na miongozo**.


## Matumizi Halisi ya Testnet

### 1. Majaribio ya Wasanidi (Pochi / Programu)

- Unganisha kwenye Testnet ya Zcash  
- Omba TAZ kutoka kwenye chanzo cha sarafu za bure  
- Tuma miamala ya faragha  
- Thibitisha faragha na uthabiti wa kiolesura cha mtumiaji  

Hakuna ZEC halisi inayopotea hata makosa yakitokea.

### 2. Majaribio ya Uunganishaji wa Soko la Kubadilishana Sarafu

- Endesha node ya Testnet  
- Tumia vituo vya JSON-RPC vya Zebrad kuchakata miamala  
- Jaribu mantiki ya kiotomatiki ya kuweka na kutoa fedha  

Huhakikisha msimbo wa uzalishaji ni salama na huzuia hasara ya kifedha.

### 3. Majaribio ya Usanidi wa Uchimbaji

- Tumia violezo vya uchimbaji  
- Jaribu uthibitishaji wa block  
- Chunguza zawadi za uchimbaji (TAZ pekee)  
- Rekebisha utendaji wa uchimbaji  

Huzuia kusimama kwa huduma au kupotea kwa mapato unapohamia Mainnet.

### 4. Utafiti wa Kitaaluma / Itifaki

Watafiti wanaweza kujaribu ubunifu kama vile **uthibitishaji usio na hali**, **uboreshaji wa mathibitisho ya maarifa sifuri** au majaribio mengine ya itifaki kwa kutumia Testnet.  
Watumiaji wa hali ya juu wanaweza pia kuendesha **Testnet maalum au mazingira ya regtest** kwa majaribio ya kibobezi.


## Tofauti Kuu Kati ya Mainnet na Testnet

| Kipengele               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Thamani ya sarafu        | ZEC halisi         | TAZ (hakuna thamani ya kifedha)  |
| Hatari                  | Hatari ya kifedha   | Salama kwa majaribio         |
| Maboresho ya itifaki     | Uzalishaji       | Kuwashwa mapema         |
| Zawadi za uchimbaji        | Utoaji halisi    | Zawadi za majaribio pekee         |
| Manufaa ya mtandao       | Miamala ya moja kwa moja| Majaribio na uundaji  |

## Dhana Potofu za Kawaida

- **Sarafu za Testnet zina thamani** -> Si kweli, TAZ hazina thamani.  
- **Kupoteza sarafu za Testnet ni tatizo** -> Si kweli, hakuna thamani halisi inayopotea.  
- **Testnet na Mainnet zinafanana kabisa** -> Si kweli. Testnet inaweza kuwekwa upya na hailindwi kiuchumi kama Mainnet.

---

## TAZ ni Nini?

**TAZ** ni toleo la Testnet la sarafu za Zcash:  

- Si pesa halisi; haziwezi kubadilishwa kuwa ZEC au fedha za kawaida  
- Hutumika kwa majaribio, uundaji na kujifunza  
- Hufuata sheria zote za Zcash: zinaweza kutumwa, kuchimbwa na kutumika katika anwani za faragha  

**Mfano:**  
Msanidi programu anaweza kutuma 100 TAZ kutoka anwani moja ya Testnet hadi nyingine ili kujaribu kipengele cha pochi bila kuhatarisha ZEC halisi.  

Fikiria TAZ kama **“pesa za kuchezea” za Testnet ya Zcash**.


## Vyanzo vya Sarafu za Bure ni Nini?

**Chanzo cha sarafu za bure** ni huduma inayotoa sarafu za TAZ bila malipo kwa ajili ya majaribio:

- Kwa kawaida ni tovuti au API  
- Watumiaji hutoa anwani ya Testnet; chanzo cha sarafu za bure hutuma kiasi kidogo cha TAZ  
- Hupunguza hitaji la kuchimba TAZ mwenyewe  

**Mfano:**  
1. Tembelea chanzo cha sarafu za bure cha Testnet (kwa mfano [fauzec.com](https://fauzec.com/))  
2. Weka anwani yako ya Testnet  
3. Omba TAZ  
4. Pokea TAZ muamala utakapothibitishwa, kisha anza majaribio  

Vyanzo vya sarafu za bure huja na kuondoka. Ukurasa wa [Vyanzo vya sarafu za bure](/using-zcash/faucets) unaorodhesha vile vinavyojulikana na wiki.

**Kwa nini ni muhimu:**  
- Huwezesha majaribio salama bila kuhatarisha ZEC  
- Hupatikana kwa urahisi na wanaoanza na wasanidi programu  
- Huwezesha uchanganuzi wa haraka wa pochi, masoko ya kubadilishana sarafu na programu



## Pochi za Zkool na Zingo!

### Zkool

- Pochi ya akaunti nyingi kwa watumiaji wa Zcash wa hali ya juu  
- Huwezesha maneno ya kurejesha pochi, funguo za kutazama, na anwani za uwazi na za faragha  
- Inaweza kuunganishwa na Mainnet, Testnet au Regtest kupitia full node au seva za lightwallet

### Zingo!

- Pochi ya simu inayolenga faragha na urahisi  
- Huwezesha anwani za faragha na zilizounganishwa  
- Imeorodhesha usaidizi wa Testnet kwenye ukurasa wa [Pochi](/using-zcash/wallets)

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
- Pochi inaweza kuwasha upya unapobadilisha mitandao  
- Akaunti za Mainnet za ZEC haziathiriwi  
- Tumia seva ya Testnet lightwallet ukiombwa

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

- Miamala hufanya kazi kama kwenye Mainnet lakini ikiwa na **TAZ zisizo na thamani**  
- Miamala ya faragha, anwani nyingi na vipengele vya faragha vinaweza kujaribiwa  
- Wasanidi programu wanaweza kutatua hitilafu na kujaribu vipengele bila kuhatarisha ZEC halisi


## Muhtasari wa Haraka

- **Testnet ya Zcash** ni mazingira salama ya majaribio kwa ajili ya kuunda, kupima na kufanya majaribio  
- Matumizi: majaribio ya wasanidi, majaribio ya node, uunganishaji wa masoko ya kubadilishana sarafu, utafiti na elimu  
- **Sarafu za TAZ** hutumika badala ya ZEC na hazina thamani halisi  
- Testnet ni muhimu kabla ya kusambaza vipengele kwenye Mainnet

## Kurasa Zinazohusiana

- [Vyanzo vya sarafu za bure](/using-zcash/faucets): mahali pa kupata TAZ
- [Pochi](/using-zcash/wallets): pochi zinazotumia Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ya kuendesha kwa Testnet
- [Zcash Maboresho ya Mtandao](/start-here/network-upgrades): mambo yanayojaribiwa kabla ya Mainnet
