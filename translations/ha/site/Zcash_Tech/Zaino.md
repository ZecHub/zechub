<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zaino Mai tsara fihirisa

## A taƙaice

* **Zebra** na tantance chain na Zcash.
* **Zaino** na tsara bayanan chain na Zebra zuwa fihirisa, kuma yana samar da APIs da manhajojin abokan ciniki ke amfani da su.
* **Zallet** ɓangaren wallet ne a cikin rumbun Z3. A saitin Z3 na asali, Zallet yana magana kai tsaye da Zebra, kuma ba ya buƙatar sabis ɗin Zaino mai zaman kansa.
* Sabis ɗin Zaino mai zaman kansa yana da amfani idan masu gudanarwa suna buƙatar hanyar haɗin gRPC mai jituwa da lightwalletd, wakilin JSON-RPC, ko kayan more rayuwa don wallet Mai sauki, masu bincike, gidajen rabon kudin gwaji, da makamantansu.
* Zaino ya ƙara tallafin Ironwood (NU6.3) a sigar 0.6.0. Ba a ambaci NU7 a cikin bayanan sakin sigar ba, don haka ku duba sabuwar sigar kafin ku gudanar da shi.

## Bayani na asali

Zaino mai tsara fihirisa ne na Rust don Zcash blockchain. Yana karɓar bayanan chain daga full node na Zebra. Yana bayar da bayanan da wallet, masu bincike, gidajen rabon kudin gwaji, da sauran ayyuka ke buƙata, ba tare da ɗora wa Zebra alhakin kowane fihirisar da abokan ciniki ke amfani da ita ba.

### Abin da Zaino ke yi

Zaino yana tsakanin Zebra da manhajojin abokan ciniki. Zebra node ne na yarjejeniyar nodes: yana sauke, tantancewa, kuma yana bin blockchain na Zcash. Zaino yana amfani da Zebra a matsayin tushen bayanan chain, sannan yana shirya bayanan da aka tsara zuwa fihirisa waɗanda manhajojin abokan ciniki za su iya bincika cikin sauri.

Wannan rarrabuwar tana fayyace ayyukan kowane ɓangare:

| Ɓangare | Aiki |
|:--|:--|
| Zebra | Full node da mai tantancewa |
| Zaino | Mai tsara fihirisa da sabis na API da abokan ciniki ke amfani da shi |
| Zallet | Sabis na wallet |
| lightwalletd | Tsohon sabar wallet Mai sauki da aka ƙera Zaino don maye gurbinsa ko yin aiki tare da shi |

Zaino yana samar da ayyuka ga light clients, full clients ko wallet, da masu binciken tubalin bayanai. Yana ba da damar isa ga chain ɗin da aka tabbatar, mafi kyawun chain ɗin da ba a tabbatar ba, da bayanan mempool da Zebra ke riƙe.

### Matsayinsa a cikin rumbun Zcash Stack na yanzu

An gina rumbun Z3 na yanzu a kan Zebra, Zallet, da Zaino na zaɓi.

A tsarin tura Z3 na asali, Zebra da Zallet suna aiki tare. Zallet yana haɗa ɗakunan karatu na tsara fihirisa na Zaino, kuma yana haɗi da JSON-RPC na Zebra, saboda haka mai gudanarwa da ke gudanar da rumbun wallet na gida kawai ba ya buƙatar sabis ɗin Zaino mai zaman kansa. Duba [Rumbun Z3](/zcash-tech/z3-stack) da [Zallet](/zcash-tech/zallet).

Ana ƙara Zaino idan mai gudanarwa yana son yi wa abokan ciniki na waje hidima. A cikin Z3, yana aiki ƙarƙashin bayanin martabar Compose na `indexer`, kuma yana ƙara:

* hanyar haɗin gRPC mai jituwa da lightwalletd don abokan cinikin wallet Mai sauki
* wakilin JSON-RPC don masu bincike, gidajen rabon kudin gwaji, da sabar ayyuka
* rumbun adana bayanan mai tsara fihirisa dabam da yanayin chain na Zebra

Wannan ya sa Zaino ya zama mai muhimmanci musamman ga sabar wallet, masu gudanar da kayan more rayuwa na jama'a, masu bincike, gidajen rabon kudin gwaji, da masu habbaka manhaja da ke gwada ayyukan da ke buƙatar bayanan chain na Zcash da aka tsara zuwa fihirisa.

### Matsayin sakin sigogi

