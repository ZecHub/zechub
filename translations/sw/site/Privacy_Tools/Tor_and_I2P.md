<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor na I2P

Tor na I2P ni mitandao miwili inayoficha mahali trafiki yako inakotoka. Ukurasa huu unaeleza jinsi inavyotofautiana, jinsi ya kuelekeza pochi [wallet] ya Zcash kupitia Tor, na mambo ambayo hayawezekani kwa sasa kwa node za Zcash.

> **Jibu fupi.** Tor ndiyo chaguo linalofaa zaidi kwa kuficha utambulisho wa muunganisho wa pochi au kuvinjari. Hakuna node ya sasa ya Zcash inayotumia I2P. Kuendesha node kupitia Tor hakutumiki kwa sasa: zcashd ilifikia mwisho wa kipindi cha usaidizi tarehe 18 Julai 2026, na kipengele cha Tor cha Zebra bado kimezimwa kwenye toleo la awali. Tor huficha *ulipo*, si *unachofanya kwenye mnyororo*, kwa hiyo miamala ya uwazi [transparent transactions] hubaki hadharani.

## Ulinganisho wa Tor na I2P

| | Tor | I2P |
| --- | --- | --- |
| Ni nini | Mtandao unaopitisha trafiki yako kupitia relay tatu | Mtandao wa overlay wa peer-to-peer uliosimbwa fiche kikamilifu |
| Hufikia wavuti ya kawaida | Ndiyo, pamoja na huduma za onion | Hapana, umeundwa kwa ajili ya huduma ndani ya I2P (barua pepe, gumzo, torrents) |
| Usaidizi wa Zcash | Pochi zinaweza kuunganishwa kupitia mtandao huu; tazama hapa chini | Hakuna node ya sasa ya Zcash inayounga mkono |
| Unafaa zaidi kwa | Kuficha utambulisho wa miunganisho ya pochi na kuvinjari | Kufikia tovuti na huduma bila kufichua anwani [address] yako |

