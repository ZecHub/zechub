<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Full Nodes

Full node huhifadhi nakala kamili ya blockchain ya Zcash na hukagua kila block na muamala mpya kulingana na kanuni za makubaliano. Kuendesha yako mwenyewe kunamaanisha unathibitisha mnyororo mwenyewe badala ya kuamini seva ya mtu mwingine.

## Kwa muhtasari

<FaqGlance items='[{"label":"Zebra · Inapendekezwa","text":"Zcash Foundation, iliyoandikwa kwa Rust. Utekelezaji huru. Pochi ni sehemu tofauti (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Mbadala","text":"Valar Group pamoja na Project Tachyon. Tawi la Zebra linalooana na makubaliano, pochi ni sehemu tofauti.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Imestaafishwa","text":"Electric Coin Company. Utekelezaji wa awali uliokuwa na pochi iliyojengewa ndani. Ulisimamishwa tarehe 18 Julai 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Ipi ya kutumia:** sakinisha Zebra (`zebrad`) leo. zcashd haipatikani tena: kusimama kwake kwa Mwisho wa Usaidizi kulifikiwa tarehe 18 Julai 2026 kwenye urefu wa block 3417100, na nodes hizo haziwashi tena. Node na pochi sasa ni programu tofauti, na Zallet huendeshwa dhidi ya node na kuhifadhi funguo.

## Usawazishaji na mahitaji