Ƙungiyar Zaino tana wallafa sanarwar sakin sigogi a [Zcash Dandalin Al'ummar](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Waɗanda suka shafi sabunta dokokin Zcash su ne:

| Siga | Kwanan wata | Canjin da ya dace |
|---|---|---|
| 0.4.0 | Yuni 18, 2026 | Tallafin NU6.2, wanda aka sanar a matsayin cikakken daidaito da lightwalletd |
| 0.6.0 | Yuli 13, 2026 | Cikakken tallafin Ironwood (NU6.3), wanda aka gina a kan Zebra 6.0.0. Dole masu gudanarwa su sabunta kafin tubalin bayanai na 3,428,143 |
| 0.8.0 | Agusta 14, 2026 | Sabunta mempool tare da matakan rage raunin tsaro |

Babu ɗaya daga cikin sanarwar da ya ambaci NU7. Ku duba sabuwar sigar a GitHub kafin ku gudanar da Zaino yayin sabunta dokokin Zcash.

## Zaino da lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) shi ne asalin sabar wallet Mai sauki. Zaino ita ce hanyar magajinsa da aka gina bisa Rust don wannan aiki. Manufarsa ita ce samar da APIs masu jituwa inda zai yiwu, domin wallet da ayyuka su iya ƙaura ba tare da sake rubuta komai gaba ɗaya lokaci guda ba.

Wannan ba yana nufin cewa duk tura lightwalletd sun riga sun koma amfani da Zaino ba. Masu gudanarwa su ɗauki Zaino a matsayin wani ɓangare na rumbun Zebra na yanzu, kuma su duba sabbin takardun aikin, sakin sigogi, da shafukan takaitaccen bayanai na ayyuka kafin zaɓar abin da za su gudanar.

## Hoton gani / Misali

Ku yi tunanin blockchain na Zcash a matsayin wani katafaren rumbun adana bayanan shafukan littafin lissafi.

Zebra shi ne ma'ajin rumbun. Yana karɓar kowane sabon shafi, yana duba ko shafin ya bi ƙa'idoji, sannan ya ajiye shi a wurin da ya dace.

Zaino shi ne teburin neman bayanai a gaban rumbun. Yana karanta abin da Zebra ya adana, ya gina kundin bincike don saurin nema, kuma ya amsa wa baƙi da sauri. Wallet Mai sauki, masu bincike, da gidajen rabon kudin gwaji suna zuwa wannan teburin da tambayoyi kamar …me ke cikin wannan tubalin bayanan?… ko …waɗanne mu'amalar kudi ne ke jiran aiki a mempool?…. Teburin neman bayanai ba ya yanke shawarar waɗanne shafuka ne na gaske. Wannan aikin na ma'ajin rumbun ne.

Zallet, a saitin Z3 na asali, yana aiki a gini ɗaya kuma yana tafiya kai tsaye wurin ma'ajin rumbun. Ba ya buƙatar teburin neman bayanai.

### Wasu zane-zane da ke nuna yadda Zaino ke aiki

#### Tsarin Ciki na Zaino

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Tsarin Ayyuka kai tsaye na Zaino

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Tsarin Gabaɗaya na Zaino

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Cikakken bayani

### Bayanan masu gudanarwa

Hanya mafi sauƙi kuma ingantacciya ta tura tsarin ita ce ta wurin ma'ajiyar Z3. Z3 ya haɗa da Zaino a matsayin sabis na zaɓi:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Ku fara gudanar da saitin Z3 na yau da kullum, sannan ku jira Zebra ya daidaita kafin ku fara ayyukan da suka dogara da shi a mainnet ko testnet.

Zaino yana samar da nau'ikan sabis na hanyar sadarwa guda biyu. Sabis ɗin gRPC shi ne API da wallet Mai sauki ke amfani da shi. An tsara sabis ɗin JSON-RPC don loopback ko amintattun cibiyoyin sadarwa masu zaman kansu, sai dai idan wani matakin waje yana ba da kariya. Kada ku fallasa hanyar JSON-RPC da ba ta da tantancewa ko ɓoyewa ga intanet na jama'a.

## Kurakurai da aka saba yi

**Ɗaukar Zaino a matsayin full node.** Zaino ba shi ne mai tantancewa ba. Zebra ne ke tantance chain; Zaino kuwa yana tsara bayanai zuwa fihirisa daga Zebra.

**Zaton cewa kowace tura Z3 na buƙatar Zaino mai zaman kansa.** Zallet na iya isa ga Zebra kai tsaye a rumbun Z3 na asali. Ku fara Zaino idan kuna buƙatar sabis ɗin mai tsara fihirisa mai zaman kansa don abokan ciniki na waje.

**Gabatar da abubuwan da aka shirya a gaba kamar an riga an tura su.** README na Zaino ya bayyana tallafin gRPC da JSON-RPC a matsayin abin da aikin ya ƙunsa. Ku duba bayanan sakin sigogi da takardun aikin na yanzu kafin ku bayyana wani fasali a matsayin samuwa.

**Fallasa JSON-RPC ba tare da kulawa ba.** An tanadi tsarin JSON-RPC na Zaino don loopback ko amintattun cibiyoyin sadarwa masu zaman kansu, sai dai idan wani mataki ya ba shi kariya.

## Shafuka masu alaƙa

- [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes): sabar da wallet Mai sauki ke haɗawa da su, lightwalletd da Zaino, da yadda ake sauyawa tsakaninsu.
- [Zinder](/zcash-tech/zinder), wani mai tsara fihirisa na Rust, daga Zcash Foundation (alpha)
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ɗin da Zaino ke karɓar bayanan chain daga gare shi.
- [Zallet](/zcash-tech/zallet): wallet na full node a cikin rumbun Z3.
- [Rumbun Z3](/zcash-tech/z3-stack): an haɗa Zebra, Zallet da mai tsara fihirisa na Zaino a wuri guda.
- [Ma'aunin Aikin Mai tsara Fihirisa: Zaino da Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): kwatanci da za a iya maimaitawa na masu tsara fihirisar lightwallet guda biyu.
- [Full Nodes](/zcash-tech/full-nodes): bayyani kan manhajojin full node na Zcash.
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing): dalilin da ya sa wallet masu kariya ta sirri ke buƙatar tsarin daidaitawa.

### Albarkatu

* [Zaino Ma'ajiyar GitHub](https://github.com/zingolabs/zaino)
* Sakin sigogin [Zaino](https://github.com/zingolabs/zaino/releases)
* Takardun da aka samar na [Zaino](https://zingolabs.github.io/zaino/)
* Ma'ajiyar tura tsarin Z3[](https://github.com/ZcashFoundation/z3)
* Takardun [Zebra](https://zebra.zfnd.org/)
* Tattaunawar tallafin kudi da aikin [Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**An sabunta ta ƙarshe:** Nuwamba 2026
