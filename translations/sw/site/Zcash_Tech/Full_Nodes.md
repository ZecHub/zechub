<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Full Nodes

Full node huhifadhi nakala kamili ya blockchain ya Zcash na hukagua kila block na muamala [transaction] mpya dhidi ya kanuni za makubaliano [consensus]. Kuendesha node yako mwenyewe kunamaanisha unathibitisha mnyororo [chain] mwenyewe badala ya kutegemea seva ya mtu mwingine.

## Kwa muhtasari

<FaqGlance items='[{"label":"Zebra · Inapendekezwa","text":"Zcash Foundation, imeandikwa kwa Rust. Utekelezaji huru. Pochi ni tofauti (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Mbadala","text":"Valar Group pamoja na Project Tachyon. Fork inayooana na makubaliano ya Zebra, pochi ni tofauti.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Imestaafishwa","text":"Electric Coin Company. Utekelezaji wa awali uliokuwa na pochi iliyojengewa ndani. Ilisimamishwa tarehe 18 Julai 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Ipi ya kutumia:** Sakinisha Zebra (`zebrad`) leo. zcashd haipatikani tena: ilisimamishwa baada ya kufikia mwisho wa kipindi cha usaidizi tarehe 18 Julai 2026, katika urefu wa block 3417100, na nodes hizo hazianzi tena. Node na pochi sasa ni programu tofauti, na Zallet huendesha kazi zake kupitia node na huhifadhi funguo.

## Usawazishaji na mahitaji

