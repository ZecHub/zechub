<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>


# Dalilin da Sirri Ke Da Muhimmanci

## A Taƙaice

- **Tor** yana bi da zirga-zirgar bayananku ta relays guda uku, kuma yana aiki da yanar gizo ta yau da kullum da kuma ayyukan onion — a yau shi ne zaɓi mafi amfani don ɓoye asalin haɗin wallet da binciken yanar gizo
- **I2P** cibiyar sadarwa ce ta rufaffen bayanai gaba ɗaya, ta tsara sadarwar kai tsaye tsakanin na'urori (peer-to-peer) kuma an ƙera ta ne don ayyukanta na cikin gida; **babu wata Zcash node ta yanzu da ke magana da I2P kai tsaye**
- **A wayar hannu:** Ku bi da zirga-zirgar wallet na Zcash ta Tor da dannawa kaɗan ta amfani da Orbot (…Tor Apps Masu Kunna)
- **Ba zai yiwu a yanzu a sarrafa node ta Zcash ta Tor ba:** `zcashd` ya kai ƙarshen lokacin tallafi a ranar 18 ga Yuli, 2026, kuma fasalin Tor na Zebra har yanzu a kashe yake a sigar tushe
- Tor yana ɓoye *inda kuke*, ba *abin da kuke yi a kan blockchain* ba — mu'amalar kudi na bayyane ga jama'a suna nan a bainar jama'a

