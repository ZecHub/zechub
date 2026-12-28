<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino Kiorodheshi (indexer)

## Kwa Ufupi

* **Zebra** huthibitisha Zcash mnyororo (chain).
* **Zaino** huorodhesha data za mnyororo za Zebra na hutoa API zinazotumiwa na programu za wateja.
* **Zallet** ni sehemu ya pochi katika mkusanyiko wa Z3. Katika usanidi chaguomsingi wa Z3, Zallet huwasiliana moja kwa moja na Zebra na haihitaji huduma ya kujitegemea ya Zaino.
* Huduma ya kujitegemea ya Zaino hufaa waendeshaji wanapohitaji kituo cha gRPC kinachooana na lightwalletd, seva wakala ya JSON-RPC, au miundombinu ya pochi nyepesi, vichunguzi vya blockchain, vyanzo vya sarafu za bure na huduma zinazofanana.
* Zaino iliongeza usaidizi wa Ironwood (NU6.3) katika toleo la 0.6.0. NU7 haijatajwa kwenye maelezo ya toleo lake, kwa hivyo kagua toleo jipya zaidi kabla ya kuiendesha.

## Maelezo ya Msingi

Zaino ni kiorodheshi cha Rust cha blockchain ya Zcash. Husoma data za mnyororo kutoka kwa full node ya Zebra. Hutoa data ambazo pochi, vichunguzi vya blockchain, vyanzo vya sarafu za bure na huduma nyingine zinahitaji, bila kuifanya Zebra kuwajibikia kila faharasa inayotumiwa na programu za wateja.

### Kazi ya Zaino

Zaino hukaa kati ya Zebra na programu za wateja. Zebra ni node ya makubaliano (consensus node): hupakua, huthibitisha na kufuata blockchain ya Zcash. Zaino hutumia Zebra kama chanzo cha data za mnyororo, kisha huandaa mitazamo iliyoorodheshwa ambayo programu za wateja zinaweza kuulizia kwa ufanisi.

Mgawanyo huu huweka majukumu wazi:

| Kipengele | Jukumu |
|:--|:--|
| Zebra | Full node na kithibitishaji (validator) |
| Zaino | Kiorodheshi na huduma ya API kwa programu za wateja |
| Zallet | Huduma ya pochi |
| lightwalletd | Seva ya zamani ya pochi nyepesi ambayo Zaino imeundwa kuibadilisha au kuikamilisha |

Zaino hutoa utendaji kwa light clients, full clients au pochi, na vichunguzi vya block. Hutoa ufikiaji wa mnyororo uliokamilishwa, mnyororo bora ambao haujakamilishwa, na data za mempool zinazohifadhiwa na Zebra.

### Jinsi Inavyohusiana na Zcash Stack ya Sasa

Mkusanyiko wa sasa wa Z3 umejengwa kuzunguka Zebra, Zallet, na Zaino ya hiari.

Katika usanidi chaguomsingi wa Z3, Zebra na Zallet huendeshwa pamoja. Zallet hujumuisha maktaba za kiorodheshi za Zaino na huunganisha na JSON-RPC ya Zebra, kwa hivyo mwendeshaji anayeendesha tu mkusanyiko wa pochi wa ndani hahitaji huduma ya kujitegemea ya Zaino. Tazama [Mkusanyiko wa Z3](/zcash-tech/z3-stack) na [Zallet](/zcash-tech/zallet).

Zaino huongezwa mwendeshaji anapotaka kutoa huduma kwa wateja wa nje. Katika Z3, huendeshwa kupitia wasifu wa Compose wa `indexer` na huongeza:

* kituo cha gRPC kinachooana na lightwalletd kwa wateja wa pochi nyepesi
* seva wakala ya JSON-RPC kwa vichunguzi vya blockchain, vyanzo vya sarafu za bure na mifumo ya nyuma ya huduma
* hifadhidata ya kiorodheshi iliyo tofauti na hali ya mnyororo ya Zebra

Hii hufanya Zaino kuwa muhimu hasa kwa mifumo ya nyuma ya pochi, waendeshaji wa miundombinu ya umma, vichunguzi vya blockchain, vyanzo vya sarafu za bure na wasanidi wa programu wanaojaribu huduma zinazohitaji data za mnyororo za Zcash zilizoorodheshwa.

### Hali ya Matoleo

