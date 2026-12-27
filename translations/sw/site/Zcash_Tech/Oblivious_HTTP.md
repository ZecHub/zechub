# Oblivious HTTP (OHTTP) katika pochi za Zcash

Oblivious HTTP (OHTTP) ni kiwango cha IETF ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) cha kutuma ombi kupitia relay ili kusiwe na mhusika mmoja anayeweza kuona wewe ni nani na umeomba nini. ZODL huitumia kuficha anwani yako ya IP kutoka kwa seva ambazo pochi yako husawazisha nazo. Kwenye Android, ndiyo muunganisho chaguomsingi tangu ZODL 3.20.0 (Novemba 2026).

## Muhtasari

* Seva ya pochi nyepesi haiwezi kusoma miamala yako ya faragha, lakini inaweza kuona anwani yako ya IP na nyakati unazokuwa mtandaoni (tazama [Nodi za pochi nyepesi](/zcash-tech/lightwallet-nodes)). OHTTP huondoa anwani ya IP kwenye picha hiyo.
* Pochi yako husimba kila ombi kwa **gateway** na kulituma kupitia **relay**. Relay huona IP yako lakini haiwezi kusoma ombi. Gateway husoma ombi lakini huona tu anwani ya relay.
* Faragha yako hutegemea waendeshaji wa relay na gateway kutounganisha kumbukumbu zao. Muundo wa ZODL unahitaji relay ziendeshwe na waendeshaji huru, na tangu 3.22.0 programu huonyesha Faragha kuwa inatumika tu ikiwa kila relay inayoweza kutumiwa ipo kwenye orodha yake ya relay huru.
* Katika ZODL ya Android, **Faragha** (OHTTP) ndiyo hali chaguomsingi ya muunganisho. **Umma** na **Mwongozo** ni chaguo mbadala, na Tor bado inapatikana.
* Inashughulikia maombi ya seva ya pochi yenyewe, viwango vya kubadilisha sarafu, ubadilishaji na maombi ya API ya Flexa. Haishughulikii seva maalum, kurasa za wavuti na picha za Flexa, wala viungo unavyofungua.

## Kwa nini pochi nyepesi inahitaji hii

Pochi nyepesi huomba seva block fupi, hali za miti na taarifa za ada, kisha huikabidhi miamala iliyokamilika ili itangazwe. Funguo zako hubaki kwenye kifaa chako, na seva haiwezi kusoma kiasi cha miamala ya faragha au jumbe. Kile ambacho inaweza kujifunza kwa urahisi ni anwani yako ya IP na muda wa shughuli zako. [Zcashmuundo wa vitisho wa programu ya pochi](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) unataja anwani ya IP kama kitambulisho ambacho “kinaweza kuwafikisha kwenye utambulisho halisi wa mtumiaji”.

Hadi sasa, njia kuu ya kuiondoa ilikuwa Tor. OHTTP ni njia ya pili, iliyojengwa ndani ya muunganisho wa pochi yenyewe.

## Jinsi inavyofanya kazi

Usanidi wa ZODL wa OHTTP una hatua tatu za kupitia:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Tangu ZODL ya Android 3.22.0 (Novemba 30), kila ombi hupitia mojawapo ya relay kadhaa huru, zilizochaguliwa kwa kutumia uzani wa relay ambao ZODL hutia sahihi. Orodha ya relay zinazohesabiwa kuwa huru hutoka kwenye usanidi wa pamoja wa programu wa ZODL (app-config 1.2.0, orodha ileile inayotumiwa na programu ya iOS) badala ya kuandikwa ndani ya programu. Orodha hiyo ikikosekana au ikiwa na muundo usio sahihi, programu huhesabu kuwa hakuna relay iliyo huru na haitoi chaguo la Faragha.

