<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Mwongozo wa Uchimbaji wa Zcash: Kujiunga na Bwawa la Uchimbaji kwa Kutumia Vifaa Binafsi

Elekeza ASIC yako ya Equihash (au GPU ya kujifunzia) kwenye bwawa (pool), shiriki kazi na wachimbaji (miners) wengine, na upokee malipo ya ZEC mara kwa mara badala ya kusubiri miaka mingi kupata block ukiwa unachimba peke yako.

> **Soma zaidi**  
> Kwa mwongozo wa ziada unaozingatia faragha (privacy) kuhusu uchimbaji (mining) wa nyumbani (ikiwa ni pamoja na umeme wa 240 V na matumizi tena ya joto), mabwawa yasiyohitaji akaunti / KYC, malipo ya faragha (shielded), uchimbaji unaohifadhiwa na mtoa huduma, na ukodishaji wa uwezo wa kukokotoa heshi (hashrate), tazama [minezec.org](https://minezec.org/). Hii ni rasilimali huru ya jamii.

## Kwa Ufupi

* Zcash hutumia thibitisho la kazi (proof of work) la [Equihash](/zcash-tech/equihash). ASIC zinatawala mtandao, kwa hiyo GPU hutumiwa hasa kwa kujifunzia na kufanya majaribio.
* Uchimbaji wa peke yako hupata block mara chache sana kwa vifaa vidogo. Bwawa huunganisha uwezo wa kukokotoa heshi na kukulipa sehemu ya kila block linayopata.
* Unahitaji vitu 3: anwani (address) ya pochi (wallet) ya Zcash kwa ajili ya malipo, vifaa vya uchimbaji, na programu ya uchimbaji (au dashibodi (dashboard) iliyojengwa ndani ya ASIC).
* Pendelea anwani zilizounganishwa (`u1…`) kwa malipo ya faragha pale bwawa linapozikubali. Hamisha malipo ya uwazi (transparent) kwenye faragha mara moja.
* Mabwawa hutofautiana kwa ada (fee) (kwa kawaida 0–3%), njia ya malipo (PPLNS, PPS+, TIDES, n.k.), kiwango cha chini cha malipo, uwezo wa kutumia faragha, na eneo la seva.
* Kwanza kagua faida: Bei ya umeme, gharama ya vifaa, na bei ya ZEC huamua kama uchimbaji una faida yoyote.
* Njia ya kiwango cha juu: Endesha node yako mwenyewe ya Zebra au [Zakura](/zcash-tech/zakura-node) na uchimbe kwa kutumia RPC yake ya `getblocktemplate`.

## Maelezo ya Msingi

Uchimbaji ndio njia ambayo block mpya za Zcash hutengenezwa. Wachimbaji hushindana kutatua fumbo la Equihash; suluhisho la kwanza halali huongeza block inayofuata na kupata zawadi ya block. Kadiri unavyochangia uwezo zaidi wa kukokotoa heshi, ndivyo unavyoshinda mara nyingi zaidi, lakini dhidi ya mtandao wa sasa kifaa kimoja cha nyumbani karibu hakiwezi kushinda chenyewe.

Bwawa la uchimbaji hutatua tatizo hilo. Bwawa humpa kila mchimbaji vipande vidogo vya kazi vinavyoitwa hisa (shares). Kila hisa inayokubaliwa inathibitisha kuwa umechangia uwezo wa kukokotoa heshi. Mtu yeyote katika bwawa anapopata block, zawadi hugawanywa kulingana na hisa, na hulipwa kiotomatiki salio lako linapozidi kiwango cha chini cha bwawa.

Mpangilio huu una sehemu 5, zilizoelezwa hatua kwa hatua hapa chini:

1. Anwani ya pochi ya kupokea malipo.
2. Vifaa: Hasa ASIC ya Equihash (GPU kwa kujifunzia/kufanya majaribio pekee).
3. Bwawa (kuna chaguo zinazohitaji akaunti na zisizohitaji akaunti).
4. Programu ya uchimbaji iliyoelekezwa kwenye seva ya stratum ya bwawa, ikiwa na `YOUR_ADDRESS.WORKER_NAME` kama jina la mtumiaji.
5. Ufuatiliaji: Hisa zilizokubaliwa, uwezo wa kukokotoa heshi, halijoto, na salio ambalo halijalipwa.

## Utangulizi

Zcash (ZEC) ni sarafu ya kidijitali inayozingatia faragha na inayotumia algoriti ya thibitisho la kazi ya Equihash kwa uchimbaji. Uchimbaji wa Zcash unahusisha kutumia uwezo wa kompyuta kutatua matatizo changamano ya hisabati, kuthibitisha miamala (transactions), na kulinda mtandao ili kupata zawadi za ZEC. Kwa sababu ya ugumu mkubwa wa mtandao, uchimbaji wa peke yako haupendekezwi kwa watumiaji wengi. Kujiunga na bwawa la uchimbaji ndiyo njia bora ya kupata zawadi za mara kwa mara kwa kuunganisha uwezo wako wa kukokotoa heshi na wa wengine.

Mwongozo huu unazingatia uchimbaji wa Zcash kwa kutumia vifaa binafsi. ASIC zina ufanisi mkubwa zaidi kuliko GPU. Kagua faida kwa kutumia kifaa (tool) kama [WhatToMine](https://whattomine.com/) au [kikokotoo cha minezec.org](https://minezec.org/calculator/), kwa sababu gharama za umeme, bei za vifaa, na bei ya ZEC vyote hubadilisha matokeo. Uchimbaji huenda usiwe na faida kwa kila mtu; chunguza kanuni na viwango vya bei ya nishati katika eneo lako.

### Muda wa block na zawadi

NU7 iliwezesha ZIP 218, ambayo inapunguza muda lengwa wa block kutoka sekunde 75 hadi sekunde 25 (block 3,456 kwa siku) na kuweka ruzuku ya block kuwa ZEC 0.52083333. Kati ya kila ruzuku, 80% huenda kwa mchimbaji (~ZEC 0.4167), 12% huenda kwenye mfuko unaodhibitiwa na wamiliki wa sarafu, na 8% huenda kwa Zcash Community Grants. Utoaji wa kila siku unabaki takriban sawa na kabla ya NU7 kwa sababu block zinapatikana mara 3 zaidi. Kipindi cha kupunguzwa kwa nusu (halving) ni block 5,040,000. Tazama [Sera ya Fedha ya Zcash](/start-here/zcash-monetary-policy) kwa ratiba kamili.

Kwa mchimbaji, hii inamaanisha kuwa block na hisa za bwawa zinapatikana mara nyingi zaidi, kila moja ikiwa na zawadi ndogo zaidi. Sehemu yako inayotarajiwa ya zawadi ya kila siku bado inategemea uwezo wako wa kukokotoa heshi ukilinganishwa na mtandao mzima.

## Mahitaji

### Vifaa

**Uchimbaji kwa ASIC (unapendekezwa):**

- ASIC zinazooana na Equihash kama Antminer ya Bitmain Z15 Pro (~840 kSol/s, ~2,780 W) au vifaa vya awali vya mfululizo wa Z15.
- ASIC za sasa za Equihash zenye ukubwa kamili kwa kawaida zinahitaji saketi maalumu ya 200–240 V (sawa na soketi ya mashine ya kukaushia nguo). Panga kwa matumizi endelevu ya umeme na usakinishaji sahihi wa umeme.
- Mashine hizi zina kelele kubwa (~75 dB) na hutoa joto jingi. Zinafaa kwa maeneo maalumu kama karakana, warsha, au nje. Joto linaweza kutumiwa tena kupasha nafasi joto katika miezi ya baridi.
- Nunua kutoka kwa wauzaji wanaoaminika. Vifaa vipya vidogo vya nyumbani vinavyotumia umeme kidogo vinaendelezwa; hakiki vipimo kabla ya kununua.

**Uchimbaji kwa GPU (kwa kujifunzia / kufanya majaribio pekee):**

- GPU za NVIDIA au AMD zenye angalau GB 4 za VRAM (kwa mfano, RTX 3060 au inayofanana nayo).
- Zina ufanisi mdogo zaidi kuliko ASIC. Mitambo yenye GPU nyingi inaweza kufikia uwezo wa wastani wa kukokotoa heshi lakini haiwezi kushindana kwa upande wa faida.
- Inahitaji ubao mama unaofaa, PSU yenye uwezo wa kutosha, na mfumo mzuri wa kupoza.

**Kwa ujumla:** Intaneti thabiti na kompyuta kwa ajili ya usanidi/ufuatiliaji. ASIC zinatawala mtandao.

### Programu

- **Mfumo wa Uendeshaji:** Windows 10/11 au Linux (Ubuntu inapendekezwa kwa uthabiti).
- **Programu ya Uchimbaji:**
  - Kwa ASIC: Tumia programu dhibiti/dashibodi iliyojengwa ndani na mtengenezaji (kwa mfano, kiolesura cha wavuti cha Bitmain).
  - Kwa GPU: LolMiner (inakubali AMD/NVIDIA), GMiner, au miniZ (inayozingatia NVIDIA). Pakua kutoka kwenye hazina rasmi za GitHub (kwa mfano, github.com/Lolliedieb/lolMiner-releases).
- **Pochi:** Pochi ya Zcash ya kupokea malipo. Zinazopendekezwa:
  - Ya faragha / iliyounganishwa: ZODL Wallet, Zingo (simu/kompyuta), Zkool (simu/kompyuta).
  - Pendelea anwani iliyounganishwa (`u1…`) kwa malipo ya faragha pale bwawa linapoikubali.
  - Anwani za uwazi (`t1…`) ni rahisi zaidi lakini zina faragha ndogo — hamisha fedha kwenye faragha mara moja.
  - Pakua kutoka [pochi](/using-zcash/wallets). Hifadhi nakala ya maneno yako ya kurejesha pochi (seed phrase) kwa usalama.

### Mengine

- **Umeme:** Kokotoa gharama kwa makini. Kifaa cha Z15 Pro hutumia takriban kW 2.8 mfululizo.
- **Programu ya kuzuia virusi:** Izime wakati wa usanidi kwa sababu inaweza kutambua programu za uchimbaji kama vitisho.
- **Maelezo ya faragha:** Sarafu zilizochimbwa hivi karibuni hazina historia ya ununuzi on-chain. Viashiria vya nje ya blockchain (off-chain), kama rekodi za ununuzi wa vifaa, bili za umeme, na anwani ya IP inayotumiwa kuwasiliana na bwawa, bado vinaweza kuwepo. Pendelea mabwawa yasiyohitaji akaunti na malipo ya faragha inapowezekana.

## Mwongozo wa Hatua kwa Hatua wa Kujiunga na Bwawa la Uchimbaji

### Hatua ya 1: Sanidi Pochi Yako ya Zcash

1. Pakua na usakinishe pochi kutoka kwenye tovuti rasmi ya Zcash [pochi](/using-zcash/wallets).
2. Unda pochi mpya na uhifadhi nakala ya maneno yako ya kurejesha pochi kwa usalama.
3. Tengeneza anwani ya kupokea. Pendelea anwani iliyounganishwa (`u1…`) kwa malipo ya faragha ikiwa bwawa linaiunga mkono. Iandike.
4. Ikiwa unatumia anwani ya uwazi (`t1…`), itumie kwa uchimbaji pekee na uhamishe fedha kwenye faragha mara moja.

### Hatua ya 2: Tayarisha Vifaa Vyako

**Kwa ASIC:**

1. Unganisha ASIC kwenye saketi ya umeme inayofaa ya 200–240 V na kwenye Ethernet.
2. Pata anwani yake ya IP kwa kutumia kichanganuzi cha mtandao au kifaa cha mtengenezaji.
3. Fungua dashibodi ya wavuti (taarifa chaguomsingi za kuingia mara nyingi ni root/root — zibadilishe).

**Kwa GPU (kwa kujifunzia pekee):**

1. Sakinisha GPU kwenye kompyuta yako na usasishe viendeshi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ongeza kasi zaidi ya kiwango cha kawaida ikiwa una uzoefu (tumia MSI Afterburner kwa uthabiti; lenga +100-200 kwa kasi ya kiini, -500 kwa kumbukumbu ili kuongeza ufanisi).

> **Onyo:** Hakikisha kuna uingizaji hewa unaofaa. Uchimbaji hutoa joto jingi. Anza kwa kiwango kidogo ili kufanya majaribio.

### Hatua ya 3: Chagua na Ujiunge na Bwawa la Uchimbaji

Mabwawa ya uchimbaji hugawa kazi na kushiriki zawadi kulingana na uwezo wako wa kukokotoa heshi uliochangia. Chagua kulingana na ada (kwa kawaida 0–3%), njia ya malipo, kiwango cha chini cha malipo, uwezo wa kutumia faragha/anwani zilizounganishwa, eneo la seva (ucheleweshaji mdogo), uaminifu, na kama akaunti au KYC inahitajika.

**Mabwawa yanayotumiwa na jamii.** Ada, viwango vya chini vya malipo, na sheria hubadilika — zithibitishe kwenye tovuti ya kila bwawa:

- **2Miners** (zec.2miners.com): Ada ya takriban 1%, PPLNS (chaguo la kuchimba peke yako linapatikana), hakuna usajili unaohitajika.
- **F2Pool** (zec.f2pool.com): Mfumo wa PPS+, unakubali sarafu nyingi.
- **ViaBTC** (zec.viabtc.com): Chaguo za PPS+/PPLNS, seva duniani kote.
- **AntPool** (zec.antpool.com): Linahusishwa na Bitmain, linafaa kwa ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Bwawa la kitaalamu la uchimbaji wa Zcash linaloendeshwa na Foundry Digital. Linatumia malipo ya PPLNS, linatoa ufuatiliaji wa zawadi kwa uwazi na usaidizi wa kiwango cha biashara. Linafaa zaidi kwa taasisi na wachimbaji wa ASIC wa kiwango kikubwa; linahitaji uthibitishaji wa akaunti.
- **Luxor**: Bwawa lililojengeka lenye chaguo za FPPS.
- **Sovright** (mining.sovright.com): Bwawa la Zcash lililojengwa kwa Stratum V2, linaloendeshwa kama mtandao wa majaribio (testnet) wa umma. Bado hakuna malipo halisi ya ZEC, kwa hiyo litumie kama njia ya kujaribu usanidi wako badala ya chanzo cha mapato. Tazama sehemu maalumu hapa chini kwa maelezo.
- Mengine: Kryptex Pool, Sluicey, na chaguo ndogo zisizohitaji akaunti.

Kwa orodha inayozingatia faragha na kuonyesha kwanza mabwawa yasiyohitaji akaunti / KYC (ikiwa ni pamoja na chaguo zenye coinbase ya faragha au malipo ya `u1`), tazama [minezec.org/pools](https://minezec.org/pools/). Pendelea mabwawa madogo inapowezekana ili kuunga mkono ugatuzi (decentralization). Daima hakiki sehemu za kuunganisha za stratum, ada, na sheria za malipo za sasa kwenye tovuti ya bwawa husika.

1. Tembelea tovuti ya bwawa (au andika anwani ya stratum kwa mabwawa yasiyohitaji akaunti).
2. Unda akaunti ikiwa inahitajika, au tumia tu anwani yako ya pochi.
3. Ongeza anwani yako ya pochi ya Zcash kwa ajili ya malipo.
4. Andika seva ya stratum na port ya bwawa kwa eneo lako.

### Hatua ya 4: Sakinisha na Usanidi Programu ya Uchimbaji

**Kwa ASIC (mfano: Antminer ya Bitmain):**

1. Ingia kwenye dashibodi ya wavuti.
2. Nenda kwenye Miner Configuration.
3. Ongeza maelezo ya bwawa:
   - URL: `stratum+tcp://zec.2miners.com:1010` (au sehemu ya kuunganisha inayopendekezwa na bwawa)
   - Jina la mtumiaji: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Nenosiri: `x` (au kama ilivyoelekezwa na bwawa)
4. Hifadhi na uwashe upya kifaa cha uchimbaji.

**Kwa GPU (mfano: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Badilisha `YOUR_WALLET_ADDRESS` kwa anwani yako ya ZEC na uweke jina la kifaa cha uchimbaji (worker). Tumia seva za eneo lako zinapopatikana (kwa mfano, `eu.zec.2miners.com:1010`).

**Kwa programu nyingine (kwa mfano, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Jaribio:** Endesha kwa dakika 10–15; kagua kiolesura cha amri kuona hisa zilizokubaliwa na uwezo wa kukokotoa heshi.

### Hatua ya 5: Anza Kuchimba na Kufuatilia

1. Anzisha kifaa cha uchimbaji: Kitaunganishwa na bwawa na kuanza kuwasilisha hisa.
2. Fuatilia kupitia:
   - Dashibodi ya bwawa (tafuta kwa anwani ya pochi kwa mabwawa yasiyohitaji akaunti): Uwezo wa kukokotoa heshi, salio ambalo halijalipwa, na takwimu.
   - Kiolesura cha amri cha programu au dashibodi ya ASIC: Hitilafu, halijoto (iwe ndani ya viwango vya mtengenezaji).
   - Vifaa: Tumia HiveOS au SimpleMining OS kusimamia mtambo kwa mbali.
3. Malipo: Mabwawa mengi hulipa kiotomatiki unapofikia kiwango cha chini (kwa mfano, ZEC 0.05). Kagua sheria za bwawa.

### Kufuatilia Foundry Zcash Pool

Kwa watumiaji wa Foundry Zcash Pool:

- Fuatilia utendaji wa kifaa cha uchimbaji kupitia dashibodi ya bwawa la Foundry.
- Kagua:
  - Vifaa vya uchimbaji vinavyofanya kazi
  - Uwezo wa kukokotoa heshi ulioripotiwa
  - Hisa zilizokubaliwa
  - Zawadi zinazokadiriwa
  - Hali ya malipo

Kwa sababu Foundry inatumia mfumo wa zawadi wa PPLNS, zawadi za uchimbaji hutegemea hisa zilizochangiwa katika kipindi cha zawadi cha bwawa badala ya uwezo wa kukokotoa heshi wa wakati huo pekee.

Njia zinazopendekezwa za ufuatiliaji:

- Linganisha uwezo wa kukokotoa heshi kwenye dashibodi ya ASIC na uwezo ulioripotiwa na Foundry.
- Chunguza hisa zilizokataliwa, hisa zilizochelewa, au kutokuwa thabiti kwa muunganisho.
- Dumisha muunganisho thabiti wa mtandao kwa sababu muda ambao mfumo haufanyi kazi hupunguza hisa zinazowasilishwa na zawadi zinazoweza kupatikana.

## Njia Nyingine za Kupata Uwezo wa Kukokotoa Heshi

- **Uchimbaji unaohifadhiwa na mtoa huduma (hosted mining):** Unamiliki mashine; kituo kinashughulikia umeme, upoaji, na mara nyingi matengenezo. Bado unachagua bwawa na anwani ya malipo. Tazama [uchimbaji unaohifadhiwa na mtoa huduma kwenye minezec.org](https://minezec.org/hosting/).
- **Ukodishaji wa uwezo wa kukokotoa heshi (hashrate rental):** Kodisha uwezo wa kukokotoa heshi wa Equihash kwenye soko na uuelekeze kwenye bwawa. Hakuna vifaa vya kuhifadhi, lakini gharama zinaweza kuzidi mapato na bei hubadilika. Tazama [ukodishaji wa uwezo wa kukokotoa heshi kwenye minezec.org](https://minezec.org/rental/).

## Sovright: Bwawa la Mtandao wa Majaribio na Mtandao wa Kusambaza Block

Sovright (sovright.com) inaendesha bwawa la uchimbaji la Stratum V2 na mtandao tofauti wa kusambaza block (block relay). Kila kimoja kina kazi tofauti, kwa hiyo vinaelezwa kando hapa chini.

### Bwawa la Uchimbaji (mining.sovright.com)

Bwawa la Sovright linaendeshwa kwenye mtandao wa majaribio wa umma wa Zcash (NU6, Stratum V2), si mtandao mkuu (mainnet). Mtandao wa majaribio haulipi ZEC halisi. Utumie kujaribu usanidi wa kifaa chako cha uchimbaji, si kupata mapato.

- Hakuna akaunti inayohitajika ili kuanza. Elekeza kifaa chako cha uchimbaji cha CPU au ASIC cha Equihash kwenye bwawa na hisa zako zitaonekana kwenye dashibodi ya moja kwa moja.
- Sovright pia huchapisha proksi ya chanzo huria ya Stratum V2 kwa wachimbaji wanaotaka kuchagua violezo vyao wenyewe vya block badala ya kupokea tu kazi za bwawa:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Elekeza kifaa chako cha uchimbaji kwenye proksi badala ya moja kwa moja kwenye bwawa:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  Kwa kutumia jina la kifaa cha uchimbaji kama `yourname.rig1`.

- Ukurasa wa uwazi wa Sovright unaeleza sera ya “kujumuisha yote” kwa miamala ya faragha, tofauti na baadhi ya mabwawa yanayoiondoa kwa uchujaji. Kila block hupata uthibitisho uliotiwa sahihi ili sera hiyo iweze kukaguliwa kwa kujitegemea.
- Unda akaunti kwenye mining.sovright.com (kwa kuingia kupitia Google au barua pepe) ili kufuatilia vifaa vyako vya uchimbaji badala ya data ya mfano ya dashibodi.

### Mtandao wa Kusambaza Block (relay.sovright.com)

Sovright inaendesha pia mtandao tofauti wa umma wa kusambaza block kwenye mtandao mkuu wa Zcash. Bwawa linapopata block, kasi ambayo block hiyo hufikia sehemu nyingine za mtandao huamua ni mara ngapi inaachwa nje (orphaned), yaani inapoteza mbio za kusambazwa na zawadi yake inapotea. Mtandao huo husambaza block katika maeneo 4 kwa kutumia usambazaji wa block zilizopunguzwa ukubwa pamoja na urekebishaji wa makosa wa mapema (forward error correction).

Dashibodi ya umma inaonyesha athari hiyo moja kwa moja: Maeneo yaliyounganishwa na mtandao huo hupokea block mpya kwa muda ulio chini sana ya nusu ya muda unaotumiwa na usambazaji wa kawaida wa rika kwa rika, na dashibodi hufuatilia kiwango cha sasa cha block zinazoachwa nje kwenye mtandao.

Huu ni miundombinu kwa waendeshaji wa mabwawa, si wachimbaji binafsi. Hazina ya chanzo huria ya mining-infra ya Sovright inaeleza lango la usambazaji la submitblock la kueneza block zilizopatikana kwenye mtandao wa mesh kwa kasi zaidi kuliko P2P ya kawaida. Ili kuunganisha, wasiliana moja kwa moja na Sovright (support@sovright.com) kwa anwani za rika za mtandao wa kusambaza block na ufunguo wa uthibitishaji.

## Kuchimba kwa kutumia node yako mwenyewe ya Zebra

Maelekezo yote hapo juu yanaelekeza mchimbaji (miner) wako kwenye bwawa (pool) la mtu mwingine. Njia nyingine ni kuendesha node mwenyewe na kuifanya programu yako ya uchimbaji (mining) iiombe kazi. Kwa kuwa zcashd ilisimama tarehe 18 Julai 2026, hiyo inamaanisha [Zebra](/zcash-tech/zebra-full-node), node inayoshughulikiwa katika sehemu hii.

Jukumu la Zebra ni dogo na maalumu: Hutengeneza violezo vya block na kukubali block zilizotatuliwa kupitia kiolesura chake cha RPC. Ukokotoaji wa hashi hufanywa na programu ya uchimbaji, na kugawanya zawadi kati ya wachimbaji kadhaa ni kazi ya programu ya bwawa. Ikiwa uchimbaji wa kujitegemea utawahi kupata block inategemea sehemu yako ya kiwango cha hashi cha mtandao, ambacho sehemu hii haijaribu kukikadiria. Ndiyo sababu utangulizi wa ukurasa huu haupendekezi uchimbaji wa kujitegemea kwa watumiaji wengi.

Hatua hizi zinafuata kurasa mbili za Kitabu cha Zebra, [Kuchimba Zcash kwa kutumia Zebra](https://zebra.zfnd.org/user/mining.html) na [Kuchimba kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html), kama zilivyokuwa tarehe 8 Oktoba 2026. Majina ya funguo na thamani chaguomsingi hubadilika kati ya matoleo, kwa hiyo kagua Kitabu kabla ya kuzitegemea.

### Weka anwani inayopokea zawadi

Unda faili la usanidi lenye mipangilio chaguomsingi, kisha ulihariri:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Anwani (address) ya mchimbaji inahitajika ([Kitabu: Anwani ya mchimbaji](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra inakubali anwani ya uwazi (transparent) ya P2PKH au P2SH, anwani ya Sapling, au anwani iliyounganishwa (Unified Address). Kwa anwani iliyounganishwa yenye vipokezi zaidi ya kimoja, Kitabu kinasema Zebra hulipa kipokezi kimoja, “ikipendelea Orchard, kisha Sapling, kisha cha uwazi”.

Funguo mbili za hiari huwekwa katika sehemu hiyo hiyo ya `[mining]`:

| Ufunguo | Kazi yake | Kikomo |
|---|---|---|
| `extra_coinbase_data` | Huongeza lebo ya umma, kama vile jina la bwawa, kwenye ingizo la coinbase la kila block unayochimba, baada ya alama ya Zebra yenyewe ([Kitabu](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Ikizidi hapo, “Zebra inakataa kuanza” |
| `miner_memo` | Huambatanisha ujumbe (memo) wa faragha (shielded) kwenye pato la zawadi. Tofauti na `extra_coinbase_data`, si wa umma: Ni mtu aliye na ufunguo wa kutazama (viewing key) wa anwani inayopokea pekee anayeweza kuusoma ([Kitabu](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Hufanya kazi tu zawadi inapoenda kwa kipokezi cha faragha. Kwa anwani ya uwazi “haileti athari yoyote bila kutoa taarifa” |

### Fungua mlango wa RPC

Programu ya uchimbaji huwasiliana na Zebra kupitia JSON-RPC, ambayo hubaki imezimwa hadi uiwekee anwani ya kusikiliza ([Kitabu: Sehemu ya RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ni mlango wa kawaida wa RPC kwenye Mainnet. `127.0.0.1` hufanya mlango huo ufikike kutoka kwenye mashine hiyo hiyo pekee.

Tangu toleo la 2.0.0 la Zebra, kidakuzi hulinda mlango wa RPC, kwa njia inayofanana na ile iliyotumiwa na zcashd. Zebra huandika kidakuzi wakati sehemu ya mwisho ya RPC inapoanza na kukifuta inapozimwa. Kwa chaguomsingi, faili hilo huwa katika saraka ya akiba ya Zebra, kwa mfano `/home/user/.cache/zebra/.cookie` kwenye Linux, na lina mstari mmoja:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` huhamisha faili hilo. `rpc.enable_cookie_auth = false` huzima ukaguzi huo, na pamoja nao uthibitishaji pekee ulio nao mlango wa RPC: Kitu chochote kinachoweza kufikia mlango huo kinaweza kuutumia.

### Anzisha Zebra na uiruhusu isawazishe

```bash
zebrad
```

Zebra husoma usanidi kutoka eneo chaguomsingi. Toa `-c /path/to/zebrad.toml` ili kutumia faili jingine. Subiri usawazishaji ukamilike. Kumbukumbu huonyesha `sync_percent=100.000%` unapokamilika ([Kitabu: Kuendesha zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) inashughulikia vifaa na nafasi ya diski.

### Ikague kwa kutumia getblocktemplate

`getblocktemplate` ni ombi ambalo programu ya uchimbaji hutuma kupata kazi, kwa hiyo pia ni jaribio la haraka zaidi ([Kitabu: Kujaribu usanidi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Weka yaliyomo kwenye faili lako la kidakuzi badala ya `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Usanidi unaofanya kazi hurudisha kitu cha `result` chenye sehemu anazohitaji mchimbaji, zikiwemo `previousblockhash`, `coinbasetxn`, `target` na `height`. Ikiwa umeweka `extra_coinbase_data`, Kitabu kinaeleza jinsi ya kupata lebo yako katika `coinbasetxn.data`.

### Elekeza programu yako ya uchimbaji kwenye node

Ipe programu yako ya uchimbaji au ya bwawa sehemu ya mwisho ya RPC, `127.0.0.1:8232`, na jina la mtumiaji na nenosiri kutoka kwenye kidakuzi. Kitabu kinasema Zebra “inaunga mkono mbinu za RPC zinazohitajika kuendesha programu nyingi za mabwawa ya uchimbaji” ([Kitabu: Kuendesha bwawa la uchimbaji](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Maelezo mawili kutoka Kitabuni kabla ya kuchagua programu:

- **s-nomp ni kwa majaribio pekee.** Kitabu kinaita usanidi wake wa s-nomp “wa majaribio” na kinasema s-nomp “haiendani na NU5, kwa hiyo baadhi ya vipengele vya uchimbaji vimezimwa”. [Mwongozo wake wa Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) unaongeza kuwa s-nomp “haijasasishwa rasmi kwa ajili ya NU5 au maboresho ya mtandao yaliyofuata” na kuwaelekeza wachimbaji wa mazingira ya uzalishaji kwenye programu ya bwawa inayounga mkono maboresho ya sasa.
- **Zebra huja na mkusanyiko wa programu ulio tayari.** Hifadhi ya Zebra ina usanidi wa Compose wa Docker katika [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) unaoanzisha Zebra pamoja na bwawa la uchimbaji na, ukiomba, programu ya uchimbaji ya CPU. Bwawa lililomo ni s-nomp na huanza kwenye Testnet isipokuwa ubadilishe mpangilio huo, kwa hiyo litumie kama njia ya kujifunza jinsi vipengele vinavyoshirikiana.

### Njia ya Docker

Njia fupi zaidi katika Kitabu ni kutumia image ya `zfnd/zebra` Docker, huku anwani na mlango wa RPC zikitolewa kama vigeu vya mazingira ([Kitabu: Kuchimba kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html)). Amri iliyo hapa chini ni ya Kitabu ikiwa na badiliko moja: Inachapisha mlango wa RPC kwenye anwani ya loopback ya mashine mwenyeji pekee, ili mashine nyingine zisiweze kuufikia.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Hii huanzisha node ya Mainnet, huchapisha mlango wa P2P (8233) kwenye mashine mwenyeji ya Docker, na kufanya mlango wa RPC (8232) ufikike kutoka kwenye mashine mwenyeji yenyewe pekee. Onyesha kidakuzi kwa kutumia:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Weka `0.0.0.0` katika `ZEBRA_RPC__LISTEN_ADDR`.** Hiyo ndiyo anwani ambayo Zebra husikiliza ndani ya kontena. Docker huelekeza mlango uliochapishwa kwenye kiolesura cha mtandao cha kontena lenyewe, kwa hiyo Zebra inayosikiliza kwenye `127.0.0.1` ndani ya kontena haitapokea muunganisho, hata kutoka kwenye mashine mwenyeji. `127.0.0.1:` iliyo mbele ya `-p` ndiyo inayozuia mlango kufikiwa kutoka kwenye mtandao.
- **Amri ya Kitabu** huchapisha mlango wa RPC kwa kutumia `-p 8232:8232`, jambo ambalo huufungua kwenye kila kiolesura cha mtandao cha mashine mwenyeji.
- **Ili kufanya mazoezi kwenye Testnet**, ongeza `-e ZEBRA_NETWORK__NETWORK="Testnet"`, weka `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, chapisha `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, na utoe anwani ya Testnet. Anwani ya Mainnet huzuia Zebra kuanza kwenye Testnet, na vivyo hivyo kwa anwani ya Testnet kwenye Mainnet.

Kuwalipa wachimbaji na kushughulikia pochi (wallet) hakumo katika sehemu hii. Kwa upande wa pochi, tazama [Zallet](/zcash-tech/zallet).

## Vidokezo na Mbinu Bora

- **Faida:** Tumia vikokotoo (WhatToMine, [kikokotoo cha minezec.org](https://minezec.org/calculator/)). Nambari hubadilika kulingana na bei ya ZEC, kiwango cha hashi cha mtandao na gharama za umeme. Z15 Pro ndiyo mashine inayotumiwa kwa sasa kama rejea ya makadirio.
- **Faragha (privacy):** Pendelea anwani zilizounganishwa (`u1…`) na mabwawa yasiyohitaji akaunti. Hamisha malipo ya uwazi kwenda kwenye faragha mara moja. Epuka kutumia anwani ile ile tena.
- **Usalama:** Tumia manenosiri imara; washa uthibitishaji wa hatua mbili (2FA) kwenye mabwawa na pochi. Usishiriki kamwe funguo za siri. Badilisha taarifa chaguomsingi za kuingia za ASIC.
- **Kutatua matatizo:** Ikiwa hakuna hisa za uchimbaji, kagua ngome ya mtandao, programu ya kuzuia virusi au usanidi usio sahihi. Jiunge na mijadala kama [forum.zcashcommunity.com](https://forum.zcashcommunity.com) au Reddit r/zec.
- **Ufuatiliaji:** Linganisha kiwango cha hashi kwenye dashibodi (dashboard) ya ASIC na kiwango kinachoripotiwa na bwawa. Chunguza hisa za uchimbaji zilizokataliwa au zilizopitwa na wakati. Dumisha muunganisho thabiti.
- **Mazingira:** Uchimbaji hutumia nishati; tumia vyanzo vinavyoweza kurejeshwa ikiwezekana. Kutumia tena joto kunaweza kupunguza sehemu ya gharama katika maeneo yenye hali ya hewa baridi.
- **Masasisho:** Zcash inaendelea kubadilika. Angalia vyanzo rasmi kwa mabadiliko ya mtandao.

## Kurasa zinazohusiana

- [Zcash Mabwawa ya Uchimbaji](/using-zcash/zcash-mining-pools) — orodha na ulinganisho wa mabwawa
- [Zcash Sera ya Fedha](/start-here/zcash-monetary-policy) — zawadi za block na utoaji wa sarafu
- [Pochi](/using-zcash/wallets) — chagua pochi ya kupokea malipo
- [Zebra Full Node](/zcash-tech/zebra-full-node) — endesha node yako mwenyewe
- [minezec.org](https://minezec.org/) — mwongozo wa vitendo wa uchimbaji unaozingatia faragha (nyumbani, unaopangishiwa, wa kukodisha, mabwawa yasiyohitaji akaunti)