Timu ya Zaino huchapisha matangazo ya matoleo kwenye [Zcash Jukwaa la Jumuiya](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Matangazo yanayohusiana na maboresho ya mtandao:

| Toleo | Tarehe | Mabadiliko yanayohusika |
|---|---|---|
| 0.4.0 | Juni 18, 2026 | Usaidizi wa NU6.2, uliotangazwa kuwa sawa kikamilifu na lightwalletd |
| 0.6.0 | Julai 13, 2026 | Usaidizi kamili wa Ironwood (NU6.3), uliojengwa juu ya Zebra 6.0.0. Waendeshaji walihitaji kusasisha kabla ya block 3,428,143 |
| 0.8.0 | Agosti 14, 2026 | Uboreshaji wa mempool wenye hatua za kupunguza athari za udhaifu |

Hakuna tangazo linalotaja NU7. Kagua toleo jipya zaidi kwenye GitHub kabla ya kuendesha Zaino wakati wa uboreshaji wa mtandao.

## Zaino na lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) ndiyo seva asili ya pochi nyepesi. Zaino ndiyo njia ya mrithi inayotegemea Rust kwa jukumu hili. Lengo lake ni kutoa API zinazoendana inapowezekana ili pochi na huduma ziweze kuhamia bila kuhitaji kuandikwa upya kikamilifu mara moja.

Hii haimaanishi kwamba kila usanidi wa lightwalletd tayari umehamia kwenye Zaino. Waendeshaji wanapaswa kuchukulia Zaino kama sehemu ya mkusanyiko wa sasa unaotegemea Zebra na kukagua nyaraka za mradi, matoleo na dashibodi za huduma za hivi karibuni kabla ya kuchagua watakachoendesha.

## Taswira / Mfano

Fikiria blockchain ya Zcash kama hifadhi kubwa ya kurasa za leja.

Zebra ndiye mtunza kumbukumbu. Hupokea kila ukurasa mpya, hukagua kama ukurasa huo unafuata kanuni, kisha huuweka mahali panapofaa.

Zaino ni dawati la marejeo lililo mbele ya hifadhi. Husoma yale ambayo Zebra imehifadhi, hutengeneza katalogi za utafutaji wa haraka na huwajibu wageni upesi. Pochi nyepesi, vichunguzi vya blockchain na vyanzo vya sarafu za bure huja kwenye dawati hili na kuuliza maswali kama “kuna nini kwenye block hii?” au “ni miamala ipi inayosubiri kwenye mempool?”. Dawati la marejeo haliamui kamwe ni kurasa zipi ni halisi. Kazi hiyo ni ya mtunza kumbukumbu.

Zallet, katika usanidi chaguomsingi wa Z3, hufanya kazi katika jengo hilohilo na huenda moja kwa moja kwa mtunza kumbukumbu. Haihitaji dawati la marejeo.

### Baadhi ya michoro inayoonyesha jinsi Zaino inavyofanya kazi

#### Usanifu wa Ndani wa Zaino

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Usanifu wa Huduma Inayoendeshwa wa Zaino

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Usanifu wa Mfumo wa Zaino

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Maelezo ya Kina

### Vidokezo kwa Waendeshaji

Njia rahisi zaidi ya usanidi iliyo na mamlaka ni hazina ya Z3. Z3 inajumuisha Zaino kama huduma ya hiari:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Anza kwa kuendesha usanidi wa kawaida wa Z3 na usubiri Zebra isawazishe kabla ya kuanzisha huduma tegemezi kwenye mainnet au testnet.

Zaino hutoa aina 2 za huduma za mtandao. Huduma ya gRPC ndiyo API inayotumiwa na lightwallet. Huduma ya JSON-RPC imekusudiwa kwa muunganisho wa ndani au mitandao binafsi inayoaminika, isipokuwa safu ya nje itoe ulinzi. Usifichue kituo cha JSON-RPC kisicho na uthibitishaji au usimbaji fiche kwenye intaneti ya umma.

## Makosa ya Kawaida

**Kuchukulia Zaino kama full node.** Zaino si kithibitishaji. Zebra huthibitisha mnyororo; Zaino huorodhesha data kutoka kwa Zebra.

**Kudhani kwamba kila usanidi wa Z3 unahitaji Zaino ya kujitegemea.** Zallet inaweza kufikia Zebra moja kwa moja katika mkusanyiko chaguomsingi wa Z3. Anzisha Zaino unapohitaji huduma ya kiorodheshi ya kujitegemea kwa wateja wa nje.

**Kuwasilisha vipengele vilivyopangwa kuwa tayari vimetekelezwa.** Faili ya README ya Zaino inaeleza kwamba usaidizi wa gRPC na JSON-RPC ni sehemu ya upeo wake. Kagua maelezo ya toleo na nyaraka za sasa kabla ya kueleza kwamba kipengele kinapatikana.

**Kufichua JSON-RPC bila tahadhari.** Kiolesura cha JSON-RPC cha Zaino ni cha muunganisho wa ndani au mitandao binafsi inayoaminika, isipokuwa kilindwe na safu nyingine.

## Kurasa Zinazohusiana

- [Node za Lightwallet](/zcash-tech/lightwallet-nodes): seva ambazo pochi nyepesi huunganishwa nazo, lightwalletd na Zaino, na jinsi ya kubadilisha kati yazo.
- [Zinder](/zcash-tech/zinder), kiorodheshi kingine cha Rust, kutoka Zcash Foundation (alpha)
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ambayo Zaino husoma data zake za mnyororo kutoka kwayo.
- [Zallet](/zcash-tech/zallet): pochi ya full node katika mkusanyiko wa Z3.
- [Mkusanyiko wa Z3](/zcash-tech/z3-stack): Zebra, Zallet na kiorodheshi cha hiari cha Zaino vilivyofungashwa pamoja.
- [Kipimo Linganishi cha Kiorodheshi: Zaino dhidi ya Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): ulinganisho unaoweza kurudiwa wa viorodheshi 2 vya lightwallet.
- [Full Nodes](/zcash-tech/full-nodes): muhtasari wa programu za full node za Zcash.
- [Zcash Usawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing): kwa nini pochi za faragha zinahitaji mchakato wa kusawazisha.

### Rasilimali

* Hazina ya [Zaino ya GitHub](https://github.com/zingolabs/zaino)
* Matoleo ya [Zaino](https://github.com/zingolabs/zaino/releases)
* Nyaraka zilizozalishwa za [Zaino](https://zingolabs.github.io/zaino/)
* Hazina ya usanidi wa Z3[](https://github.com/ZcashFoundation/z3)
* Nyaraka za [Zebra](https://zebra.zfnd.org/)
* Majadiliano ya ruzuku na mradi ya [Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Ilisasishwa mara ya mwisho:** Novemba 2026
