<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Mwongozo wa Uchimbaji: Kujiunga na Bwawa la Uchimbaji kwa Kutumia Vifaa Binafsi

Elekeza Equihash ASIC yako (au GPU ya kujifurahisha) kwenye bwawa, shiriki kazi na wachimbaji wengine, na upokee malipo ZEC ya mara kwa mara badala ya kusubiri miaka mingi ili uchimbe block peke yako.

> **Usomaji zaidi**  
> Kwa mwongozo wa ziada unaolenga faragha kuhusu uchimbaji wa nyumbani (ikiwemo umeme wa 240 V na kutumia tena joto), mabwawa yasiyohitaji akaunti au KYC, malipo ya faragha, uchimbaji unaosimamiwa na wengine, na ukodishaji wa kiwango cha heshi, angalia [minezec.org](https://minezec.org/). Huu ni rasilimali huru ya jamii.

## Kwa ufupi

* Zcash hutumia uthibitisho wa kazi wa [Equihash](/zcash-tech/equihash). ASIC hutawala mtandao, kwa hivyo GPU hutumiwa hasa na wapenda uchimbaji na kwa majaribio.
* Uchimbaji wa kujitegemea hupata block mara chache sana kwa mipangilio midogo. Bwawa huunganisha kiwango cha heshi na kukulipa sehemu ya kila block inayopata.
* Unahitaji vitu vitatu: anwani ya pochi ya Zcash ya kupokea malipo, vifaa vya uchimbaji, na programu ya uchimbaji (au dashibodi iliyojengewa ndani ya ASIC).
* Pendelea anwani za aina ya unified (`u1…`) kwa malipo ya faragha pale bwawa linapozikubali. Hamishia malipo ya uwazi kwenye faragha mara moja.
* Mabwawa hutofautiana kwa ada (kwa kawaida 0–3%), njia ya malipo (PPLNS, PPS+, TIDES, n.k.), kiwango cha chini cha malipo, usaidizi wa malipo ya faragha, na eneo la seva.
* Kagua faida kwanza: bei ya umeme, gharama ya vifaa, na bei ya ZEC huamua kama uchimbaji utaleta faida.
* Njia ya watumiaji wa hali ya juu: endesha node yako ya Zebra na uchimbe kwa kutumia RPC yake ya `getblocktemplate`.

## Maelezo ya Msingi

Uchimbaji ndio njia ya kutengeneza block mpya za Zcash. Wachimbaji hushindana kutatua fumbo la Equihash; suluhisho la kwanza lililo sahihi huongeza block inayofuata na kupata zawadi ya block. Kadiri unavyochangia kiwango kikubwa cha heshi, ndivyo unavyoshinda mara nyingi zaidi, lakini kwa mtandao wa leo kifaa kimoja cha nyumbani karibu hakiwezi kushinda peke yake.

Bwawa la uchimbaji hutatua tatizo hilo. Bwawa hugawa kazi katika sehemu ndogo zinazoitwa shares kwa kila mchimbaji. Kila share inayokubaliwa huthibitisha kuwa umechangia kiwango cha heshi. Mtu yeyote katika bwawa anapopata block, zawadi hugawanywa kulingana na shares, na unalipwa kiotomatiki salio lako linapozidi kiwango cha chini cha bwawa.

Mipangilio ina sehemu tano, zitakazoelezwa hatua kwa hatua hapa chini:

1. Anwani ya pochi ya kupokea malipo.
2. Vifaa: hasa ASIC ya Equihash (GPU ni za kujifurahisha au majaribio pekee).
3. Bwawa (kuna chaguo zinazohitaji akaunti na zisizohitaji akaunti).
4. Programu ya uchimbaji iliyoelekezwa kwenye seva ya stratum ya bwawa, huku `YOUR_ADDRESS.WORKER_NAME` ikiwa jina la mtumiaji.
5. Ufuatiliaji: shares zilizokubaliwa, kiwango cha heshi, halijoto, na salio ambalo halijalipwa.

## Utangulizi

Zcash (ZEC) ni sarafu ya kidijitali inayolenga faragha na inayotumia algoriti ya uthibitisho wa kazi ya Equihash kwa uchimbaji. Uchimbaji wa Zcash hutumia nguvu ya kompyuta kutatua matatizo changamano ya kihisabati, kuthibitisha miamala, na kulinda mtandao, huku mchimbaji akipokea zawadi za ZEC. Kwa sababu ugumu wa mtandao ni mkubwa, uchimbaji wa kujitegemea haupendekezwi kwa watumiaji wengi. Kujiunga na bwawa la uchimbaji ndiyo njia bora ya kupata zawadi za mara kwa mara kwa kuunganisha nguvu yako ya heshi na ya wengine.

Mwongozo huu unalenga uchimbaji wa Zcash kwa kutumia vifaa binafsi. ASIC zina ufanisi mkubwa zaidi kuliko GPU. Kagua faida kwa kutumia kifaa kama [WhatToMine](https://whattomine.com/) au kikokotoo cha [minezec.org](https://minezec.org/calculator/), kwa sababu gharama za umeme, bei za vifaa, na bei ya ZEC hubadilisha matokeo. Huenda uchimbaji usiwe na faida kwa kila mtu; chunguza kanuni za eneo lako na viwango vya bei ya nishati.

### Muda wa block na zawadi

NU7 iliwasha ZIP 218, ambayo hupunguza muda lengwa wa block kutoka sekunde 75 hadi sekunde 25 (block 3,456 kwa siku) na kuweka ruzuku ya block kuwa 0.52083333 ZEC. Kati ya kila ruzuku, 80% huenda kwa mchimbaji (~0.4167 ZEC), 12% huenda kwenye mfuko unaodhibitiwa na wamiliki wa sarafu, na 8% huenda kwa Zcash Community Grants. Utoaji wa kila siku unabaki takribani kama ulivyokuwa kabla ya NU7 kwa sababu block huwasili mara tatu zaidi. Kipindi cha kupunguzwa kwa nusu ni block 5,040,000. Tazama [Zcash Sera ya Fedha](/zcash-tech/zcash-monetary-policy) kwa ratiba kamili.

Kwa mchimbaji, hii inamaanisha block na shares za bwawa huwasili mara nyingi zaidi, huku zawadi ya kila moja ikiwa ndogo. Sehemu ya zawadi ya kila siku unayotarajia bado hutegemea kiwango chako cha heshi ikilinganishwa na mtandao mzima.

## Mahitaji

### Vifaa

**Uchimbaji kwa ASIC (unapendekezwa):**

- ASIC zinazooana na Equihash kama vile Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) au vifaa vya awali vya mfululizo wa Z15.
- ASIC kubwa za sasa za Equihash kwa kawaida huhitaji saketi maalum ya 200–240 V (sawa na soketi ya mashine ya kukaushia nguo). Panga kwa ajili ya mzigo endelevu na uwekaji sahihi wa umeme.
- Mashine hizi zina sauti kubwa (~75 dB) na hutoa joto jingi. Zinafaa kwa maeneo maalum kama gereji, karakana au nje. Joto linaweza kutumiwa tena kupasha nafasi joto wakati wa miezi ya baridi.
- Nunua kutoka kwa wauzaji wanaoaminika. Vifaa vidogo vipya vya nyumbani vinavyotumia nishati kidogo vinatengenezwa; hakiki vipimo kabla ya kununua.

**Uchimbaji kwa GPU (kwa kujifurahisha au majaribio pekee):**

- GPU za NVIDIA au AMD zenye angalau 4 GB za VRAM (kwa mfano, RTX 3060 au zinazofanana).
- Zina ufanisi mdogo zaidi kuliko ASIC. Mipangilio ya GPU nyingi inaweza kufikia viwango vya wastani vya heshi lakini haina ushindani wa kupata faida.
- Inahitaji ubao mama unaofaa, PSU yenye uwezo wa kutosha, na mfumo mzuri wa kupooza.

**Kwa jumla:** Intaneti thabiti na kompyuta ya kusanidi na kufuatilia. ASIC hutawala mtandao.

### Programu

- **Mfumo endeshi:** Windows 10/11 au Linux (Ubuntu inapendekezwa kwa uthabiti).
- **Programu ya uchimbaji:**
  - Kwa ASIC: Tumia firmware/dashibodi iliyojengewa ndani na mtengenezaji (kwa mfano, kiolesura cha wavuti cha Bitmain).
  - Kwa GPU: lolMiner (inayotumia AMD/NVIDIA), GMiner au miniZ (inayolenga NVIDIA). Pakua kutoka kwenye hazina rasmi za GitHub (kwa mfano, github.com/Lolliedieb/lolMiner-releases).
- **Pochi:** Pochi ya Zcash ya kupokea malipo. Zinazopendekezwa:
  - Ya faragha / unified: ZODL Wallet, Zingo (simu/kompyuta), Zkool (simu/kompyuta).
  - Pendelea anwani ya unified (`u1…`) kwa malipo ya faragha pale bwawa linapoikubali.
  - Anwani za uwazi (`t1…`) ni rahisi zaidi lakini zina faragha ndogo — hamishia fedha kwenye faragha mara moja.
  - Pakua kutoka [wallets](/using-zcash/wallets). Hifadhi nakala rudufu ya maneno yako ya kurejesha pochi kwa usalama.

### Mengineyo

- **Umeme:** Kokotoa gharama kwa uangalifu. Z15 Pro hutumia ~2.8 kW mfululizo.
- **Antivirus:** Izime wakati wa usanidi kwa sababu inaweza kutambua programu za uchimbaji kuwa vitisho.
- **Maelezo kuhusu faragha:** Sarafu zilizochimbwa hivi karibuni hazina historia ya ununuzi kwenye mnyororo. Bado huenda kukawa na taarifa za nje ya mnyororo (rekodi za ununuzi wa vifaa, bili za umeme, anwani ya IP iliyounganishwa na bwawa). Pendelea mabwawa yasiyohitaji akaunti na malipo ya faragha inapowezekana.

## Mwongozo wa Hatua kwa Hatua wa Kujiunga na Bwawa la Uchimbaji

### Hatua ya 1: Sanidi Pochi Yako ya Zcash

1. Pakua na usakinishe pochi kutoka kwenye tovuti rasmi ya Zcash [wallets](/using-zcash/wallets).
2. Unda pochi mpya na uhifadhi nakala rudufu ya maneno yako ya kurejesha pochi kwa usalama.
3. Tengeneza anwani ya kupokea. Pendelea anwani ya unified (`u1…`) kwa malipo ya faragha ikiwa bwawa linaiunga mkono. Iandike.
4. Ukitumia anwani ya uwazi (`t1…`), itumie kwa uchimbaji pekee na hamishia fedha kwenye faragha mara moja.

### Hatua ya 2: Andaa Vifaa Vyako

**Kwa ASIC:**

1. Unganisha ASIC kwenye saketi ya umeme inayofaa ya 200–240 V na Ethernet.
2. Tafuta anwani yake ya IP kwa kutumia kichanganuzi cha mtandao au kifaa cha mtengenezaji.
3. Fungua dashibodi ya wavuti (vitambulisho chaguomsingi mara nyingi ni root/root — vibadilishe).

**Kwa GPU (kwa kujifurahisha pekee):**

1. Sakinisha GPU kwenye kompyuta yako na usasishe viendeshi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ongeza kasi ya saa ikiwa una uzoefu (tumia MSI Afterburner kwa uthabiti; lenga +100-200 kwa kasi ya msingi na -500 kwa kumbukumbu ili kuongeza ufanisi).

> **Onyo:** Hakikisha kuna hewa ya kutosha. Uchimbaji huzalisha joto jingi. Anza kwa kiwango kidogo ili kufanya majaribio.

### Hatua ya 3: Chagua na Ujiunge na Bwawa la Uchimbaji

Mabwawa ya uchimbaji hugawa kazi na kushiriki zawadi kulingana na kiwango cha heshi ulichochangia. Chagua kwa kuzingatia ada (kwa kawaida 0–3%), njia ya malipo, kiwango cha chini cha malipo, usaidizi wa faragha/unified, eneo la seva (ucheleweshaji mdogo), kutegemewa, na kama yanahitaji akaunti au KYC.

**Mabwawa yanayotumiwa na jamii.** Ada, viwango vya chini vya malipo, na kanuni hubadilika — zithibitishe kwenye tovuti ya kila bwawa:

- **2Miners** (zec.2miners.com): Ada ya ~1%, PPLNS (kuna chaguo la solo), halihitaji usajili.
- **F2Pool** (zec.f2pool.com): Mtindo wa PPS+, usaidizi wa sarafu nyingi.
- **ViaBTC** (zec.viabtc.com): Chaguo za PPS+/PPLNS, seva za kimataifa.
- **AntPool** (zec.antpool.com): Linahusishwa na Bitmain, linafaa kwa ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Bwawa la kitaalamu la uchimbaji wa Zcash linaloendeshwa na Foundry Digital. Hutumia malipo ya PPLNS, hutoa ufuatiliaji wa zawadi ulio wazi na usaidizi wa kiwango cha biashara. Linafaa zaidi kwa wachimbaji wa taasisi na wa kiwango kikubwa wa ASIC; linahitaji uthibitishaji wa akaunti.
- **Luxor**: Bwawa lililoimarika lenye chaguo za FPPS.
- **Sovright** (mining.sovright.com): Bwawa la Zcash lililojengwa kwa kutumia Stratum V2, linaloendeshwa kama testnet ya umma. Bado hakuna malipo halisi ya ZEC, kwa hivyo lichukulie kama njia ya kujaribu mipangilio yako badala ya chanzo cha mapato. Tazama sehemu maalum hapa chini kwa maelezo.
- Mengineyo: Kryptex Pool, Sluicey, na chaguo ndogo zisizohitaji akaunti.

Kwa orodha inayolenga faragha na inayoweka kwanza mabwawa yasiyohitaji akaunti au KYC (ikiwemo chaguo zenye coinbase ya faragha au malipo ya `u1`), angalia [minezec.org/pools](https://minezec.org/pools/). Inapowezekana, pendelea mabwawa madogo ili kusaidia ugatuzi. Hakiki kila mara anwani za sasa za stratum, ada, na kanuni za malipo kwenye tovuti ya bwawa husika.

1. Tembelea tovuti ya bwawa (au andika anwani ya stratum kwa mabwawa yasiyohitaji akaunti).
2. Fungua akaunti ikiwa inahitajika, au tumia tu anwani yako ya pochi.
3. Ongeza anwani yako ya pochi ya Zcash kwa ajili ya malipo.
4. Andika seva ya stratum ya bwawa na porti ya eneo lako.

### Hatua ya 4: Sakinisha na Sanidi Programu ya Uchimbaji

**Kwa ASIC (mfano: Bitmain Antminer):**

1. Ingia kwenye dashibodi ya wavuti.
2. Nenda kwenye Miner Configuration.
3. Ongeza maelezo ya bwawa:
   - URL: `stratum+tcp://zec.2miners.com:1010` (au sehemu ya kuunganisha inayopendekezwa na bwawa)
   - Jina la mtumiaji: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Nenosiri: `x` (au kama bwawa lilivyoelekeza)
4. Hifadhi na uwashe upya mchimbaji.

**Kwa GPU (mfano: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Badilisha `YOUR_WALLET_ADDRESS` na anwani yako ya ZEC na uweke jina la kifaa. Tumia seva za eneo lako zinapopatikana (kwa mfano, `eu.zec.2miners.com:1010`).

**Kwa programu nyingine (kwa mfano, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Jaribio:** Iendeshe kwa dakika 10–15; kagua dashibodi ya amri ili kuona shares zilizokubaliwa na kiwango cha heshi.

### Hatua ya 5: Anza Uchimbaji na Ufuatiliaji

1. Washa programu ya uchimbaji: itaunganishwa na bwawa na kuanza kutuma shares.
2. Fuatilia kupitia:
   - Dashibodi ya bwawa (tafuta kwa anwani ya pochi kwa mabwawa yasiyohitaji akaunti): kiwango cha heshi, salio ambalo halijalipwa, na takwimu.
   - Dashibodi ya programu au ASIC: makosa, halijoto (ihakikishe iko ndani ya mipaka ya mtengenezaji).
   - Vifaa: Tumia HiveOS au mfumo endeshi wa SimpleMining kwa usimamizi wa mbali wa vifaa vya uchimbaji.
3. Malipo: Mabwawa mengi hulipa kiotomatiki unapofikia kiwango cha chini (kwa mfano, 0.05 ZEC). Kagua kanuni za bwawa.

### Kufuatilia Bwawa la Foundry Zcash

Kwa watumiaji wa Bwawa la Foundry Zcash:

- Fuatilia utendaji wa mchimbaji kupitia dashibodi ya bwawa la Foundry.
- Kagua:
  - Vifaa vinavyofanya kazi
  - Kiwango cha heshi kilichoripotiwa
  - Shares zilizokubaliwa
  - Zawadi zinazokadiriwa
  - Hali ya malipo

Kwa kuwa Foundry hutumia modeli ya zawadi ya PPLNS, zawadi za uchimbaji hutegemea shares zilizochangiwa katika kipindi cha zawadi cha bwawa badala ya kutegemea kiwango cha heshi cha papo hapo pekee.

Mbinu zinazopendekezwa za ufuatiliaji:

- Linganisha kiwango cha heshi cha dashibodi ya ASIC na kiwango cha heshi kilichoripotiwa na Foundry.
- Chunguza shares zilizokataliwa, zilizopitwa na wakati, au ukosefu wa uthabiti wa muunganisho.
- Dumisha muunganisho thabiti wa mtandao kwa sababu kukatika kwa huduma hupunguza shares zilizotumwa na zawadi zinazoweza kupatikana.

## Njia Nyingine za Kupata Kiwango cha Heshi

- **Uchimbaji unaosimamiwa na wengine:** Unamiliki mashine; kituo husimamia umeme, kupoza, na mara nyingi ukarabati. Bado unachagua bwawa na anwani ya malipo. Tazama [uchimbaji unaosimamiwa na wengine kwenye minezec.org](https://minezec.org/hosting/).
- **Ukodishaji wa kiwango cha heshi:** Kodisha kiwango cha heshi cha Equihash kwenye soko la mtandaoni na ukielekeze kwenye bwawa. Huhitaji kuhifadhi vifaa, lakini gharama zinaweza kuzidi mapato na bei hubadilika. Tazama [ukodishaji wa kiwango cha heshi kwenye minezec.org](https://minezec.org/rental/).

## Sovright: Bwawa la Testnet na Mtandao wa Relay

Sovright (sovright.com) huendesha bwawa la uchimbaji la Stratum V2 na mtandao tofauti wa relay ya block. Hufanya kazi tofauti, kwa hivyo zinaelezwa kando hapa chini.

### Bwawa la Uchimbaji (mining.sovright.com)

Bwawa la Sovright linaendeshwa kwenye testnet ya umma ya Zcash (NU6, Stratum V2), si mainnet. Testnet hailipi ZEC halisi. Itumie kujaribu mipangilio ya mchimbaji wako, si kupata mapato.

- Huhitaji akaunti ili kuanza. Elekeza mchimbaji wa CPU au ASIC wa Equihash kwenye bwawa na shares zako zitaonekana kwenye dashibodi ya moja kwa moja.
- Sovright pia huchapisha proksi ya Stratum V2 iliyo huria kwa wachimbaji wanaotaka kuchagua violezo vyao vya block badala ya kutumia tu kazi za bwawa:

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

  kwa kutumia jina la kifaa kama `yourname.rig1`.

- Ukurasa wa uwazi wa Sovright unasema kuwa sera yake ni “kujumuisha yote” kwa miamala ya faragha, tofauti na baadhi ya mabwawa yanayoichuja. Kila block hupata uthibitisho uliotiwa saini ili sera iweze kukaguliwa kwa kujitegemea.
- Fungua akaunti kwenye mining.sovright.com (Google au ingia kwa barua pepe) ili kufuatilia vifaa vyako mwenyewe badala ya data ya mfano kwenye dashibodi.

### Mtandao wa Relay (relay.sovright.com)

Sovright huendesha kando mtandao wa umma wa relay ya block kwenye mainnet ya Zcash. Bwawa linapopata block, kasi ambayo block hiyo hufikia sehemu nyingine za mtandao huamua ni mara ngapi itaachwa nyuma, yaani, itashindwa katika mbio za usambazaji na zawadi yake kupotea. Relay husambaza block katika maeneo manne kwa kutumia usambazaji wa block fupi wenye urekebishaji wa hitilafu za usambazaji.

Dashibodi ya umma huonyesha matokeo moja kwa moja: maeneo yaliyounganishwa na relay hupokea block mpya kwa muda ulio chini sana ya nusu ya muda unaochukuliwa na usambazaji wa kawaida wa taarifa kati ya wenzao, na dashibodi hufuatilia kiwango cha sasa cha block zinazoachwa nyuma kwenye mtandao.

Hii ni miundombinu ya waendeshaji wa mabwawa, si wachimbaji binafsi. Hazina ya uchimbaji huria ya Sovright inaeleza lango la relay la submitblock kwa kusambaza block zilizopatikana kwenye mtandao kwa kasi zaidi kuliko P2P asilia. Ili kuunganisha, wasiliana moja kwa moja na Sovright (support@sovright.com) ili upate anwani za relay peer na ufunguo wa uthibitishaji.

## Uchimbaji kwa kutumia node yako mwenyewe ya Zebra

Maelezo yote hapo juu yanaelekeza mchimbaji wako kwenye bwawa la mtu mwingine. Njia nyingine ni kuendesha node mwenyewe na kuifanya programu yako ya uchimbaji iombe kazi kutoka kwake. Kwa kuwa zcashd ilisimamishwa tarehe 18 Julai 2026, hilo linamaanisha [Zebra](/zcash-tech/zebra-full-node), node inayozungumziwa katika sehemu hii.

Jukumu la Zebra ni dogo na mahususi: huunda violezo vya block na kupokea block zilizotatuliwa kupitia kiolesura chake cha RPC. Programu ya uchimbaji hufanya ukokotoaji wa hash, na programu ya bwawa husimamia ugawaji wa zawadi kati ya wachimbaji kadhaa. Ikiwa uchimbaji wa kujitegemea utapata block hutegemea sehemu yako ya kiwango cha hash cha mtandao; sehemu hii haijaribu kukadiria hilo. Ndiyo maana utangulizi wa ukurasa huu haupendekezi uchimbaji wa kujitegemea kwa watumiaji wengi.

Hatua hizi zinafuata kurasa mbili za Zebra Book, [Uchimbaji Zcash kwa kutumia Zebra](https://zebra.zfnd.org/user/mining.html) na [Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html), jinsi zilivyokuwa tarehe 8 Oktoba 2026. Majina ya funguo na mipangilio chaguomsingi hubadilika kati ya matoleo, kwa hiyo kagua Book kabla ya kutegemea mojawapo.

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

Zebra inakubali anwani ya uwazi ya P2PKH au P2SH, anwani ya Sapling, au Anwani Jumuishi. Kwa Anwani Jumuishi yenye vipokezi zaidi ya kimoja, Book inasema kuwa Zebra hulipa kipokezi kimoja, “ikipa kipaumbele Orchard, kisha Sapling, halafu anwani ya uwazi”.

Funguo mbili za hiari huwekwa katika sehemu ileile ya `[mining]`:

| Ufunguo | Kazi yake | Kikomo |
|---|---|---|
| `extra_coinbase_data` | Huongeza lebo ya umma, kama vile jina la bwawa, kwenye ingizo la coinbase la kila block unayochimba, baada ya alama yake yenyewe ya Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Zaidi ya hapo, “Zebra hukataa kuanza” |
| `miner_memo` | Huambatisha ujumbe wa faragha kwenye matokeo ya zawadi. Tofauti na `extra_coinbase_data`, huu si wa umma: ni mtu mwenye ufunguo wa kutazama wa anwani inayopokea zawadi pekee anayeweza kuusoma ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Hufanya kazi tu zawadi inapoenda kwa kipokezi cha faragha. Kwa anwani ya uwazi, “haina athari bila kutoa taarifa” |

### Fungua mlango wa RPC

Programu ya uchimbaji huwasiliana na Zebra kupitia JSON-RPC, ambayo hubaki imezimwa hadi uipe anwani ya kusikilizia ([Book: Sehemu ya RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ndiyo mlango wa kawaida wa RPC kwenye Mainnet. `127.0.0.1` huhakikisha kuwa mlango huo unaweza kufikiwa kutoka kwenye mashine hiyo hiyo pekee.

Tangu Zebra 2.0.0, kidakuzi hulinda mlango wa RPC; huu ni utaratibu unaofanana na ule uliotumiwa na zcashd. Zebra huandika kidakuzi wakati kiishio cha RPC kinapoanza na kukifuta inapozima. Kwa chaguomsingi, faili hiyo huhifadhiwa kwenye saraka ya akiba ya Zebra, kwa mfano `/home/user/.cache/zebra/.cookie` kwenye Linux, na huwa na mstari mmoja:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` huhamisha faili hiyo. `rpc.enable_cookie_auth = false` huzima ukaguzi huo, na hivyo kuzima njia pekee ya uthibitishaji iliyo nayo milango ya RPC: kitu chochote kinachoweza kufikia mlango huo kinaweza kuitumia.

### Anzisha Zebra na uiruhusu isawazishe

```bash
zebrad
```

Zebra husoma usanidi kutoka mahali chaguomsingi. Pitisha `-c /path/to/zebrad.toml` ili kutumia faili nyingine. Subiri usawazishaji ukamilike. Kumbukumbu huonyesha `sync_percent=100.000%` ukikamilika ([Book: Kuendesha zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) inaeleza kuhusu maunzi na nafasi ya diski.

### Ijaribu kwa kutumia getblocktemplate

`getblocktemplate` ndiyo ombi ambalo programu ya uchimbaji hutuma ili kupata kazi, kwa hiyo pia ndiyo jaribio la haraka zaidi ([Book: Kujaribu usanidi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Weka yaliyomo kwenye faili yako ya kidakuzi badala ya `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Usanidi unaofanya kazi hurejesha kitu cha `result` chenye sehemu zinazohitajika na mchimbaji, zikiwemo `previousblockhash`, `coinbasetxn`, `target` na `height`. Ukiweka `extra_coinbase_data`, Book inaeleza jinsi ya kupata lebo yako katika `coinbasetxn.data`.

### Elekeza programu yako ya uchimbaji kwake

Ipe programu yako ya uchimbaji au bwawa kiishio cha RPC, `127.0.0.1:8232`, pamoja na jina la mtumiaji na nenosiri kutoka kwenye kidakuzi. Book inasema kuwa Zebra “inasaidia mbinu za RPC zinazohitajika kuendesha programu nyingi za mabwawa ya uchimbaji” ([Book: Kuendesha bwawa la uchimbaji](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Kabla ya kuchagua programu, zingatia mambo mawili yaliyo kwenye Book:

- **s-nomp ni ya majaribio pekee.** Book inaita usanidi wake wa s-nomp “wa majaribio” na inasema kuwa s-nomp “haiendani na NU5, kwa hiyo baadhi ya kazi za uchimbaji zimezimwa”. Mwongozo wake wa [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) unaongeza kuwa s-nomp “haijasasishwa rasmi kwa NU5 au maboresho ya baadaye ya mtandao” na kuwaelekeza wachimbaji wa uzalishaji kwenye programu za mabwawa zinazotumia maboresho ya sasa.
- **Zebra huja na mkusanyiko wa programu ulio tayari.** Hifadhi ya Zebra ina usanidi wa Compose wa Docker katika [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) unaoanzisha Zebra pamoja na bwawa la uchimbaji na, ukiomba, mchimbaji wa CPU. Bwawa lililomo ni s-nomp na huanza kwenye Testnet isipokuwa ukibadilisha hilo, kwa hiyo lichukulie kama njia ya kujifunza jinsi vipengele vinavyofanya kazi pamoja.

### Njia ya Docker

Njia fupi zaidi katika Book hutumia picha ya `zfnd/zebra` Docker, huku anwani na mlango wa RPC zikipitishwa kama vigezo vya mazingira ([Book: Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html)). Amri iliyo hapa chini ni ile ya Book ikiwa na mabadiliko moja: inachapisha mlango wa RPC kwenye anwani ya loopback ya host pekee, kwa hiyo mashine nyingine haziwezi kuufikia.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Hii huanzisha node ya Mainnet, huchapisha mlango wa P2P (8233) kwenye host ya Docker, na kufanya mlango wa RPC (8232) uweze kufikiwa kutoka kwenye host yenyewe pekee. Chapisha kidakuzi kwa kutumia:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Weka `0.0.0.0` katika `ZEBRA_RPC__LISTEN_ADDR`.** Hiyo ndiyo anwani ambayo Zebra husikilizia ndani ya kontena. Docker huelekeza mlango uliochapishwa kwenye kiolesura cha mtandao cha kontena lenyewe, kwa hiyo Zebra inayosikilizia kwenye `127.0.0.1` ndani ya kontena haitapokea muunganisho, hata kutoka kwa host. `127.0.0.1:` iliyo mbele ya `-p` ndiyo inayoweka mlango huo nje ya mtandao.
- **Amri ya Book** huchapisha mlango wa RPC kwa kutumia `-p 8232:8232`, ambayo huufungua kwenye violesura vyote vya mtandao vya host.
- **Ili kufanya mazoezi kwenye Testnet**, ongeza `-e ZEBRA_NETWORK__NETWORK="Testnet"`, weka `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, chapisha `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, kisha utumie anwani ya Testnet. Anwani ya Mainnet huzuia Zebra kuanza kwenye Testnet, na hali hiyo hutokea pia kinyume chake.

Kulipa wachimbaji na kusimamia pochi havimo katika sehemu hii. Kwa upande wa pochi, tazama [Zallet](/zcash-tech/zallet).

## Vidokezo na Mbinu Bora

- **Faida:** Tumia vikokotoo (WhatToMine, [Kikokotoo cha minezec.org](https://minezec.org/calculator/)). Namba hubadilika kulingana na bei ya ZEC, kiwango cha hash cha mtandao na gharama za umeme. Z15 Pro ndiyo mashine ya sasa inayotumika kama rejea ya makadirio.
- **Faragha:** Pendelea anwani jumuishi (`u1…`) na mabwawa yasiyohitaji akaunti. Hamisha malipo ya anwani za uwazi kwenda anwani za faragha mara moja. Epuka kutumia anwani tena.
- **Usalama:** Tumia nywila imara; washa uthibitishaji wa hatua mbili kwenye mabwawa na pochi. Usishiriki kamwe funguo za faragha. Badilisha taarifa za kuingia chaguomsingi za ASIC.
- **Utatuzi wa matatizo:** Ikiwa hakuna hisa, kagua ngome, kingavirusi au usanidi usio sahihi. Jiunge na majukwaa kama [forum.zcashcommunity.com](https://forum.zcashcommunity.com) au Reddit r/zec.
- **Ufuatiliaji:** Linganisha kiwango cha hash kinachoonyeshwa kwenye dashibodi ya ASIC na kile kinachoripotiwa na bwawa. Chunguza hisa zilizokataliwa au zilizopitwa na wakati. Dumisha muunganisho thabiti.
- **Mazingira:** Uchimbaji hutumia nishati; ikiwezekana, tumia vyanzo vinavyoweza kurejeshwa. Kutumia tena joto kunaweza kupunguza baadhi ya gharama katika maeneo yenye baridi.
- **Masasisho:** Zcash inaendelea kubadilika. Kagua vyanzo rasmi ili kupata mabadiliko ya mtandao.

## Kurasa Zinazohusiana

- [Zcash Mabwawa ya Uchimbaji](/using-zcash/zcash-mining-pools) — orodha na ulinganisho wa mabwawa
- [Zcash Sera ya Fedha](/zcash-tech/zcash-monetary-policy) — zawadi za block na utoaji wa sarafu
- [Pochi](/using-zcash/wallets) — chagua pochi ya kupokea malipo
- [Zebra Full Node](/zcash-tech/zebra-full-node) — endesha node yako mwenyewe
- [minezec.org](https://minezec.org/) — mwongozo wa uchimbaji unaozingatia faragha (nyumbani, mwenyeji, upangishaji, mabwawa yasiyohitaji akaunti)
