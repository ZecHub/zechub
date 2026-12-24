<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Mwongozo wa Uchimbaji wa Zcash: Kujiunga na Bwawa la Uchimbaji kwa Vifaa Vyako Binafsi

Elekeza ASIC yako ya Equihash (au GPU ya kujiburudisha) kwenye bwawa, shiriki kazi na wachimbaji wengine, na upokee malipo thabiti ya ZEC badala ya kusubiri miaka mingi kwa block ya uchimbaji wa pekee.

> **Usomaji zaidi**  
> Kwa mwongozo wa nyanjani unaokamilisha huu unaolenga faragha, unaohusu uchimbaji wa nyumbani (ikiwemo umeme wa 240 V na matumizi upya ya joto), mabwawa yasiyohitaji akaunti / yasiyo na KYC, malipo ya faragha, uchimbaji unaohudumiwa, na ukodishaji wa hashrate, tazama [minezec.org](https://minezec.org/). Hiki ni rasilimali huru ya jamii.

## Kwa ufupi

* Zcash hutumia thibitisho la kazi [proof of work] la [Equihash](/zcash-tech/equihash). ASIC hutawala mtandao, hivyo GPU hutumiwa hasa na wanaojiburudisha na kwa majaribio.
* Uchimbaji wa pekee hupata block kwa nadra katika usanidi mdogo. Bwawa huunganisha hashrate na kukulipa sehemu ya kila block linalopata.
* Unahitaji vitu vitatu: anwani ya pochi ya Zcash ya kupokea malipo, vifaa vya uchimbaji, na programu ya uchimbaji (au dashibodi iliyojengeka ndani ya ASIC).
* Pendelea anwani zilizounganishwa (`u1…`) kwa malipo ya faragha pale bwawa linapozitumia. Hamisha malipo ya uwazi hadi kwenye faragha haraka.
* Mabwawa hutofautiana kwa ada (kwa kawaida 0–3%), mbinu ya malipo (PPLNS, PPS+, TIDES, n.k.), kiwango cha chini cha malipo, usaidizi wa faragha, na eneo la seva.
* Kagua faida kwanza: bei ya umeme, gharama ya vifaa, na bei ya ZEC huamua kama uchimbaji unalipa kabisa.
* Njia ya juu: endesha node yako ya Zebra au node ya [Zakura](/zcash-tech/zakura-node), kisha uchimbe dhidi ya RPC yake ya `getblocktemplate`.

## Maelezo Msingi

Uchimbaji ndio namna block mpya za Zcash hutengenezwa. Wachimbaji hushindana kutatua kitendawili cha Equihash; suluhisho halali la kwanza huongeza block inayofuata na kupata zawadi ya block. Kadiri unavyochangia hashrate nyingi, ndivyo unavyoshinda mara nyingi zaidi, lakini dhidi ya mtandao wa leo kifaa kimoja cha nyumbani karibu hakiwezi kushinda peke yake.

Bwawa la uchimbaji hutatua hilo. Bwawa humpa kila mchimbaji vipande vidogo vya kazi vinavyoitwa shares. Kila share inayokubaliwa huthibitisha kuwa ulichangia hashrate. Mtu yeyote kwenye bwawa anapopata block, zawadi hugawanywa kulingana na shares, na unalipwa kiotomatiki pindi salio lako linapozidi kiwango cha chini cha bwawa.

Usanidi una sehemu tano, zilizoelezwa hatua kwa hatua hapa chini:

1. Anwani ya pochi ya kupokea malipo.
2. Vifaa: hasa ASIC ya Equihash (GPU kwa kujiburudisha/majaribio pekee).
3. Bwawa la uchimbaji (chaguo za akaunti na zisizohitaji akaunti zipo).
4. Programu ya uchimbaji iliyoelekezwa kwenye seva ya stratum ya bwawa, ikiwa na `YOUR_ADDRESS.WORKER_NAME` kama jina la mtumiaji.
5. Ufuatiliaji: shares zilizokubaliwa, hashrate, halijoto, na salio lisilolipwa.

## Utangulizi

Zcash (ZEC) ni sarafu-fiche inayolenga faragha, inayotumia algoriti ya thibitisho la kazi ya Equihash kwa uchimbaji. Uchimbaji wa Zcash unahusisha kutumia nguvu ya kompyuta kutatua matatizo changamani ya kihisabati, kuthibitisha miamala, na kulinda mtandao ili kupata zawadi za ZEC. Kutokana na ugumu mkubwa wa mtandao, uchimbaji wa pekee haupendekezwi kwa watumiaji wengi. Kujiunga na bwawa la uchimbaji ndiyo njia bora ya kupata zawadi thabiti kwa kuunganisha nguvu yako ya hash na ya wengine.

Mwongozo huu unalenga uchimbaji wa Zcash kwa kutumia vifaa binafsi. ASIC zina ufanisi mkubwa zaidi kuliko GPU. Kagua faida kwa kifaa kama [WhatToMine](https://whattomine.com/) au kikokotoo cha [minezec.org](https://minezec.org/calculator/), kwa sababu gharama za umeme, bei za vifaa, na bei ya ZEC zote hubadilisha matokeo. Uchimbaji huenda usiwe wa faida kwa kila mtu; tafiti kanuni za eneo lako na viwango vya nishati.

### Muda wa block na zawadi

NU7 iliwasha ZIP 218, ambayo inapunguza muda lengwa wa block kutoka sekunde 75 hadi sekunde 25 (block 3,456 kwa siku) na kuweka ruzuku ya block kuwa 0.52083333 ZEC. Katika kila ruzuku, 80% huenda kwa mchimbaji (~0.4167 ZEC), 12% huenda kwa mfuko unaodhibitiwa na wamiliki wa sarafu, na 8% huenda kwa Zcash Community Grants. Utoaji wa kila siku hubaki karibu sawa na kabla ya NU7 kwa sababu block huwasili mara tatu zaidi. Kipindi cha kupunguzwa kwa nusu [halving] ni block 5,040,000. Tazama Sera ya Fedha ya [Zcash](/start-here/zcash-monetary-policy) kwa ratiba kamili.

Kwa mchimbaji, hii inamaanisha block na shares za bwawa huwasili mara nyingi zaidi, kila moja ikiwa na zawadi ndogo zaidi. Sehemu yako inayotarajiwa ya zawadi ya kila siku bado hutegemea hashrate yako ikilinganishwa na mtandao mzima.

## Mahitaji

### Vifaa

**Uchimbaji kwa ASIC (unapendekezwa):**

- ASIC zinazooana na Equihash kama vile Antminer Bitmain Z15 Pro (~840 kSol/s, ~2,780 W) au vifaa vya awali vya mfululizo wa Z15.
- ASIC za Equihash za ukubwa kamili za sasa kwa kawaida huhitaji saketi maalumu ya 200–240 V (sawa na soketi ya mashine ya kukausha). Panga kwa mzigo endelevu na usakinishaji sahihi wa umeme.
- Mashine hizi zina kelele (~75 dB) na huzalisha joto kubwa. Zinafaa kwa maeneo maalumu kama gereji, karakana, au nje. Joto linaweza kutumika tena kupasha nafasi katika miezi ya baridi.
- Nunua kutoka vyanzo vinavyoaminika. Vifaa vidogo vya nyumbani vyenye matumizi madogo ya nishati vinaendelea kutengenezwa; thibitisha vipimo kabla ya kununua.

**Uchimbaji kwa GPU (kwa kujiburudisha / majaribio pekee):**

- GPU za NVIDIA au AMD zenye angalau GB 4 za VRAM (kwa mfano, RTX 3060 au zinazofanana).
- Hazina ufanisi mkubwa ukilinganisha na ASIC. Vifaa vyenye GPU nyingi vinaweza kufikia hashrate za wastani lakini haviwezi kushindana kwa faida.
- Huhitaji motherboard inayofaa, PSU ya kutosha, na upoozaji mzuri.

**Kwa ujumla:** Intaneti thabiti na kompyuta kwa usanidi/ufuatiliaji. ASIC hutawala mtandao.

### Programu

- **Mfumo wa Uendeshaji:** Windows 10/11 au Linux (Ubuntu inapendekezwa kwa uthabiti).
- **Programu ya Uchimbaji:**
  - Kwa ASIC: Tumia firmware/dashibodi iliyojengeka ya mtengenezaji (kwa mfano, kiolesura cha wavuti cha Bitmain).
  - Kwa GPU: lolMiner (inaauni AMD/NVIDIA), GMiner, au miniZ (inayolenga NVIDIA). Pakua kutoka repo rasmi za GitHub (kwa mfano, github.com/Lolliedieb/lolMiner-releases).
- **Pochi:** Pochi ya Zcash ya kupokea malipo. Zinazopendekezwa:
  - Ya faragha / iliyounganishwa: ZODL Wallet, Zingo (Simu/Kompyuta ya mezani), Zkool (simu/kompyuta ya mezani).
  - Pendelea anwani iliyounganishwa (`u1…`) kwa malipo ya faragha pale bwawa linapoitumia.
  - Anwani za uwazi (`t1…`) ni rahisi zaidi lakini zina faragha kidogo — hamisha fedha hadi kwenye faragha haraka.
  - Pakua kutoka [wallets](/using-zcash/wallets). Hifadhi maneno yako ya kurejesha pochi kwa usalama.

### Mengine

- **Umeme:** Hesabu gharama kwa makini. Z15 Pro hutumia ~2.8 kW kwa kuendelea.
- **Antivirus:** Zima wakati wa usanidi kwa kuwa inaweza kutambua wachimbaji kama vitisho.
- **Maelezo ya faragha:** Sarafu zilizochimbwa hivi karibuni hazina historia ya ununuzi on-chain. Viashiria vya off-chain (rekodi za ununuzi wa vifaa, bili za umeme, anwani ya IP kwa bwawa) bado vinaweza kuwepo. Pendelea mabwawa yasiyohitaji akaunti na malipo ya faragha pale inapowezekana.

## Mwongozo wa Hatua kwa Hatua wa Kujiunga na Bwawa la Uchimbaji

### Hatua ya 1: Sanidi Pochi Yako ya Zcash

1. Pakua na usakinishe pochi kutoka tovuti rasmi ya Zcash [wallets](/using-zcash/wallets).
2. Unda pochi mpya na uhifadhi maneno yako ya kurejesha pochi kwa usalama.
3. Tengeneza anwani ya kupokea. Pendelea anwani iliyounganishwa (`u1…`) kwa malipo ya faragha ikiwa bwawa linaitumia. Iandike.
4. Ikiwa unatumia anwani ya uwazi (`t1…`), itumie kwa uchimbaji pekee na hamisha fedha hadi kwenye faragha haraka.

### Hatua ya 2: Andaa Vifaa Vyako

**Kwa ASIC:**

1. Unganisha ASIC kwenye saketi inayofaa ya umeme wa 200–240 V na Ethernet.
2. Tafuta anwani yake ya IP kwa kutumia kichanganuzi cha mtandao au kifaa cha mtengenezaji.
3. Fikia dashibodi ya wavuti (vitambulisho chaguomsingi mara nyingi ni root/root — vibadilishe).

**Kwa GPU (kwa kujiburudisha pekee):**

1. Sakinisha GPU kwenye Kompyuta yako na usasishe viendeshi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ongeza kasi kupita kiwango cha kawaida ikiwa una uzoefu (tumia MSI Afterburner kwa uthabiti; lenga +100-200 kwa core clock, -500 kwa memory kwa ufanisi).

> **Onyo:** Hakikisha kuna uingizaji hewa wa kutosha. Uchimbaji huzalisha joto kubwa. Anza kidogo kwa majaribio.

### Hatua ya 3: Chagua na Ujiunge na Bwawa la Uchimbaji

Mabwawa ya uchimbaji hugawa kazi na kushiriki zawadi kulingana na hashrate yako uliyochangia. Chagua kulingana na ada (kwa kawaida 0–3%), mbinu ya malipo, kiwango cha chini cha malipo, usaidizi wa faragha/uliounganishwa, eneo la seva (latency ndogo), kutegemewa, na iwapo akaunti au KYC inahitajika.

**Mabwawa yanayotumiwa na jamii.** Ada, viwango vya chini vya malipo, na kanuni hubadilika — zithibitishe kwenye tovuti ya kila bwawa:

- **2Miners** (zec.2miners.com): ada ~1%, PPLNS (chaguo la uchimbaji wa pekee linapatikana), hakuna usajili unaohitajika.
- **F2Pool** (zec.f2pool.com): mtindo wa PPS+, usaidizi wa sarafu nyingi.
- **ViaBTC** (zec.viabtc.com): chaguo za PPS+/PPLNS, seva za kimataifa.
- **AntPool** (zec.antpool.com): inayohusishwa na Bitmain, inayofaa kwa ASIC.
- **Bwawa la Foundry Zcash** (foundrydigital.com/foundry-zcash-pool/): Bwawa la kitaalamu la uchimbaji wa Zcash la Foundry Digital. Hutumia malipo ya PPLNS, hutoa ufuatiliaji wa uwazi wa zawadi na usaidizi wa kiwango cha biashara. Linafaa zaidi kwa taasisi na wachimbaji wakubwa wa ASIC; linahitaji uthibitishaji wa akaunti.
- **Luxor**: Bwawa lililoanzishwa lenye chaguo za FPPS.
- **Sovright** (mining.sovright.com): Bwawa la Zcash lililojengwa kwa Stratum V2, linaloendeshwa kama testnet ya umma. Bado halina malipo halisi ya ZEC, hivyo lichukulie kama njia ya kujaribu usanidi wako badala ya chanzo cha mapato. Tazama sehemu maalumu hapa chini kwa maelezo.
- Mengine: Kryptex Pool, Sluicey, na chaguo ndogo zisizohitaji akaunti.

Kwa saraka inayolenga faragha inayoorodhesha kwanza mabwawa yasiyohitaji akaunti / yasiyo na KYC (ikiwemo chaguo zenye coinbase ya faragha au malipo ya `u1`), tazama [minezec.org/pools](https://minezec.org/pools/). Pendelea mabwawa madogo inapowezekana ili kuunga mkono ugatuzi. Daima thibitisha endpoints za sasa za stratum, ada, na kanuni za malipo kwenye tovuti ya bwawa lenyewe.

1. Tembelea tovuti ya bwawa (au andika anwani ya stratum kwa mabwawa yasiyohitaji akaunti).
2. Unda akaunti ikihitajika, au tumia tu anwani yako ya pochi.
3. Ongeza anwani yako ya pochi ya Zcash kwa malipo.
4. Andika seva ya stratum ya bwawa na port ya eneo lako.

### Hatua ya 4: Sakinisha na Usanidi Programu ya Uchimbaji

**Kwa ASIC (mfano: Antminer ya Bitmain):**

1. Ingia kwenye dashibodi ya wavuti.
2. Nenda kwenye Miner Configuration.
3. Ongeza maelezo ya bwawa:
   - URL: `stratum+tcp://zec.2miners.com:1010` (au endpoint inayopendekezwa na bwawa)
   - Jina la mtumiaji: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Nenosiri: `x` (au kama ilivyoelekezwa na bwawa)
4. Hifadhi na uwashe upya mchimbaji.

**Kwa GPU (mfano: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Badilisha `YOUR_WALLET_ADDRESS` kwa anwani yako ya ZEC na uweke jina la worker. Tumia seva za eneo lako zinapopatikana (kwa mfano, `eu.zec.2miners.com:1010`).

**Kwa programu nyingine (kwa mfano, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Jaribio:** Endesha kwa dakika 10–15; kagua console kwa shares zilizokubaliwa na hashrate.

### Hatua ya 5: Anza Uchimbaji na Ufuatilie

1. Anzisha mchimbaji: utaunganishwa na bwawa na kuanza kutuma shares.
2. Fuatilia kupitia:
   - Dashibodi ya bwawa (tafuta kwa anwani ya pochi kwa mabwawa yasiyohitaji akaunti): hashrate, salio lisilolipwa, na takwimu.
   - Console ya programu au dashibodi ya ASIC: hitilafu, halijoto (iwe ndani ya viwango vya mtengenezaji).
   - Vifaa: Tumia HiveOS au SimpleMining OS kwa usimamizi wa mbali wa rig.
3. Malipo: Mabwawa mengi hulipa kiotomatiki unapofikia kiwango cha chini (kwa mfano, 0.05 ZEC). Kagua kanuni za bwawa.

### Kufuatilia Bwawa la Foundry Zcash

Kwa watumiaji wa Bwawa la Foundry Zcash:

- Fuatilia utendaji wa mchimbaji kupitia dashibodi ya bwawa la Foundry.
- Kagua:
  - Workers wanaotumika
  - Hashrate iliyoripotiwa
  - Shares zilizokubaliwa
  - Zawadi zinazokadiriwa
  - Hali ya malipo

Kwa sababu Foundry hutumia modeli ya zawadi ya PPLNS, zawadi za uchimbaji hutegemea shares zilizochangiwa katika dirisha la zawadi la bwawa badala ya hashrate ya papo hapo pekee.

Mbinu zinazopendekezwa za ufuatiliaji:

- Linganisha hashrate ya dashibodi ya ASIC na hashrate iliyoripotiwa ya Foundry.
- Chunguza shares zilizokataliwa, shares zilizopitwa na wakati, au uthabiti duni wa muunganisho.
- Dumisha muunganisho thabiti wa mtandao kwa sababu muda wa kutofanya kazi hupunguza shares zinazotumwa na zawadi zinazoweza kupatikana.

## Njia Nyingine za Kupata Hashrate

- **Uchimbaji unaohudumiwa:** Unamiliki mashine; kituo hushughulikia umeme, upoozaji, na mara nyingi matengenezo. Bado unachagua bwawa na anwani ya malipo. Tazama uchimbaji unaohudumiwa wa [minezec.org](https://minezec.org/hosting/).
- **Ukodishaji wa Hashrate:** Kodisha hashrate ya Equihash kwenye soko na uielekeze kwenye bwawa. Hakuna vifaa vya kuhifadhi, lakini gharama zinaweza kuzidi mapato na bei hubadilika. Tazama ukodishaji wa hashrate wa [minezec.org](https://minezec.org/rental/).

## Sovright: Bwawa la Testnet na Mtandao wa Relay

Sovright (sovright.com) huendesha bwawa la uchimbaji la Stratum V2 na mtandao tofauti wa relay ya block. Hufanya kazi tofauti, hivyo zinaelezwa kando hapa chini.

### Bwawa la Uchimbaji (mining.sovright.com)

Bwawa la Sovright huendeshwa kwenye testnet ya umma ya Zcash (NU6, Stratum V2), si mainnet. Testnet hailipi ZEC halisi. Litumie kujaribu usanidi wa mchimbaji wako, si kupata mapato.

- Hakuna akaunti inayohitajika kuanza. Elekeza mchimbaji wa CPU au ASIC wa Equihash kwenye bwawa, na shares zako zitaonekana kwenye dashibodi ya moja kwa moja.
- Sovright pia huchapisha proxy ya chanzo huria ya Stratum V2 kwa wachimbaji wanaotaka kuchagua templates zao wenyewe za block badala ya kuchukua tu kazi za bwawa:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Elekeza mchimbaji wako kwenye proxy badala ya bwawa moja kwa moja:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  kwa kutumia jina la worker kama `yourname.rig1`.

- Ukurasa wa uwazi wa Sovright unaeleza sera ya “kujumuisha yote” kwa miamala ya faragha, tofauti na mabwawa mengine yanayoichuja. Kila block hupata uthibitisho uliotiwa saini ili sera iweze kukaguliwa kwa kujitegemea.
- Unda akaunti kwenye mining.sovright.com (Google au kuingia kwa barua pepe) kufuatilia workers wako binafsi badala ya data ya dashibodi ya mfano.

### Mtandao wa Relay (relay.sovright.com)

Sovright huendesha pia mtandao wa umma wa relay ya block kwenye mainnet ya Zcash. Bwawa linapopata block, kasi ambayo block hiyo hufikia mtandao uliosalia huamua mara ngapi inakuwa orphaned, ikimaanisha inapoteza mbio za uenezaji na zawadi yake hupotea. Relay husambaza block katika maeneo manne kwa kutumia relay ya block iliyobanwa yenye usahihishaji wa hitilafu ya mbele.

Dashibodi ya umma huonyesha athari hiyo moja kwa moja: maeneo yaliyounganishwa na relay huona block mpya kwa muda mfupi sana kuliko nusu ya muda unaochukuliwa na usambazaji wa kawaida wa peer to peer, na dashibodi hufuatilia kiwango cha sasa cha orphan cha mtandao.

Hii ni miundombinu kwa waendeshaji wa mabwawa, si wachimbaji binafsi. Repo ya chanzo huria ya mining-infra ya Sovright inaandika submitblock relay gateway ya kusambaza block zilizopatikana kwenye mesh kwa kasi zaidi kuliko P2P asilia. Ili kuunganisha, wasiliana na Sovright moja kwa moja (support@sovright.com) kwa anwani za relay peer na ufunguo wa uthibitishaji.

## Uchimbaji dhidi ya node yako mwenyewe ya Zebra

Kila kitu kilicho hapo juu huelekeza mchimbaji wako kwenye bwawa la mtu mwingine. Njia nyingine ni kuendesha node mwenyewe na kuwa na programu yako ya uchimbaji iombe kazi kutoka kwayo. Kwa kuwa zcashd ilisimama tarehe 18 Julai 2026, hilo linamaanisha [Zebra](/zcash-tech/zebra-full-node), node inayoshughulikiwa katika sehemu hii.

Sehemu ya Zebra ni ndogo na mahususi: huunda violezo vya block na hukubali block zilizotatuliwa kupitia kiolesura chake cha RPC. Uhesabuji wa hash hufanywa na programu ya uchimbaji, na kugawana zawadi kati ya wachimbaji kadhaa ni kazi ya programu ya bwawa. Iwapo uchimbaji wa pekee utapata block hutegemea mgao wako wa kiwango cha hash cha mtandao, ambacho sehemu hii haijaribu kukadiria. Hii ndiyo sababu utangulizi wa ukurasa huu haupendekezi uchimbaji wa pekee kwa watumiaji wengi.

Hatua hizi zinafuata kurasa mbili za Kitabu cha Zebra, [Uchimbaji Zcash kwa kutumia Zebra](https://zebra.zfnd.org/user/mining.html) na [Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html), kama zilivyokuwa tarehe 8 Oktoba 2026. Majina ya funguo na mipangilio chaguomsingi hubadilika kati ya matoleo, kwa hiyo angalia Kitabu kabla ya kutegemea mojawapo.

### Weka anwani inayopokea zawadi

Unda faili ya usanidi yenye mipangilio chaguomsingi, kisha uihariri:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Anwani ya mchimbaji [miner] inahitajika ([Kitabu: Anwani ya mchimbaji](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra hukubali anwani ya uwazi [transparent] ya P2PKH au P2SH, anwani ya Sapling, au Anwani Iliyounganishwa. Kwa Anwani Iliyounganishwa yenye vipokezi zaidi ya kimoja, Kitabu kinasema Zebra hulipa kipokezi kimoja, “ikipendelea Orchard, kisha Sapling, halafu uwazi”.

Funguo mbili za hiari huwekwa katika sehemu hiyo hiyo ya `[mining]`:

| Ufunguo | Inachofanya | Kikomo |
|---|---|---|
| `extra_coinbase_data` | Huongeza lebo ya umma, kama vile jina la bwawa, kwenye ingizo la coinbase la kila block unayochimba, baada ya alama ya Zebra yenyewe ([Kitabu](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Zaidi ya hapo, “Zebra hukataa kuanza” |
| `miner_memo` | Huambatisha ujumbe [memo] wa faragha [shielded] kwenye pato la zawadi. Tofauti na `extra_coinbase_data`, si wa umma: ni mtu mwenye ufunguo wa kutazama [viewing key] wa anwani inayopokea pekee anayeweza kuusoma ([Kitabu](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Hufanya kazi tu zawadi inapoenda kwa kipokezi cha faragha. Kwa anwani ya uwazi, “haina athari kimya kimya” |

### Fungua bandari ya RPC

Programu ya uchimbaji huzungumza na Zebra kupitia JSON-RPC, ambayo hubaki imezimwa hadi uipe anwani ya kusikilizia ([Kitabu: Sehemu ya RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ndiyo bandari ya kawaida ya RPC kwenye Mainnet. `127.0.0.1` huifanya bandari ipatikane kutoka mashine hiyo hiyo pekee.

Tangu Zebra 2.0.0, kidakuzi hulinda bandari ya RPC, mbinu inayofanana na ile iliyotumiwa na zcashd. Zebra huandika kidakuzi wakati kituo cha RPC kinapoanza na hukifuta wakati wa kuzima. Kwa chaguomsingi, faili iko katika saraka ya akiba ya Zebra, kwa mfano `/home/user/.cache/zebra/.cookie` kwenye Linux, na ina mstari mmoja:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` huhamisha faili. `rpc.enable_cookie_auth = false` huzima ukaguzi, pamoja na uthibitishaji pekee ambao bandari ya RPC ina: chochote kinachoweza kufikia bandari kinaweza kuiita.

### Anzisha Zebra na uiache isawazishe

```bash
zebrad
```

Zebra husoma usanidi kutoka eneo chaguomsingi. Pitisha `-c /path/to/zebrad.toml` ili kutumia faili nyingine. Subiri usawazishaji ukamilike. Kumbukumbu huonyesha `sync_percent=100.000%` unapokamilika ([Kitabu: Kuendesha zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) inashughulikia maunzi na nafasi ya diski.

### Ijaribu kwa getblocktemplate

`getblocktemplate` ndilo ombi ambalo programu ya uchimbaji hufanya ili kupata kazi, kwa hiyo pia ndilo jaribio la haraka zaidi ([Kitabu: Kujaribu usanidi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Weka yaliyomo katika faili yako ya kidakuzi badala ya `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Usanidi unaofanya kazi hurejesha kitu cha `result` chenye sehemu zinazohitajika na mchimbaji, zikiwemo `previousblockhash`, `coinbasetxn`, `target` na `height`. Ukiweka `extra_coinbase_data`, Kitabu kinaeleza jinsi ya kupata lebo yako katika `coinbasetxn.data`.

### Elekeza programu yako ya uchimbaji kwayo

Ipe programu yako ya uchimbaji au ya bwawa kituo cha RPC, `127.0.0.1:8232`, na jina la mtumiaji pamoja na nenosiri kutoka kwenye kidakuzi. Kitabu kinasema Zebra “inaauni mbinu za RPC zinazohitajika kuendesha programu nyingi za mabwawa ya uchimbaji” ([Kitabu: Endesha bwawa la uchimbaji](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Maelezo mawili kutoka kwenye Kitabu kabla ya kuchagua programu:

- **s-nomp ni ya majaribio pekee.** Kitabu huitaja usanidi wake wa s-nomp kuwa “wa majaribio” na kinasema s-nomp “haiendani na NU5, kwa hiyo baadhi ya vipengele vya uchimbaji vimezimwa”. Mwongozo wake wa [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) unaongeza kwamba s-nomp “haijasasishwa rasmi kwa ajili ya NU5 au maboresho ya mtandao [network upgrades] ya baadaye” na huwaelekeza wachimbaji wa uzalishaji kwenye programu ya bwawa inayounga mkono maboresho ya sasa.
- **Zebra husafirisha rundo tayari kutumika.** Hazina ya Zebra ina usanidi wa Compose wa Docker katika [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) unaoanzisha Zebra pamoja na bwawa la uchimbaji na, ukiomba, mchimbaji wa CPU. Bwawa lililomo ni s-nomp na huanza kwenye Testnet isipokuwa ulabadilisha hilo, kwa hiyo lichukulie kama njia ya kujifunza vipengele vinavyohusika.

### Njia ya Docker

Njia fupi zaidi ya Kitabu ni taswira ya `zfnd/zebra` Docker, huku anwani na bandari ya RPC zikipitishwa kama vigeu vya mazingira ([Kitabu: Uchimbaji kwa kutumia Zebra katika Docker](https://zebra.zfnd.org/user/mining-docker.html)). Amri iliyo hapa chini ni ya Kitabu yenye badiliko moja: inachapisha bandari ya RPC kwenye anwani ya loopback ya host pekee, hivyo mashine nyingine haziwezi kuifikia.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Hii huanzisha node ya Mainnet, huchapisha bandari ya P2P (8233) kwenye host ya Docker, na hufanya bandari ya RPC (8232) ipatikane kutoka host yenyewe pekee. Chapisha kidakuzi kwa:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Weka `0.0.0.0` katika `ZEBRA_RPC__LISTEN_ADDR`.** Hiyo ndiyo anwani ambayo Zebra husikilizia ndani ya kontena. Docker hupeleka bandari iliyochapishwa kwenye kiolesura cha mtandao cha kontena lenyewe, kwa hiyo Zebra inayosikiliza kwenye `127.0.0.1` ndani ya kontena isingepokea muunganisho, hata kutoka host. `127.0.0.1:` iliyo mbele ya `-p` ndiyo inayoweka bandari nje ya mtandao.
- **Amri ya Kitabu** huchapisha bandari ya RPC kwa kutumia `-p 8232:8232`, jambo linaloifungua kwenye kila kiolesura cha mtandao cha host.
- **Ili kufanya mazoezi kwenye Testnet**, ongeza `-e ZEBRA_NETWORK__NETWORK="Testnet"`, weka `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, chapisha `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, na utoe anwani ya Testnet. Anwani ya Mainnet huizuia Zebra kuanza kwenye Testnet, na vivyo hivyo kinyume chake.

Kulipa wachimbaji na kushughulikia pochi [wallet] kunatoka nje ya sehemu hii. Kwa upande wa pochi, tazama [Zallet](/zcash-tech/zallet).

## Vidokezo na Mbinu Bora

- **Faida:** Tumia vikokotoo (WhatToMine, [kikokotoo cha minezec.org](https://minezec.org/calculator/)). Namba hubadilika kulingana na bei ya ZEC, kiwango cha hash cha mtandao, na viwango vya umeme. Z15 Pro ndiyo mashine rejeleo ya sasa kwa makadirio.
- **Faragha:** Pendelea anwani zilizounganishwa (`u1…`) na mabwawa yasiyo na akaunti. Kinga malipo ya uwazi kwa faragha mara moja. Epuka kutumia anwani tena.
- **Usalama:** Tumia nywila imara; wezesha 2FA kwenye mabwawa/pochi. Kamwe usishiriki funguo za faragha. Badilisha stakabadhi chaguomsingi za ASIC.
- **Utatuzi wa matatizo:** Ikiwa hakuna shares, angalia firewall, antivirus, au usanidi usio sahihi. Jiunge na mijadala kama [forum.zcashcommunity.com](https://forum.zcashcommunity.com) au Reddit r/zec.
- **Ufuatiliaji:** Linganisha kiwango cha hash cha dashibodi ya ASIC na kiwango cha hash kinachoripotiwa na bwawa. Chunguza shares zilizokataliwa au zilizopitwa na wakati. Dumisha muunganisho thabiti.
- **Mazingira:** Uchimbaji hutumia nishati; tumia vyanzo vinavyorejesheka ikiwezekana. Kutumia tena joto kunaweza kupunguza baadhi ya gharama katika hali za hewa baridi.
- **Sasisho:** Zcash inaendelea kubadilika. Angalia vyanzo rasmi kwa mabadiliko ya mtandao.

## Kurasa zinazohusiana

- [Zcash Mabwawa ya Uchimbaji](/using-zcash/zcash-mining-pools) — orodha na ulinganisho wa mabwawa
- [Zcash Sera ya Fedha](/start-here/zcash-monetary-policy) — zawadi za block na utoaji
- [Pochi](/using-zcash/wallets) — chagua pochi kwa ajili ya malipo
- [Zebra Full Node](/zcash-tech/zebra-full-node) — endesha node yako mwenyewe
- [minezec.org](https://minezec.org/) — mwongozo wa uchimbaji unaolenga faragha (nyumbani, unaohudumiwa, wa kukodisha, mabwawa yasiyo na akaunti)
