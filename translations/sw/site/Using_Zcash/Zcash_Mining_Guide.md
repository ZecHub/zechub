<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Mwongozo wa Uchimbaji (mining): Kujiunga na Bwawa la Uchimbaji kwa Kutumia Vifaa Binafsi

Elekeza Equihash ASIC yako (au GPU ya kujifurahisha) kwenye bwawa, changia kazi pamoja na wachimbaji wengine, na upokee malipo ZEC ya mara kwa mara badala ya kusubiri miaka ili kupata block ukiwa peke yako.

> **Usomaji zaidi**  
> Kwa mwongozo wa ziada wa vitendo unaolenga faragha kuhusu uchimbaji wa nyumbani (ikiwemo umeme wa 240 V na kutumia tena joto), mabwawa yasiyohitaji akaunti/KYC, malipo ya faragha, uchimbaji unaopangishwa, na kukodisha kiwango cha hash, angalia [minezec.org](https://minezec.org/). Huu ni rasilimali huru ya jamii.

## Kwa kifupi

* Zcash hutumia [Equihash](/zcash-tech/equihash) thibitisho (proof) la kazi. ASIC hutawala mtandao, kwa hiyo GPU hutumiwa hasa na watu wanaojifurahisha na wanaofanya majaribio.
* Uchimbaji wa kujitegemea hupata block mara chache katika mifumo midogo. Bwawa huunganisha viwango vya hash na kukulipa sehemu ya kila block inayopata.
* Unahitaji vitu vitatu: anwani ya pochi (wallet) ya Zcash kwa ajili ya malipo, vifaa vya uchimbaji, na programu ya uchimbaji (au dashibodi iliyojengewa ndani ya ASIC).
* Pendelea anwani zilizounganishwa (`u1…`) kwa malipo ya faragha (shielded) pale ambapo bwawa linazikubali. Hamisha fedha kutoka kwenye malipo ya uwazi (transparent) kwenda kwenye anwani za faragha haraka.
* Mabwawa hutofautiana kwa ada (fee) (kwa kawaida 0–3%), njia ya malipo (PPLNS, PPS+, TIDES, n.k.), kiwango cha chini cha malipo, usaidizi wa malipo ya faragha, na eneo la seva.
* Kagua kwanza faida inayoweza kupatikana: bei ya umeme, gharama ya vifaa, na bei ya ZEC huamua kama uchimbaji utaleta faida.
* Njia ya kiwango cha juu: endesha node yako mwenyewe ya Zebra na uchimbe kwa kutumia RPC yake ya `getblocktemplate`.

## Maelezo ya Msingi

Uchimbaji ni jinsi block mpya za Zcash zinavyotengenezwa. Wachimbaji hushindana kutatua fumbo la Equihash; suluhisho sahihi la kwanza huongeza block inayofuata na kupata zawadi ya block. Kadiri unavyochangia kiwango kikubwa cha hash (hashrate), ndivyo unavyoshinda mara nyingi zaidi, lakini kwa hali ya mtandao wa sasa, kifaa kimoja cha nyumbani karibu hakiwezi kushinda chenyewe.

Bwawa la uchimbaji hutatua tatizo hilo. Bwawa humpa kila mchimbaji sehemu ndogo za kazi zinazoitwa shares. Kila share inayokubaliwa inathibitisha kuwa umechangia kiwango cha hash. Mtu yeyote katika bwawa anapopata block, zawadi hugawanywa kulingana na shares, nawe hulipwa kiotomatiki salio lako linapofikia kiwango cha chini cha bwawa.

Usanidi huu una sehemu tano, zitakazojadiliwa hatua kwa hatua hapa chini:

1. Anwani ya pochi ya kupokea malipo.
2. Vifaa: hasa ASIC ya Equihash (GPU kwa ajili ya kujifurahisha/majaribio pekee).
3. Bwawa (kuna chaguo zinazohitaji akaunti na zisizohitaji akaunti).
4. Programu ya uchimbaji iliyoelekezwa kwenye seva ya stratum ya bwawa, ikiwa na `YOUR_ADDRESS.WORKER_NAME` kama jina la mtumiaji.
5. Ufuatiliaji: shares zilizokubaliwa, kiwango cha hash, halijoto, na salio ambalo halijalipwa.

## Utangulizi

Zcash (ZEC) ni sarafu ya kidijitali inayolenga faragha inayotumia algoriti ya thibitisho la kazi ya Equihash kwa uchimbaji. Uchimbaji wa Zcash unahusisha kutumia nguvu ya kompyuta kutatua matatizo changamani ya hisabati, kuthibitisha miamala (transaction), na kulinda mtandao ili kupata zawadi za ZEC. Kwa sababu ya ugumu mkubwa wa mtandao, uchimbaji wa kujitegemea haupendekezwi kwa watumiaji wengi. Kujiunga na bwawa la uchimbaji ndiyo njia bora ya kupata zawadi za mara kwa mara kwa kuunganisha nguvu yako ya hash na ya wengine.

Mwongozo huu unalenga uchimbaji wa Zcash kwa kutumia vifaa binafsi. ASIC zina ufanisi mkubwa zaidi kuliko GPU. Kagua faida kwa kutumia kifaa kama vile [WhatToMine](https://whattomine.com/) au kikokotoo cha [minezec.org](https://minezec.org/calculator/), kwa sababu gharama za umeme, bei za vifaa, na bei ya ZEC vyote hubadilisha matokeo. Uchimbaji huenda usiwe na faida kwa kila mtu; tafiti kanuni za eneo lako na viwango vya bei ya nishati.

### Muda wa block na zawadi

NU7 iliwasha ZIP 218, ambayo hupunguza muda lengwa wa block kutoka sekunde 75 hadi sekunde 25 (block 3,456 kwa siku) na kuweka ruzuku ya block kuwa 0.52083333 ZEC. Kati ya kila ruzuku, 80% huenda kwa mchimbaji (~0.4167 ZEC), 12% huenda kwenye mfuko unaodhibitiwa na wamiliki wa sarafu, na 8% huenda kwa Zcash Community Grants. Utoaji wa kila siku hubaki takribani sawa na ulivyokuwa kabla ya NU7 kwa sababu block hupatikana mara tatu zaidi. Muda kati ya upunguzaji wa zawadi kwa nusu ni block 5,040,000. Angalia [Zcash Sera ya Fedha](/zcash-tech/zcash-monetary-policy) kwa ratiba kamili.

Kwa mchimbaji, hii inamaanisha kuwa block na shares za bwawa hupatikana mara nyingi zaidi, lakini kila moja huwa na zawadi ndogo. Sehemu ya zawadi ya kila siku unayotarajia bado hutegemea kiwango chako cha hash ikilinganishwa na mtandao mzima.

## Mahitaji

### Vifaa

**Uchimbaji kwa ASIC (inapendekezwa):**

- ASIC zinazooana na Equihash kama vile Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) au vifaa vya awali vya mfululizo wa Z15.
- ASIC za Equihash za ukubwa kamili kwa kawaida huhitaji saketi maalum ya 200–240 V (sawa na soketi ya mashine ya kukaushia nguo). Panga kwa ajili ya mzigo endelevu wa umeme na usakinishaji sahihi wa umeme.
- Mashine hizi zina kelele nyingi (~75 dB) na hutoa joto kubwa. Zinafaa kutumiwa katika maeneo maalum kama vile gereji, karakana au nje. Katika miezi ya baridi, joto linaweza kutumiwa tena kupasha joto ndani ya nyumba.
- Nunua kutoka kwa wauzaji wanaoaminika. Vifaa vidogo/visivyotumia umeme mwingi kwa matumizi ya nyumbani vinatengenezwa; thibitisha vipimo kabla ya kununua.

**Uchimbaji kwa GPU (kwa kujifurahisha/majaribio pekee):**

- GPU za NVIDIA au AMD zenye angalau 4 GB VRAM (kwa mfano, RTX 3060 au zinazofanana).
- Zina ufanisi mdogo zaidi kuliko ASIC. Mifumo yenye GPU nyingi inaweza kufikia viwango vya hash vya wastani, lakini haina ushindani katika kuleta faida.
- Inahitaji ubao mama unaofaa, PSU yenye uwezo wa kutosha, na mfumo mzuri wa kupooza.

**Kwa ujumla:** Intaneti thabiti na kompyuta ya kusanidi/kufuatilia. ASIC hutawala mtandao.

### Programu

- **Mfumo wa Uendeshaji:** Windows 10/11 au Linux (Ubuntu inapendekezwa kwa uthabiti).
- **Programu ya Uchimbaji:**
  - Kwa ASIC: Tumia programu dhibiti/dashibodi iliyojengewa ndani ya mtengenezaji (kwa mfano, kiolesura cha wavuti cha Bitmain).
  - Kwa GPU: lolMiner (inayotumia AMD/NVIDIA), GMiner, au miniZ (inayolenga NVIDIA). Pakua kutoka kwenye hazina rasmi za GitHub (kwa mfano, github.com/Lolliedieb/lolMiner-releases).
- **Pochi:** Pochi ya Zcash ya kupokea malipo. Zinazopendekezwa:
  - Ya faragha / iliyounganishwa: ZODL Wallet, Zingo (simu/kompyuta), Zkool (simu/kompyuta).
  - Pendelea anwani iliyounganishwa (`u1…`) kwa malipo ya faragha pale ambapo bwawa linaiunga mkono.
  - Anwani za uwazi (`t1…`) ni rahisi zaidi lakini zina faragha ndogo — hamisha fedha kwenda kwenye anwani ya faragha haraka.
  - Pakua kutoka [wallets](/using-zcash/wallets). Hifadhi maneno ya kurejesha pochi yako kwa usalama.

### Mengineyo

- **Umeme:** Kokotoa gharama kwa makini. Z15 Pro hutumia ~2.8 kW mfululizo.
- **Antivirus:** Izime wakati wa kusanidi kwa sababu huenda ikatambua programu za uchimbaji kama vitisho.
- **Maelezo kuhusu faragha:** Sarafu zilizochimbwa hivi karibuni hazina historia ya ununuzi kwenye mnyororo (chain). Hata hivyo, taarifa zisizo kwenye mnyororo (on-chain) zinaweza kuwepo, kama vile rekodi za ununuzi wa vifaa, bili za umeme na anwani ya IP iliyotumika kuunganisha kwenye bwawa. Pendelea mabwawa yasiyohitaji akaunti na malipo ya faragha inapowezekana.

## Mwongozo wa Hatua kwa Hatua wa Kujiunga na Bwawa la Uchimbaji

### Hatua ya 1: Sanidi Pochi yako ya Zcash

1. Pakua na usakinishe pochi kutoka kwenye tovuti rasmi ya Zcash [wallets](/using-zcash/wallets).
2. Fungua pochi mpya na uhifadhi maneno ya kurejesha pochi yako kwa usalama.
3. Tengeneza anwani ya kupokea fedha. Pendelea anwani iliyounganishwa (`u1…`) kwa malipo ya faragha ikiwa bwawa linaiunga mkono. Iandike.
4. Ukitumia anwani ya uwazi (`t1…`), itumie kwa uchimbaji pekee na uhamishe fedha kwenda kwenye anwani ya faragha haraka.

### Hatua ya 2: Andaa Vifaa vyako

**Kwa ASIC:**

1. Unganisha ASIC kwenye saketi inayofaa ya umeme ya 200–240 V na Ethernet.
2. Tafuta anwani yake ya IP kwa kutumia kichanganuzi cha mtandao au kifaa cha mtengenezaji.
3. Fungua dashibodi ya wavuti (taarifa za kawaida za kuingia mara nyingi ni root/root — zibadilishe).

**Kwa GPU (kwa kujifurahisha pekee):**

1. Sakinisha GPU kwenye kompyuta yako na usasishe viendeshi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ongeza kasi ya saa ikiwa una uzoefu (tumia MSI Afterburner kwa uthabiti; lenga +100-200 core clock, -500 memory kwa ufanisi).

> **Onyo:** Hakikisha kuna uingizaji hewa unaofaa. Uchimbaji huzalisha joto jingi. Anza kwa kiwango kidogo ili kufanya majaribio.

### Hatua ya 3: Chagua na Ujiunge na Bwawa la Uchimbaji

Mabwawa ya uchimbaji husambaza kazi na kugawana zawadi kulingana na kiwango cha hash ulichochangia. Chagua bwawa kwa kuzingatia ada (kwa kawaida 0–3%), njia ya malipo, kiwango cha chini cha malipo, usaidizi wa faragha/anwani zilizounganishwa, eneo la seva (muunganisho wa kasi ya chini), uaminifu, na iwapo akaunti au KYC inahitajika.

**Mabwawa yanayotumiwa na jamii.** Ada, viwango vya chini vya malipo na kanuni hubadilika — zithibitishe kwenye tovuti ya kila bwawa:

- **2Miners** (zec.2miners.com): Ada ya ~1%, PPLNS (chaguo la uchimbaji wa kujitegemea linapatikana), hakuna usajili unaohitajika.
- **F2Pool** (zec.f2pool.com): Mfumo wa aina ya PPS+, usaidizi wa sarafu nyingi.
- **ViaBTC** (zec.viabtc.com): Chaguo za PPS+/PPLNS, seva za kimataifa.
- **AntPool** (zec.antpool.com): Inahusishwa na Bitmain, inafaa kwa ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Bwawa la kitaalamu la uchimbaji wa Zcash linaloendeshwa na Foundry Digital. Hutumia malipo ya PPLNS, hutoa ufuatiliaji wazi wa zawadi na usaidizi wa kiwango cha biashara. Linafaa zaidi kwa taasisi na wachimbaji wakubwa wa ASIC; uthibitishaji wa akaunti unahitajika.
- **Luxor**: Bwawa lililoimarika lenye chaguo za FPPS.
- **Sovright** (mining.sovright.com): Bwawa la Zcash lililojengwa kwa kutumia Stratum V2, linaloendeshwa kama mtandao wa majaribio wa umma. Bado hakuna malipo halisi ya ZEC, kwa hiyo litumie kujaribu usanidi wako badala ya kulichukulia kama chanzo cha mapato. Tazama sehemu maalum hapa chini kwa maelezo.
- Mengineyo: Kryptex Pool, Sluicey, na chaguo ndogo zaidi zisizohitaji akaunti.

Kwa orodha inayolenga faragha na inayotanguliza mabwawa yasiyohitaji akaunti/KYC (ikiwemo chaguo zenye malipo ya coinbase ya faragha au `u1`), angalia [minezec.org/pools](https://minezec.org/pools/). Inapowezekana, pendelea mabwawa madogo ili kusaidia ugatuzi. Thibitisha kila mara anwani za sasa za stratum, ada na kanuni za malipo kwenye tovuti ya bwawa husika.

1. Tembelea tovuti ya bwawa (au andika anwani ya stratum kwa mabwawa yasiyohitaji akaunti).
2. Fungua akaunti ikiwa inahitajika, au tumia tu anwani yako ya pochi.
3. Ongeza anwani yako ya pochi ya Zcash kwa ajili ya malipo.
4. Andika seva ya stratum ya bwawa na port ya eneo lako.

### Hatua ya 4: Sakinisha na Usanidi Programu ya Uchimbaji

**Kwa ASIC (mfano: Bitmain Antminer):**

1. Ingia kwenye dashibodi ya wavuti.
2. Nenda kwenye Miner Configuration.
3. Ongeza maelezo ya bwawa:
   - URL: `stratum+tcp://zec.2miners.com:1010` (au anwani inayopendekezwa na bwawa)
   - Jina la mtumiaji: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Nenosiri: `x` (au kama bwawa lilivyoelekeza)
4. Hifadhi na uwashe upya mchimbaji.

**Kwa GPU (mfano: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Badilisha `YOUR_WALLET_ADDRESS` kwa anwani yako ya ZEC na uweke jina la kifaa cha uchimbaji. Tumia seva za eneo lako zinapopatikana (kwa mfano, `eu.zec.2miners.com:1010`).

**Kwa programu nyingine (kwa mfano, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Jaribu:** Iendeshe kwa dakika 10–15; angalia kiweko ili kuona shares zilizokubaliwa na kiwango cha hash.

### Hatua ya 5: Anza Uchimbaji na Ufuatilie

1. Anzisha mchimbaji: utaunganishwa na bwawa na kuanza kutuma shares.
2. Fuatilia kupitia:
   - Dashibodi ya bwawa (tafuta kwa kutumia anwani ya pochi kwa mabwawa yasiyohitaji akaunti): kiwango cha hash, salio ambalo halijalipwa, na takwimu.
   - Kiweko cha programu au dashibodi ya ASIC: hitilafu, halijoto (ihifadhi ndani ya viwango vilivyowekwa na mtengenezaji).
   - Vifaa: Tumia HiveOS au mfumo wa uendeshaji wa SimpleMining kusimamia vifaa vya uchimbaji ukiwa mbali.
3. Malipo: Mabwawa mengi hulipa kiotomatiki unapofikia kiwango cha chini (kwa mfano, 0.05 ZEC). Kagua kanuni za bwawa.

### Ufuatiliaji wa Bwawa la Foundry Zcash

Kwa watumiaji wa Bwawa la Foundry Zcash:

- Fuatilia utendaji wa mchimbaji kupitia dashibodi ya bwawa la Foundry.
- Kagua:
  - Vifaa vya uchimbaji vinavyotumika
  - Kiwango cha hash kilichoripotiwa
  - Shares zilizokubaliwa
  - Zawadi zinazokadiriwa
  - Hali ya malipo

Kwa kuwa Foundry hutumia mfumo wa zawadi wa PPLNS, zawadi za uchimbaji hutegemea shares zilizochangiwa katika kipindi cha malipo cha bwawa badala ya kutegemea kiwango cha hash cha wakati huo pekee.

Mbinu zinazopendekezwa za ufuatiliaji:

- Linganisha kiwango cha hash kwenye dashibodi ya ASIC na kiwango cha hash kilichoripotiwa na Foundry.
- Chunguza shares zilizokataliwa, shares zilizopitwa na wakati, au kuyumba kwa muunganisho.
- Dumisha muunganisho thabiti wa mtandao kwa sababu kukatika kwa huduma hupunguza idadi ya shares zilizotumwa na zawadi zinazoweza kupatikana.

## Njia Nyingine za Kupata Kiwango cha Hash

- **Uchimbaji unaopangishwa:** Mashine ni yako; kituo hushughulikia umeme, kupooza na mara nyingi ukarabati. Bado unachagua bwawa na anwani ya malipo. Angalia [uchimbaji unaopangishwa wa minezec.org](https://minezec.org/hosting/).
- **Kukodisha kiwango cha hash:** Kodisha kiwango cha hash cha Equihash kwenye soko na ukielekeze kwenye bwawa. Huhitaji kuweka vifaa, lakini gharama zinaweza kuzidi mapato na bei hubadilika. Angalia [kukodisha kiwango cha hash kwenye minezec.org](https://minezec.org/rental/).

## Sovright: Bwawa la Mtandao wa Majaribio na Mtandao wa Usambazaji wa Block

Sovright (sovright.com) huendesha bwawa la uchimbaji la Stratum V2 na mtandao tofauti wa usambazaji wa block. Kazi hizo ni tofauti, kwa hiyo zimeelezwa kando hapa chini.

### Bwawa la Uchimbaji (mining.sovright.com)

Bwawa la Sovright linaendeshwa kwenye mtandao wa majaribio wa umma wa Zcash (NU6, Stratum V2), wala si mainnet. Mtandao wa majaribio haulipi ZEC halisi. Utumie kujaribu usanidi wa mchimbaji wako, si kupata mapato.

- Akaunti haihitajiki ili kuanza. Elekeza mchimbaji wa CPU au ASIC wa Equihash kwenye bwawa, na shares zako zitaonekana kwenye dashibodi ya moja kwa moja.
- Sovright pia huchapisha proksi ya Stratum V2 yenye msimbo huria kwa wachimbaji wanaotaka kuchagua violezo vyao vya block badala ya kutumia tu kazi zinazotolewa na bwawa:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Elekeza mchimbaji wako kwenye proksi badala ya kuiunganisha moja kwa moja na bwawa:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  kwa kutumia jina la kifaa cha uchimbaji kama vile `yourname.rig1`.

- Ukurasa wa uwazi wa Sovright unaeleza sera ya “kujumuisha yote” kwa miamala ya faragha, tofauti na baadhi ya mabwawa yanayoichuja. Kila block hupokea uthibitisho uliotiwa saini ili sera hiyo iweze kukaguliwa kwa kujitegemea.
- Fungua akaunti kwenye mining.sovright.com (Google au ingia kwa barua pepe) ili kufuatilia vifaa vyako vya uchimbaji badala ya data ya mfano kwenye dashibodi.

### Mtandao wa Usambazaji (relay.sovright.com)

Sovright pia huendesha mtandao wa umma wa usambazaji wa block kwenye mainnet ya Zcash. Bwawa linapopata block, kasi ya kufikishwa kwa block hiyo kwenye mtandao mzima huamua mara ngapi itakuwa orphaned, yaani itashindwa katika mashindano ya kusambazwa na zawadi yake kupotea. Mtandao huo husambaza block katika maeneo manne kwa kutumia usambazaji wa block fupi pamoja na urekebishaji wa hitilafu za usambazaji.

Dashibodi ya umma huonyesha athari hiyo moja kwa moja: maeneo yaliyounganishwa kwenye mtandao wa usambazaji hupokea block mpya kwa muda mfupi zaidi ya nusu ya muda unaohitajika na usambazaji wa kawaida wa peer-to-peer, na dashibodi hufuatilia kiwango cha orphan cha mtandao kwa wakati halisi.

Huu ni mfumo wa miundombinu kwa waendeshaji wa mabwawa, si wachimbaji binafsi. Hati za hazina ya miundombinu ya uchimbaji yenye msimbo huria ya Sovright zinaeleza lango la usambazaji la submitblock la kusambaza block zilizopatikana kwenye mtandao kwa kasi zaidi kuliko P2P asilia. Ili kuunganisha, wasiliana moja kwa moja na Sovright (support@sovright.com) ili kupata anwani za rika za mtandao wa usambazaji na ufunguo wa uthibitishaji.

## Uchimbaji ukitumia node yako mwenyewe ya Zebra

Yote yaliyo hapo juu yanaelekeza mchimbaji wako kwenye bwawa (pool) la mtu mwingine. Njia nyingine ni kuendesha node mwenyewe na kufanya programu yako ya uchimbaji iombe kazi kutoka kwake. Kwa kuwa zcashd ilisimama tarehe 18 Julai 2026, hiyo inamaanisha [Zebra](/zcash-tech/zebra-full-node), node inayozungumziwa katika sehemu hii.

Jukumu la Zebra ni dogo na mahususi: Huunda violezo vya block na hupokea block zilizotatuliwa kupitia kiolesura chake cha RPC. Ukokotoaji wa hash hufanywa na programu ya uchimbaji, na kugawa zawadi kati ya wachimbaji kadhaa ni jukumu la programu ya bwawa. Iwapo uchimbaji wa kujitegemea utapata block hutegemea sehemu yako ya kiwango cha hash cha mtandao, ambayo sehemu hii haijaribu kukadiria. Ndiyo maana utangulizi wa ukurasa huu haupendekezi uchimbaji wa kujitegemea kwa watumiaji wengi.

Hatua hizi zinafuata kurasa mbili za Kitabu cha Zebra, [Uchimbaji Zcash kwa kutumia Zebra](https://zebra.zfnd.org/user/mining.html) na [Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html), kama zilivyokuwa tarehe 8 Oktoba 2026. Majina ya funguo na mipangilio chaguomsingi hubadilika kati ya matoleo, kwa hiyo angalia Kitabu kabla ya kutegemea mojawapo.

### Weka anwani inayopokea zawadi

Unda faili ya usanidi yenye mipangilio chaguomsingi, kisha uihariri:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Anwani ya mchimbaji inahitajika ([Kitabu: Anwani ya mchimbaji](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra inakubali anwani ya uwazi (transparent) ya P2PKH au P2SH, anwani ya Sapling, au Anwani Jumuishi (Unified Address). Kwa Anwani Jumuishi yenye vipokezi zaidi ya kimoja, Kitabu kinasema kwamba Zebra hulipa kipokezi kimoja, “ikipendelea Orchard, kisha Sapling, halafu anwani ya uwazi”.

Funguo mbili za hiari huwekwa katika sehemu ileile ya `[mining]`:

| Ufunguo | Kazi yake | Kikomo |
|---|---|---|
| `extra_coinbase_data` | Huongeza lebo ya umma, kama vile jina la bwawa, kwenye ingizo la coinbase la kila block unayochimba, baada ya alama yake yenyewe ya Zebra ([Kitabu](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Zaidi ya hapo, “Zebra hukataa kuanza” |
| `miner_memo` | Huambatisha ujumbe wa faragha (shielded memo) kwenye matokeo ya zawadi. Tofauti na `extra_coinbase_data`, ujumbe huu si wa umma: Ni mtu mwenye ufunguo wa kutazama wa anwani inayopokea tu anayeweza kuusoma ([Kitabu](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Hufanya kazi tu zawadi inapoenda kwa kipokezi cha faragha. Kwa anwani ya uwazi, “haina athari bila taarifa” |

### Fungua lango la RPC

Programu ya uchimbaji huwasiliana na Zebra kupitia JSON-RPC, ambayo hubaki imezimwa hadi uipe anwani ya kusikilizia ([Kitabu: Sehemu ya RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ndiyo lango la kawaida la RPC kwenye Mainnet. `127.0.0.1` huweka lango hilo liweze kufikiwa kutoka kwenye mashine hiyo hiyo pekee.

Tangu Zebra 2.0.0, kidakuzi hulinda lango la RPC, kwa kutumia mbinu inayofanana na ile iliyotumiwa na zcashd. Zebra huandika kidakuzi wakati endpoint ya RPC inapoanza na kukifuta wakati wa kuzima. Kwa chaguomsingi, faili hiyo huwa kwenye saraka ya akiba ya Zebra, kwa mfano `/home/user/.cache/zebra/.cookie` kwenye Linux, na huwa na mstari mmoja:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` huhamisha faili hiyo. `rpc.enable_cookie_auth = false` huzima ukaguzi, na hivyo kuzima njia pekee ya uthibitishaji iliyo nayo lango la RPC: Kisha, chochote kinachoweza kufikia lango hilo kinaweza kulitumia.

### Anzisha Zebra na uiruhusu isawazishe

```bash
zebrad
```

Zebra husoma usanidi kutoka eneo chaguomsingi. Tumia `-c /path/to/zebrad.toml` ili kutumia faili nyingine. Subiri usawazishaji ukamilike. Kumbukumbu ya mfumo huonyesha `sync_percent=100.000%` utakapokamilika ([Kitabu: Kuendesha zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) inaeleza kuhusu maunzi na nafasi ya diski.

### Ijaribu kwa kutumia getblocktemplate

`getblocktemplate` ndiyo ombi ambalo programu ya uchimbaji hutuma ili kupata kazi, kwa hiyo pia ndiyo jaribio la haraka zaidi ([Kitabu: Kujaribu usanidi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Weka yaliyomo kwenye faili yako ya kidakuzi badala ya `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Usanidi unaofanya kazi hurejesha kifaa cha `result` chenye sehemu zinazohitajika na mchimbaji, zikiwemo `previousblockhash`, `coinbasetxn`, `target` na `height`. Ukiweka `extra_coinbase_data`, Kitabu kinaeleza jinsi ya kupata lebo yako katika `coinbasetxn.data`.

### Elekeza programu yako ya uchimbaji kwenye node hiyo

Ipe programu yako ya uchimbaji au bwawa endpoint ya RPC, `127.0.0.1:8232`, pamoja na jina la mtumiaji na nenosiri kutoka kwenye kidakuzi. Kitabu kinasema kwamba Zebra “inaunga mkono mbinu za RPC zinazohitajika kuendesha programu nyingi za mabwawa ya uchimbaji” ([Kitabu: Kuendesha bwawa la uchimbaji](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Kabla ya kuchagua programu, zingatia madokezo haya mawili kutoka kwenye Kitabu:

- **s-nomp ni ya majaribio pekee.** Kitabu kinaeleza kuwa usanidi wa s-nomp ni “wa majaribio” na kinasema kwamba s-nomp “haioani na NU5, kwa hiyo baadhi ya vipengele vya uchimbaji vimezimwa”. [Mwongozo wa Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) unaongeza kuwa s-nomp “haijasasishwa rasmi kwa ajili ya NU5 au maboresho ya baadaye ya mtandao” na kuwaelekeza wachimbaji wa uzalishaji kwenye programu za mabwawa zinazounga mkono maboresho ya sasa.
- **Zebra huja na mkusanyiko wa programu ulio tayari kutumika.** Hifadhi ya Zebra ina usanidi wa Compose wa Docker katika [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) unaoanzisha Zebra pamoja na bwawa la uchimbaji na, ukiomba, programu ya uchimbaji ya CPU. Bwawa lililomo ni s-nomp na huanza kwenye Testnet isipokuwa ubadilishe mipangilio yake, kwa hiyo litumie kujifunza jinsi vipengele mbalimbali vinavyofanya kazi.

### Njia ya Docker

Njia fupi zaidi katika Kitabu ni kutumia picha ya `zfnd/zebra` Docker, huku anwani na lango la RPC vikipitishwa kama vigezo vya mazingira ([Kitabu: Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html)). Amri iliyo hapa chini ni ile ya Kitabu ikiwa na mabadiliko moja: Inachapisha lango la RPC kwenye anwani ya loopback ya mashine mwenyeji pekee, hivyo mashine nyingine haziwezi kulifikia.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Hii huanzisha node ya Mainnet, huchapisha lango la P2P (8233) kwenye mashine mwenyeji ya Docker, na kufanya lango la RPC (8232) liweze kufikiwa kutoka kwenye mashine mwenyeji pekee. Chapisha kidakuzi kwa kutumia:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Weka `0.0.0.0` katika `ZEBRA_RPC__LISTEN_ADDR`.** Hiyo ndiyo anwani ambayo Zebra husikilizia ndani ya kontena. Docker huelekeza lango lililochapishwa kwenye kiolesura cha mtandao cha kontena lenyewe, kwa hiyo Zebra inayosikilizia kwenye `127.0.0.1` ndani ya kontena haitapokea muunganisho, hata kutoka kwa mashine mwenyeji. `127.0.0.1:` iliyo mbele ya `-p` ndiyo inayozuia lango kufikiwa kupitia mtandao.
- **Amri ya Kitabu** huchapisha lango la RPC kwa kutumia `-p 8232:8232`, ambayo hulifungua kwenye kila kiolesura cha mtandao cha mashine mwenyeji.
- **Ili kufanya majaribio kwenye Testnet**, ongeza `-e ZEBRA_NETWORK__NETWORK="Testnet"`, weka `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, chapisha `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, kisha uweke anwani ya Testnet. Anwani ya Mainnet huzuia Zebra kuanza kwenye Testnet, na hali hiyo hiyo hutokea upande mwingine.

Kuwalipa wachimbaji na kushughulikia pochi (wallet) hakujumuishwi katika sehemu hii. Kuhusu matumizi ya pochi, tazama [Zallet](/zcash-tech/zallet).

## Vidokezo na Mbinu Bora

- **Faida:** Tumia vikokotoo (WhatToMine, [kikokotoo cha minezec.org](https://minezec.org/calculator/)). Namba hubadilika kulingana na bei ya ZEC, kiwango cha hash cha mtandao na gharama za umeme. Z15 Pro ndicho kifaa cha sasa cha marejeo kwa makadirio.
- **Faragha (privacy):** Pendelea anwani jumuishi (`u1…`) na mabwawa yasiyohitaji akaunti. Hamishia mara moja malipo ya anwani za uwazi kwenda kwenye anwani za faragha. Epuka kutumia anwani tena.
- **Usalama:** Tumia manenosiri thabiti; washa 2FA kwenye mabwawa na pochi. Kamwe msishiriki funguo za faragha. Badilisha vitambulisho chaguomsingi vya ASIC.
- **Utatuzi wa matatizo:** Ikiwa hakuna hisa, kagua ngome ya mtandao, kingavirusi au usanidi usio sahihi. Jiunge na mijadala kama [forum.zcashcommunity.com](https://forum.zcashcommunity.com) au Reddit r/zec.
- **Ufuatiliaji:** Linganisha kiwango cha hash kwenye dashibodi ya ASIC na kile kinachoripotiwa na bwawa. Chunguza hisa zilizokataliwa au zilizopitwa na wakati. Dumisha muunganisho thabiti.
- **Mazingira:** Uchimbaji hutumia nishati; ikiwezekana, tumia vyanzo vya nishati jadidifu. Katika maeneo yenye baridi, kutumia tena joto kunaweza kupunguza baadhi ya gharama.
- **Masasisho:** Zcash inaendelea kubadilika. Angalia vyanzo rasmi kuhusu mabadiliko ya mtandao.

## Kurasa zinazohusiana

- [Zcash Mabwawa ya Uchimbaji](/using-zcash/zcash-mining-pools) — orodha na ulinganisho wa mabwawa
- [Zcash Sera ya Fedha](/zcash-tech/zcash-monetary-policy) — zawadi za block na utoaji wa sarafu
- [Pochi](/using-zcash/wallets) — chagua pochi ya kupokea malipo
- [Zebra Full Node](/zcash-tech/zebra-full-node) — endesha node yako mwenyewe
- [minezec.org](https://minezec.org/) — mwongozo wa vitendo wa uchimbaji unaozingatia faragha (nyumbani, unaopangishwa, wa kukodi, mabwawa yasiyohitaji akaunti)