Kwa ulinganisho wa kina, tazama [ulinganisho wa mradi wa I2P na Tor](https://geti2p.net/en/comparison/tor), na ukurasa wa [Privacy Guides kuhusu Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) ni mtandao wa proksi. Programu huunganishwa kupitia mtandao huu, na trafiki yake hupitishwa kupitia mtandao wa Tor, ambao huficha anwani ya IP ya mtumiaji dhidi ya tovuti na seva anazowasiliana nazo.

### Elekeza pochi ya simu kupitia Tor kwa kutumia Orbot

Orbot ni mtandao pepe binafsi (VPN) usiolipishwa, ulioundwa kwa ajili ya simu mahiri, unaoelekeza trafiki kutoka programu zote kwenye kifaa chako kupitia mtandao wa Tor.

Fuata maelekezo haya ili kuelekeza pochi ya Zcash kupitia Tor. Kumbuka kuwa YWallet, iliyotumiwa katika matoleo ya awali ya mwongozo huu, haitunzwI tena na haitafuata mtandao baada ya Ironwood, kwa hiyo chagua pochi inayotunzwa kutoka kwenye ukurasa wa [Wallets](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Install Orbot">

Pakua na usakinishe*Orbot* kutoka kwenye duka la programu.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Baada ya usakinishaji, ujumbe wa salamu utaonekana. Endelea hadi ukurasa wa mwanzo wa *Orbot* na ubofye *'Tor Enabled Apps'.*

</PointItem>

<PointItem n="3" title="Select your wallet">

Ukurasa utaonekana kwenye skrini ukionyesha programu zinazooana na Tor. Tafuta pochi yako ya Zcash kwenye orodha na uhakikishe kuwa imechaguliwa.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Ombi la kuunganisha ili kusanidi VPN litaonekana, likiruhusu *Orbot* kufuatilia trafiki ya mtandao. *Orbot* itaanza kufanya kazi baada ya ruhusa hii kuidhinishwa.

</PointItem>

<PointItem n="5" title="Check the connection">

Angalia upau wa kazi au ukurasa wa mwanzo wa Orbot ili kuthibitisha kuwa Tor inafanya kazi. Hili litathibitishwa utakapoona 'Imeunganishwa kwenye mtandao wa Tor'.

</PointItem>

</PointList>

*Dokezo: Ikiwa Tor imezuiwa na mtandao wa simu yako, unaweza kutumia Seva ya Daraja [bridge] kama njia mbadala ya kuunganisha.*

### Sakinisha Tor kwenye kompyuta

* Kivinjari cha Tor kinaweza kupakuliwa kutoka kwenye tovuti rasmi. Unaweza kufikia kiungo [hapa](https://download.torproject.org/).

 Njia rahisi zaidi ya kusakinisha Tor ni kupitia Kifurushi cha Kivinjari cha Tor. Ukipendelea usakinishaji usio na kiolesura, unaweza kusakinisha daemon ya Tor kando.

*Dokezo: Kwa chaguo-msingi, Kifurushi cha Kivinjari cha Tor hufungua kisikilizaji cha SOCKS kwenye tcp/9150, na daemon ya Tor hufungua kisikilizaji cha SOCKS kwenye tcp/9050.*

* Rejelea [maelekezo ya usakinishaji](https://support.torproject.org/little-t-tor/getting-started/installing/) maalum kwa mfumo wako wa uendeshaji, yaliyotolewa na Mradi wa Tor.

## I2P

[Mradi wa Mtandao Usioonekana](https://geti2p.net/en/about/intro) huficha maudhui, chanzo na mahali ujumbe unakopelekwa dhidi ya watazamaji.

### Sakinisha I2P

Kuna utekelezaji miwili. [Java I2P](https://geti2p.net/en/download) ya awali hutumika kwenye Windows, macOS, Linux na Android. [i2pd](https://i2pd.website/), iliyoandikwa kwa C++, ni nyepesi zaidi na ndiyo chaguo la kawaida kwenye seva au mashine isiyo na nguvu nyingi.

Inapoanza kufanya kazi, I2P hufungua kiweko cha ndani kwenye `127.0.0.1:7657` na proksi kwenye `127.0.0.1:4444` (HTTP) na `127.0.0.1:4447` (SOCKS). Tarajia kuchukua dakika kadhaa inapoanza kwa mara ya kwanza: I2P inahitaji kujenga vichuguu kupitia mtandao kabla ya kitu chochote kufanya kazi, na huwa ya haraka zaidi kadiri inavyokaa mtandaoni.

### I2P na Zcash

Fahamu kuwa **hakuna node ya sasa ya Zcash inayotumia I2P moja kwa moja.** Zebra haina usaidizi wa I2P, na vivyo hivyo zcashd. Ukiona mwongozo unaodai kuelekeza node ya Zcash kupitia I2P, unaeleza jambo ambalo programu hiyo haiwezi kufanya.

I2P hufaa kwa mambo yote yanayohusu pochi: kufikia tovuti, jukwaa au huduma bila kufichua anwani yako. Ili kuficha utambulisho wa muunganisho wa pochi yenyewe, Tor ndilo chaguo linalofaa zaidi kwa sasa, na sehemu zilizo hapa chini zinaeleza zaidi kulihusu.

## Endesha node kupitia Tor

Hii ndiyo sehemu iliyobadilika zaidi, na jibu la kweli ni kwamba kwa sasa ni vigumu zaidi kuliko ilivyokuwa awali.

**zcashd haipo tena.** Ilifikia mwisho wa kipindi cha usaidizi na kusimama tarehe 18 Julai 2026 kwenye block 3,417,100. Haitaanza tena, ukurasa wake wa kupakua unarejesha hitilafu ya 404, na hazina ya apt haitolewi tena. Maelekezo yoyote yanayokuambia uendeshe `zcashd -proxy=127.0.0.1:9050` hayatumiki tena.

**Zebra bado haiwezi kufanya hivyo.** Zebra ndiyo node inayotunzwa, na crate yake ya mtandao ina msimbo wa miunganisho iliyotengwa kwa ajili ya Tor, lakini kipengele hicho kimeondolewa maoni katika `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

Hati za crate hiyo zinasema jambo hilo waziwazi: *"Miunganisho ya Tor imezimwa kwa sasa hadi utegemezi wa `x25519-dalek v1.2.0` wa `arti-client` utakaposasishwa."* Kazi ya `connect_isolated_tor` pia imeondolewa maoni pamoja na kipengele hicho. Kwa hiyo, kwa sasa hakuna njia inayoungwa mkono ya kuendesha node ya Zcash kupitia Tor.

Ikiwa unahitaji kuficha utambulisho wa node sasa, njia inayowezekana ni kuweka mashine nzima nyuma ya Tor au VPN katika kiwango cha mfumo wa uendeshaji badala ya kusanidi node yenyewe. Hii hulinda mahali mtandao wako ulipo bila kutegemea vipengele vya node ambavyo havijajengwa.

## Mambo ambayo bado unaweza kufanya leo

- **Elekeza pochi yako kupitia Tor** kwa kutumia Orbot kwenye simu, kama ilivyoelezwa hapo juu. Hili ndilo chaguo linalofaa zaidi kwa watu wengi, na huficha anwani yako ya IP dhidi ya seva ya lightwalletd ambayo pochi yako huwasiliana nayo
- **Tumia Kivinjari cha Tor** kwa vivinjari vya block, majukwaa na mambo mengine yoyote ambayo hutaki yahusishwe na anwani yako
- **Kumbuka kuwa Tor haifichi kila kitu.** Huficha utambulisho wa mahali mtandao wako ulipo, si shughuli zako za on-chain. Kutuma kutoka kwenye anwani ya uwazi bado huonekana hadharani, na thamani inayovuka kati ya mabwawa ya faragha [shielded pools] bado huchapisha kiasi. Tazama [Mabwawa ya Faragha](/using-zcash/shielded-pools) ili ujue mambo yanayoendelea kuonekana

## Kurasa zinazohusiana

- [VPN na DVPN](/privacy-tools/vpn-and-dvpn): njia mbadala za VPN na ulinganisho wake
- [Vivinjari vya Wavuti](/privacy-tools/web-browsers): kuimarisha usalama wa kivinjari kwa faragha ya kila siku
- [Arti](/privacy-tools/arti-tor): kiteja cha Rust cha Mradi wa Tor
- [Programu Salama za Kutumiana Ujumbe](/privacy-tools/secure-messengers): vifaa vya mawasiliano ya faragha
- [Mambo Ambayo Kichunguzi cha Block Kinaweza Kuona](/zcash-tech/what-a-block-explorer-can-see): mambo ambayo faragha ya kiwango cha mtandao hulinda na isiyolinda
- [Mabwawa ya Faragha](/using-zcash/shielded-pools): mambo yanayoendelea kuonekana kwenye on-chain hata kukiwa na ufichaji wa utambulisho katika kiwango cha mtandao