1. Pochi hupakua usanidi wa funguo za umma wa gateway na kuthibitisha sahihi yake (bahasha iliyotiwa sahihi ya Ed25519, iliyobandikwa ndani ya programu). Hupakua kupitia relay, na hutumia utafutaji wa DNS-over-HTTPS kama njia mbadala.
2. Husimba ombi katika Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) na kulifunga kwa HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) kwa kutumia ufunguo wa gateway.
3. Relay hupeleka ombi lililofungwa bila kulibadilisha na huondoa vichwa vinavyoweza kumtambulisha mteja.
4. Gateway hufungua ombi, hulikagua kwa kulinganisha na orodha isiyobadilika ya maeneo yanayoruhusiwa, kisha hulipitisha kwa lightwalletd au kwa API iliyoidhinishwa (viwango vya kubadilisha sarafu, ubadilishaji, Flexa). Jibu hufungwa tena na kutiririshwa kwa njia ileile, ili pochi pekee iweze kulisoma.

Kile ambacho kila mhusika huona, kulingana na hati ya usanifu ya ZODL:

| Mhusika | Huona | Haoni |
|:--|:--|:--|
| Relay | Anwani yako ya IP, muda, ukubwa wa maombi na majibu yaliyofungwa | Ulichoomba, au ni seva gani inayojibu |
| Gateway | Maudhui ya ombi na jibu, muda, ukubwa, anwani ya relay | Anwani yako ya IP |
| lightwalletd au API ya mhusika mwingine | Ombi linalopitishwa na gateway, anwani ya gateway | Anwani yako ya IP, relay |

Maombi huongezewa data ya kujaza ili yafikie madarasa ya ukubwa maalum (hatua za 4 KiB; kutuma muamala hutumia 16 au 32 KiB), na majibu pia huongezewa data ya kujaza, ili relay ijifunze kidogo kutokana na ukubwa. Gateway haihifadhi anwani za wateja, na huhifadhi vitambulisho vya maombi ya relay katika muundo ambao hauwezi kulinganishwa na kumbukumbu za relay baada ya kuwasha upya.

