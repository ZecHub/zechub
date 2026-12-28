<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Full Node

## Muhtasari

- Full node huhifadhi nakala kamili ya blockchain ya Zcash na hukagua kila block na muamala mpya kulingana na sheria za makubaliano.
- Zebra (`zebrad`) ndiyo node ya kusakinisha sasa. Zakura ni utekelezaji wa pili, uliotokana na Zebra.
- zcashd imestaafishwa. Kikomo chake cha Mwisho wa Usaidizi kilifikiwa tarehe 18 Julai 2026 katika urefu wa block 3417100, na node hizo hazianzi tena.
- Sasa node na pochi ni programu tofauti. [Zallet](https://github.com/zcash/zallet) huendeshwa dhidi ya node na huhifadhi funguo.
- Kuendesha node yako mwenyewe hukuwezesha kufanya uthibitishaji huru na huondoa hitaji la kuamini seva ya mtu mwingine.


## Matoleo na maboresho ya mtandao

Sakinisha kila mara **toleo jipya zaidi** kutoka kwenye ukurasa wa matoleo wa mradi wa GitHub. Matoleo ya Zebra na Zakura huacha kufanya kazi kwenye Mainnet yanapofikia urefu wa block wa mwisho wa usaidizi uliojengewa ndani (mara nyingi wiki chache tu baada ya kutolewa), kwa hiyo nambari ya toleo iliyonakiliwa kutoka kwenye mwongozo hupitwa na wakati.

- [Zebra matoleo](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura matoleo](https://github.com/zakura-core/zakura/releases)

> **Uboreshaji wa NU8**  
> NU8 huwashwa kwenye Mainnet kwenye block **3,685,000** (takriban 03:22 UTC tarehe 17 Desemba 2026).  
> - Zebra 8.0.0 na matoleo ya baadaye yanaiunga mkono. Node za Mainnet lazima ziendeshe toleo linalounga mkono NU8 ili kufuata mnyororo wa makubaliano baada ya urefu huo.  
> - Zakura 1.10.0 na matoleo ya baadaye yanaiunga mkono.  
>  
> NU8 huongeza miamala ya V7 na malipo ya uwazi yanayostahimili mashambulizi ya kompyuta za quantum (sahihi za Bonsai). Fedha ambazo tayari zimo kwenye Sapling bado zinaweza kuhamishwa kutoka humo, lakini thamani mpya haiwezi kuingia kwenye bwawa la Sapling.  
>  
> **Hifadhidata (Zebra):** Zebra 8.0.0 huhamisha hifadhidata ya hali kutoka umbizo la v29 hadi v30 inapoanzishwa kwa mara ya kwanza (hakuna usawazishaji upya unaohitajika). Uhamisho huo ni wa upande mmoja — matoleo ya awali hayawezi kusoma v30. Hifadhi nakala ya `state/v29` (nje ya saraka ya akiba) kabla ya kuboresha. Kuboresha moja kwa moja kutoka Zebra 6.x kunahitaji usawazishaji upya kamili.  
>  
> Angalia kurasa za matoleo zilizo hapo juu ili kuona toleo la sasa na tarehe zozote za baadaye za mwisho wa usaidizi.

## Maelezo ya Msingi

Full node ni programu inayoendesha nakala kamili ya blockchain ya sarafu ya kidijitali, na hivyo kukupa ufikiaji wa vipengele vya itifaki.

Huhifadhi rekodi kamili ya kila muamala uliofanyika tangu mwanzo, kwa hiyo inaweza kuthibitisha uhalali wa miamala na block mpya zinazoongezwa kwenye blockchain.

## Utekelezaji wa Node

### Zebra

Zebra ni utekelezaji huru wa full node ulio tayari kwa matumizi ya uzalishaji wa itifaki ya Zcash, ulioundwa na Zcash Foundation na kuandikwa kwa Rust. Kwa kuwa zcashd imestaafishwa, Zebra (`zebrad`) ndiyo full node inayopendekezwa kwa mifumo mipya.

Zebra huthibitisha block na miamala, hushiriki katika mtandao wa rika-kwa-rika, na hutoa kiolesura cha RPC kwa programu. Pochi ni sehemu tofauti: [Zallet](https://github.com/zcash/zallet) huendeshwa dhidi ya node ya Zebra na hushughulikia funguo na salio. Hii inachukua nafasi ya zcashd, iliyounganisha node na pochi katika mchakato mmoja.

Ili kuhudumia pochi nyepesi za faragha, node huendeshwa sambamba na kielezo, ama [lightwalletd](https://github.com/zcash/lightwalletd) iliyoanzishwa au [Zaino](/zcash-tech/zaino) mpya zaidi.

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Kitabu cha Zebra](https://zebra.zfnd.org)  
[Zebra Full Node](/zcash-tech/zebra-full-node) — hatua za kusakinisha, usanidi na mahitaji ya maunzi

### Zakura

Zakura ni full node ya pili inayooana na makubaliano, iliyotokana na Zebra na kutengenezwa na Valar Group pamoja na Project Tachyon. Hufuata sheria zilezile za itifaki na kuongeza usawazishaji wa kasi zaidi, kupunguza ukubwa wa block zinazohifadhiwa, na safu ya uoanifu ya RPC ya zcashd. Tazama [Zakura Node](/zcash-tech/zakura-node).

### zcashd (imestaafishwa)

> **Dokezo:** zcashd imestaafishwa. Electric Coin Company [ilitangaza kusitishwa kwa matumizi](https://z.cash/support/zcashd-deprecation/), na kikomo cha kiotomatiki cha Mwisho wa Usaidizi kilifikiwa tarehe 18 Julai 2026 katika urefu wa block 3417100. Kila node ya zcashd 6.20.0 ambayo haikubadilishwa ilizimwa kwenye urefu huo na inakataa kuanzishwa tena. Programu hiyo haitumii NU6.3. Tumia Zebra. Ikiwa una zcashd `wallet.dat`, fuata [Mwongozo wa Uhamishaji: zcashd hadi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd ulikuwa utekelezaji wa awali wa full node kwa Zcash, uliotengenezwa na kudumishwa na Electric Coin Company. Sasa hauwezi kutumika kwenye mainnet.

[Kitabu cha zcashd](https://zcash.github.io/zcash/) (cha kihistoria)  
[Nyaraka za RPC](https://zcash.github.io/rpc/) (za kihistoria)

## Athari za Kiutendaji

### Mtandao

Kwa kuendesha full node, unasaidia kuimarisha mtandao wa Zcash kwa kuunga mkono ugatuzi wake. Hii husaidia kuzuia udhibiti wa uhasama na kuufanya mtandao uwe thabiti dhidi ya aina fulani za usumbufu.

Wasambazaji wa DNS huweka wazi orodha ya node nyingine zinazoaminika. Wasambazaji wa mbegu wa Zcash Foundation huendesha [Zeeder](https://github.com/ZcashFoundation/zeeder), kisambazaji cha DNS kilichoandikwa kwa Rust kilichochukua nafasi ya kisambazaji chake cha dnsseeder kilichotegemea CoreDNS. Picha zake huchapishwa kama `zfnd/zeeder`; jina la zamani la `zfnd/dnsseeder` linaondolewa hatua kwa hatua.

### Takwimu za Mtandao

Mifano ya mifumo inayotoa ufikiaji wa data ya mtandao wa Zcash:

- [ZecHub Dashibodi](https://zechub.wiki/dashboard)
- [ZecHub Takwimu za Mnyororo](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics data ya mtandao](https://docs.coinmetrics.io/network-data/network-data-overview)

Unaweza pia kuchangia kwa kuendesha majaribio, kupendekeza maboresho au kutoa vipimo.

### Uchimbaji

Wachimbaji wanahitaji full node ili kufikia RPC zinazohusiana na uchimbaji kama vile `getblocktemplate` na `getmininginfo`.

Soma [Mwongozo wa Uchimbaji](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) au ujiunge na sehemu ya mijadala ya [Zcash Wachimbaji](https://forum.zcashcommunity.com/c/mining/13).

### Faragha

Kuendesha full node hukuwezesha kuthibitisha kwa kujitegemea miamala na block zote kwenye mtandao wa Zcash, na kuepuka baadhi ya hatari za faragha zinazohusishwa na huduma za wahusika wengine.

Unaweza pia kuunganisha kwenye mtandao kupitia [Tor](https://zcash.github.io/zcash/user/tor.html), ambayo huwawezesha watumiaji wengine kufikia node yako kwenye anwani yake ya `.onion`.

## Makosa ya Kawaida

- Kujenga zcashd kwa kutumia maelekezo ya zamani na kutarajia node inayofanya kazi. Faili hizo za programu husimama kwenye urefu wa block wa kusitishwa kwa matumizi.
- Kuendesha node na kudhani kwamba pochi yako ya simu sasa inaitumia. Pochi nyepesi huendelea kuwasiliana na seva yoyote iliyoisanidiwa nayo hadi uielekeze kwenye yako mwenyewe. Tazama [Node za Pochi Nyepesi](/zcash-tech/lightwallet-nodes).
- Kuendesha `zebrad` pekee na kutarajia pochi nyepesi ziunganishwe. Node inahitaji kielezo kando yake, ama lightwalletd au [Zaino](/zcash-tech/zaino).
- Kutafuta RPC za pochi kwenye node. Funguo na salio zimehamishiwa kwenye Zallet.

## Miongozo Inayohusiana

**Usanidi na matoleo**
- [Zebra Full Node](/zcash-tech/zebra-full-node) — sakinisha, sanidi na endesha node inayopendekezwa
- [Endesha Full Node kwenye Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Full Node ya Zebra iliyoimarishwa](/guides/hardened-zebrad) — uwekaji wa mipaka ya systemd
- [Rundo la Z3](/zcash-tech/z3-stack) — Zebra + Zallet zilizopakiwa (pamoja na Zaino ya hiari)
- [Kuendesha Huduma za Zcash kwenye NixOS](/guides/zcash-nixos)
- [Zakura Node](/zcash-tech/zakura-node)

**Uhamishaji na uendeshaji**
- [Mwongozo wa Uhamishaji: zcashd hadi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Mwongozo wa Kiutendaji: RPC za Node ya Zcash na Uwekaji wa Kielezo cha Blockchain](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — usambazaji wa Kubernetes / Docker Compose

**Vipengele Vinavyohusiana**
- [Node za Pochi Nyepesi](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash Usawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing)
- [Zcash Mwongozo wa Uchimbaji](/using-zcash/zcash-mining-guide)

## Kujifunza Zaidi

- [Nyaraka za Usaidizi](https://zcash.readthedocs.io/en/latest/)
- [Seva ya Discord](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
