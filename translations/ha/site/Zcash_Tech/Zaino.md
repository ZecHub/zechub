<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zaino Mai tsara fihirisa

## A taƙaice

* **Zebra** yana tantance Zcash chain.
* **Zaino** yana tsara fihirisar bayanan chain na Zebra kuma yana samar da APIs da manhajojin abokan ciniki za su iya amfani da su.
* **Zallet** shi ne ɓangaren wallet a cikin tsarin Z3. A tsarin Z3 na asali, Zallet yana magana da Zebra kai tsaye, don haka ba a buƙatar sabis ɗin Zaino mai zaman kansa.
* Sabis ɗin Zaino mai zaman kansa yana da amfani idan masu gudanarwa suna buƙatar wurin ƙarshe na gRPC mai jituwa da lightwalletd, wakilin JSON-RPC, ko kayayyakin more rayuwa na wallets masu sauƙi, masu bincike, gidajen rabon kuɗin gwaji da makamantansu.
* Zaino muhimmin ɓangare ne na kayayyakin more rayuwa, amma ya kamata masu gudanarwa su duba Zaino na hukuma da takardun Z3 don samun bayanan tura shi na yanzu kafin su gudanar da shi a yanayin samarwa.

## Bayani na Asali

Zaino wani mai tsara fihirisa ne na Rust don Zcash blockchain. Yana karɓar bayanan chain daga wani full node na Zebra. Yana samar da bayanan da wallets, masu bincike, gidajen rabon kuɗin gwaji da sauran ayyuka ke buƙata, ba tare da ɗora wa Zebra alhakin tsara fihirisar kowane abokin ciniki ba.

### Abin da Zaino Ke Yi

Zaino yana tsakanin Zebra da manhajojin abokan ciniki. Zebra shi ne node na yarjejeniyar nodes: Yana sauke, tantancewa da bin Zcash blockchain. Zaino yana amfani da Zebra a matsayin tushen bayanan chain, sannan ya shirya bayanai masu fihirisa waɗanda manhajojin abokan ciniki za su iya nema cikin sauri.

Wannan rarrabuwar tana fayyace ayyukan kowane ɓangare:

| ɓangare | Aiki |
|:--|:--|
| Zebra | Full node da mai tantancewa |
| Zaino | Mai tsara fihirisa da sabis na API ga abokan ciniki |
| Zallet | Sabis na wallet |
| lightwalletd | Tsohon sabar wallet Mai sauki wanda aka tsara Zaino don maye gurbinsa ko aiki tare da shi |

Zaino yana samar da ayyuka ga manhajojin wallet Mai sauki, manhajojin cikakku ko wallets, da masu binciken tubalan bayanai. Yana ba da damar isa ga chain da aka tabbatar, chain mafi kyau da ba a tabbatar ba, da bayanan mempool da Zebra ke riƙe.

### Yadda Ya Dace da Tsarin Zcash Stack na Yanzu

An gina tsarin Z3 na yanzu bisa Zebra, Zallet, da Zaino na zaɓi.

A tsarin Z3 na asali, ana gudanar da Zebra da Zallet tare. Zallet yana isa ga Zebra kai tsaye, don haka mai gudanarwa da ke gudanar da tsarin wallet na gida kawai ba ya buƙatar fara sabis ɗin Zaino mai zaman kansa.

Ana ƙara Zaino idan mai gudanarwa yana son yi wa abokan ciniki na waje hidima. A cikin Z3, yana aiki ne a bayan bayanin Compose na `indexer` kuma yana ƙara:

* wurin ƙarshe na gRPC mai jituwa da lightwalletd ga manhajojin wallet Mai sauki
* wakilin JSON-RPC ga masu bincike, gidajen rabon kuɗin gwaji da manhajojin baya na ayyuka
* rumbun bayanan mai tsara fihirisa dabam da yanayin chain na Zebra

Wannan ya sa Zaino ya zama muhimmi musamman ga manhajojin baya na wallets, masu gudanar da kayayyakin more rayuwa na jama'a, masu bincike, gidajen rabon kuɗin gwaji, da masu habbaka manhajoji da ke gwada ayyukan da ke buƙatar bayanan chain na Zcash masu fihirisa.

### Zaino da lightwalletd

lightwalletd shi ne asalin sabar wallet Mai sauki. Zaino ita ce hanya ta magajinsa bisa Rust don wannan aiki. Manufarsa ita ce samar da APIs masu jituwa idan zai yiwu, ta yadda wallets da ayyuka za su iya ƙaura zuwa gare shi ba tare da sake rubuta komai gaba ɗaya lokaci guda ba.

Wannan ba yana nufin an riga an sauya dukkan tura lightwalletd zuwa Zaino ba. Ya kamata masu gudanarwa su ɗauki Zaino a matsayin wani ɓangare na tsarin Zebra na yanzu, su kuma duba sabbin takardun aikin, sakin manhaja da shafukan takaitaccen bayanai na ayyuka kafin su zaɓi abin da za su gudanar.

## Kwatanci / Misali

Ku ɗauki Zcash blockchain a matsayin babban rumbun ajiyar shafukan littafin lissafi.