Gateway, maktaba ya mteja na relay ya majaribio ni programu huria katika [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Kuitumia katika ZODL

ZODL ya Android 3.20.0 ilibadilisha skrini ya seva (gia ya Mipangilio, kisha **Mipangilio ya Kina**, kisha chaguo la seva) na kuweka hali tatu za muunganisho:

| Hali | Kazi yake |
|:--|:--|
| **Faragha** | Seva za ZODL kupitia OHTTP. Chaguo-msingi kwa pochi mpya na pochi zilizokuwa kwenye uteuzi wa seva wa Kiotomatiki |
| **Umma** | Seva ya umma yenye kasi zaidi, hubadilishwa kiotomatiki. Seva za umma zinaweza kuona anwani yako ya IP isipokuwa uwashe Tor au utumie VPN |
| **Mwongozo** | Seva unayochagua, ikiwemo seva maalum. Seva maalum uliyoweka kabla ya sasisho hubaki kama ilivyokuwa |

Relay ya faragha isipoweza kufikiwa, ZODL haibadilishi muunganisho kiotomatiki. Huonyesha kidirisha kinachokuruhusu kuendelea kusubiri au kubadili kwenda kwenye seva za umma, kikiwa na swichi ya Tor ya kuficha IP yako kwenye seva hizo. Ubadilishaji na bei za sarafu husitishwa hadi muunganisho wa faragha urejee. Ukibadilisha kupitia kidirisha hicho, pochi hurudi yenyewe kwenye Faragha mara tu relay inapoanza kufanya kazi tena. Chaguo la Umma au Mwongozo lililofanywa kimakusudi halibadilishwi kamwe kiotomatiki.

Pochi zilizo kwenye Umma au Mwongozo huonyesha ujumbe kwenye Skrini ya Mwanzo unaopendekeza muunganisho wa faragha, pamoja na chaguo la “Si sasa” ambalo huficha ujumbe huo kabisa.

Programu ya iOS ya ZODL ilikuwa bado haijatoa muunganisho wa faragha kufikia toleo lake la 3.17.1 (Oktoba 2026), ingawa SDK ya pochi ya iOS ya ZODL tayari ina mteja wa OHTTP. Angalia maelezo ya matoleo ya programu ili kujua lini itapatikana.

## OHTTP au Tor?

Zote mbili huficha anwani yako ya IP kutoka kwa seva ya pochi. Hutoa faida na changamoto tofauti:

| | OHTTP (ZODL ya Faragha) | Tor |
|:--|:--|:--|
| Hatua kati yako na seva | Relay moja pamoja na gateway | Mzunguko wa relay tatu za Tor zinazoendeshwa na wajitolea |
| Wasiopaswa kushirikiana | Mwendeshaji wa relay na ZODL kama mwendeshaji wa gateway | Relay za kuingia na kutoka za mzunguko wako |
| Kasi | Hatua moja ya ziada kwenye njia | Polepole zaidi: uelekezaji wa vitunguu huongeza ucheleweshaji, hivyo usawazishaji huchukua muda mrefu |
| Seva zipi | Seva za ZODL pekee | Seva yoyote, ikiwemo yako mwenyewe au seva maalum |
| Mambo ambayo mwendeshaji wa seva bado hujifunza | Maombi yako (kupitia gateway), lakini si IP yako | Maombi yako, lakini si IP yako |

Hakuna mojawapo inayoficha ulichoomba kutoka kwa anayejibu ombi. Hilo ndilo tatizo ambalo utafiti wa [upataji wa taarifa za faragha](/zcash-tech/private-information-retrieval) unashughulikia. Ikiwa hutaki kuamini gateway ya ZODL kwa maombi yako, tumia hali ya Mwongozo pamoja na Tor, au [endesha seva yako mwenyewe](/zcash-tech/lightwallet-nodes).

## Makosa ya Kawaida

**Kudhani OHTTP huficha kila kitu.** Huficha anwani yako ya IP kutoka kwa seva. Gateway ya ZODL bado huona ni block zipi fupi na miamala ipi pochi yako inaomba, na relay bado huona kwamba anwani yako ya IP inawasiliana nayo, lini, na kwa kiasi gani.

**Kudhani inahusu seva maalum.** Seva maalum katika hali ya Mwongozo hufikiwa moja kwa moja isipokuwa uwashe Tor. Skrini ya seva huiwekea alama “Maalum · si ya faragha”.

**Kudhani inahusu kila kitu kwenye programu.** Kurasa za wavuti na picha za Flexa, pamoja na viungo unavyofungua, hupakiwa moja kwa moja. ZODL huuliza kabla ya kufungua kurasa za Flexa kupitia muunganisho wa faragha, na haipakui picha za Flexa humo.

**Kudhani relay na gateway haziwezi kuunganishwa.** Dhamana ya OHTTP hudumu tu maadamu waendeshaji hao wawili hawaunganishi kumbukumbu zao. Hati ya usanifu ya ZODL inasema wazi kwamba ulinganishaji wa muda na ukubwa unaofanywa na waendeshaji wanaoshirikiana si jambo linaloshughulikiwa na OHTTP.

## Kurasa Zinazohusiana

* [Nodi za pochi nyepesi](/zcash-tech/lightwallet-nodes): kazi ya seva ya pochi nyepesi na inachoweza kuona, pamoja na jinsi ya kubadilisha seva
* [Nani Anaweza Kuona Zcash Payment Yako ya ](/start-here/who-can-see-your-zcash-payment): mtazamo wa kiwango cha wanaoanza kuhusu faragha ya mtandao
* [Upataji wa taarifa za faragha](/zcash-tech/private-information-retrieval): utafiti kuhusu kuficha data ambayo pochi inaomba
* [ZODL](/zcash-organizations/zodl): shirika lililo nyuma ya pochi

## Ninaweza kupata maelezo zaidi wapi?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [Hifadhi ya zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) na [hati yake ya usanifu](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL ya Androidorodha ya mabadiliko](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Ilisasishwa mwisho:** Novemba 2026