| | Zebra | Zakura |
|---|---|---|
| **Toleo jipya zaidi** | 7.0.0 (30 Okt 2026) | 1.8.3 (5 Nov 2026) |
| **Usawazishaji wa kwanza** | Kuanzia mwanzo, takriban saa 20 kulingana na ulinganisho wa Zakura wenyewe | Takriban mara 5 kwa kasi zaidi, kulingana na Zakura |
| **Mwanzo wa haraka** | Hakuna | Picha za mnyororo: hifadhi kamili ndani ya takriban dakika 37, iliyopunguzwa ndani ya chini ya dakika 2 |
| **Nafasi ya diski (mainnet)** | Takriban GB 300 na inaongezeka | Takriban GB 11 ikiwa na picha ya mnyororo iliyopunguzwa |
| **Vifaa** | Cores 4, RAM GB 16 inapendekezwa (kiwango cha chini: cores 2, GB 4) | Tazama mwongozo wa kupakua[](https://zakura.com/download/) |
| **Milango** | 8233 mainnet, 18233 testnet | Milango ileile ya itifaki |
| **Zaidi** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Kasi za usawazishaji na muda wa kuchukua picha za mnyororo kwa Zakura ni takwimu za mradi wenyewe, si matokeo ya majaribio huru.

> **Uboreshaji wa NU7:** NU7 ilianza kutumika kwenye mainnet tarehe 6 Novemba 2026 katika urefu wa block 3,543,405, na Zebra 7.0.0 inaiunga mkono. Nodes za mainnet lazima ziendeshe toleo linalounga mkono NU7 ili kufuata mnyororo wa makubaliano. Zebra 7 pia huhamisha hifadhidata yake kutoka umbizo la v28 hadi v29 inapowashwa kwa mara ya kwanza, bila kuhitaji kusawazisha upya, lakini Zebra 6.x haiwezi kusoma v29, kwa hiyo kurejea kwenye toleo la awali kunahitaji usawazishaji kamili upya. Hifadhi nakala ya saraka ya `state/v28` kabla ya kuboresha. Angalia matoleo ya [Zebra](https://github.com/ZcashFoundation/zebra/releases) ili kupata toleo la sasa.

## Kazi ya full node

Full node huendesha nakala kamili ya blockchain na kukupa ufikiaji wa vipengele vya itifaki. Huhifadhi rekodi kamili ya kila muamala tangu mwanzo, kwa hiyo inaweza kuthibitisha uhalali wa miamala na blocks mpya zinapoongezwa.

## Utekelezaji

### Zebra

Zebra ni full node huru, iliyo tayari kutumika katika uzalishaji, iliyoundwa na Zcash Foundation na kuandikwa kwa Rust. Huthibitisha blocks na miamala, hushiriki katika mtandao wa peer-to-peer na hutoa kiolesura cha RPC kwa programu.

Pochi ni kipengele tofauti: [Zallet](https://github.com/zcash/zallet) huendesha kazi zake kupitia node ya Zebra na hushughulikia funguo na salio. Hii inachukua nafasi ya zcashd, iliyounganisha node na pochi katika mchakato mmoja.

Ili kuhudumia pochi nyepesi za faragha, node huendeshwa pamoja na indexer: [lightwalletd](https://github.com/zcash/lightwalletd) iliyoanzishwa, au [Zaino](/zcash-tech/zaino) mpya zaidi.

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Kitabu cha Zebra](https://zebra.zfnd.org), kwa maelekezo ya usanidi
- [Zebra Full Node](/zcash-tech/zebra-full-node): hatua za usakinishaji, usanidi na mahitaji ya vifaa

### Zakura

Zakura ni full node ya pili inayoendana na makubaliano, iliyotokana na Zebra na kuendelezwa na Valar Group pamoja na Project Tachyon. Hufuata kanuni zilezile za itifaki na huongeza usawazishaji wa haraka zaidi, upunguzaji wa blocks na safu ya uoanifu wa RPC ya zcashd. Tazama [Zakura Node](/zcash-tech/zakura-node).

### zcashd (imesitishwa)

> **zcashd imestaafishwa.** Electric Coin Company [ilitangaza kusitishwa kwa matumizi](https://z.cash/support/zcashd-deprecation/). Kusimamishwa kiotomatiki baada ya mwisho wa kipindi cha usaidizi kulifanyika tarehe 18 Julai 2026, katika urefu wa block 3417100: kila node ya zcashd 6.20.0 ambayo haikubadilishwa ilizimwa katika urefu huo na inakataa kuwashwa tena, na programu hii haiungi mkono NU6.3. Tumia Zebra. Ikiwa una zcashd `wallet.dat`, fuata [Mwongozo wa Uhamishaji: zcashd hadi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd ilikuwa full node ya kwanza ya Zcash, iliyotengenezwa na kudumishwa na Electric Coin Company, na ilitoa utendaji wake kwa programu kupitia kiolesura cha RPC. [lightwalletd](https://github.com/zcash/lightwalletd) ni mfano wa programu iliyojengwa juu ya full node ili wasanidi programu waweze kutoa pochi nyepesi za faragha zinazofaa kwa simu za mkononi bila kuwasiliana moja kwa moja na node. Rejelea: [Kitabu cha zcashd](https://zcash.github.io/zcash/).

## Kwa nini uendeshe node yako mwenyewe

- **Afya ya mtandao.** Kila node huchangia ugatuzi, husaidia kuzuia udhibiti wa upande hasimu na huufanya mtandao uweze kustahimili baadhi ya aina za hitilafu. DNS seeders hutoa orodha ya nodes za kuaminika ili miamala iweze kusambazwa.
- **Uthibitishaji huru.** Unakagua kila muamala na block mwenyewe, jambo linalozuia baadhi ya hatari za faragha zinazotokana na kutumia huduma ya mtu mwingine kukuthibitishia.
- **Miunganisho ya faragha.** Node yako mwenyewe inaweza kuunganishwa kwenye mtandao kupitia [Tor](https://zcash.github.io/zcash/user/tor.html), kisha watumiaji wengine wanaweza kufikia node yako kwa faragha kupitia anwani yake ya .onion.
- **Uchimbaji.** Wachimbaji wanahitaji full node kwa maombi ya RPC ya uchimbaji kama vile `getblocktemplate` na `getmininginfo`. Tazama [Mwongozo wa Uchimbaji](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) au ukurasa wa Jukwaa la Jumuiya kuhusu [Zcash Miners](https://forum.zcashcommunity.com/c/mining/13).
- **Data ya mtandao.** Mifano ya mifumo: [Zcash Block Explorer](https://mainnet.zcashexplorer.app) na [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Unaweza pia kusaidia kwa kufanya majaribio, kupendekeza maboresho na kutoa vipimo.

## Makosa ya kawaida

- Kujenga au kusakinisha zcashd ukitarajia kupata node inayofanya kazi. zcashd ilisimamishwa ilipofikia urefu wa block wa kusitishwa kwa matumizi na haitawashwa tena.
- Kuendesha node na kudhani kuwa pochi yako ya simu sasa inaitumia. Pochi nyepesi huendelea kuwasiliana na seva yoyote ambayo imesanidiwa kuitumia hadi uielekeze kwenye node yako mwenyewe. Tazama [Nodes za Lightwallet](/zcash-tech/lightwallet-nodes).
- Kuendesha `zebrad` pekee na kutarajia pochi nyepesi ziunganishwe. Node inahitaji indexer pembeni yake, iwe lightwalletd au [Zaino](/zcash-tech/zaino).
- Kutafuta huduma za RPC za pochi kwenye node. Funguo na salio zimehamishiwa kwenye Zallet.

## Kurasa zinazohusiana

- [Zebra Full Node](/zcash-tech/zebra-full-node) - kusakinisha, kusanidi na kuendesha node inayopendekezwa
- [Zakura Node](/zcash-tech/zakura-node) - utekelezaji wa pili wa node, uliotokana na Zebra
- [Nodes za Lightwallet](/zcash-tech/lightwallet-nodes) - seva ambazo pochi nyepesi huziuliza taarifa
- [Zaino](/zcash-tech/zaino) - indexer ya Rust inayohudumia pochi nyepesi
- [Zinder](/zcash-tech/zinder) - indexer ya majaribio ya Zcash Foundation ya Zebra na Zakura
- [Kuendesha huduma za Zcash kwenye NixOS](/guides/zcash-nixos) - Zebra, Zakura na indexers kama huduma za NixOS zilizotengwa kwa kutumia zcash.nix
- [Zcash Usawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing) - kwa nini usawazishaji hufanya kazi jinsi unavyofanya

## Kujifunza zaidi

- [Nyaraka za usaidizi](https://zcash.readthedocs.io/en/latest/)
- [Seva ya Discord](https://discord.gg/zcash), au wasiliana nasi kupitia [X](https://X.com/ZecHub)