A wannan zamanin dijital, kare [sirrin kudi](https://www.privacyguides.org/en/) ya ƙara zama muhimmi sosai. Ko da yake wasu na iya ganin cewa sirri ya zama abin da ba za a iya samu ba, hakan ba gaskiya ba ne. Sirrinku yana cikin haɗari, kuma ya kamata ya zama abin damuwa. Sirri yana da muhimmanci sosai domin yana da alaƙa da iko, kuma yana da matuƙar muhimmanci a tabbatar ana amfani da wannan iko cikin alhaki.

## Fasahar Tor da I2P

## Tor

[Tor](https://www.privacyguides.org/en/tor/?h=tor) kayan aiki ne na wakili (proxy) da ke amfani da cibiyar sadarwar Tor don kafa haɗi ga manhajoji. Tor yana yin haka ne ta hanyar bi da zirga-zirgar bayanansu ta Tor, wanda ke ƙara kare [sirrin kudi da ɓoye asali](https://www.torproject.org/) na waɗannan manhajoji.

## Cibiyar Sadarwar I2P

Cibiyar sadarwar I2P, wadda kuma aka sani da [Aikin Intanet Marar Ganuwa](https://geti2p.net/en/about/intro), cibiyar sadarwa ce ta rufaffen bayanai gaba ɗaya, ta tsara sadarwar kai tsaye tsakanin na'urori. Tana tabbatar da cewa abubuwan da ke cikin saƙonni, tushensu da inda za su je, sun ɓuya daga masu sa ido. A wasu kalmomi, babu wanda zai iya ganin inda zirga-zirgar ta fito ko inda za ta, ko ainihin abubuwan da ke cikin saƙonnin da ake aikawa. Rufaffen bayanan da I2P ke amfani da shi yana tabbatar wa masu amfani da shi da babban matakin sirri da ɓoye asali.

### Shigar da I2P

Akwai nau'ikan aiwatarwa guda biyu. Na asali, [Java I2P](https://geti2p.net/en/download), yana aiki a kan Windows, macOS, Linux da Android. [i2pd](https://i2pd.website/), wanda aka rubuta da C++, ya fi sauƙi kuma shi aka fi zaɓa a kan uwar garke ko na'ura mai ƙaramin ƙarfi.

Da zarar ya fara aiki, I2P yana buɗe na'urar sarrafawa ta gida a `127.0.0.1:7657` da proxies a `127.0.0.1:4444` (HTTP) da `127.0.0.1:4447` (SOCKS). Ku yi tsammanin zai ɗauki mintuna da dama a farkon farawa: I2P sai ya gina ramuka ta cikin cibiyar sadarwar kafin komai ya yi aiki, kuma saurin yana ƙaruwa yayin da ya daɗe a kunne.

### Amfani da I2P tare da Zcash

Ku sani cewa **babu wata Zcash node ta yanzu da ke magana da I2P kai tsaye.** Zebra ba ya tallafa wa I2P, haka ma zcashd. Idan kuka ga jagora da ke iƙirarin cewa yana tafiyar da node ta Zcash a kan I2P, yana bayanin abin da manhajar ba ta yi ba.

Abin da I2P yake da amfani sosai a kai a nan shi ne duk abubuwan da suka shafi wallet: ziyartar shafi, dandalin tattaunawa ko wani sabis ba tare da bayyana adireshin karbar kudinku ba. Don ɓoye asalin haɗin wallet ɗin kansa, Tor shi ne zaɓi mafi amfani a yau, kuma sassan da ke ƙasa sun yi bayani a kansa.

## Tor da I2P suna da wasu siffofi iri ɗaya, amma akwai manyan bambance-bambance a tsakaninsu. 

Dukansu, Tor da I2P, cibiyoyin sadarwa ne na rarraba iko, masu ɓoye asali kuma na sadarwar kai tsaye tsakanin na'urori, amma I2P yana ba da matakan tsaro mafi girma idan aka kwatanta da Tor. Duk da haka, an ƙera I2P musamman don shiga ayyuka kamar imel, hira da sauke fayilolin torrent a cikin cibiyar sadarwarsa, kuma ba za a iya amfani da shi don shiga intanet na yau da kullum ba. A gefe guda kuma, Tor yana ba masu amfani damar shiga yanar gizo mai zurfi kamar I2P, amma kuma yana aiki a matsayin burauzar yau da kullum don shiga shafukan yanar gizo na bayyane.

*Lura: Don ƙarin bayani kan kamanceceniya da bambance-bambancen Tor da I2P, ku ziyarci [nan](https://geti2p.net/en/comparison/tor)*

## Bi da zirga-zirgar wallet ta wayar hannu ta Tor tare da Orbot

Orbot cibiyar sadarwa ce ta sirri ta kama-da-wane (VPN) kyauta, an ƙera ta don wayoyin zamani, kuma tana bi da zirga-zirgar duk manhajojin da ke kan na'urarku ta hanyar cibiyar sadarwar Tor.

Ku bi waɗannan umarnin don bi da zirga-zirgar wallet na Zcash ta Tor. Ku lura cewa YWallet, wanda tsofaffin sigogin wannan jagora suka yi amfani da shi, ba a kula da shi kuma ba zai bi hanyar sadarwar ba bayan Ironwood, saboda haka ku zaɓi wallet da ake kula da shi daga shafin [Wallets](/using-zcash/wallets).

1.  Ku sauke kuma ku girka *Orbot* daga shagon manhajoji.

2.  Bayan girkawa, saƙon gaisuwa zai bayyana. Ku ci gaba zuwa shafin farko na *Orbot* sannan ku danna *'Manhajojin da Tor ta kunna'.*              

3. Wannan zai buɗe shafi a kan allo wanda ke nuna manhajojin da suka dace da Tor. Ku nemo wallet na Zcash a cikin jerin sannan ku tabbatar an zaɓe shi.

4. Buƙatar haɗi don saita VPN za ta bayyana, kuma hakan zai ba *Orbot* damar sa ido kan zirga-zirgar hanyar sadarwa. *Orbot* zai fara aiki da zarar an amince da wannan izini. 

5. Ku duba sandar ayyuka ko shafin farko na Orbot don tabbatar da cewa Tor yana aiki. Za ku ga an tabbatar da hakan idan saƙon …An haɗa da cibiyar sadarwar Tor… ya bayyana.

*Lura: Idan cibiyar sadarwar wayarku ta toshe Tor, za ku iya amfani da uwar garken gada a matsayin wata hanya ta haɗi.*


## Shigar da Tor a PC ko kwamfutar tebur

* Ana iya sauke burauzar Tor daga shafin yanar gizon hukuma; za ku iya shiga ta hanyar [nan](https://download.torproject.org/).

 Hanya mafi sauƙi ta girka Tor ita ce ta amfani da Kunshe-kunshe na Burauzar Tor. Idan kun fi son girkawa ba tare da zane-zanen mu'amala ba, za ku iya girka manhajar bango ta Tor dabam. 

*Lura: Ta tsohuwa, kunshin burauzar Tor yana buɗe mai sauraron SOCKS a tcp/9150, kuma manhajar bango ta Tor tana buɗe mai sauraron SOCKS a tcp/9050.*

* Ku duba [umarnin girkawa](https://support.torproject.org/little-t-tor/getting-started/installing/) na musamman ga tsarin aiki naku, kamar yadda Tor Project ya bayar.

## Gudanar da node ta Tor

Wannan shi ne ɓangaren da ya fi sauyawa, kuma amsar gaskiya ita ce a halin yanzu ya fi wahala fiye da da.

**zcashd ya daina aiki.** Ya kai ƙarshen lokacin tallafi kuma ya tsaya a ranar 18 ga Yuli, 2026, a tubalin bayanai na 3,417,100. Ba zai sake farawa ba, shafin saukarsa yana mayar da kuskuren 404, kuma ba a ci gaba da samar da ma'ajiyar apt. Duk wani umarni da ke gaya muku ku yi aiki da `zcashd -proxy=127.0.0.1:9050` ba ya aiki da komai kuma.

**Zebra ba zai iya yin hakan ba tukuna.** Zebra ita ce node da ake kula da ita, kuma kunshin sadarwarta yana ɗauke da lambar haɗi ta keɓe don Tor, amma an kashe fasalin a cikin lambar `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

Takardun bayanin kunshin sun faɗi haka a sarari: *…An kashe haɗin Tor a halin yanzu har sai an sabunta abin dogaron `x25519-dalek v1.2.0` na `arti-client`…. An yi sharhi don kashe aikin `connect_isolated_tor` ma. Don haka babu wata hanya da ake tallafawa a yau ta tafiyar da node na Zcash ta Tor.

Idan kuna buƙatar ɓoye asalin node a yanzu, hanya mai amfani ita ce sanya kwamfutar gaba ɗaya a bayan Tor ko VPN a matakin tsarin aiki, maimakon saita node ɗin kanta. Hakan yana kare wurin da kuke a cibiyar sadarwa ba tare da dogaro da fasalolin node da ba a gina su ba.

### Abin da za ku iya yi har yanzu a yau

- **Ku bi da zirga-zirgar wallet ɗinku ta Tor** tare da Orbot a wayar hannu, kamar yadda aka bayyana a sama. Wannan ita ce hanya mafi amfani ga mafi yawan mutane, kuma tana ɓoye adireshin IP ɗinku daga uwar garken lightwalletd da wallet ɗinku ke magana da ita
- **Ku yi amfani da Burauzar Tor** don masu binciken tubalin bayanai, dandalin tattaunawa da duk wani abu da ba ku so a danganta shi da adireshin karbar kudinku
- **Ku tuna abin da Tor ba ya ɓoyewa.** Yana ɓoye wurin da kuke a cibiyar sadarwa, ba ayyukanku a kan blockchain ba. Aikawa daga adireshin karbar kudi na bayyane ga jama'a har yanzu abu ne na bainar jama'a, kuma ƙimar kuɗin da ke wucewa tsakanin rukunin ZEC masu kariya ta sirri har yanzu ana bayyana ta. Ku duba [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) don ganin abin da yake bayyane

## Shafuka masu alaƙa

- [VPN da DVPN](VPN_and_DVPN.md) — madadin VPN da yadda suke bambanta
- [Burauzoyin Yanar Gizo](Web_Browsers.md) — ƙarfafa tsaron burauza don sirri a kullum
- [Manhajojin Saƙo Masu Tsaro](Secure_Messengers.md) — kayan aikin sadarwa mai zaman kansa
- [Abin da Mai Binciken Tubalin Bayanai Zai Iya Gani](../Zcash_Tech/What_a_Block_Explorer_Can_See.md) — abin da sirrin matakin node ke karewa da abin da ba ya karewa
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) — abin da yake bayyane a kan blockchain duk da ɓoye asalin matakin hanyar sadarwa
