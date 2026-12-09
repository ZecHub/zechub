<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor da I2P

Tor da I2P hanyoyi ne guda biyu da ke ɓoye inda zirga-zirgar bayananka ke fitowa. Wannan shafi ya bayyana bambancinsu, yadda za ku bi da wallet ɗin Zcash ta hanyar Tor, da abin da ba zai yiwu ba a yau ga nodes na Zcash.

> **Amsa a taƙaice.** Tor ita ce hanya mafi dacewa don ɓoye asalin haɗin wallet ko yin lilo a yanar gizo. Babu node na Zcash na yanzu da ke magana da I2P. Ba a tallafa wa tafiyar da node ta hanyar Tor a yanzu: zcashd ya kai ƙarshen lokacin tallafawa a ranar 18 ga Yuli, 2026, kuma har yanzu an kashe fasalin Tor na Zebra a babbar manhajar. Tor yana ɓoye *inda kuke*, ba *abin da kuke yi a kan blockchain* ba, don haka mu'amalar kudi bayyane ga jama'a [transparent] tana nan a fili.

## Kwatanta Tor da I2P

| | Tor | I2P |
| --- | --- | --- |
| Menene shi | Hanyar sadarwa da ke tura zirga-zirgar bayananka ta hanyar relays guda uku | Hanyar sadarwa mai rufaffen bayanai gaba ɗaya, wadda ke aiki tsakanin takwarorinsu |
| Yana iya isa ga yanar gizo ta yau da kullum | Eh, har da ayyukan onion | A'a, an gina ta ne domin ayyukan da ke cikin I2P (imel, hira, torrents) |
| Tallafin Zcash | Wallets na iya haɗawa ta cikinta; duba ƙasa | Babu node na Zcash na yanzu da ke tallafa mata |
| Mafi dacewa don | Ɓoye asalin haɗin wallets da yin lilo a yanar gizo | Isa ga shafuka da ayyuka ba tare da bayyana adireshin karbar kudi ɗinka ba |

