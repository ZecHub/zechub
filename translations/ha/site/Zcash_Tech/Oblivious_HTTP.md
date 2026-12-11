# Oblivious HTTP (OHTTP) a cikin wallet (wallets) na Zcash

Oblivious HTTP (OHTTP) wani ƙa'idar IETF ce ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) don aika buƙata ta hanyar relay, ta yadda babu wata ƙungiya guda ɗaya da za ta ga ko kai wanene da kuma abin da ka nema. ZODL tana amfani da ita don ɓoye adireshin IP ɗinka daga sabarorin da wallet ɗinka ke daidaitawa da su. A kan Android, ita ce hanyar haɗi ta tsohuwa tun daga ZODL 3.20.0 (Nuwamba 2026).

## A taƙaice

* Sabar wallet mai sauƙi ba za ta iya karanta mu'amalar kudinka mai kariya ta sirri ba, amma tana ganin adireshin IP ɗinka da lokacin da kake aiki (duba [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes)). OHTTP tana cire adireshin IP daga wannan bayanin.
* Wallet ɗinka yana ɓoye kowane buƙata ga **gateway** kuma yana aika ta ta **relay**. Relay ɗin yana ganin IP ɗinka amma ba zai iya karanta buƙatar ba. Gateway ɗin yana karanta buƙatar amma adireshin relay kawai yake gani.
* Sirrin kuɗinka ya danganta da rashin haɗa bayanan da masu sarrafa relay da gateway za su yi. Tsarin ZODL ya sa masu sarrafa relay masu zaman kansu ke tafiyar da su, kuma tun daga 3.22.0 manhajar tana nuna Private a matsayin mai aiki ne kawai idan duk relay ɗin da za ta iya amfani da su suna cikin jerin masu zaman kansu.
* A cikin ZODL na Android, **Private** (OHTTP) ita ce hanyar haɗi ta tsohuwa. **Public** da **Manual** su ne sauran zaɓuɓɓuka, kuma har yanzu akwai Tor.
* Tana rufe buƙatun wallet ɗin zuwa sabarorinsa, farashin musayar kuɗi, swaps da kiran API na Flexa. Ba ta rufe sabarorin da aka keɓance ba, shafukan yanar gizo da hotunan Flexa, ko hanyoyin haɗin da ka buɗe.

## Dalilin da ya sa wallet mai sauƙi ke buƙatar ta

Wallet mai sauƙi yana neman tubalan bayanai ƙanana, yanayin bishiya da bayanin kuɗin sarrafa mu'amalar daga sabar, sannan ya miƙa mata mu'amalar kudin da aka kammala don watsawa. Makullanka suna nan a na'urarka kuma sabar ba za ta iya karanta adadin kuɗi ko sakonnin sirri na abubuwan da aka kariya ta sirri ba. Abin da za ta iya gano cikin sauƙi shi ne adireshin IP ɗinka da lokacin ayyukanka. Tsarin barazanar manhajar wallet ta [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) ya lissafa adireshin IP a matsayin mai gano mutum wanda “zai iya kai su ga ainihin asalin mai amfani”.

Har zuwa yanzu, babbar hanyar cire shi ita ce Tor. OHTTP wata hanya ce ta biyu, da aka gina cikin haɗin wallet ɗin kansa.

## Yadda take aiki

Tsarin ZODL na OHTTP yana da matakai uku:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Tun daga ZODL na Android 3.22.0 (30 Nuwamba), kowace buƙata tana bi ta ɗaya daga cikin relay masu zaman kansu da dama, waɗanda ake zaɓa bisa nauyin relay da ZODL ke sa hannu a kansu. Jerin relay ɗin da ake ɗauka masu zaman kansu yana fitowa daga tsarin daidaitawar manhaja na bai ɗaya na ZODL (app-config 1.2.0, jerin ɗaya da manhajar iOS ke amfani da shi), maimakon a rubuta shi cikin manhajar. Idan jerin ya ɓace ko ya lalace, manhajar ba ta ɗaukar kowane relay a matsayin mai zaman kansa kuma ba ta bayar da Private.

