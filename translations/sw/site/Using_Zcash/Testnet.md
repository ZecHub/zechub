# Zcash Mtandao wa Majaribio

## Muhtasari

- **Mtandao wa Majaribio** ni blockchain tofauti ya Zcash yenye sheria sawa na Mtandao Mkuu, inayotumiwa kujaribu programu na maboresho ya mtandao bila kuhatarisha pesa.
- Sarafu zake ni **TAZ**. Hazina thamani na haziwezi kubadilishwa kuwa ZEC.
- Maboresho hujaribiwa kwenye Mtandao wa Majaribio kabla ya kuanza kutumika kwenye Mtandao Mkuu.
- Unahitaji pochi au node ya Mtandao wa Majaribio na chanzo cha sarafu za bure ili kupata TAZ. [Zkool](/using-zcash/wallets) na Zingo! huorodhesha usaidizi wa Mtandao wa Majaribio kwenye ukurasa wa Pochi.
- Usitume ZEC halisi kwenye anwani ya Mtandao wa Majaribio. Mitandao hii miwili ni tofauti.

## Mtandao wa Majaribio wa Zcash ni Nini?

**Mtandao wa Majaribio wa Zcash** ni blockchain sambamba na mtandao halisi mkuu wa Zcash (Mtandao Mkuu), unaoiga itifaki, sheria na mantiki ya miamala kwa usahihi, lakini una tofauti mbili muhimu:

1. **Sarafu hazina thamani halisi ya kifedha** - huitwa **TAZ**, si ZEC, na hutumika kwa majaribio pekee.  
2. **Maboresho ya mtandao, vifaa na programu hujaribiwa hapa kwanza** kabla ya kutumika kwenye blockchain halisi ya Zcash.  

Kwa maneno mengine, Mtandao wa Majaribio ni kama **mazingira ya majaribio au ya majaribio ya awali** ambapo wasanidi programu, wakaguzi na wajenzi wanaweza kujaribu mawazo bila kuhatarisha pesa halisi.


## Kwa Nini Mtandao wa Majaribio Upo?

Mtandao wa Majaribio ni muhimu sana kwa uundaji wa blockchain kwa sababu **blockchain halisi kama Zcash haiwezi kubadilishwa** - miamala ikishathibitishwa kwenye mtandao mkuu, haiwezi kutenduliwa. Mtandao wa Majaribio hutoa **nakala salama** ya kufanyia majaribio, kujaribu na kutatua hitilafu katika vipengele kabla ya kuvitumia kwenye Mtandao Mkuu.

### Matumizi ya Mtandao wa Majaribio

#### 1. Uundaji na Uunganishaji wa Programu

Wasanidi programu wanaotengeneza pochi, masoko ya kubadilishana sarafu, programu za uchimbaji au vifaa vya faragha wanaweza kuvijaribu kwa usalama kwenye Mtandao wa Majaribio. Uwezo wake ni pamoja na:

- Kutuma na kupokea miamala  
- Kuchimba block mpya kwa kutumia sarafu za TAZ zisizo na thamani  
- Kuunda violesura vya watumiaji na API  
- Kujaribu vipengele vya faragha vya miamala (ya uwazi dhidi ya ya faragha)  

**Mfano:**  
Vifaa kama [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) hutumia Mtandao wa Majaribio kuzalisha miamala na kujaribu utendaji wa mali za faragha za Zcash.  

**Hali halisi:**  
Msanidi programu wa pochi anaweza kuunganisha programu kwenye kituo cha mwisho cha RPC cha Mtandao wa Majaribio na kuiga mzunguko mzima wa matumizi - kuunda anwani, kutuma miamala ya faragha na kuthibitisha salio - kabla ya kuanza kuitumia kwenye Mtandao Mkuu.

#### 2. Kujaribu Maboresho ya Mtandao

Zcash huboresha itifaki yake kuu mara kwa mara (kwa mfano NU6.3, Ironwood na NU7). Mtandao wa Majaribio huwasha maboresho mapya **kabla ya Mtandao Mkuu**, na kuwawezesha wasanidi programu na jumuiya kutambua na kurekebisha hitilafu.

**Mfano:**  
Sheria mpya ya makubaliano au aina mpya ya muamala hupelekwa kwanza kwenye Mtandao wa Majaribio. Baada ya majaribio kufanikiwa, huanza kutumika kwenye Mtandao Mkuu katika urefu wa block uliowekwa mapema.

#### 3. Kujaribu Utekelezaji wa Node

