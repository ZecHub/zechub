<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Mwongozo wa Uchimbaji wa Zcash: Kujiunga na Bwawa la Uchimbaji kwa Kutumia Vifaa Binafsi

Elekeza Equihash ASIC yako (au GPU ya kujifurahisha) kwenye bwawa, changia kazi pamoja na wachimbaji wengine, kisha upokee malipo ya mara kwa mara ya ZEC badala ya kusubiri miaka mingi ili kupata block ukiwa peke yako.

> **Soma zaidi**  
> Kwa mwongozo wa ziada wa faragha unaohusu uchimbaji nyumbani (ikiwemo umeme wa 240 V na kutumia tena joto), mabwawa yasiyohitaji akaunti au KYC, malipo ya faragha, uchimbaji unaosimamiwa, na ukodishaji wa kiwango cha hash, angalia [minezec.org](https://minezec.org/). Huu ni rasilimali huru ya jumuiya.

## Kwa kifupi

* Zcash hutumia [Equihash](/zcash-tech/equihash) thibitisho la kazi. ASIC hutawala mtandao, kwa hiyo GPU hutumiwa hasa na wanaojifurahisha na wanaofanya majaribio.
* Uchimbaji wa kujitegemea hupata block mara chache kwa mifumo midogo. Bwawa huunganisha kiwango cha hash na kukulipa sehemu ya kila block linalopata.
* Unahitaji vitu vitatu: anwani ya pochi ya Zcash kwa malipo, vifaa vya uchimbaji, na programu ya uchimbaji (au dashibodi iliyojengewa ndani ya ASIC).
* Pendelea anwani zilizounganishwa (`u1…`) kwa malipo ya faragha pale bwawa linapozikubali. Hamishia fedha kutoka anwani za uwazi kwenda kwenye faragha mara moja.
* Mabwawa hutofautiana kwa ada (kwa kawaida 0–3%), njia ya malipo (PPLNS, PPS+, TIDES, n.k.), kiwango cha chini cha malipo, usaidizi wa faragha na eneo la seva.
* Kagua faida kwanza: bei ya umeme, gharama ya vifaa na bei ya ZEC huamua kama uchimbaji utalipa.
* Njia ya kiwango cha juu: endesha node yako ya Zebra na uchimbe kupitia RPC yake ya `getblocktemplate`.

## Maelezo ya Msingi

Uchimbaji ndiyo njia ya kutengeneza block mpya za Zcash. Wachimbaji hushindana kutatua fumbo la Equihash; suluhisho halali la kwanza huongeza block inayofuata na kupata zawadi ya block. Kadiri kiwango cha hash unachochangia kinavyoongezeka, ndivyo unavyoshinda mara nyingi zaidi, lakini kwa mtandao wa sasa, mfumo mmoja wa nyumbani karibu hauwezi kushinda peke yake.

Bwawa la uchimbaji hutatua tatizo hilo. Bwawa huwapa wachimbaji kazi ndogo ndogo zinazoitwa shares. Kila share inayokubaliwa huthibitisha kuwa umechangia kiwango cha hash. Mchimbaji yeyote katika bwawa anapopata block, zawadi hugawanywa kulingana na shares, nawe hulipwa kiotomatiki salio lako linapozidi kiwango cha chini cha bwawa.

Usanidi huu una sehemu tano, zilizoelezwa hatua kwa hatua hapa chini:

1. Anwani ya pochi ya kupokea malipo.
2. Vifaa: hasa ASIC ya Equihash (GPU kwa kujifurahisha au majaribio pekee).
3. Bwawa (chaguo za kutumia akaunti au bila akaunti zinapatikana).
4. Programu ya uchimbaji iliyoelekezwa kwenye seva ya stratum ya bwawa, huku `YOUR_ADDRESS.WORKER_NAME` ikiwa jina la mtumiaji.
5. Ufuatiliaji: shares zilizokubaliwa, kiwango cha hash, halijoto na salio ambalo halijalipwa.

## Utangulizi

Zcash (ZEC) ni sarafu ya kidijitali inayolenga faragha na inayotumia algoriti ya thibitisho la kazi ya Equihash kwa uchimbaji. Uchimbaji wa Zcash huhusisha kutumia uwezo wa kompyuta kutatua matatizo changamano ya kihisabati, kuthibitisha miamala na kulinda mtandao ili kupata zawadi za ZEC. Kwa sababu ugumu wa mtandao ni mkubwa, uchimbaji wa kujitegemea haupendekezwi kwa watumiaji wengi. Kujiunga na bwawa la uchimbaji ndiyo njia bora ya kupata zawadi za mara kwa mara kwa kuunganisha nguvu yako ya hash na ya wengine.

Mwongozo huu unalenga uchimbaji wa Zcash kwa kutumia vifaa binafsi. ASIC zina ufanisi mkubwa zaidi kuliko GPU. Kagua faida kwa kutumia kifaa kama [WhatToMine](https://whattomine.com/) au kikokotoo cha [minezec.org](https://minezec.org/calculator/), kwa sababu gharama za umeme, bei za vifaa na bei ya ZEC hubadilisha matokeo. Huenda uchimbaji usiwe na faida kwa kila mtu; chunguza kanuni za eneo lako na viwango vya bei ya nishati.

### Muda wa block na zawadi

NU7 iliwasha ZIP 218, ambayo hupunguza muda lengwa wa block kutoka sekunde 75 hadi sekunde 25 (block 3,456 kwa siku) na kuweka ruzuku ya block kuwa 0.52083333 ZEC. Kati ya kila ruzuku, 80% huenda kwa mchimbaji (~0.4167 ZEC), 12% huenda kwenye mfuko unaodhibitiwa na wamiliki wa sarafu, na 8% huenda kwa Zcash Community Grants. Kiasi kinachotolewa kila siku hubaki takribani sawa na kabla ya NU7 kwa sababu block hutokea mara tatu zaidi. Kipindi cha kupunguzwa kwa nusu ni block 5,040,000. Tazama [Zcash Sera ya Fedha](/zcash-tech/zcash-monetary-policy) kwa ratiba kamili.

Kwa mchimbaji, hii ina maana kuwa block na shares za bwawa hupatikana mara nyingi zaidi, huku kila moja ikiwa na zawadi ndogo. Sehemu ya zawadi ya kila siku unayotarajia bado hutegemea kiwango chako cha hash ikilinganishwa na mtandao mzima.

## Mahitaji

### Vifaa

**Uchimbaji kwa ASIC (unapendekezwa):**

- ASIC zinazooana na Equihash, kama vile Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) au vifaa vya awali vya mfululizo wa Z15.
- ASIC za Equihash zenye ukubwa kamili kwa kawaida huhitaji saketi maalum ya umeme ya 200–240 V (sawa na soketi ya mashine ya kukausha nguo). Panga kwa ajili ya matumizi endelevu ya umeme na uwekaji sahihi wa mifumo ya umeme.
- Mashine hizi zina kelele nyingi (~75 dB) na hutoa joto kubwa. Zinafaa kwa maeneo maalum kama gereji, karakana au nje. Joto linaweza kutumiwa tena kupasha nafasi joto katika miezi ya baridi.
- Nunua kutoka kwa wauzaji wanaoaminika. Vifaa vidogo vya nyumbani vinavyotumia nishati kidogo vinatengenezwa; thibitisha vipimo kabla ya kununua.

**Uchimbaji kwa GPU (kwa kujifurahisha/majaribio pekee):**

- GPU za NVIDIA au AMD zenye angalau GB 4 za VRAM (k.m., RTX 3060 au zinazofanana).
- Ufanisi wake ni mdogo sana kuliko wa ASIC. Mifumo yenye GPU nyingi inaweza kufikia viwango vya wastani vya hash, lakini haina ushindani katika kupata faida.
- Inahitaji ubao mama unaofaa, PSU ya kutosha na mfumo mzuri wa kupoza.

**Kwa ujumla:** Muunganisho thabiti wa intaneti na kompyuta ya usanidi/ufuatiliaji. ASIC hutawala mtandao.

### Programu

- **Mfumo wa Uendeshaji:** Windows 10/11 au Linux (Ubuntu inapendekezwa kwa uthabiti).
- **Programu ya Uchimbaji:**
  - Kwa ASIC: Tumia programu dhibiti/dashibodi iliyojengewa ndani na mtengenezaji (k.m., kiolesura cha wavuti cha Bitmain).
  - Kwa GPU: lolMiner (inaunga mkono AMD/NVIDIA), GMiner au miniZ (inayolenga NVIDIA). Pakua kutoka hazina rasmi za GitHub (k.m., github.com/Lolliedieb/lolMiner-releases).
- **Pochi:** Pochi ya Zcash ya kupokea malipo. Zinazopendekezwa:
  - Ya faragha/iliyounganishwa: ZODL Wallet, Zingo (Simu ya mkononi/Kompyuta ya mezani), Zkool (simu ya mkononi/kompyuta ya mezani).
  - Pendelea anwani iliyounganishwa (`u1…`) kwa malipo ya faragha pale bwawa linapoiunga mkono.
  - Anwani za uwazi (`t1…`) ni rahisi zaidi lakini zina faragha ndogo — hamishia fedha kwenye faragha mara moja.
  - Pakua kutoka [wallets](/using-zcash/wallets). Hifadhi maneno yako ya kurejesha pochi kwa usalama.

### Mengineyo

- **Umeme:** Kokotoa gharama kwa makini. ASIC ya Z15 Pro hutumia ~2.8 kW mfululizo.
- **Kizuia virusi:** Kizime wakati wa usanidi kwa kuwa kinaweza kutambua wachimbaji kama vitisho.
- **Maelezo ya faragha:** Sarafu zilizochimbwa hivi karibuni hazina historia ya ununuzi kwenye mnyororo. Ishara za nje ya mnyororo (rekodi za ununuzi wa vifaa, bili za umeme, anwani ya IP inayoonekana kwa bwawa) bado zinaweza kuwepo. Pendelea mabwawa yasiyohitaji akaunti na malipo ya faragha pale inapowezekana.

## Mwongozo wa Hatua kwa Hatua wa Kujiunga na Bwawa la Uchimbaji

### Hatua ya 1: Sanidi Pochi Yako ya Zcash

1. Pakua na usakinishe pochi kutoka tovuti rasmi ya Zcash [wallets](/using-zcash/wallets).
2. Fungua pochi mpya na uhifadhi maneno yako ya kurejesha pochi kwa usalama.
3. Tengeneza anwani ya kupokea. Pendelea anwani iliyounganishwa (`u1…`) kwa malipo ya faragha ikiwa bwawa linaiunga mkono. Iandike.
4. Ukitumia anwani ya uwazi (`t1…`), itumie kwa uchimbaji pekee na hamishia fedha kwenye faragha mara moja.

### Hatua ya 2: Andaa Vifaa Vyako

**Kwa ASIC:**

1. Unganisha ASIC kwenye saketi inayofaa ya umeme ya 200–240 V na Ethernet.
2. Tafuta anwani yake ya IP kwa kutumia kichanganuzi cha mtandao au kifaa cha mtengenezaji.
3. Fikia dashibodi ya wavuti (vitambulisho chaguomsingi mara nyingi ni root/root — vibadilishe).

**Kwa GPU (kwa kujifurahisha pekee):**

1. Sakinisha GPU kwenye kompyuta yako na usasishe viendeshi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ongeza kasi ya saa ikiwa una uzoefu (tumia MSI Afterburner kwa uthabiti; lenga +100-200 core clock, -500 memory kwa ufanisi).

> **Onyo:** Hakikisha kuna uingizaji hewa mzuri. Uchimbaji hutoa joto jingi. Anza kidogo ili kufanya majaribio.

### Hatua ya 3: Chagua na Ujiunge na Bwawa la Uchimbaji

Mabwawa ya uchimbaji hugawa kazi na kushiriki zawadi kulingana na kiwango cha hash ulichochangia. Chagua kwa kuzingatia ada (kwa kawaida 0–3%), njia ya malipo, kiwango cha chini cha malipo, usaidizi wa anwani za faragha/zilizounganishwa, eneo la seva (ucheleweshaji mdogo), kutegemewa, na kama akaunti au KYC inahitajika.

**Mabwawa yanayotumiwa na jumuiya.** Ada, viwango vya chini vya malipo na kanuni hubadilika — zithibitishe kwenye tovuti ya kila bwawa:

- **2Miners** (zec.2miners.com): ada ya ~1%, PPLNS (chaguo la solo linapatikana), hakuna usajili unaohitajika.
- **F2Pool** (zec.f2pool.com): Mtindo wa PPS+, huunga mkono sarafu nyingi.
- **ViaBTC** (zec.viabtc.com): Chaguo za PPS+/PPLNS, seva za kimataifa.
- **AntPool** (zec.antpool.com): Inahusishwa na Bitmain, inafaa kwa ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Bwawa la kitaalamu la uchimbaji wa Zcash linaloendeshwa na Foundry Digital. Hutumia malipo ya PPLNS, hutoa ufuatiliaji wa zawadi ulio wazi na usaidizi wa kiwango cha biashara. Linafaa zaidi kwa wachimbaji wa kitaasisi na wa ASIC wa kiwango kikubwa; linahitaji uthibitishaji wa akaunti.
- **Luxor**: Bwawa lililoimarika lenye chaguo za FPPS.
- **Sovright** (mining.sovright.com): Bwawa la Zcash lililojengwa kwa Stratum V2, linaloendeshwa kwa sasa kama testnet ya umma. Bado halitoi malipo halisi ya ZEC, kwa hiyo litumie kujaribu usanidi wako badala ya kutegemea mapato. Tazama sehemu maalum hapa chini kwa maelezo.
- Mengineyo: Kryptex Pool, Sluicey na chaguo ndogo ndogo zisizohitaji akaunti.

Kwa saraka inayolenga faragha na inayoorodhesha kwanza mabwawa yasiyohitaji akaunti/KYC, ikiwemo chaguo zenye malipo ya coinbase ya faragha au malipo ya `u1`, angalia [minezec.org/pools](https://minezec.org/pools/). Pendelea mabwawa madogo inapowezekana ili kusaidia ugatuzi. Thibitisha kila mara anwani za sasa za stratum, ada na kanuni za malipo kwenye tovuti ya bwawa lenyewe.

1. Tembelea tovuti ya bwawa (au andika anwani ya stratum kwa mabwawa yasiyohitaji akaunti).
2. Fungua akaunti ikiwa inahitajika, au tumia tu anwani yako ya pochi.
3. Ongeza anwani yako ya pochi ya Zcash kwa ajili ya malipo.
4. Andika seva ya stratum ya bwawa na port ya eneo lako.

### Hatua ya 4: Sakinisha na Usanidi Programu ya Uchimbaji

**Kwa ASIC (mfano: Bitmain Antminer):**

1. Ingia kwenye dashibodi ya wavuti.
2. Nenda kwenye Usanidi wa Mchimbaji.
3. Ongeza maelezo ya bwawa:
   - URL: `stratum+tcp://zec.2miners.com:1010` (au anwani ya bwawa inayopendekezwa)
   - Jina la mtumiaji: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Nenosiri: `x` (au kama ilivyoelekezwa na bwawa)
4. Hifadhi na uwashe upya mchimbaji.

**Kwa GPU (mfano: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Badilisha `YOUR_WALLET_ADDRESS` na anwani yako ya ZEC na uweke jina la kifaa kazi. Tumia seva za kikanda zinapopatikana (k.m., `eu.zec.2miners.com:1010`).

**Kwa programu nyingine (k.m., GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Jaribio:** Endesha kwa dakika 10–15; kagua kiweko kuona shares zilizokubaliwa na kiwango cha hash.

### Hatua ya 5: Anza Uchimbaji na Ufuatilie

1. Washa mchimbaji: utaunganishwa kwenye bwawa na kuanza kuwasilisha shares.
2. Fuatilia kupitia:
   - Dashibodi ya bwawa (tafuta kwa anwani ya pochi kwa mabwawa yasiyohitaji akaunti): kiwango cha hash, salio lisilolipwa na takwimu.
   - Kiweko cha programu au dashibodi ya ASIC: hitilafu, halijoto (ihifadhi ndani ya viwango vya mtengenezaji).
   - Vifaa: Tumia HiveOS au SimpleMining OS kwa usimamizi wa mbali wa mfumo wa uchimbaji.
3. Malipo: Mabwawa mengi hulipa kiotomatiki ukifikia kiwango cha chini (k.m., 0.05 ZEC). Kagua kanuni za bwawa.

### Kufuatilia Bwawa la Foundry Zcash

Kwa watumiaji wa Bwawa la Foundry Zcash:

- Fuatilia utendaji wa mchimbaji kupitia dashibodi ya bwawa la Foundry.
- Kagua:
  - Vifaa kazi vinavyotumika
  - Kiwango cha hash kilichoripotiwa
  - Shares zilizokubaliwa
  - Zawadi zinazokadiriwa
  - Hali ya malipo

Kwa kuwa Foundry hutumia modeli ya zawadi ya PPLNS, zawadi za uchimbaji hutegemea shares zilizochangiwa katika kipindi cha zawadi cha bwawa badala ya kiwango cha hash cha papo hapo pekee.

Mbinu zinazopendekezwa za ufuatiliaji:

- Linganisha kiwango cha hash cha dashibodi ya ASIC na kiwango cha hash kilichoripotiwa na Foundry.
- Chunguza shares zilizokataliwa, zilizopitwa na wakati au hitilafu za muunganisho.
- Dumisha muunganisho thabiti wa mtandao kwa sababu kukatika hupunguza shares zilizowasilishwa na zawadi zinazoweza kupatikana.

## Njia Nyingine za Kupata Kiwango cha Hash

- **Uchimbaji unaosimamiwa:** Unamiliki mashine; kituo hushughulikia umeme, upoaji na mara nyingi matengenezo. Bado unachagua bwawa na anwani ya malipo. Tazama [uchimbaji unaosimamiwa wa minezec.org](https://minezec.org/hosting/).
- **Ukodishaji wa kiwango cha hash:** Kodisha kiwango cha hash cha Equihash kwenye soko na ukielekeze kwenye bwawa. Huhitaji kuweka vifaa, lakini gharama zinaweza kuzidi mapato na bei hubadilika. Tazama [ukodishaji wa kiwango cha hash wa minezec.org](https://minezec.org/rental/).

## Sovright: Bwawa la Testnet na Mtandao wa Relay

Sovright (sovright.com) huendesha bwawa la uchimbaji la Stratum V2 na mtandao tofauti wa relay wa block. Hufanya kazi tofauti, kwa hiyo zimefafanuliwa kando hapa chini.

### Bwawa la Uchimbaji (mining.sovright.com)

Bwawa la Sovright linaendeshwa kwenye testnet ya umma ya Zcash (NU6, Stratum V2), si mainnet. Testnet hailipi ZEC halisi. Litumie kujaribu usanidi wa mchimbaji wako, si kupata mapato.

- Akaunti haihitajiki kuanza. Elekeza mchimbaji wa CPU au ASIC wa Equihash kwenye bwawa, na shares zako zitaonekana kwenye dashibodi ya moja kwa moja.
- Sovright pia huchapisha proksi huria ya Stratum V2 kwa wachimbaji wanaotaka kuchagua violezo vyao wenyewe vya block badala ya kutumia tu kazi za bwawa:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Elekeza mchimbaji wako kwenye proksi badala ya bwawa moja kwa moja:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  ukitumia jina la kifaa kazi kama `yourname.rig1`.

- Ukurasa wa uwazi wa Sovright unasema sera ya “jumuisha zote” kwa miamala ya faragha, tofauti na baadhi ya mabwawa yanayoichuja. Kila block hupata uthibitisho uliotiwa saini ili sera hiyo iweze kukaguliwa kwa kujitegemea.
- Fungua akaunti kwenye mining.sovright.com (ingia kwa Google au barua pepe) ili kufuatilia vifaa vyako kazi badala ya data ya mfano ya dashibodi.

### Mtandao wa Relay (relay.sovright.com)

Sovright huendesha kando mtandao wa umma wa relay wa block kwenye mainnet ya Zcash. Bwawa linapopata block, kasi ya kuifikisha kwa mtandao mzima huamua mara ngapi itaachwa nyuma, yaani kushindwa katika mashindano ya kusambazwa na kupoteza zawadi yake. Relay husambaza block katika maeneo manne kwa kutumia usambazaji wa block fupi pamoja na urekebishaji wa hitilafu za usambazaji.

Dashibodi ya umma huonyesha athari hiyo moja kwa moja: maeneo yaliyounganishwa na relay hupokea block mpya kwa muda mfupi sana kuliko nusu ya muda unaochukuliwa na usambazaji wa kawaida wa uvumi kati ya wenzao, na dashibodi hufuatilia kiwango cha sasa cha block zinazoachwa nyuma kwenye mtandao.

Miundombinu hii ni ya waendeshaji wa mabwawa, si wachimbaji binafsi. Hazina huria ya miundombinu ya uchimbaji ya Sovright inaeleza lango la relay la submitblock la kusambaza block zilizopatikana kwenye mtandao kwa kasi kuliko P2P asilia. Ili kuunganisha, wasiliana moja kwa moja na Sovright (support@sovright.com) ili kupata anwani za wenzao wa relay na ufunguo wa uthibitishaji.

## Uchimbaji ukitumia node yako mwenyewe ya Zebra

Yote yaliyotajwa hapo juu yanaelekeza mchimbaji wako kwenye bwawa la mtu mwingine. Njia nyingine ni kuendesha node mwenyewe na kufanya programu yako ya uchimbaji iombe kazi kutoka kwake. Kwa kuwa zcashd ilisimama tarehe 18 Julai 2026, hilo linamaanisha [Zebra](/zcash-tech/zebra-full-node), node inayozungumziwa katika sehemu hii.

Jukumu la Zebra ni dogo na mahususi: huunda violezo vya block na hupokea block zilizopatikana kupitia kiolesura chake cha RPC. Uchimbaji wa hash hufanywa na programu ya uchimbaji, na kugawa zawadi kati ya wachimbaji kadhaa ni jukumu la programu ya bwawa. Ikiwa uchimbaji wa pekee utapata block hutegemea sehemu yako ya kiwango cha hash cha mtandao; sehemu hii haijaribu kukadiria hilo. Ndiyo sababu utangulizi wa ukurasa huu haupendekezi uchimbaji wa pekee kwa watumiaji wengi.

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

Zebra inakubali anwani ya uwazi ya P2PKH au P2SH, anwani ya Sapling, au Unified Address. Kwa Unified Address yenye wapokeaji zaidi ya mmoja, Book inasema Zebra hulipa mpokeaji mmoja, “ikipendelea Orchard, kisha Sapling, halafu anwani ya uwazi”.

Funguo mbili za hiari huwekwa katika sehemu hiyo hiyo ya `[mining]`:

| Ufunguo | Kazi yake | Kikomo |
|---|---|---|
| `extra_coinbase_data` | Huongeza lebo ya umma, kama vile jina la bwawa, kwenye ingizo la coinbase la kila block unayochimba, baada ya alama yake yenyewe ya Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Ikizidi hapo, “Zebra hukataa kuanza” |
| `miner_memo` | Huambatisha ujumbe wa faragha kwenye matokeo ya zawadi. Tofauti na `extra_coinbase_data`, ujumbe huo si wa umma: ni mtu aliye na ufunguo wa kutazama wa anwani inayopokea pekee anayeweza kuusoma ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Hufanya kazi tu zawadi inapoenda kwa mpokeaji wa faragha. Kwa anwani ya uwazi “haina athari bila kutoa taarifa” |

### Fungua mlango wa RPC

Programu ya uchimbaji huwasiliana na Zebra kupitia JSON-RPC, ambayo hubaki imezimwa hadi uipe anwani ya kusikilizia ([Book: Sehemu ya RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ndiyo mlango wa kawaida wa RPC kwenye Mainnet. `127.0.0.1` huweka mlango huo ufikiwe kutoka kwenye mashine hiyo hiyo pekee.

Tangu Zebra 2.0.0, kidakuzi hulinda mlango wa RPC, kwa kutumia mbinu inayofanana na ile iliyotumiwa na zcashd. Zebra huandika kidakuzi wakati endpoint ya RPC inapoanza na kukifuta wakati wa kuzima. Kwa chaguomsingi, faili hiyo huwa katika saraka ya akiba ya Zebra, kwa mfano `/home/user/.cache/zebra/.cookie` kwenye Linux, na huwa na mstari mmoja:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` huhamisha faili hiyo. `rpc.enable_cookie_auth = false` huzima ukaguzi huo, na hivyo kuondoa njia pekee ya uthibitishaji iliyopo kwa mlango wa RPC: chochote kinachoweza kufikia mlango huo kinaweza kupiga maombi humo.

### Anzisha Zebra na uiruhusu isawazishe

```bash
zebrad
```

Zebra husoma faili ya usanidi kutoka eneo chaguomsingi. Pitisha `-c /path/to/zebrad.toml` ili kutumia faili nyingine. Subiri usawazishaji ukamilike. Kumbukumbu huonyesha `sync_percent=100.000%` unapokamilika ([Book: Kuendesha zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Node Kamili](/zcash-tech/zebra-full-node) inaeleza mahitaji ya vifaa na nafasi ya diski.

### Ikague kwa kutumia getblocktemplate

`getblocktemplate` ndilo ombi ambalo programu ya uchimbaji hutuma ili kupata kazi, kwa hiyo pia ndiyo njia ya haraka zaidi ya kujaribu usanidi ([Book: Kujaribu usanidi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Weka yaliyomo kwenye faili yako ya kidakuzi mahali pa `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Usanidi unaofanya kazi hurudisha kitu cha `result` chenye sehemu zinazohitajika na mchimbaji, zikiwemo `previousblockhash`, `coinbasetxn`, `target` na `height`. Ukiweka `extra_coinbase_data`, Book inaeleza jinsi ya kupata lebo yako katika `coinbasetxn.data`.

### Elekeza programu yako ya uchimbaji kwake

Ipe programu yako ya uchimbaji au bwawa endpoint ya RPC, `127.0.0.1:8232`, pamoja na jina la mtumiaji na nenosiri kutoka kwenye kidakuzi. Book inasema Zebra “inaunga mkono mbinu za RPC zinazohitajika ili kuendesha programu nyingi za mabwawa ya uchimbaji” ([Book: Kuendesha bwawa la uchimbaji](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Kabla ya kuchagua programu, kumbuka mambo mawili kutoka Book:

- **s-nomp ni ya majaribio pekee.** Book inaeleza usanidi wake wa s-nomp kuwa “wa majaribio” na inasema s-nomp “haiendani na NU5, kwa hiyo baadhi ya kazi za uchimbaji zimezimwa”. [Mwongozo wa Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) wake unaongeza kuwa s-nomp “haijasasishwa rasmi kwa NU5 au maboresho ya mtandao ya baadaye” na kuwaelekeza wachimbaji wa uzalishaji kwenye programu za mabwawa zinazounga mkono maboresho ya sasa.
- **Zebra huja na rundo lililo tayari kutumika.** Hazina ya Zebra ina usanidi wa Compose wa Docker katika [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) unaoanzisha Zebra pamoja na bwawa la uchimbaji na, ukiomba, mchimbaji wa CPU. Bwawa lililomo ni s-nomp na huanza kwenye Testnet isipokuwa ulibadilishe, kwa hiyo lichukulie kama njia ya kujifunza jinsi vipengele vinavyofanya kazi pamoja.

### Njia ya Docker

Njia fupi zaidi ya Book ni kutumia picha ya `zfnd/zebra` Docker, huku anwani na mlango wa RPC vikipitishwa kama vigezo vya mazingira ([Book: Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html)). Amri iliyo hapa chini ni ile ya Book ikiwa na badiliko moja: huchapisha mlango wa RPC kwenye anwani ya loopback ya mwenyeji pekee, kwa hiyo mashine nyingine haziwezi kuufikia.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Hii huanzisha node ya Mainnet, huchapisha mlango wa P2P (8233) kwenye mwenyeji wa Docker, na kufanya mlango wa RPC (8232) ufikiwe kutoka kwa mwenyeji huyo pekee. Chapisha kidakuzi kwa kutumia:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Weka `0.0.0.0` ndani ya `ZEBRA_RPC__LISTEN_ADDR`.** Hiyo ndiyo anwani ambayo Zebra husikilizia ndani ya kontena. Docker husambaza mlango uliochapishwa hadi kwenye kiolesura cha mtandao cha kontena lenyewe, kwa hiyo Zebra inayosikilizia `127.0.0.1` ndani ya kontena haitapokea muunganisho huo, hata kutoka kwa mwenyeji. `127.0.0.1:` iliyo mbele ya `-p` ndiyo inayozuia mlango huo kufikiwa kutoka kwenye mtandao.
- **Amri ya Book** huchapisha mlango wa RPC kwa kutumia `-p 8232:8232`, ambayo huufungua kwenye kila kiolesura cha mtandao cha mwenyeji.
- **Ili kufanya mazoezi kwenye Testnet**, ongeza `-e ZEBRA_NETWORK__NETWORK="Testnet"`, weka `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, chapisha `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, kisha utumie anwani ya Testnet. Anwani ya Mainnet huzuia Zebra kuanza kwenye Testnet, na hali ni vivyo hivyo kinyume chake.

Kulipa wachimbaji na kushughulikia pochi viko nje ya sehemu hii. Kuhusu matumizi ya pochi, tazama [Zallet](/zcash-tech/zallet).

## Vidokezo na Mbinu Bora

- **Faida:** Tumia vikokotoo (WhatToMine, [Kikokotoo cha minezec.org](https://minezec.org/calculator/)). Namba hubadilika kulingana na bei ya ZEC, kiwango cha hash cha mtandao na gharama za umeme. Z15 Pro ndiyo mashine ya sasa ya marejeo kwa makadirio.
- **Faragha:** Pendelea anwani za unified (`u1…`) na mabwawa yasiyohitaji akaunti. Hamisha malipo ya anwani za uwazi kwenda kwenye anwani za faragha mara moja. Epuka kutumia anwani tena.
- **Usalama:** Tumia manenosiri imara; washa 2FA kwenye mabwawa na pochi. Usishiriki kamwe funguo za faragha. Badilisha vitambulisho chaguomsingi vya ASIC.
- **Utatuzi wa matatizo:** Ikiwa hakuna hisa, kagua ngome ya mtandao, kingavirusi au usanidi usio sahihi. Jiunge na majukwaa kama [forum.zcashcommunity.com](https://forum.zcashcommunity.com) au Reddit r/zec.
- **Ufuatiliaji:** Linganisha kiwango cha hash cha dashibodi ya ASIC na kiwango kinachoripotiwa na bwawa. Chunguza hisa zilizokataliwa au zilizopitwa na wakati. Dumisha muunganisho thabiti.
- **Mazingira:** Uchimbaji hutumia nishati; ikiwezekana, tumia vyanzo vinavyoweza kurejeshwa. Kutumia tena joto kunaweza kupunguza baadhi ya gharama katika maeneo yenye hali ya hewa baridi.
- **Masasisho:** Zcash inaendelea kubadilika. Kagua vyanzo rasmi kwa taarifa kuhusu mabadiliko ya mtandao.

## Kurasa Husika

- [Zcash Mabwawa ya Uchimbaji](/using-zcash/zcash-mining-pools) — orodha na ulinganisho wa mabwawa
- [Zcash Sera ya Fedha](/zcash-tech/zcash-monetary-policy) — zawadi za block na utoaji
- [Pochi](/using-zcash/wallets) — chagua pochi ya kupokea malipo
- [Zebra Node Kamili](/zcash-tech/zebra-full-node) — endesha node yako mwenyewe
- [minezec.org](https://minezec.org/) — mwongozo wa uchimbaji unaozingatia faragha (nyumbani, mwenyeji, ukodishaji, mabwawa yasiyohitaji akaunti)