| | Zebra | Zakura |
|---|---|---|
| **Toleo jipya zaidi** | 7.0.0 (30 Okt 2026) | 1.8.3 (5 Nov 2026) |
| **Usawazishaji wa awali** | Kutoka mwanzo, takriban saa 20 kulingana na ulinganisho wa Zakura | Takriban mara 5 kwa kasi zaidi, kulingana na Zakura |
| **Mwanzo wa haraka** | Hakuna | Picha za mnyororo: nakala ya kumbukumbu huchukua takriban dakika 37, iliyopunguzwa chini ya dakika 2 |
| **Diski (mainnet)** | Takriban GB 300 na inaongezeka | Takriban GB 11 kwa picha ya mnyororo iliyopunguzwa |
| **Vifaa** | Cores 4, RAM GB 16 zinapendekezwa (kiwango cha chini: cores 2, GB 4) | Tazama mwongozo wa [upakuaji](https://zakura.com/download/) |
| **Milango** | 8233 mainnet, 18233 testnet | Milango ileile ya itifaki |
| **Zaidi** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Kasi za usawazishaji na muda wa picha za mnyororo za Zakura ni takwimu za mradi wenyewe, si matokeo ya majaribio huru.

> **Uboreshaji wa NU7:** NU7 ilianza kutumika kwenye mainnet tarehe 6 Novemba 2026 kwenye urefu wa block 3,543,405, na Zebra 7.0.0 inaiunga mkono. Nodes za mainnet lazima ziendeshe toleo linalounga mkono NU7 ili kufuata mnyororo wa makubaliano. Zebra 7 pia huhamisha hifadhidata yake kutoka umbizo v28 hadi v29 wakati wa kuwasha mara ya kwanza, bila kusawazisha upya, lakini Zebra 6.x haiwezi kusoma v29, kwa hiyo kurudi kwenye toleo la awali kunamaanisha kusawazisha upya kikamilifu. Hifadhi nakala ya saraka ya `state/v28` kabla ya kuboresha. Angalia matoleo ya [Zebra](https://github.com/ZcashFoundation/zebra/releases) ili kuona toleo la sasa.

## Kazi ya full node

Full node huendesha nakala kamili ya blockchain na kukupa ufikiaji wa vipengele vya itifaki. Huhifadhi rekodi kamili ya kila muamala tangu mwanzo, kwa hiyo inaweza kuthibitisha uhalali wa miamala na blocks mpya zinapoongezwa.

## Utekelezaji

### Zebra

Zebra ni full node huru iliyo tayari kwa matumizi ya uzalishaji, iliyoundwa na Zcash Foundation na kuandikwa kwa Rust. Huthibitisha blocks na miamala, hushiriki katika mtandao wa kati-kwa-kati na hutoa kiolesura cha RPC kwa programu.

Pochi ni sehemu tofauti: [Zallet](https://github.com/zcash/zallet) huendeshwa dhidi ya node ya Zebra na hushughulikia funguo na salio. Hii inachukua nafasi ya zcashd, iliyounganisha node na pochi katika mchakato mmoja.

Ili kuhudumia pochi nyepesi za faragha, node huendeshwa pamoja na kiweka faharasa: [lightwalletd](https://github.com/zcash/lightwalletd) kilichozoeleka au [Zaino](/zcash-tech/zaino) kipya zaidi.

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Kitabu cha Zebra](https://zebra.zfnd.org), kwa maelekezo ya usanidi
- [Zebra Full Node](/zcash-tech/zebra-full-node): hatua za usakinishaji, usanidi na mahitaji ya vifaa

### Zakura

Zakura ni full node ya pili inayoendana na makubaliano, iliyotokana na Zebra na kuendelezwa na Valar Group pamoja na Project Tachyon. Hufuata kanuni zilezile za itifaki na huongeza usawazishaji wa haraka zaidi, upunguzaji wa blocks na tabaka la uoanifu la RPC la zcashd. Tazama [Zakura Node](/zcash-tech/zakura-node).

### zcashd (imestaafishwa)

> **zcashd imestaafishwa.** Electric Coin Company [ilitangaza kusitishwa kwa matumizi](https://z.cash/support/zcashd-deprecation/). Kusimama kiotomatiki kwa Mwisho wa Usaidizi kulifikiwa tarehe 18 Julai 2026 kwenye urefu wa block 3417100: kila node ya zcashd 6.20.0 ambayo haikurekebishwa ilizimwa kwenye urefu huo na inakataa kuwashwa tena, na programu haiungi mkono NU6.3. Tumia Zebra. Ikiwa una zcashd `wallet.dat`, fuata [Mwongozo wa Uhamishaji: zcashd hadi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd ilikuwa full node ya awali ya Zcash, iliyoendelezwa na kudumishwa na Electric Coin Company, na ilitoa utendaji wake kwa programu kupitia kiolesura cha RPC. [lightwalletd](https://github.com/zcash/lightwalletd) ni mfano wa programu iliyojengwa juu ya full node ili wasanidi programu waweze kutoa pochi nyepesi za faragha zinazofaa kwa simu za mkononi bila kuwasiliana moja kwa moja na node. Rejea: [Kitabu cha zcashd](https://zcash.github.io/zcash/).

## Kwa nini uendeshe node yako mwenyewe

- **Afya ya mtandao.** Kila node huchangia ugatuzi, husaidia kuzuia udhibiti hasidi na kuufanya mtandao uwe thabiti dhidi ya baadhi ya aina za usumbufu. DNS seeders hutoa orodha ya nodes zinazoaminika ili miamala iweze kusambazwa.
- **Uthibitishaji huru.** Unakagua kila muamala na block mwenyewe, jambo linaloepusha baadhi ya hatari za faragha zinazotokana na kutumia huduma ya mtu mwingine ikuthibitishie.
- **Miunganisho ya faragha.** Node yako mwenyewe inaweza kuunganishwa na mtandao kupitia [Tor](https://zcash.github.io/zcash/user/tor.html), na watumiaji wengine wanaweza kufikia node yako kwa faragha kupitia anwani yake ya .onion.
- **Uchimbaji.** Wachimbaji wanahitaji full node kwa ajili ya maombi ya RPC ya uchimbaji kama vile `getblocktemplate` na `getmininginfo`. Tazama [Mwongozo wa Uchimbaji](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) au ukurasa wa Jukwaa la Jamii kuhusu [WachimbajiZcash](https://forum.zcashcommunity.com/c/mining/13).
- **Data ya mtandao.** Mifano ya majukwaa: [Zcash Kichunguzi cha Blockchain](https://mainnet.zcashexplorer.app) na [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Unaweza pia kusaidia kwa kuendesha majaribio, kupendekeza maboresho na kutoa vipimo.

## Makosa ya kawaida

- Kujenga au kusakinisha zcashd na kutarajia node inayofanya kazi. zcashd ilisimamishwa ilipofikia urefu wa kusitishwa kwa matumizi na haitawashwa tena.
- Kuendesha node na kudhani pochi yako ya simu sasa inaitumia. Pochi nyepesi huendelea kuwasiliana na seva yoyote iliyosanidiwa kuitumia hadi uielekeze kwenye yako mwenyewe. Tazama [Nodes za Pochi Nyepesi](/zcash-tech/lightwallet-nodes).
- Kuendesha `zebrad` pekee na kutarajia pochi nyepesi ziunganishwe. Node inahitaji kiweka faharasa pembeni yake, ama lightwalletd au [Zaino](/zcash-tech/zaino).
- Kutafuta maombi ya RPC ya pochi kwenye node. Funguo na salio zimehamishiwa kwenye Zallet.

## Kurasa zinazohusiana

- [Zebra Full Node](/zcash-tech/zebra-full-node) - kusakinisha, kusanidi na kuendesha node inayopendekezwa
- [Zakura Node](/zcash-tech/zakura-node) - utekelezaji wa pili wa node, uliotokana na Zebra
- [Nodes za Pochi Nyepesi](/zcash-tech/lightwallet-nodes) - seva ambazo pochi nyepesi huziuliza
- [Zaino](/zcash-tech/zaino) - kiweka faharasa cha Rust kinachohudumia pochi nyepesi
- [Zinder](/zcash-tech/zinder) - kiweka faharasa cha majaribio cha Zcash Foundation kwa ajili ya Zebra na Zakura
- [Kuendesha Huduma za Zcash kwenye NixOS](/guides/zcash-nixos) - Zebra, Zakura na viweka faharasa kama huduma za NixOS zilizotengwa kwa kutumia zcash.nix
- [Zcash Usawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing) - kwa nini usawazishaji hufanya kazi jinsi unavyofanya

## Kujifunza zaidi

- [Nyaraka za Usaidizi](https://zcash.readthedocs.io/en/latest/)
- [Seva ya Discord](https://discord.gg/zcash), au wasiliana nasi kupitia [X](https://X.com/ZecHub)
