<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Mwongozo wa Uchimbaji wa Zcash: Kujiunga na Bwawa la Uchimbaji kwa Kutumia Vifaa Binafsi

Elekeza Equihash ASIC yako (au GPU ya kujifurahisha) kwenye bwawa, changia kazi pamoja na wachimbaji wengine, na upokee malipo ya ZEC ya mara kwa mara badala ya kusubiri miaka mingi ili kupata block peke yako.

> **Soma zaidi**  
> Kwa mwongozo wa ziada unaolenga faragha kuhusu uchimbaji wa nyumbani (ikiwemo umeme wa 240 V na matumizi tena ya joto), mabwawa yasiyohitaji akaunti au KYC, malipo ya faragha, uchimbaji unaosimamiwa na wengine, na kukodisha kiwango cha hash, angalia [minezec.org](https://minezec.org/). Huu ni rasilimali huru ya jumuiya.

## Muhtasari mfupi

* Zcash hutumia [Equihash](/zcash-tech/equihash) uthibitisho wa kazi. ASIC hutawala mtandao, kwa hiyo GPU hutumiwa hasa na watu wanaochimba kwa kujifurahisha na kwa majaribio.
* Uchimbaji wa peke yako haupati block mara nyingi kwenye mifumo midogo. Bwawa huunganisha kiwango cha hash na kukulipa sehemu ya kila block inayopata.
* Unahitaji vitu vitatu: anwani ya pochi ya Zcash kwa malipo, vifaa vya uchimbaji, na programu ya uchimbaji (au dashibodi iliyojengwa ndani ya ASIC).
* Pendelea anwani za pamoja (`u1…`) kwa malipo ya faragha pale bwawa linapozikubali. Hamishia fedha kutoka anwani za uwazi kwenda kwenye anwani za faragha mara moja.
* Mabwawa hutofautiana kwa ada (kwa kawaida 0–3%), njia ya malipo (PPLNS, PPS+, TIDES, n.k.), kiwango cha chini cha malipo, usaidizi wa malipo ya faragha, na eneo la seva.
* Kwanza kagua faida: bei ya umeme, gharama ya vifaa, na bei ya ZEC huamua kama uchimbaji utalipa.
* Njia ya juu zaidi: endesha node yako ya Zebra na uchimbe ukitumia RPC ya `getblocktemplate` yake.

## Maelezo ya Msingi

Uchimbaji ndio njia ya kutengeneza block mpya za Zcash. Wachimbaji hushindana kutatua fumbo la Equihash; suluhisho sahihi la kwanza huongeza block inayofuata na kupata zawadi ya block. Kadiri unavyochangia kiwango kikubwa cha hash, ndivyo unavyoshinda mara nyingi zaidi, lakini kwa mtandao wa sasa mfumo mmoja wa nyumbani karibu hauwezi kushinda peke yake.

Bwawa la uchimbaji hutatua tatizo hilo. Bwawa huwapa wachimbaji kazi ndogo ndogo zinazoitwa shares. Kila share inayokubaliwa huthibitisha kuwa umechangia kiwango cha hash. Mtu yeyote kwenye bwawa akipata block, zawadi hugawanywa kulingana na shares, nawe hulipwa kiotomatiki salio lako linapofikia kiwango cha chini cha bwawa.

Uchimbaji una sehemu tano, ambazo zimeelezwa hatua kwa hatua hapa chini:

1. Anwani ya pochi ya kupokea malipo.
2. Vifaa: hasa ASIC ya Equihash (GPU ni za kujifurahisha au majaribio tu).
3. Bwawa (kuna chaguo zinazohitaji akaunti na zisizohitaji akaunti).
4. Programu ya uchimbaji inayoelekezwa kwenye seva ya stratum ya bwawa, huku `YOUR_ADDRESS.WORKER_NAME` ikiwa jina la mtumiaji.
5. Ufuatiliaji: shares zilizokubaliwa, kiwango cha hash, halijoto, na salio ambalo halijalipwa.

## Utangulizi

Zcash (ZEC) ni sarafu ya kidijitali inayolenga faragha na hutumia algoriti ya uthibitisho wa kazi ya Equihash kwa uchimbaji. Kuchimba Zcash kunahusisha kutumia nguvu ya kompyuta kutatua matatizo changamano ya hisabati, kuthibitisha miamala, na kulinda mtandao ili kupata zawadi za ZEC. Kwa sababu ugumu wa mtandao ni mkubwa, uchimbaji wa peke yako haupendekezwi kwa watumiaji wengi. Kujiunga na bwawa la uchimbaji ndiyo njia bora ya kupata zawadi za mara kwa mara kwa kuunganisha nguvu yako ya hash na ya wengine.

Mwongozo huu unaangazia kuchimba Zcash kwa kutumia vifaa binafsi. ASIC zina ufanisi mkubwa zaidi kuliko GPU. Kagua faida kwa kutumia kifaa kama [WhatToMine](https://whattomine.com/) au kikokotoo cha [minezec.org](https://minezec.org/calculator/), kwa kuwa gharama za umeme, bei za vifaa, na bei ya ZEC hubadilisha matokeo. Uchimbaji huenda usiwe na faida kwa kila mtu; tafiti kanuni za eneo lako na viwango vya nishati.

### Muda wa block na zawadi

NU7 iliwasha ZIP 218, inayofupisha muda lengwa wa block kutoka sekunde 75 hadi sekunde 25 (block 3,456 kwa siku) na kuweka ruzuku ya block kuwa 0.52083333 ZEC. Kati ya kila ruzuku, 80% huenda kwa mchimbaji (~0.4167 ZEC), 12% kwa mfuko unaodhibitiwa na wamiliki wa sarafu, na 8% kwa Zcash Community Grants. Utoaji wa kila siku unabaki takriban sawa na ulivyokuwa kabla ya NU7 kwa sababu block zinapatikana mara tatu zaidi. Kipindi cha kupunguzwa kwa nusu ni block 5,040,000. Tazama [Zcash Sera ya Fedha](/zcash-tech/zcash-monetary-policy) kwa ratiba kamili.

Kwa mchimbaji, hii inamaanisha block na shares za bwawa hupatikana mara nyingi zaidi, huku kila moja ikiwa na zawadi ndogo. Sehemu ya zawadi ya kila siku unayotarajia bado hutegemea kiwango chako cha hash ikilinganishwa na mtandao mzima.

## Mahitaji

### Vifaa

**Uchimbaji kwa ASIC (unaopendekezwa):**

- ASIC zinazooana na Equihash kama vile Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) au vifaa vya awali vya mfululizo wa Z15.
- ASIC za Equihash za ukubwa kamili kwa kawaida huhitaji saketi maalum ya umeme ya 200–240 V (sawa na soketi ya mashine ya kukausha nguo). Panga matumizi endelevu ya umeme na usakinishaji sahihi wa umeme.
- Mashine hizi zina kelele kubwa (~75 dB) na hutoa joto jingi. Zinafaa kwa maeneo maalum kama gereji, karakana, au nje. Joto linaweza kutumiwa tena kupasha nafasi joto katika miezi ya baridi.
- Nunua kutoka kwa wauzaji wanaoaminika. Vifaa vidogo vipya vya nyumbani vinavyotumia umeme kidogo vinatengenezwa; hakikisha vipimo kabla ya kununua.

**Uchimbaji kwa GPU (kwa kujifurahisha au majaribio tu):**

- GPU za NVIDIA au AMD zenye angalau 4 GB ya VRAM (kwa mfano, RTX 3060 au zinazofanana).
- Ufanisi wake ni mdogo sana kuliko wa ASIC. Mifumo yenye GPU nyingi inaweza kupata viwango vya hash vya wastani lakini haina ushindani wa kupata faida.
- Inahitaji ubao mama unaofaa, PSU yenye uwezo wa kutosha, na mfumo mzuri wa kupoza.

**Kwa ujumla:** Intaneti thabiti na kompyuta kwa ajili ya usanidi na ufuatiliaji. ASIC hutawala mtandao.

### Programu

- **Mfumo wa Uendeshaji:** Windows 10/11 au Linux (Ubuntu inapendekezwa kwa uthabiti).
- **Programu ya Uchimbaji:**
  - Kwa ASIC: Tumia programu dhibiti/dashibodi iliyojengwa ndani na mtengenezaji (kwa mfano, kiolesura cha wavuti cha Bitmain).
  - Kwa GPU: lolMiner (inayotumia AMD/NVIDIA), GMiner, au miniZ (inayolenga NVIDIA). Pakua kutoka kwenye hazina rasmi za GitHub (kwa mfano, github.com/Lolliedieb/lolMiner-releases).
- **Pochi:** Pochi ya Zcash ya kupokea malipo. Zinazopendekezwa:
  - Ya faragha / ya pamoja: ZODL Wallet, Zingo (simu/kompyuta), Zkool (simu/kompyuta).
  - Pendelea anwani ya pamoja (`u1…`) kwa malipo ya faragha pale bwawa linapozikubali.
  - Anwani za uwazi (`t1…`) ni rahisi zaidi lakini zina faragha ndogo — hamishia fedha kwenye anwani ya faragha mara moja.
  - Pakua kutoka [wallets](/using-zcash/wallets). Hifadhi nakala ya maneno yako ya kurejesha pochi kwa usalama.

### Mengineyo

- **Umeme:** Kokotoa gharama kwa makini. Z15 Pro hutumia ~2.8 kW mfululizo.
- **Antivirus:** Izime wakati wa usanidi kwa sababu inaweza kutambua programu za uchimbaji kuwa vitisho.
- **Vidokezo kuhusu faragha:** Sarafu zilizochimbwa hivi karibuni hazina historia ya ununuzi kwenye mnyororo. Dalili zisizo kwenye mnyororo (rekodi za ununuzi wa vifaa, bili za umeme, anwani ya IP iliyotumiwa kuunganisha kwenye bwawa) bado zinaweza kuwepo. Pale inapowezekana, pendelea mabwawa yasiyohitaji akaunti na malipo ya faragha.

## Mwongozo wa Hatua kwa Hatua wa Kujiunga na Bwawa la Uchimbaji

### Hatua ya 1: Sanidi Pochi Yako ya Zcash

1. Pakua na usakinishe pochi kutoka kwenye tovuti rasmi ya Zcash [wallets](/using-zcash/wallets).
2. Unda pochi mpya na uhifadhi nakala ya maneno yako ya kurejesha pochi kwa usalama.
3. Tengeneza anwani ya kupokea. Pendelea anwani ya pamoja (`u1…`) kwa malipo ya faragha ikiwa bwawa linaiunga mkono. Iandike.
4. Ikiwa unatumia anwani ya uwazi (`t1…`), itumie kwa uchimbaji tu na hamishia fedha kwenye anwani ya faragha mara moja.

### Hatua ya 2: Andaa Vifaa Vyako

**Kwa ASIC:**

1. Unganisha ASIC kwenye saketi ya umeme inayofaa ya 200–240 V na Ethernet.
2. Tafuta anwani yake ya IP kwa kutumia kichanganuzi cha mtandao au kifaa cha mtengenezaji.
3. Fungua dashibodi ya wavuti (taarifa za kuingia za awali mara nyingi ni root/root — zibadilishe).

**Kwa GPU (kwa kujifurahisha tu):**

1. Sakinisha GPU kwenye kompyuta yako na usasishe viendeshi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Rekebisha kasi ya GPU ikiwa una uzoefu (tumia MSI Afterburner kwa uthabiti; lenga +100-200 core clock, -500 memory ili kuongeza ufanisi).

> **Onyo:** Hakikisha kuna uingizaji hewa unaofaa. Uchimbaji hutoa joto jingi. Anza kidogo ili kufanya majaribio.

### Hatua ya 3: Chagua na Ujiunge na Bwawa la Uchimbaji

Mabwawa ya uchimbaji husambaza kazi na kugawana zawadi kulingana na kiwango cha hash ulichotoa. Chagua kwa kuzingatia ada (kwa kawaida 0–3%), njia ya malipo, kiwango cha chini cha malipo, usaidizi wa anwani za faragha/pamoja, eneo la seva (muunganisho wa kasi ya chini), kutegemewa, na kama akaunti au KYC inahitajika.

**Mabwawa yanayotumiwa na jumuiya.** Ada, viwango vya chini vya malipo, na masharti hubadilika — yathibitishe kwenye tovuti ya kila bwawa:

- **2Miners** (zec.2miners.com): Ada ya ~1%, PPLNS (kuna chaguo la solo), hakuna usajili unaohitajika.
- **F2Pool** (zec.f2pool.com): Mtindo wa PPS+, usaidizi wa sarafu nyingi.
- **ViaBTC** (zec.viabtc.com): Chaguo za PPS+/PPLNS, seva za kimataifa.
- **AntPool** (zec.antpool.com): Inahusishwa na Bitmain, inafaa kwa ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Bwawa la kitaalamu la uchimbaji la Zcash linaloendeshwa na Foundry Digital. Hutumia malipo ya PPLNS, hutoa ufuatiliaji wazi wa zawadi na usaidizi wa kiwango cha biashara. Linafaa zaidi kwa wachimbaji wa ASIC wa kitaasisi na wa kiwango kikubwa; linahitaji uthibitishaji wa akaunti.
- **Luxor**: Bwawa lililoanzishwa lenye chaguo za FPPS.
- **Sovright** (mining.sovright.com): Bwawa la Zcash lililojengwa kwenye Stratum V2, linaloendeshwa kama testnet ya umma. Bado halitoi malipo halisi ya ZEC, kwa hiyo lichukulie kama njia ya kujaribu usanidi wako badala ya chanzo cha mapato. Tazama sehemu maalum hapa chini kwa maelezo.
- Mengineyo: Kryptex Pool, Sluicey, na chaguo ndogo zaidi zisizohitaji akaunti.

Kwa orodha inayolenga faragha na inayotanguliza mabwawa yasiyohitaji akaunti au KYC (ikiwemo chaguo zenye malipo ya coinbase ya faragha au malipo ya `u1`), angalia [minezec.org/pools](https://minezec.org/pools/). Pale inapowezekana, pendelea mabwawa madogo ili kusaidia ugatuzi. Thibitisha kila wakati anwani za sasa za stratum, ada, na masharti ya malipo kwenye tovuti ya bwawa lenyewe.

1. Tembelea tovuti ya bwawa (au andika anwani ya stratum kwa mabwawa yasiyohitaji akaunti).
2. Fungua akaunti ikiwa inahitajika, au tumia tu anwani ya pochi yako.
3. Ongeza anwani ya pochi ya Zcash kwa ajili ya malipo.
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

Badilisha `YOUR_WALLET_ADDRESS` kwa anwani yako ya ZEC na uweke jina la worker. Tumia seva za maeneo ya karibu zinapopatikana (kwa mfano, `eu.zec.2miners.com:1010`).

**Kwa programu nyingine (kwa mfano, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Jaribio:** Iendeshe kwa dakika 10–15; kagua kiweko ili kuona shares zilizokubaliwa na kiwango cha hash.

### Hatua ya 5: Anza Uchimbaji na Ufuatilie

1. Anzisha mchimbaji: utaunganishwa na bwawa na kuanza kuwasilisha shares.
2. Fuatilia kupitia:
   - Dashibodi ya bwawa (tafuta kwa anwani ya pochi kwa mabwawa yasiyohitaji akaunti): kiwango cha hash, salio ambalo halijalipwa, na takwimu.
   - Kiweko cha programu au dashibodi ya ASIC: hitilafu, halijoto (iweke ndani ya viwango vya mtengenezaji).
   - Vifaa: Tumia HiveOS au mfumo wa uendeshaji wa SimpleMining kudhibiti vifaa vya uchimbaji ukiwa mbali.
3. Malipo: Mabwawa mengi hulipa kiotomatiki ukifikia kiwango cha chini (kwa mfano, 0.05 ZEC). Kagua masharti ya bwawa.

### Kufuatilia Bwawa la Foundry Zcash

Kwa watumiaji wa Bwawa la Foundry Zcash:

- Fuatilia utendaji wa wachimbaji kupitia dashibodi ya bwawa la Foundry.
- Kagua:
  - Workers zinazotumika
  - Kiwango cha hash kilichoripotiwa
  - Shares zilizokubaliwa
  - Zawadi zinazokadiriwa
  - Hali ya malipo

Kwa kuwa Foundry hutumia mfumo wa zawadi wa PPLNS, zawadi za uchimbaji hutegemea shares zilizochangiwa katika kipindi cha zawadi cha bwawa, badala ya kiwango cha hash cha wakati huo pekee.

Mbinu zinazopendekezwa za ufuatiliaji:

- Linganisha kiwango cha hash cha dashibodi ya ASIC na kiwango cha hash kilichoripotiwa na Foundry.
- Chunguza shares zilizokataliwa, shares zilizopitwa na wakati, au kukosekana kwa uthabiti wa muunganisho.
- Dumisha muunganisho thabiti wa mtandao kwa sababu kukatika kwa muunganisho hupunguza shares zilizowasilishwa na zawadi zinazowezekana.

## Njia Nyingine za Kupata Kiwango cha Hash

- **Uchimbaji unaosimamiwa na wengine:** Unamiliki mashine; kituo hushughulikia umeme, kupoza, na mara nyingi ukarabati. Bado unachagua bwawa na anwani ya malipo. Tazama [uchimbaji unaosimamiwa na wengine wa minezec.org](https://minezec.org/hosting/).
- **Kukodisha kiwango cha hash:** Kodisha kiwango cha hash cha Equihash kwenye soko na ukielekeze kwenye bwawa. Huhitaji nafasi ya kuhifadhi vifaa, lakini gharama zinaweza kuzidi mapato na bei hubadilika. Tazama [kukodisha kiwango cha hash kwenye minezec.org](https://minezec.org/rental/).

## Sovright: Bwawa la Testnet na Mtandao wa Relay

Sovright (sovright.com) inaendesha bwawa la uchimbaji la Stratum V2 na mtandao tofauti wa relay wa block. Zinafanya kazi tofauti, kwa hiyo zimeelezwa kando hapa chini.

### Bwawa la Uchimbaji (mining.sovright.com)

Bwawa la Sovright linaendeshwa kwenye testnet ya umma ya Zcash (NU6, Stratum V2), si mainnet. Testnet hailipi ZEC halisi. Itumie kujaribu usanidi wa mchimbaji wako, wala si kupata mapato.

- Hakuna akaunti inayohitajika ili kuanza. Elekeza mchimbaji wa CPU au ASIC wa Equihash kwenye bwawa na shares zako zitaonekana kwenye dashibodi ya moja kwa moja.
- Sovright pia huchapisha proksi ya Stratum V2 iliyo wazi kwa wachimbaji wanaotaka kuchagua templeti zao za block badala ya kutumia tu kazi zinazotolewa na bwawa:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Elekeza mchimbaji wako kwenye proksi badala ya moja kwa moja kwenye bwawa:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  ukitumia jina la worker kama `yourname.rig1`.

- Ukurasa wa uwazi wa Sovright unasema kuwa sera yake ni “jumuisha zote” kwa miamala ya faragha, tofauti na baadhi ya mabwawa yanayoichuja. Kila block hupata uthibitisho uliotiwa saini ili sera hiyo iweze kukaguliwa kwa kujitegemea.
- Fungua akaunti kwenye mining.sovright.com (Google au ingia kwa barua pepe) ili kufuatilia workers zako badala ya data ya mfano kwenye dashibodi.

### Mtandao wa Relay (relay.sovright.com)

Sovright pia huendesha mtandao wa relay wa block wa umma kwenye mainnet ya Zcash. Bwawa linapopata block, kasi ambayo block hiyo inafikia sehemu nyingine za mtandao huamua mara ngapi itaachwa nyuma, yaani kushindwa katika mbio za kusambaa na kupoteza zawadi yake. Relay husambaza block katika maeneo manne kwa kutumia usambazaji wa block fupi pamoja na urekebishaji wa hitilafu za usambazaji.

Dashibodi ya umma huonyesha matokeo moja kwa moja: maeneo yaliyounganishwa kupitia relay hupokea block mpya kwa chini ya nusu ya muda unaochukuliwa na usambazaji wa kawaida wa taarifa kati ya peer, na dashibodi hufuatilia kiwango cha sasa cha block zinazoachwa nyuma kwenye mtandao.

Miundombinu hii ni ya waendeshaji wa mabwawa, si wachimbaji binafsi. Hazina ya uchimbaji iliyo wazi ya Sovright inaeleza lango la relay la submitblock linalosambaza block zilizopatikana kwenye mtandao kwa kasi zaidi kuliko P2P asilia. Ili kuunganisha, wasiliana moja kwa moja na Sovright (support@sovright.com) upate anwani za peer za relay na ufunguo wa uthibitishaji.

## Uchimbaji dhidi ya node yako mwenyewe ya Zebra

Yote yaliyotajwa hapo juu yanaelekeza mchimbaji wako kwenye bwawa la mtu mwingine. Njia nyingine ni kuendesha node mwenyewe na programu yako ya uchimbaji iombe kazi kutoka kwake. Kwa kuwa zcashd ilisimamishwa tarehe 18 Julai 2026, hiyo inamaanisha [Zebra](/zcash-tech/zebra-full-node), node inayozungumziwa katika sehemu hii.

Jukumu la Zebra ni dogo na mahususi: huunda violezo vya block na hupokea block zilizotatuliwa kupitia kiolesura chake cha RPC. Programu ya uchimbaji hufanya ukokotoaji wa hash, na programu ya bwawa hushughulikia ugawaji wa zawadi kati ya wachimbaji kadhaa. Kama uchimbaji wa kujitegemea utapata block wakati wowote hutegemea sehemu yako ya kiwango cha hash cha mtandao; sehemu hii haijaribu kukadiria hilo. Ndiyo sababu utangulizi wa ukurasa huu haupendekezi uchimbaji wa kujitegemea kwa watumiaji wengi.

Hatua hizi zinafuata kurasa mbili za Zebra Book, [Uchimbaji Zcash kwa kutumia Zebra](https://zebra.zfnd.org/user/mining.html) na [Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html), kama zilivyokuwa tarehe 8 Oktoba 2026. Majina ya funguo na mipangilio chaguomsingi hubadilika kati ya matoleo, kwa hiyo kagua Book kabla ya kutegemea mojawapo.

### Weka anwani inayopokea zawadi

Unda faili ya usanidi yenye mipangilio chaguomsingi, kisha uihariri:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Anwani ya mchimbaji inahitajika ([Book: Anwani ya mchimbaji](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra hukubali anwani ya uwazi ya P2PKH au P2SH, anwani ya Sapling, au Anwani Jumuishi. Kwa Anwani Jumuishi yenye wapokeaji zaidi ya mmoja, Book inasema Zebra hulipa mpokeaji mmoja, “ikipendelea Orchard, kisha Sapling, halafu anwani ya uwazi”.

Funguo mbili za hiari huwekwa katika sehemu ileile ya `[mining]`:

| Ufunguo | Kazi yake | Kikomo |
|---|---|---|
| `extra_coinbase_data` | Huongeza lebo ya umma, kama vile jina la bwawa, kwenye ingizo la coinbase la kila block unayochimba, baada ya alama yake yenyewe ya Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Ikizidi hapo, “Zebra hukataa kuanza” |
| `miner_memo` | Huambatisha ujumbe wa faragha kwenye toleo la zawadi. Tofauti na `extra_coinbase_data`, si ya umma: mtu aliye na ufunguo wa kutazama wa anwani inayopokea pekee ndiye anayeweza kuusoma ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Hufanya kazi tu zawadi inapoenda kwa mpokeaji wa faragha. Kwa anwani ya uwazi “haina athari bila kutoa taarifa” |

### Fungua mlango wa RPC

Programu ya uchimbaji huwasiliana na Zebra kupitia JSON-RPC, ambayo hubaki imezimwa hadi uipe anwani ya kusikilizia ([Book: Sehemu ya RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ndiyo mlango wa kawaida wa RPC kwenye Mainnet. `127.0.0.1` huweka mlango huo ufikiwe kutoka kwenye mashine hiyo hiyo pekee.

Tangu Zebra 2.0.0, kidakuzi hulinda mlango wa RPC; njia hii inafanana na iliyotumiwa na zcashd. Zebra huandika kidakuzi huduma ya RPC inapoanza na kukifuta inapozimwa. Kwa chaguomsingi, faili huhifadhiwa katika saraka ya akiba ya Zebra, kwa mfano `/home/user/.cache/zebra/.cookie` kwenye Linux, na huwa na mstari mmoja:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` huhamisha faili. `rpc.enable_cookie_auth = false` huzima ukaguzi huo, na hivyo kuzima njia pekee ya uthibitishaji iliyopo kwa mlango wa RPC: chochote kinachoweza kufikia mlango huo kinaweza kuutumia.

### Anzisha Zebra na uiruhusu isawazishe

```bash
zebrad
```

Zebra husoma usanidi kutoka eneo chaguomsingi. Tumia `-c /path/to/zebrad.toml` kuchagua faili nyingine. Subiri usawazishaji ukamilike. Kumbukumbu huonyesha `sync_percent=100.000%` unapokamilika ([Book: Kuendesha zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) inaeleza kuhusu maunzi na nafasi ya diski.

### Ikague kwa getblocktemplate

`getblocktemplate` ndiyo amri ambayo programu ya uchimbaji hutumia kupata kazi, kwa hiyo pia ndiyo jaribio la haraka zaidi ([Book: Kujaribu usanidi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Weka maudhui ya faili yako ya kidakuzi badala ya `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Usanidi unaofanya kazi hurejesha kifaa cha `result` chenye sehemu zinazohitajika na mchimbaji, zikiwemo `previousblockhash`, `coinbasetxn`, `target` na `height`. Ukiweka `extra_coinbase_data`, Book inaeleza jinsi ya kupata lebo yako katika `coinbasetxn.data`.

### Elekeza programu yako ya uchimbaji kwake

Ipe programu yako ya uchimbaji au ya bwawa sehemu ya mwisho ya RPC, `127.0.0.1:8232`, pamoja na jina la mtumiaji na nenosiri kutoka kwenye kidakuzi. Book inasema Zebra “inaunga mkono mbinu za RPC zinazohitajika ili kuendesha programu nyingi za mabwawa ya uchimbaji” ([Book: Kuendesha bwawa la uchimbaji](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Kabla ya kuchagua programu, zingatia maelezo haya mawili kutoka Book:

- **s-nomp ni ya majaribio pekee.** Book inaita usanidi wake wa s-nomp “wa majaribio” na inasema s-nomp “haioani na NU5, kwa hiyo baadhi ya kazi za uchimbaji zimezimwa”. [Mwongozo wa Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) wake unaongeza kuwa s-nomp “haijasasishwa rasmi kwa NU5 au maboresho ya mtandao ya baadaye” na kuwaelekeza wachimbaji wa uzalishaji kwenye programu za mabwawa zinazounga mkono maboresho ya sasa.
- **Zebra huja na mkusanyiko ulio tayari kutumika.** Hifadhi ya Zebra ina usanidi wa Compose wa Docker katika [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) unaoanzisha Zebra pamoja na bwawa la uchimbaji na, ukiomba, mchimbaji wa CPU. Bwawa lililomo ni s-nomp na huanza kwenye Testnet isipobadilishwa, kwa hiyo lichukulie kama njia ya kujifunza vipengele vinavyohusika.

### Njia ya Docker

Njia fupi zaidi katika Book ni picha ya `zfnd/zebra` Docker, huku anwani na mlango wa RPC vikipitishwa kama vigezo vya mazingira ([Book: Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html)). Amri iliyo hapa chini ni ile ya Book ikiwa na badiliko moja: inachapisha mlango wa RPC kwenye anwani ya loopback ya seva pangishi pekee, hivyo mashine nyingine haziwezi kuufikia.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Hii huanzisha node ya Mainnet, huchapisha mlango wa P2P (8233) kwenye seva pangishi ya Docker, na kufanya mlango wa RPC (8232) ufikiwe kutoka kwenye seva pangishi yenyewe pekee. Chapisha kidakuzi kwa kutumia:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Weka `0.0.0.0` katika `ZEBRA_RPC__LISTEN_ADDR`.** Hiyo ndiyo anwani ambayo Zebra husikilizia ndani ya kontena. Docker huelekeza mlango uliochapishwa kwenye kiolesura cha mtandao cha kontena lenyewe, kwa hiyo Zebra inayosikilizia kwenye `127.0.0.1` ndani ya kontena haitapokea muunganisho, hata kutoka kwa seva pangishi. `127.0.0.1:` iliyo mbele ya `-p` ndiyo inayozuia mlango kufikiwa kupitia mtandao.
- **Amri ya Book** huchapisha mlango wa RPC kwa kutumia `-p 8232:8232`, ambayo huufungua kwenye kila kiolesura cha mtandao cha seva pangishi.
- **Ili kufanya mazoezi kwenye Testnet**, ongeza `-e ZEBRA_NETWORK__NETWORK="Testnet"`, weka `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, chapisha `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, na utumie anwani ya Testnet. Anwani ya Mainnet huzuia Zebra kuanza kwenye Testnet, na vivyo hivyo kwa upande mwingine.

Kuwalipa wachimbaji na kushughulikia pochi havimo katika sehemu hii. Kuhusu upande wa pochi, tazama [Zallet](/zcash-tech/zallet).

## Vidokezo na Mbinu Bora

- **Faida:** Tumia vikokotoo (WhatToMine, [kikokotoo cha minezec.org](https://minezec.org/calculator/)). Namba hubadilika kulingana na bei ya ZEC, kiwango cha hash cha mtandao na gharama za umeme. Z15 Pro ndiyo mashine ya sasa ya marejeo kwa makadirio.
- **Faragha:** Pendelea anwani jumuishi (`u1…`) na mabwawa yasiyohitaji akaunti. Hamisha mara moja malipo ya anwani za uwazi kwenda anwani za faragha. Epuka kutumia tena anwani.
- **Usalama:** Tumia nywila imara; washa uthibitishaji wa hatua mbili kwenye mabwawa na pochi. Usishiriki kamwe funguo za faragha. Badilisha vitambulisho chaguomsingi vya ASIC.
- **Utatuzi wa matatizo:** Ikiwa hakuna hisa, kagua ngome ya mtandao, kingavirusi au usanidi usio sahihi. Jiunge na mijadala kama vile [forum.zcashcommunity.com](https://forum.zcashcommunity.com) au Reddit r/zec.
- **Ufuatiliaji:** Linganisha kiwango cha hash cha dashibodi ya ASIC na kiwango cha hash kinachoripotiwa na bwawa. Chunguza hisa zilizokataliwa au zilizopitwa na wakati. Dumisha muunganisho thabiti.
- **Mazingira:** Uchimbaji hutumia nishati; ikiwezekana, tumia vyanzo vinavyoweza kurejeshwa. Kutumia tena joto kunaweza kupunguza baadhi ya gharama katika maeneo yenye hali ya hewa baridi.
- **Masasisho:** Zcash inaendelea kubadilika. Kagua vyanzo rasmi kuhusu mabadiliko ya mtandao.

## Kurasa Zinazohusiana

- [Zcash Mabwawa ya Uchimbaji](/using-zcash/zcash-mining-pools) — orodha na ulinganisho wa mabwawa
- [Zcash Sera ya Fedha](/zcash-tech/zcash-monetary-policy) — zawadi za block na utoaji wa sarafu
- [Pochi](/using-zcash/wallets) — chagua pochi ya kupokea malipo
- [Zebra Full Node](/zcash-tech/zebra-full-node) — endesha node yako mwenyewe
- [minezec.org](https://minezec.org/) — mwongozo wa uchimbaji unaozingatia faragha (nyumbani, kwa mwenyeji, ya kukodi, mabwawa yasiyohitaji akaunti)