1. Wallet ɗin yana ɗauko tsarin makullin jama'a na gateway kuma yana tabbatar da sa hannunsa (ambulaf mai sa hannun Ed25519, wanda aka amince da shi a cikin manhajar). Yana ɗauko shi ta relay, tare da binciken DNS-over-HTTPS a matsayin madadin idan hakan ya gaza.
2. Yana tsara buƙatar a matsayin Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) kuma yana rufe ta da HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) ta amfani da makullin gateway.
3. Relay ɗin yana tura buƙatar da aka rufe ba tare da canza ta ba, sannan yana cire taken da za su iya bayyana asalin abokin ciniki.
4. Gateway ɗin yana buɗe buƙatar, yana tantance ta bisa ƙayyadadden jerin wuraren da aka yarda, sannan ya miƙa ta zuwa lightwalletd ko API ɗin da aka amince da shi (farashin musayar kuɗi, swaps, Flexa). Ana sake rufe amsar sannan a jera ta a dawo da ita ta hanya ɗaya, don haka wallet ɗin kawai zai iya karanta ta.

Ga abin da kowace ƙungiya ke gani, bisa ga takardar tsarin gine-ginen ZODL:

| Ƙungiya | Abin da take gani | Abin da ba ta gani |
|:--|:--|:--|
| Relay | Adireshin IP ɗinka, lokaci, girman buƙatu da amsoshin da aka rufe | Abin da ka nema, ko wace sabar ta amsa |
| Gateway | Abubuwan da ke cikin buƙata da amsa, lokaci, girma, adireshin relay | Adireshin IP ɗinka |
| lightwalletd ko API na ɓangare na uku | Buƙatar da gateway ya tura, adireshin gateway | Adireshin IP ɗinka, relay |

