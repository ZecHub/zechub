<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Mwongozo wa Uchimbaji: Kujiunga na Bwawa la Uchimbaji kwa Kutumia Vifaa Binafsi

Elekeza Equihash ASIC (au GPU ya kujifurahisha) yako kwenye bwawa, shiriki kazi na wachimbaji wengine, na upokee malipo ZEC ya mara kwa mara badala ya kusubiri miaka mingi ili kupata block peke yako.

> **Usomaji zaidi**  
> Kwa mwongozo wa ziada wa vitendo unaolenga faragha na unaohusu uchimbaji nyumbani (ikiwemo umeme wa 240 V na matumizi tena ya joto), mabwawa yasiyohitaji akaunti / yasiyohitaji KYC, malipo ya faragha, uchimbaji unaopangishwa na ukodishaji wa hashrate, angalia [minezec.org](https://minezec.org/). Hiki ni chanzo huru cha jumuiya.

## Kwa ufupi

* Zcash hutumia [Equihash](/zcash-tech/equihash) ya uthibitisho wa kazi. ASIC hutawala mtandao, kwa hivyo GPU hutumiwa hasa na wapenda burudani na kwa majaribio.
* Uchimbaji wa pekee haupati block mara nyingi kwa mifumo midogo. Bwawa huunganisha hashrate na kukulipa sehemu ya kila block inayopata.
* Unahitaji vitu vitatu: anwani ya pochi Zcash ya kupokea malipo, vifaa vya uchimbaji, na programu ya uchimbaji (au dashibodi iliyojengwa ndani ya ASIC).
* Pendelea anwani za pamoja (`u1…`) kwa malipo ya faragha pale bwawa linapozikubali. Hamishia fedha kutoka anwani za uwazi kwenda anwani za faragha mara moja.
* Mabwawa hutofautiana kwa ada (kwa kawaida 0–3%), njia ya malipo (PPLNS, PPS+, TIDES, n.k.), kiwango cha chini cha malipo, usaidizi wa faragha na eneo la seva.
* Kagua faida kwanza: bei ya umeme, gharama ya vifaa na bei ya ZEC huamua kama uchimbaji unaweza kulipa.
* Njia ya kina: endesha node yako mwenyewe ya Zebra au [Zakura](/zcash-tech/zakura-node) na uchimbe kupitia RPC yake ya `getblocktemplate`.

## Maelezo Muhimu

Uchimbaji ndiyo njia ya kutengeneza block mpya za Zcash. Wachimbaji hushindana kutatua fumbo la Equihash; suluhisho la kwanza halali huongeza block inayofuata na kupata zawadi ya block. Kadiri unavyochangia hashrate zaidi, ndivyo unavyoshinda mara nyingi zaidi, lakini kwa mtandao wa sasa, kifaa kimoja cha nyumbani karibu hakitawahi kushinda chenyewe.

Bwawa la uchimbaji hutatua tatizo hilo. Bwawa huwapa wachimbaji kazi katika sehemu ndogo zinazoitwa shares. Kila share inayokubaliwa huthibitisha kuwa umechangia hashrate. Mtu yeyote katika bwawa akipata block, zawadi hugawanywa kulingana na shares, na unalipwa kiotomatiki salio lako linapovuka kiwango cha chini cha bwawa.

Usanidi una sehemu tano, ambazo zimefafanuliwa hatua kwa hatua hapa chini:

1. Anwani ya pochi ya kupokea malipo.
2. Vifaa: hasa ASIC ya Equihash (GPU kwa kujifurahisha/majaribio pekee).
3. Bwawa (chaguo zinazohitaji akaunti au zisizohitaji akaunti zinapatikana).
4. Programu ya uchimbaji iliyoelekezwa kwenye seva ya stratum ya bwawa, ikiwa na `YOUR_ADDRESS.WORKER_NAME` kama jina la mtumiaji.
5. Ufuatiliaji: shares zilizokubaliwa, hashrate, halijoto na salio ambalo halijalipwa.

## Utangulizi

Zcash (ZEC) ni sarafu ya kidijitali inayolenga faragha na inayotumia algoriti ya uthibitisho wa kazi ya Equihash kwa uchimbaji. Uchimbaji wa Zcash unahusisha kutumia nguvu za kompyuta kutatua matatizo changamano ya hisabati, kuthibitisha miamala na kulinda mtandao ili kupata zawadi za ZEC. Kwa sababu ugumu wa mtandao ni mkubwa, uchimbaji wa pekee haupendekezwi kwa watumiaji wengi. Kujiunga na bwawa la uchimbaji ndiyo njia bora ya kupata zawadi za mara kwa mara kwa kuunganisha nguvu zako za hash na za wengine.

Mwongozo huu unaangazia uchimbaji wa Zcash kwa kutumia vifaa binafsi. ASIC zina ufanisi mkubwa zaidi kuliko GPU. Kagua faida kwa kutumia kifaa kama [WhatToMine](https://whattomine.com/) au kikokotoo cha [minezec.org](https://minezec.org/calculator/), kwa sababu gharama za umeme, bei za vifaa na bei ya ZEC vyote hubadilisha matokeo. Uchimbaji huenda usiwe na faida kwa kila mtu; chunguza kanuni za eneo lako na viwango vya nishati.

### Muda wa block na zawadi

NU7 iliwasha ZIP 218, ambayo hupunguza muda lengwa wa block kutoka sekunde 75 hadi sekunde 25 (block 3,456 kwa siku) na kuweka ruzuku ya block kuwa 0.52083333 ZEC. Kati ya kila ruzuku, 80% huenda kwa mchimbaji (~0.4167 ZEC), 12% kwa mfuko unaodhibitiwa na wamiliki wa sarafu, na 8% kwa Zcash Community Grants. Utoaji wa kila siku hubaki takribani sawa na ulivyokuwa kabla ya NU7 kwa sababu block huwasili mara tatu zaidi. Kipindi cha kupunguzwa kwa nusu ni block 5,040,000. Angalia [Zcash Sera ya Fedha](/start-here/zcash-monetary-policy) kwa ratiba kamili.

Kwa mchimbaji, hii inamaanisha block na shares za bwawa huwasili mara nyingi zaidi, huku kila moja ikiwa na zawadi ndogo. Sehemu unayotarajia kupata ya zawadi ya kila siku bado hutegemea hashrate yako ikilinganishwa na mtandao mzima.

## Mahitaji

### Vifaa

**Uchimbaji kwa ASIC (unapendekezwa):**

- ASIC zinazooana na Equihash kama vile Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) au vifaa vya awali vya mfululizo wa Z15.
- ASIC za sasa za Equihash zenye ukubwa kamili kwa kawaida huhitaji saketi maalumu ya 200–240 V (sawa na soketi ya kikaushio cha nguo). Panga kwa ajili ya mzigo endelevu na usakinishaji sahihi wa umeme.
- Mashine hizi zina sauti kubwa (~75 dB) na hutoa joto jingi. Zinafaa kwa maeneo maalumu kama gereji, karakana au nje. Joto linaweza kutumika tena kupasha nafasi joto katika miezi ya baridi.
- Nunua kutoka kwa wauzaji wanaoaminika. Vifaa vidogo vya nyumbani vyenye matumizi madogo ya nishati vinaendelea kutengenezwa; hakiki vipimo kabla ya kununua.

**Uchimbaji kwa GPU (kwa kujifurahisha / majaribio pekee):**

- GPU za NVIDIA au AMD zenye angalau GB 4 za VRAM (kwa mfano, RTX 3060 au zinazofanana).
- Ufanisi wake ni mdogo sana kuliko wa ASIC. Mifumo ya GPU nyingi inaweza kufikia hashrate ya wastani lakini haina ushindani wa kupata faida.
- Inahitaji ubao mama unaofaa, PSU ya kutosha na ubaridi mzuri.

**Kwa jumla:** Intaneti thabiti na kompyuta kwa ajili ya usanidi/ufuatiliaji. ASIC hutawala mtandao.

### Programu

- **Mfumo wa Uendeshaji:** Windows 10/11 au Linux (Ubuntu inapendekezwa kwa uthabiti).
- **Programu ya Uchimbaji:**
  - Kwa ASIC: Tumia programu dhibiti/dashibodi iliyojengwa ndani na mtengenezaji (kwa mfano, kiolesura cha wavuti cha Bitmain).
  - Kwa GPU: lolMiner (inayotumia AMD/NVIDIA), GMiner au miniZ (inayolenga NVIDIA). Pakua kutoka kwenye hazina rasmi za GitHub (kwa mfano, github.com/Lolliedieb/lolMiner-releases).
- **Pochi:** Pochi ya Zcash ya kupokea malipo. Zinazopendekezwa:
  - Ya faragha / ya pamoja: ZODL Wallet, Zingo (simu/kompyuta), Zkool (simu/kompyuta).
  - Pendelea anwani ya pamoja (`u1…`) kwa malipo ya faragha pale bwawa linapoiunga mkono.
  - Anwani za uwazi (`t1…`) ni rahisi zaidi lakini zina faragha ndogo — hamishia fedha kwenye anwani ya faragha mara moja.
  - Pakua kutoka [wallets](/using-zcash/wallets). Hifadhi maneno yako ya kurejesha pochi mahali salama.

### Mengineyo

- **Umeme:** Kokotoa gharama kwa makini. Z15 Pro hutumia ~2.8 kW bila kukoma.
- **Antivirus:** Izime wakati wa usanidi kwa kuwa huenda ikatambua programu za uchimbaji kuwa vitisho.
- **Maelezo ya faragha:** Sarafu zilizochimbwa hivi karibuni hazina historia ya ununuzi kwenye mnyororo. Ishara zilizo nje ya mnyororo (rekodi za ununuzi wa vifaa, bili za umeme, anwani ya IP inayounganishwa na bwawa) bado zinaweza kuwepo. Pendelea mabwawa yasiyohitaji akaunti na malipo ya faragha inapowezekana.

## Mwongozo wa Hatua kwa Hatua wa Kujiunga na Bwawa la Uchimbaji

### Hatua ya 1: Sanidi Pochi Yako ya Zcash

1. Pakua na usakinishe pochi kutoka kwenye tovuti rasmi ya Zcash [wallets](/using-zcash/wallets).
2. Fungua pochi mpya na uhifadhi maneno yako ya kurejesha pochi mahali salama.
3. Tengeneza anwani ya kupokea. Pendelea anwani ya pamoja (`u1…`) kwa malipo ya faragha ikiwa bwawa linaiunga mkono. Iandike.
4. Ikiwa unatumia anwani ya uwazi (`t1…`), itumie kwa uchimbaji pekee na uhamishe fedha kwenye anwani ya faragha mara moja.

### Hatua ya 2: Andaa Vifaa Vyako

**Kwa ASIC:**

1. Unganisha ASIC kwenye saketi ya umeme ya 200–240 V inayofaa na Ethernet.
2. Tafuta anwani yake ya IP kwa kutumia kichanganuzi cha mtandao au kifaa cha mtengenezaji.
3. Fungua dashibodi ya wavuti (vitambulisho chaguomsingi mara nyingi ni root/root — vibadilishe).

**Kwa GPU (kwa kujifurahisha pekee):**

1. Sakinisha GPU kwenye PC yako na usasishe viendeshi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ongeza kasi ya saa ikiwa una uzoefu (tumia MSI Afterburner kwa uthabiti; lenga +100-200 core clock, -500 memory ili kuongeza ufanisi).

> **Onyo:** Hakikisha kuna uingizaji hewa unaofaa. Uchimbaji huzalisha joto kubwa. Anza na kiwango kidogo kwa majaribio.

### Hatua ya 3: Chagua na Ujiunge na Bwawa la Uchimbaji

Mabwawa ya uchimbaji husambaza kazi na kugawana zawadi kulingana na hashrate uliyochangia. Chagua kwa kuzingatia ada (kwa kawaida 0–3%), njia ya malipo, kiwango cha chini cha malipo, usaidizi wa anwani za faragha/za pamoja, eneo la seva (muda mfupi wa kusubiri), kutegemewa, na kama akaunti au KYC inahitajika.

**Mabwawa yanayotumiwa na jumuiya.** Ada, viwango vya chini vya malipo na kanuni hubadilika — zithibitishe kwenye tovuti ya kila bwawa:

- **2Miners** (zec.2miners.com): ada ya ~1%, PPLNS (chaguo la solo linapatikana), usajili hauhitajiki.
- **F2Pool** (zec.f2pool.com): mtindo wa PPS+, usaidizi wa sarafu nyingi.
- **ViaBTC** (zec.viabtc.com): chaguo za PPS+/PPLNS, seva za kimataifa.
- **AntPool** (zec.antpool.com): inahusishwa na Bitmain, inafaa kwa ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Bwawa la kitaalamu la uchimbaji wa Zcash la Foundry Digital. Hutumia malipo ya PPLNS, hutoa ufuatiliaji wa zawadi ulio wazi na usaidizi wa kiwango cha biashara. Linafaa zaidi kwa taasisi na wachimbaji wakubwa wa ASIC; uthibitishaji wa akaunti unahitajika.
- **Luxor**: Bwawa lililoanzishwa lenye chaguo za FPPS.
- **Sovright** (mining.sovright.com): Bwawa la Zcash lililojengwa kwa kutumia Stratum V2, linaloendeshwa kama testnet ya umma. Bado halitoi malipo halisi ya ZEC, kwa hivyo lichukulie kama njia ya kujaribu usanidi wako badala ya chanzo cha mapato. Angalia sehemu maalumu hapa chini kwa maelezo.
- Mengineyo: Kryptex Pool, Sluicey na chaguo ndogo zaidi zisizohitaji akaunti.

Kwa saraka inayolenga faragha na kuorodhesha kwanza mabwawa yasiyohitaji akaunti / yasiyohitaji KYC (ikiwemo chaguo zenye coinbase ya faragha au malipo ya `u1`), angalia [minezec.org/pools](https://minezec.org/pools/). Pendelea mabwawa madogo inapowezekana ili kusaidia ugatuzi. Thibitisha kila mara anwani za sasa za stratum, ada na kanuni za malipo kwenye tovuti ya bwawa lenyewe.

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

Badilisha `YOUR_WALLET_ADDRESS` kwa anwani yako ya ZEC na uweke jina la kifaa cha kazi. Tumia seva za maeneo husika zinapopatikana (kwa mfano, `eu.zec.2miners.com:1010`).

**Kwa programu nyingine (kwa mfano, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Jaribu:** Endesha kwa dakika 10–15; kagua dashibodi kwa shares zilizokubaliwa na hashrate.

### Hatua ya 5: Anza Uchimbaji na Ufuatilie

1. Anzisha programu ya uchimbaji: itaunganishwa na bwawa na kuanza kuwasilisha shares.
2. Fuatilia kupitia:
   - Dashibodi ya bwawa (tafuta kwa kutumia anwani ya pochi kwa mabwawa yasiyohitaji akaunti): hashrate, salio ambalo halijalipwa na takwimu.
   - Dashibodi ya programu au ya ASIC: hitilafu, halijoto (iweke ndani ya viwango vya mtengenezaji).
   - Vifaa: Tumia HiveOS au OS ya SimpleMining kwa usimamizi wa mbali wa mfumo wa uchimbaji.
3. Malipo: Mabwawa mengi hulipa kiotomatiki unapofikia kiwango cha chini (kwa mfano, 0.05 ZEC). Kagua kanuni za bwawa.

### Ufuatiliaji wa Foundry Zcash Pool

Kwa watumiaji wa Foundry Zcash Pool:

- Fuatilia utendaji wa mchimbaji kupitia dashibodi ya bwawa la Foundry.
- Kagua:
  - Vifaa vya kazi vinavyotumika
  - Hashrate iliyoripotiwa
  - Shares zilizokubaliwa
  - Zawadi zinazokadiriwa
  - Hali ya malipo

Kwa kuwa Foundry hutumia mfumo wa zawadi wa PPLNS, zawadi za uchimbaji hutegemea shares zilizochangiwa katika kipindi cha zawadi cha bwawa badala ya hashrate ya papo hapo pekee.

Mbinu zinazopendekezwa za ufuatiliaji:

- Linganisha hashrate ya dashibodi ya ASIC na hashrate iliyoripotiwa na Foundry.
- Chunguza shares zilizokataliwa, shares zilizopitwa na wakati au kukosekana kwa uthabiti wa muunganisho.
- Dumisha muunganisho thabiti wa mtandao kwa kuwa kukatika hupunguza shares zilizowasilishwa na zawadi zinazoweza kupatikana.

## Njia Nyingine za Kupata Hashrate

- **Uchimbaji unaopangishwa:** Unamiliki mashine; kituo hushughulikia umeme, ubaridi na mara nyingi matengenezo. Bado unachagua bwawa na anwani ya malipo. Angalia [uchimbaji unaopangishwa wa minezec.org](https://minezec.org/hosting/).
- **Ukodishaji wa hashrate:** Kodisha hashrate ya Equihash kwenye soko na uielekeze kwenye bwawa. Hakuna vifaa vya kuweka nyumbani, lakini gharama zinaweza kuzidi mapato na bei hubadilika. Angalia [ukodishaji wa hashrate wa minezec.org](https://minezec.org/rental/).

## Sovright: Bwawa la Testnet na Mtandao wa Relay

Sovright (sovright.com) huendesha bwawa la uchimbaji la Stratum V2 na mtandao tofauti wa relay ya block. Hufanya kazi tofauti, kwa hivyo zimefafanuliwa kando hapa chini.

### Bwawa la Uchimbaji (mining.sovright.com)

Bwawa la Sovright huendeshwa kwenye testnet ya umma ya Zcash (NU6, Stratum V2), si mainnet. Testnet hailipi ZEC halisi. Litumie kujaribu usanidi wa mchimbaji wako, si kupata mapato.

- Akaunti haihitajiki ili kuanza. Elekeza mchimbaji wa CPU au ASIC wa Equihash kwenye bwawa na shares zako zitaonekana kwenye dashibodi ya moja kwa moja.
- Sovright pia huchapisha proksi ya Stratum V2 ya chanzo huria kwa wachimbaji wanaotaka kuchagua violezo vyao vya block badala ya kutumia kazi za bwawa pekee:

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

  ukitumia jina la kifaa cha kazi kama `yourname.rig1`.

- Ukurasa wa uwazi wa Sovright unasema sera ya “kujumuisha yote” kwa miamala ya faragha, tofauti na baadhi ya mabwawa yanayoichuja. Kila block hupata uthibitisho uliotiwa saini ili sera iweze kukaguliwa kwa kujitegemea.
- Fungua akaunti kwenye mining.sovright.com (Google au ingia kwa barua pepe) ili kufuatilia vifaa vyako vya kazi badala ya data ya mfano ya dashibodi.

### Mtandao wa Relay (relay.sovright.com)

Sovright pia huendesha mtandao wa umma wa relay ya block kwenye mainnet ya Zcash. Bwawa linapopata block, kasi ya kuifikisha block hiyo kwa mtandao mzima huamua mara ngapi itakuwa orphan, yaani itashindwa katika mbio za usambazaji na zawadi yake kupotea. Relay husambaza block katika maeneo manne kwa kutumia usambazaji wa block fupi pamoja na urekebishaji wa hitilafu za usambazaji.

Dashibodi ya umma huonyesha athari hiyo moja kwa moja: maeneo yaliyounganishwa na relay hupokea block mpya kwa muda mfupi sana kuliko nusu ya muda unaotumiwa na usambazaji wa kawaida wa peer-to-peer, na dashibodi hufuatilia kiwango cha orphan cha mtandao kwa wakati halisi.

Huu ni miundombinu ya waendeshaji wa mabwawa, si wachimbaji binafsi. Hazina ya miundombinu ya uchimbaji ya chanzo huria ya Sovright huandika kuhusu lango la relay la submitblock la kusambaza block zilizopatikana kwenye mtandao kwa kasi zaidi kuliko P2P ya kawaida. Ili kuunganisha, wasiliana moja kwa moja na Sovright (support@sovright.com) ili kupata anwani za relay peer na ufunguo wa uthibitishaji.

## Uchimbaji kwa kutumia node yako mwenyewe ya Zebra

Yote yaliyoelezwa hapo juu yanaelekeza mchimbaji wako kwenye bwawa la mtu mwingine. Njia nyingine ni kuendesha node mwenyewe na kuifanya programu yako ya uchimbaji iombe kazi kutoka kwake. Kwa kuwa zcashd ilisimama tarehe 18 Julai 2026, hiyo inamaanisha [Zebra](/zcash-tech/zebra-full-node), node inayozungumziwa katika sehemu hii.

Jukumu la Zebra ni dogo na mahususi: huunda violezo vya block na kupokea block zilizotatuliwa kupitia kiolesura chake cha RPC. Uhesabuji wa hash hufanywa na programu ya uchimbaji, na kugawana zawadi kati ya wachimbaji kadhaa ni jukumu la programu ya bwawa. Iwapo uchimbaji wa kujitegemea utapata block hutegemea sehemu yako ya kiwango cha hash cha mtandao; sehemu hii haijaribu kukadiria hilo. Ndiyo maana utangulizi wa ukurasa huu haupendekezi uchimbaji wa kujitegemea kwa watumiaji wengi.

Hatua hizi zinafuata kurasa mbili za Zebra Book, [Uchimbaji Zcash kwa kutumia Zebra](https://zebra.zfnd.org/user/mining.html) na [Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html), kama zilivyokuwa tarehe 8 Oktoba 2026. Majina ya funguo na mipangilio chaguomsingi hubadilika kati ya matoleo, kwa hiyo angalia Book kabla ya kutegemea mojawapo.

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

Funguo mbili za hiari huwekwa katika sehemu ileile ya `[mining]`:

| Ufunguo | Kazi yake | Kikomo |
|---|---|---|
| `extra_coinbase_data` | Huongeza lebo ya umma, kama vile jina la bwawa, kwenye ingizo la coinbase la kila block unayochimba, baada ya alama yake yenyewe ya Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Ikizidi, “Zebra hukataa kuanza” |
| `miner_memo` | Huambatisha ujumbe wa faragha kwenye matokeo ya zawadi. Tofauti na `extra_coinbase_data`, huu si wa umma: ni mtu mwenye ufunguo wa kutazama wa anwani inayopokea pekee anayeweza kuusoma ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Hufanya kazi tu zawadi inapoenda kwa mpokeaji wa faragha. Kwa anwani ya uwazi, “haina athari bila kuonyesha ujumbe” |

### Fungua porti ya RPC

Programu ya uchimbaji huwasiliana na Zebra kupitia JSON-RPC, ambayo hubaki imezimwa hadi uipe anwani ya kusikilizia ([Book: Sehemu ya RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ndiyo porti ya kawaida ya RPC kwenye Mainnet. `127.0.0.1` huifanya porti ipatikane kutoka kwenye mashine hiyo hiyo pekee.

Tangu Zebra 2.0.0, cookie hulinda porti ya RPC, kwa kutumia mbinu inayofanana na ile iliyotumiwa na zcashd. Zebra huandika cookie endpoint ya RPC inapoanza na kuifuta wakati wa kuzima. Kwa chaguomsingi, faili hiyo huwa kwenye saraka ya akiba ya Zebra, kwa mfano `/home/user/.cache/zebra/.cookie` kwenye Linux, na huwa na mstari mmoja:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` huhamisha faili hiyo. `rpc.enable_cookie_auth = false` huzima ukaguzi huo, na hivyo kuzima njia pekee ya uthibitishaji iliyopo kwa porti ya RPC: chochote kinachoweza kufikia porti hiyo basi kinaweza kuitumia.

### Anzisha Zebra na uiruhusu isawazishe

```bash
zebrad
```

Zebra husoma usanidi kutoka eneo chaguomsingi. Tumia `-c /path/to/zebrad.toml` kuchagua faili nyingine. Subiri usawazishaji ukamilike. Kumbukumbu ya mfumo huonyesha `sync_percent=100.000%` utakapokamilika ([Book: Kuendesha zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) inaeleza kuhusu vifaa na nafasi ya diski.

### Ijaribu kwa getblocktemplate

`getblocktemplate` ndiyo ombi ambalo programu ya uchimbaji hutuma ili kupata kazi, kwa hiyo pia ndiyo jaribio la haraka zaidi ([Book: Kujaribu usanidi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Weka yaliyomo kwenye faili yako ya cookie badala ya `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Usanidi unaofanya kazi hurejesha kitu cha `result` chenye sehemu zinazohitajika na mchimbaji, zikiwemo `previousblockhash`, `coinbasetxn`, `target` na `height`. Ukiweka `extra_coinbase_data`, Book inaeleza jinsi ya kupata lebo yako ndani ya `coinbasetxn.data`.

### Elekeza programu yako ya uchimbaji kwake

Ipe programu yako ya uchimbaji au bwawa endpoint ya RPC, `127.0.0.1:8232`, pamoja na jina la mtumiaji na nenosiri kutoka kwenye cookie. Book inasema Zebra “inaunga mkono mbinu za RPC zinazohitajika ili kuendesha programu nyingi za mabwawa ya uchimbaji” ([Book: Kuendesha bwawa la uchimbaji](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Mambo mawili ya kukumbuka kutoka Book kabla ya kuchagua programu:

- **s-nomp ni ya majaribio pekee.** Book inaita usanidi wake wa s-nomp “wa majaribio” na inasema s-nomp “haioani na NU5, kwa hiyo baadhi ya kazi za uchimbaji zimezimwa”. Mwongozo wake wa [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) unaongeza kuwa s-nomp “haijasasishwa rasmi kwa ajili ya NU5 au maboresho ya mtandao ya baadaye” na kuwaelekeza wachimbaji wa uzalishaji kwenye programu za mabwawa zinazounga mkono maboresho ya sasa.
- **Zebra huja na mkusanyiko wa programu ulio tayari kutumika.** Hifadhi ya Zebra ina usanidi wa Compose wa Docker katika [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) unaoanzisha Zebra pamoja na bwawa la uchimbaji na, ukiomba, mchimbaji wa CPU. Bwawa lililomo ni s-nomp na huanza kwenye Testnet isipokuwa ulibadilishe, kwa hiyo lichukulie kama njia ya kujifunza jinsi vipengele vinavyounganishwa.

### Njia ya Docker

Njia fupi zaidi katika Book ni kutumia image ya `zfnd/zebra` Docker, huku anwani na porti ya RPC vikipitishwa kama vigezo vya mazingira ([Book: Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html)). Amri iliyo hapa chini ni ile ya Book ikiwa na badiliko moja: inachapisha porti ya RPC kwenye anwani ya loopback ya mashine pekee, ili mashine nyingine zisiweze kuifikia.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Hii huanzisha node ya Mainnet, huchapisha porti ya P2P (8233) kwenye mashine ya Docker, na kufanya porti ya RPC (8232) ipatikane kutoka kwenye mashine hiyo pekee. Chapisha cookie kwa kutumia:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Iache `0.0.0.0` katika `ZEBRA_RPC__LISTEN_ADDR`.** Hiyo ndiyo anwani ambayo Zebra husikilizia ndani ya kontena. Docker huelekeza porti iliyochapishwa kwenye kiolesura cha mtandao cha kontena chenyewe, kwa hiyo Zebra inayosikilizia kwenye `127.0.0.1` ndani ya kontena haitapokea muunganisho, hata kutoka kwenye mashine mwenyeji. `127.0.0.1:` iliyo mbele ya `-p` ndiyo inayozuia porti hiyo kufikiwa kupitia mtandao.
- **Amri ya Book** huchapisha porti ya RPC kwa kutumia `-p 8232:8232`, ambayo huifungua kwenye violesura vyote vya mtandao vya mashine mwenyeji.
- **Ili kufanya mazoezi kwenye Testnet**, ongeza `-e ZEBRA_NETWORK__NETWORK="Testnet"`, weka `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, chapisha `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, kisha toa anwani ya Testnet. Anwani ya Mainnet huzuia Zebra kuanza kwenye Testnet, na kinyume chake pia.

Kulipa wachimbaji na kushughulikia pochi havijajumuishwa katika sehemu hii. Kuhusu matumizi ya pochi, angalia [Zallet](/zcash-tech/zallet).

## Vidokezo na Mbinu Bora

- **Faida:** Tumia vikokotoo (WhatToMine, [kikokotoo cha minezec.org](https://minezec.org/calculator/)). Namba hubadilika kulingana na bei ya ZEC, kiwango cha hash cha mtandao na gharama za umeme. Z15 Pro ndicho kifaa cha sasa cha marejeo kwa makadirio.
- **Faragha:** Pendelea anwani za unified (`u1…`) na mabwawa yasiyohitaji akaunti. Hamisha malipo ya anwani za uwazi kwenda kwenye anwani za faragha mara moja. Epuka kutumia anwani ileile tena.
- **Usalama:** Tumia manenosiri imara; washa 2FA kwenye mabwawa na pochi. Usishiriki kamwe funguo za faragha. Badilisha vitambulisho chaguomsingi vya ASIC.
- **Utatuzi wa matatizo:** Ikiwa hakuna hisa, kagua ngome ya mtandao, antivirus au usanidi usio sahihi. Jiunge na mijadala kama [forum.zcashcommunity.com](https://forum.zcashcommunity.com) au Reddit r/zec.
- **Ufuatiliaji:** Linganisha kiwango cha hash kwenye dashibodi ya ASIC na kile kinachoripotiwa na bwawa. Chunguza hisa zilizokataliwa au zilizopitwa na wakati. Dumisha muunganisho thabiti.
- **Mazingira:** Uchimbaji hutumia nishati; ikiwezekana, tumia vyanzo vinavyoweza kurejeshwa. Katika maeneo ya baridi, kutumia tena joto kunaweza kupunguza baadhi ya gharama.
- **Masasisho:** Zcash inaendelea kubadilika. Angalia vyanzo rasmi kuhusu mabadiliko ya mtandao.

## Kurasa Zinazohusiana

- [Zcash Mabwawa ya Uchimbaji](/using-zcash/zcash-mining-pools) — orodha na ulinganisho wa mabwawa
- [Zcash Sera ya Fedha](/start-here/zcash-monetary-policy) — zawadi za block na utoaji wa sarafu
- [Pochi](/using-zcash/wallets) — chagua pochi ya kupokea malipo
- [Zebra Full Node](/zcash-tech/zebra-full-node) — endesha node yako mwenyewe
- [minezec.org](https://minezec.org/) — mwongozo wa vitendo wa uchimbaji unaolenga faragha (nyumbani, wa kukodi, wa kupanga, na mabwawa yasiyohitaji akaunti)