Don cikakken kwatantawa, duba [kwatancin aikin I2P da Tor](https://geti2p.net/en/comparison/tor), da kuma shafin [Privacy Guides game da Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) hanyar sadarwa ce ta wakili. Manhajoji suna haɗuwa ta cikinta, sannan ana tura zirga-zirgar bayanansu ta hanyar hanyar sadarwar Tor, wadda ke ɓoye adireshin IP na mai amfani daga shafuka da sabarorin da yake hulɗa da su.

### Bi da wallet na wayar hannu ta hanyar Tor tare da Orbot

Orbot wata hanyar sadarwa ta sirri ta kama-da-wane (VPN) ce kyauta, wadda aka ƙera wa wayoyin hannu don tura zirga-zirgar bayanai daga dukkan manhajojin da ke na'urarka ta hanyar hanyar sadarwar Tor.

Ku bi waɗannan umarnin don bi da wallet na Zcash ta hanyar Tor. Ku lura cewa ba a ci gaba da kula da YWallet, wadda tsoffin sigogin wannan jagora suka yi amfani da ita, kuma ba za ta bi hanyar sadarwar ba bayan Ironwood, don haka ku zaɓi wallet da ake ci gaba da kula da ita daga shafin [Wallets](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Install Orbot">

Ku sauke sannan ku girka*Orbot* daga shagon manhajoji.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Bayan girkawa, saƙon gaisuwa zai bayyana. Ku ci gaba zuwa shafin farko na *Orbot* sannan ku danna *'Tor Enabled Apps'.*

</PointItem>

<PointItem n="3" title="Select your wallet">

Wannan zai buɗe wani shafi a kan allon da ke nuna manhajojin da suka dace da Tor. Ku nemo wallet ɗin Zcash ɗinku a cikin jerin kuma ku tabbatar an zaɓe ta.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Wata buƙatar haɗi don saita VPN za ta bayyana, wadda za ta ba da damar *Orbot* ya sa ido kan zirga-zirgar bayanan hanyar sadarwa. *Orbot* zai fara aiki da zarar an amince da wannan izini.

</PointItem>

<PointItem n="5" title="Check the connection">

Ku duba taskbar ko shafin farko na Orbot don tabbatar da cewa Tor yana aiki. Za ku ga an tabbatar da hakan idan rubutun “An haɗa da hanyar sadarwar Tor” ya bayyana.

</PointItem>

</PointList>

*Lura: Idan hanyar sadarwar wayarku ta toshe Tor, za ku iya amfani da uwar gadar musayar kadarorin Blockchain a matsayin wata hanyar haɗi.*

### Sanya Tor a kwamfuta

* Ana iya sauke burauzar Tor daga shafin yanar gizon hukuma; za ku iya shiga ta hanyar [nan](https://download.torproject.org/).

 Hanya mafi sauƙi ta sanya Tor ita ce ta amfani da Tor Browser Bundle. Idan kun fi son girkawa ba tare da yanayin zane ba, za ku iya girka daemon na Tor dabam. 

*Lura: A tsarin farko, bundle na burauzar Tor yana buɗe mai sauraron SOCKS a tcp/9150, yayin da daemon na Tor ke buɗe mai sauraron SOCKS a tcp/9050.*

* Ku duba [umarnin girkawa](https://support.torproject.org/little-t-tor/getting-started/installing/) na musamman ga tsarin aiki naku, kamar yadda Tor Project ya bayar.

## I2P

[Aikin Intanet Marar Ganuwa](https://geti2p.net/en/about/intro) yana ɓoye abubuwan da ke cikin saƙonni, inda suka fito da inda za su je daga masu sa ido.

### Sanya I2P

Akwai nau'ikan aiwatarwa guda biyu. Asalin [Java I2P](https://geti2p.net/en/download) yana aiki a kan Windows, macOS, Linux da Android. [i2pd](https://i2pd.website/), wanda aka rubuta da C++, ya fi sauƙi kuma shi ne zaɓin da aka fi amfani da shi a kan sabar ko na'urar da ba ta da ƙarfi sosai.

Da zarar ya fara aiki, I2P yana buɗe na'urar sarrafawa ta cikin gida a `127.0.0.1:7657` da proxies a `127.0.0.1:4444` (HTTP) da `127.0.0.1:4447` (SOCKS). Ku yi tsammanin zai ɗauki mintuna da dama a farkon farawa: I2P dole ne ya gina tunnels ta hanyar hanyar sadarwar kafin wani abu ya yi aiki, kuma yana ƙara sauri muddin ya ci gaba da kasancewa a kan layi.

### I2P da Zcash

Ku sani cewa **babu node na Zcash na yanzu da ke magana da I2P kai tsaye.** Zebra ba shi da tallafin I2P, haka ma zcashd. Idan kuka ga jagora da ke ikirarin cewa ana iya tafiyar da node na Zcash ta I2P, yana bayyana abin da manhajar ba ta yi.

Abin da I2P ke da amfani da gaske a nan shi ne duk abin da ya shafi wallet: isa ga shafi, dandalin tattaunawa ko wani sabis ba tare da bayyana adireshin karbar kudi ɗinku ba. Don ɓoye asalin haɗin wallet ɗin kanta, Tor ita ce hanya mafi dacewa a yau, kuma sassan da ke ƙasa sun yi bayani a kanta.

## Tafiyar da node ta hanyar Tor

Wannan shi ne ɓangaren da ya fi sauyawa, kuma amsar gaskiya ita ce a halin yanzu ya fi wahala fiye da da.

**zcashd ya daina aiki.** Ya kai ƙarshen lokacin tallafawa kuma ya tsaya a ranar 18 ga Yuli, 2026, a tubalin bayanai na 3,417,100. Ba zai sake farawa ba, shafinsa na saukewa yana mayar da kuskuren 404, kuma ba a sake samar da ma'ajiyar apt ba. Duk wani umarni da ke gaya muku ku tafiyar da `zcashd -proxy=127.0.0.1:9050` ba ya aiki ga komai yanzu.

**Zebra ma ba zai iya yin hakan ba tukuna.** Zebra shi ne node da ake ci gaba da kula da shi, kuma crate ɗin sadarwarsa yana ƙunshe da lambar haɗin kai tsaye don Tor, amma an yi sharhi a kan wannan fasalin a cikin `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

Takardun bayanin crate ɗin sun bayyana hakan kai tsaye: *“A halin yanzu an kashe haɗin Tor har sai an sabunta dogaron `x25519-dalek v1.2.0` na `arti-client`.”* An yi sharhi a kan aikin `connect_isolated_tor` tare da shi. Don haka, a yau babu wata hanya da ake tallafawa ta tafiyar da node na Zcash ta hanyar Tor.

Idan kuna buƙatar ɓoye asalin node a yanzu, hanya mai aiki ita ce sanya dukkan na'urar a bayan Tor ko VPN a matakin tsarin aiki maimakon saita node ɗin kanta. Wannan yana kare wurin da kuke a kan hanyar sadarwa ba tare da dogaro da fasalolin node da ba a gina su ba.

## Abin da za ku iya yi har yanzu a yau

- **Ku bi da wallet ɗinku ta hanyar Tor** tare da Orbot a wayar hannu, kamar yadda aka bayyana a sama. Wannan ita ce hanya mafi dacewa ga yawancin mutane, kuma tana ɓoye adireshin IP ɗinku daga sabar lightwalletd da wallet ɗinku ke magana da ita
- **Ku yi amfani da Tor Browser** don masu binciken tubalin bayanai, dandalin tattaunawa da duk wani abu da ba ku so a danganta ku da shi ta adireshin karbar kudi
- **Ku tuna abin da Tor ba ya ɓoyewa.** Yana ɓoye wurin da kuke a kan hanyar sadarwa, ba ayyukanku a kan blockchain ba. Aika daga adireshin karbar kudi bayyane ga jama'a har yanzu a fili yake, kuma canja daraja tsakanin Rukunin ZEC masu kariya ta sirri [Shielded Pools] har yanzu yana bayyana adadin. Ku duba [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) don ganin abin da ke ci gaba da kasancewa a bayyane

## Shafuka masu alaƙa

- [VPN da DVPN](/privacy-tools/vpn-and-dvpn): Madadin VPN da yadda suka bambanta
- [Masu binciken yanar gizo](/privacy-tools/web-browsers): Ƙarfafa tsaron burauza don sirrin kudi [privacy] na yau da kullum
- [Arti](/privacy-tools/arti-tor): Manhajar abokin ciniki ta Tor Project ta Rust
- [Manhajojin saƙo masu tsaro](/privacy-tools/secure-messengers): Kayan aikin sadarwa masu zaman kansu
- [Abin da mai binciken tubalin bayanai zai iya gani](/zcash-tech/what-a-block-explorer-can-see): Abin da sirri a matakin hanyar sadarwa ke karewa da abin da ba ya karewa
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools): Abin da ke ci gaba da kasancewa a bayyane a kan blockchain duk da ɓoye asalin hanyar sadarwa