Ana ƙara cika buƙatu zuwa rukunin girma ƙayyadaddu (matakan 4 KiB; aika mu'amalar kudi yana amfani da 16 ko 32 KiB), haka kuma ana ƙara cika amsoshi, don relay ya samu ƙarancin bayani daga girma. Gateway ɗin ba ya rubuta adireshin abokin ciniki a rajista, kuma yana rubuta ID ɗin buƙatun relay ne kawai ta sigar da ba za a iya danganta ta da rajistar relay bayan an sake farawa ba.

Gateway, ɗakin karatu na abokin ciniki da relay na gwaji duk buɗaɗɗun tushe ne a cikin [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Amfani da ita a cikin ZODL

ZODL na Android 3.20.0 ya sauya allon sabar (alamar cog ta Settings, sai **Advanced Settings**, sannan zaɓin sabar) zuwa hanyoyin haɗi uku:

| Hanya | Abin da take yi |
|:--|:--|
| **Private** | Sabarorin ZODL ta OHTTP. Ita ce tsohuwar hanya ga sabbin wallet da wallet ɗin da ke kan zaɓin sabar Automatic |
| **Public** | Sabar jama'a mafi sauri, ana sauyawa ta atomatik. Sabarorin jama'a na iya ganin adireshin IP ɗinka sai ka kunna Tor ko ka yi amfani da VPN |
| **Manual** | Sabar da ka zaɓa, har da ta musamman. Sabar ta musamman da ka saita kafin sabuntawar za ta ci gaba da yadda take |

Idan ba a iya samun relay mai zaman kansa, ZODL ba ta koma wani zaɓi da kanta. Tana nuna wani allo wanda zai ba ka damar ci gaba da jira ko sauya zuwa sabarorin jama'a, tare da maɓallin Tor don ɓoye IP ɗinka a kansu. Swaps da farashin kuɗi suna tsayawa har sai an dawo da haɗin mai zaman kansa. Idan ka sauya daga wannan allon, wallet ɗin zai koma Private da kansa da zarar relay ya sake aiki. Zaɓin Public ko Manual da aka yi da gangan ba a taɓa sauyawa ta atomatik.

Wallet ɗin da ke kan Public ko Manual suna ganin saƙo a Home da ke ba da shawarar haɗin mai zaman kansa, tare da zaɓin “Ba yanzu” wanda ke ɓoye shi har abada.

Manhajar iOS ta ZODL ba ta fitar da haɗin mai zaman kansa ba har zuwa sigar 3.17.1 da ta fito (Oktoba 2026), duk da cewa SDK ɗin wallet na iOS na ZODL ya riga ya ƙunshi abokin ciniki na OHTTP. Duba bayanan sakin manhajar don sanin lokacin da za ta iso.

## OHTTP ko Tor?

Dukansu suna ɓoye adireshin IP ɗinka daga sabar wallet. Amma suna da bambance-bambancen zaɓi:

| | OHTTP (Private na ZODL) | Tor |
|:--|:--|:--|
| Matakan da ke tsakanin kai da sabar | Relay ɗaya da gateway | Da'irar relay Tor uku da masu sa kai ke tafiyarwa |
| Waɗanda bai kamata su haɗa bayanansu ba | Mai sarrafa relay da ZODL a matsayin mai sarrafa gateway | Relay ɗin shiga da fita na da'irarka |
| Sauri | Ƙarin mataki ɗaya a hanya | A hankali: sarrafa zirga-zirga ta onion yana ƙara jinkiri, don haka daidaitawa yana ɗaukar lokaci mai tsawo |
| Sabarorin da ake amfani da su | Sabarorin ZODL kawai | Kowace sabar, har da taka ko ta musamman |
| Abin da mai sarrafa sabar zai iya sani | Buƙatunka (ta gateway), amma ba IP ɗinka ba | Buƙatunka, amma ba IP ɗinka ba |

Babu ɗayansu da ke ɓoye abin da kake nema daga wanda ya amsa buƙatar. Binciken [neman bayanai na sirri](/zcash-tech/private-information-retrieval) yana aiki ne kan wannan matsala. Idan ba ka son amincewa da gateway na ZODL da buƙatunka, yi amfani da yanayin Manual tare da Tor, ko [ka tafiyar da sabarka da kanka](/zcash-tech/lightwallet-nodes).

## Kurakuran da aka saba yi

**Zaton cewa OHTTP tana ɓoye komai.** Tana ɓoye adireshin IP ɗinka daga sabarorin. Gateway na ZODL har yanzu yana ganin waɗanne tubalan bayanai ƙanana da mu'amalolin kudi wallet ɗinka ke nema, kuma relay ɗin har yanzu yana ganin cewa IP ɗinka yana magana da shi, yaushe kuma nawa.

**Zaton cewa tana rufe sabarorin da aka keɓance.** Ana samun sabar ta musamman a yanayin Manual kai tsaye sai ka kunna Tor. Allon sabar yana nuna mata “Custom · ba mai zaman kansa ba”.

**Zaton cewa tana rufe komai da ke cikin manhajar.** Shafukan yanar gizo da hotunan Flexa, da hanyoyin haɗin da ka buɗe, ana loda su kai tsaye. ZODL tana tambaya kafin buɗe shafukan Flexa ta hanyar haɗin mai zaman kansa, kuma ba ta sauke hotunan Flexa a can.

**Zaton cewa ba za a iya danganta relay da gateway ba.** Alkawarin OHTTP yana aiki ne kawai muddin masu sarrafa biyun ba su haɗa bayanansu ba. Takardar tsarin gine-ginen ZODL ta bayyana karara cewa danganta bayanan lokaci da girma da masu sarrafawa suka haɗa kai ba wani abu ne da OHTTP ke magancewa ba.

## Shafuka masu alaƙa

* [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes): abin da sabar wallet mai sauƙi ke yi da abin da take iya gani, da yadda ake sauya sabar
* [Wa Ke Iya Ganin Zcash Payment](/start-here/who-can-see-your-zcash-payment): bayanin sirrin hanyar sadarwa ga masu farawa
* [Neman bayanai na sirri](/zcash-tech/private-information-retrieval): bincike kan ɓoye waɗanne bayanai wallet ke nema
* [ZODL](/zcash-organizations/zodl): ƙungiyar da ke bayan wallet

## A ina zan iya ƙarin koyo?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* Ma'ajiyar [zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) da takardar [tsarin gine-gine](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL don tarihin canje-canjen Android](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**An sabunta ta ƙarshe:** Nuwamba 2026