Node ya Zcash inayodumishwa ni **Zebra** (node inayotumia Rust na kudumishwa na Zcash Foundation), na pochi inayodumishwa ni [Zallet](https://github.com/zcash/zallet). `zcashd`, utekelezaji wa awali wa node, ulifikia kusitishwa kwake kiotomatiki kwa kukomesha usaidizi tarehe 18 Julai 2026 na hautunzwe tena - tazama mwongozo wa uhamishaji wa [zcashd kwenda Zebra na Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Mtandao wa Majaribio huwezesha majaribio ya node katika hali halisi bila hatari ya kifedha.

Wasanidi programu wa node wanaweza:

- Kuthibitisha usambazaji wa block  
- Kujaribu violesura vya RPC  
- Kuchunguza tabia ya node inapokuwa na mzigo  
- Kujaribu mwingiliano na programu za uchimbaji  

#### 4. Kujifunza na Elimu

Wanaoanza wanaweza kujifunza vipengele vya Zcash kama vile uchimbaji, kuunda miamala ya faragha na kutumia Anwani Zilizounganishwa.  
Mafunzo na nyaraka za jumuiya huwapatia watumiaji vyanzo vya sarafu za bure vya Mtandao wa Majaribio, wavumbuzi na miongozo.


## Matumizi Halisi ya Mtandao wa Majaribio

### 1. Majaribio ya Wasanidi Programu (Pochi / Programu)

- Unganisha kwenye Mtandao wa Majaribio wa Zcash  
- Omba TAZ kutoka kwenye chanzo cha sarafu za bure  
- Tuma miamala ya faragha  
- Thibitisha faragha na uthabiti wa kiolesura cha mtumiaji  

Hakuna ZEC halisi inayopotea hata makosa yakitokea.

### 2. Majaribio ya Uunganishaji wa Soko la Kubadilishana Sarafu

- Endesha node ya Mtandao wa Majaribio  
- Tumia vituo vya mwisho vya JSON-RPC vya Zebrad kuchakata miamala  
- Jaribu mantiki ya kiotomatiki ya kuweka na kutoa fedha  

Huhakikisha msimbo wa uzalishaji ni salama na huzuia hasara ya kifedha.

### 3. Majaribio ya Mipangilio ya Uchimbaji

- Tumia violezo vya uchimbaji  
- Jaribu uthibitishaji wa block  
- Chunguza zawadi za uchimbaji (TAZ pekee)  
- Rekebisha utendaji wa uchimbaji  

Huzuia kukatika kwa huduma au kupoteza mapato wakati wa kuhamia kwenye Mtandao Mkuu.

### 4. Utafiti wa Kitaaluma / Itifaki

Watafiti wanaweza kujaribu ubunifu kama **uthibitishaji usiohitaji hali**, **uboreshaji wa thibitisho la maarifa sifuri** au majaribio mengine ya itifaki kwa kutumia Mtandao wa Majaribio.  
Watumiaji wa hali ya juu wanaweza pia kuendesha **mitandao maalum ya majaribio au mazingira ya regtest** kwa majaribio maalum.


## Tofauti Muhimu Kati ya Mtandao Mkuu na Mtandao wa Majaribio

| Kipengele               | Mtandao Mkuu           | Mtandao wa Majaribio                  |
|-----------------------|-----------------|--------------------------|
| Thamani ya sarafu        | ZEC halisi         | TAZ (hazina thamani ya kifedha)  |
| Hatari                  | Hatari ya kifedha   | Salama kwa majaribio         |
| Maboresho ya itifaki     | Kwa matumizi halisi       | Huanzishwa mapema         |
| Zawadi za uchimbaji        | Utoaji halisi    | Zawadi za majaribio pekee         |
| Matumizi ya mtandao       | Miamala ya moja kwa moja| Majaribio na uundaji  |

## Dhana Potofu za Kawaida

- **Sarafu za Mtandao wa Majaribio zina thamani** -> Si kweli, TAZ hazina thamani.  
- **Kupoteza sarafu za Mtandao wa Majaribio kuna umuhimu** -> Si kweli, hakuna thamani halisi inayopotea.  
- **Mtandao wa Majaribio na Mtandao Mkuu ni sawa** -> Si kweli. Mtandao wa Majaribio unaweza kuwekwa upya na hauna ulinzi wa kiuchumi kama Mtandao Mkuu.

---

## TAZ ni Nini?

**TAZ** ni toleo la Mtandao wa Majaribio la sarafu za Zcash:  

- Si pesa halisi; haziwezi kubadilishwa kuwa ZEC au sarafu za kawaida  
- Hutumika kwa majaribio, uundaji na kujifunza  
- Hufuata sheria zote za Zcash: zinaweza kutumwa, kuchimbwa na kutumiwa katika anwani za faragha  

**Mfano:**  
Msanidi programu anaweza kutuma 100 TAZ kutoka anwani moja ya Mtandao wa Majaribio kwenda nyingine ili kujaribu kipengele cha pochi bila kuhatarisha ZEC halisi.  

Fikiria TAZ kama **“pesa za kuchezea” za Mtandao wa Majaribio wa Zcash**.


## Vyanzo vya Sarafu za Bure ni Nini?

**Chanzo cha sarafu za bure** ni huduma inayotoa sarafu za TAZ bila malipo kwa ajili ya majaribio:

- Kwa kawaida ni tovuti au API  
- Watumiaji hutoa anwani ya Mtandao wa Majaribio; chanzo cha sarafu za bure hutuma kiasi kidogo cha TAZ  
- Huondoa hitaji la kuchimba TAZ mwenyewe  

**Mfano:**  
1. Tembelea chanzo cha sarafu za bure cha Mtandao wa Majaribio (k.m., [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Weka anwani yako ya Mtandao wa Majaribio  
3. Omba TAZ  
4. Pokea TAZ muamala unapothibitishwa, kisha anza kufanya majaribio  

Vyanzo vya sarafu za bure huja na kuondoka. Ukurasa wa [Faucets](/using-zcash/faucets) huorodhesha vile ambavyo wiki inavifahamu.

**Kwa nini ni muhimu:**  
- Huwezesha majaribio salama bila kuhatarisha ZEC  
- Huwafikika kwa wanaoanza na wasanidi programu  
- Huwezesha utengenezaji wa haraka wa mifano ya pochi, masoko ya kubadilishana sarafu na programu



## Pochi za Zkool na Zingo!

### Zkool

- Pochi yenye akaunti nyingi kwa watumiaji wa Zcash wa hali ya juu  
- Husaidia maneno ya kurejesha pochi, funguo za kutazama, na anwani za uwazi na za faragha  
- Inaweza kuunganishwa kwenye Mtandao Mkuu, Mtandao wa Majaribio au Regtest kupitia full node au seva za lightwallet

### Zingo!

- Pochi ya simu inayolenga faragha na urahisi  
- Husaidia anwani za faragha na anwani zilizounganishwa  
- Huorodhesha usaidizi wa Mtandao wa Majaribio kwenye ukurasa wa [Wallets](/using-zcash/wallets)

## Kuwasha Mtandao wa Majaribio kwenye Pochi

### Pochi ya Zkool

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

**Vidokezo:**  
- Pochi inaweza kuwaka upya unapobadilisha mitandao  
- Akaunti za ZEC za Mtandao Mkuu haziathiriwi  
- Tumia seva ya lightwallet ya Mtandao wa Majaribio ikiombwa

### Pochi ya Zingo!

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


Baada ya kuwashwa, pochi zinaweza kutuma na kupokea TAZ, kujaribu miamala ya faragha na kufanya majaribio kwa usalama.


## Baada ya Kuwasha Mtandao wa Majaribio

- Miamala hufanya kazi kama kwenye Mtandao Mkuu lakini kwa kutumia TAZ zisizo na thamani  
- Miamala ya faragha, anwani nyingi na vipengele vya faragha vinaweza kujaribiwa  
- Wasanidi programu wanaweza kutatua hitilafu na kujaribu vipengele bila kuhatarisha ZEC halisi


## Muhtasari wa Haraka

- **Mtandao wa Majaribio wa Zcash** ni mazingira salama ya majaribio ya kujenga, kujaribu na kufanya majaribio ya awali  
- Matumizi yake: majaribio ya wasanidi programu, majaribio ya node, uunganishaji wa masoko ya kubadilishana sarafu, utafiti na elimu  
- **Sarafu za TAZ** hutumika badala ya ZEC na hazina thamani halisi  
- Mtandao wa Majaribio ni muhimu kabla ya kutumia vipengele kwenye Mtandao Mkuu

## Kurasa zinazohusiana

- [Faucets](/using-zcash/faucets): mahali pa kupata TAZ
- [Wallets](/using-zcash/wallets): pochi zinazotumia Mtandao wa Majaribio
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ya kuendesha kwa ajili ya Mtandao wa Majaribio
- [Zcash Network Upgrades](/start-here/network-upgrades): mambo yanayojaribiwa kabla ya Mtandao Mkuu