Zebra shi ne ma'ajiyi. Yana karɓar kowane sabon shafi, yana duba ko shafin ya bi ƙa'idoji, sannan ya ajiye shi a wurin da ya dace.

Zaino shi ne teburin neman bayanai a gaban rumbun ajiyar. Yana karanta abin da Zebra ya ajiye, ya tsara kundin bincike don saurin nema, sannan ya amsa wa baƙi da sauri. Wallets masu sauƙi, masu bincike da gidajen rabon kuɗin gwaji suna zuwa wannan teburin da tambayoyi kamar …menene ke cikin wannan tubalin bayanai?… ko …waɗanne mu'amalar kudi ke jiran aiwatarwa a mempool?… Teburin neman bayanai ba ya yanke shawarar waɗanne shafuka ne na gaskiya. Wannan aikin na ma'ajiyi ne.

Zallet, a tsarin Z3 na asali, yana aiki a gini ɗaya da ma'ajiyi, kuma yana zuwa gare shi kai tsaye. Ba ya buƙatar teburin neman bayanai.

### Wasu zane-zane da ke nuna yadda Zaino ke aiki

#### Tsarin Cikin Gida na Zaino

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Tsarin Aiki na Zaino

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Tsarin Gine-ginen Manhaja na Zaino

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Cikakken Bayani

### Bayanan Masu Gudanarwa

Hanya mafi sauƙi kuma ingantacciya ta tura manhajar ita ce ta ma'ajiyar lambar Z3. Z3 ya haɗa da Zaino a matsayin sabis na zaɓi:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Da farko, gudanar da tsarin Z3 na yau da kullum, sannan ku jira Zebra ya daidaita kafin fara ayyukan da suka dogara da shi a mainnet ko testnet.

Zaino yana samar da nau'ikan ayyukan cibiyar sadarwa guda 2. Sabis na gRPC shi ne API ɗin da manhajojin lightwallet ke amfani da shi. An yi nufin amfani da sabis na JSON-RPC a loopback ko cibiyoyin sadarwa masu zaman kansu amintattu, sai dai idan wani mataki na waje ya samar da kariya. Kada ku fallasa wurin ƙarshe na JSON-RPC marar tantancewa ko ɓoyewa ga jama'a ta intanet.

## Kurakurai da Aka Fi Yi

**Ɗaukar Zaino a matsayin full node.** Zaino ba shi ne mai tantancewa ba. Zebra yana tantance chain; Zaino yana tsara fihirisar bayanai daga Zebra.

**Zaton cewa kowane tsarin Z3 yana buƙatar Zaino mai zaman kansa.** Zallet na iya isa ga Zebra kai tsaye a tsarin Z3 na asali. Ku fara Zaino idan kuna buƙatar sabis ɗin mai tsara fihirisa mai zaman kansa ga abokan ciniki na waje.

**Gabatar da abubuwan da aka tsara za a ƙara a gaba kamar an riga an tura su.** Ana ci gaba da habbaka Zaino, don haka ku duba sabbin bayanan sakin manhaja da takardu kafin ku bayyana cewa ana iya amfani da wani fasali.

**Fallasa JSON-RPC ba tare da kula ba.** An yi nufin amfani da hanyar JSON-RPC ta Zaino a loopback ko cibiyoyin sadarwa masu zaman kansu amintattu, sai dai idan wani mataki ya samar da kariya.

## Shafuka Masu Alaƙa

- [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes): sabarorin da wallets masu sauƙi ke haɗawa da su, lightwalletd da Zaino, da yadda ake sauyawa tsakaninsu.
- [Zinder](/zcash-tech/zinder), wani mai tsara fihirisa na Rust, daga Zcash Foundation (alpha)
- [Zebra Full Node](/zcash-tech/zebra-full-node): node ɗin da Zaino ke karɓar bayanan chain daga gare shi.
- [Zallet](/zcash-tech/zallet): wallet na full node a cikin tsarin Z3.
- [Tsarin Z3](/zcash-tech/z3-stack): Zebra, Zallet da mai tsara fihirisar Zaino na zaɓi, waɗanda aka haɗa tare.
- [Gwajin Aikin Mai tsara Fihirisa: Zaino da Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): kwatanci ne da za a iya maimaitawa na masu tsara fihirisar lightwallet guda 2.
- [Full Nodes](/zcash-tech/full-nodes): bayyani kan manhajojin full node na Zcash.
- [ZcashDaidaita Wallet](/zcash-tech/zcash-wallet-syncing): dalilin da ya sa wallets masu amfani da kariyar sirri suke buƙatar tsarin daidaitawa.

### Albarkatu

* Ma'ajiyar lambar [Zaino GitHub](https://github.com/zingolabs/zaino)
* Sakin manhajar [Zaino](https://github.com/zingolabs/zaino/releases)
* Takardun da aka samar [Zaino](https://zingolabs.github.io/zaino/)
* Ma'ajiyar tura manhajar Z3 [](https://github.com/ZcashFoundation/z3)
* Takardun [Zebra](https://zebra.zfnd.org/)
* Tattaunawar tallafin kudi da aikin [Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**An sabunta ƙarshe:** Nuwamba 2026
