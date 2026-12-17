<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>

# Full Node

## Taƙaitaccen bayani

- Full node yana adana cikakken kwafin blockchain na Zcash kuma yana duba kowane sabon tubalin bayanai da mu'amalar kudi bisa dokokin yarjejeniyar nodes.
- Zebra (`zebrad`) shi ne node da ya kamata ku girka a yau. Zakura shi ne wani aiwatarwa na biyu, wanda aka ƙirƙira daga Zebra.
- An dakatar da zcashd. An kai ƙarshen tallafinsa a ranar 18 ga Yuli, 2026, a tsayin tubalin bayanai 3417100, kuma waɗannan nodes ba sa farawa.
- Yanzu node da wallet shirye-shirye ne daban-daban. [Zallet](https://github.com/zcash/zallet) yana aiki da node kuma yana riƙe makullai.
- Gudanar da node naku yana ba ku damar tantancewa da kanku kuma yana kawar da buƙatar amincewa da sabar wani.

## Sigogi da sabunta dokokin Zcash

Ku girka **sabuwar siga** daga shafin sakin sigogi na aikin GitHub. Sigar Zebra da ta Zakura suna daina aiki a Mainnet idan sun kai tsayin tubalin bayanai da aka saka don ƙarshen tallafi (sau da yawa makonni kaɗan bayan fitowarsu), don haka lambar siga da aka kwafa daga jagora tana tsufa.

- Sakin sigogin [Zebra](https://github.com/ZcashFoundation/zebra/releases)
- Sakin sigogin [Zakura](https://github.com/zakura-core/zakura/releases)

> **Sabunta NU8**  
> NU8 zai fara aiki a Mainnet a tubalin bayanai **3,685,000** (wajen 03:22 UTC ranar 17 ga Disamba, 2026).  
> - Zebra 8.0.0 da sababbin sigogi suna goyon bayansa. Dole ne nodes na Mainnet su yi amfani da siga mai goyon bayan NU8 domin su bi sarkar yarjejeniya bayan wannan tsayi.  
> - Zakura 1.10.0 da sababbin sigogi suna goyon bayansa.  
>  
> NU8 yana ƙara mu'amalolin kudi na V7 da biyan kuɗi bayyane ga jama'a masu kariya daga kwamfutocin quantum (sa hannun Bonsai). Ana iya ci gaba da fitar da kuɗin da ke cikin Sapling, amma ba za a iya saka sabon ƙima cikin pool na Sapling ba.  
>  
> **Ma'ajiyar bayanai (Zebra):** Zebra 8.0.0 yana sauya tsarin bayanan ma'ajiyar daga v29 zuwa v30 a farkon farawa (ba a buƙatar sake daidaita bayanai gaba ɗaya). Sauyin hanya ɗaya ne — tsofaffin sigogi ba za su iya karanta v30 ba. Ku yi wa `state/v29` madadin (a wajen kundin cache) kafin sabuntawa. Sabuntawa kai tsaye daga Zebra 6.x yana buƙatar sake daidaita bayanai gaba ɗaya.  
>  
> Ku duba shafukan sakin sigogi da ke sama don ganin siga ta yanzu da duk wani sabon ƙayyadadden lokacin ƙarshen tallafi.

## Bayani na asali

Full node wata manhaja ce da ke gudanar da cikakken kwafin blockchain na kuɗin dijital, tana ba ku damar amfani da fasalolin yarjejeniya.

Tana riƙe cikakken tarihin kowace mu'amalar kudi da aka yi tun farkon farawa, don haka za ta iya tantance ingancin sabbin mu'amalolin kudi da tubalan bayanai da ake ƙarawa cikin blockchain.

## Aiwatar da node

### Zebra

Zebra cikakken node ne mai zaman kansa kuma a shirye don amfani na ainihi, wanda ke aiwatar da yarjejeniyar Zcash. Zcash Foundation ne ya ƙirƙire shi, kuma an rubuta shi da Rust. Yayin da aka dakatar da zcashd, Zebra (`zebrad`) shi ne cikakken node da ake ba da shawarar ga sababbin turawa.

Zebra yana tantance tubalan bayanai da mu'amalolin kudi, yana shiga cikin hanyar sadarwar abokan hulɗa, kuma yana samar da hanyar RPC ga manhajoji. Wallet wani ɓangare ne dabam: [Zallet](https://github.com/zcash/zallet) yana aiki da node na Zebra kuma yana sarrafa makullai da ma'aunin kuɗi. Wannan ya maye gurbin zcashd, wanda ya haɗa node da wallet cikin tsari guda.

Domin yi wa wallets masu kariya ta sirri masu sauƙi hidima, node yana aiki tare da mai tsara ma'auni, ko dai wanda aka daɗe ana amfani da shi [lightwalletd](https://github.com/zcash/lightwalletd) ko sabon [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Littafin Zebra](https://zebra.zfnd.org)  
[Zebra Cikakken Node](/zcash-tech/zebra-full-node) — matakan girkawa, daidaitawa da buƙatun kayan aiki

### Zakura

Zakura wani cikakken node ne da ya dace da yarjejeniyar nodes, wanda aka ƙirƙira daga Zebra kuma Valar Group ne ke haɓaka shi tare da Project Tachyon. Yana bin dokokin yarjejeniya iri ɗaya, kuma yana ƙara saurin daidaita bayanai, rage adadin tubalan bayanai da ake adanawa, da tsarin daidaita RPC na zcashd. Duba [Zakura Node](/zcash-tech/zakura-node).

### zcashd (an dakatar)

> **Lura:** An dakatar da zcashd. Electric Coin Company na [sun sanar da dakatar da shi](https://z.cash/support/zcashd-deprecation/), kuma an kai ƙarshen tallafi na atomatik a ranar 18 ga Yuli, 2026, a tsayin tubalin bayanai 3417100. Duk node na zcashd 6.20.0 da ba a gyara ba ya tsaya a wannan tsayi kuma ya ƙi sake farawa. Manhajar ba ta goyon bayan NU6.3. Ku yi amfani da Zebra. Idan kuna da zcashd `wallet.dat`, ku bi [Jagorar ƙaura: zcashd zuwa zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd shi ne ainihin cikakken node na Zcash, wanda Electric Coin Company suka haɓaka kuma suka kula da shi. Ba za a iya amfani da shi a mainnet yanzu ba.

[Littafin zcashd](https://zcash.github.io/zcash/) (na tarihi)  
[Takardun RPC](https://zcash.github.io/rpc/) (na tarihi)

## Tasirin amfani a aikace

### Hanyar sadarwa

Ta hanyar gudanar da cikakken node, kuna taimaka wa ƙarfafa hanyar sadarwar Zcash ta hanyar tallafa wa rarraba iko. Wannan yana taimakawa wajen hana iko daga hannun maharan kuma yana sa hanyar sadarwar ta iya jure wasu nau'ikan tangarda.

Masu samar da DNS seed suna fitar da jerin wasu amintattun nodes. Masu samar da seed na Zcash Foundation suna gudanar da [Zeeder](https://github.com/ZcashFoundation/zeeder), mai samar da DNS seed da aka rubuta da Rust wanda ya maye gurbin tsohon dnsseeder na tushen CoreDNS. Ana wallafa hotunansa a matsayin `zfnd/zeeder`; ana dakatar da amfani da tsohon suna na `zfnd/dnsseeder`.

### Ƙididdigar hanyar sadarwa

Misalan dandamali da ke ba da damar samun bayanan hanyar sadarwar Zcash:

- [ZecHub Shafin takaitaccen bayanai](https://zechub.wiki/dashboard)
- [ZecHub Ƙididdigar chain](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics bayanan hanyar sadarwa](https://docs.coinmetrics.io/network-data/network-data-overview)

Haka kuma kuna iya bayar da gudummawa ta hanyar gudanar da gwaje-gwaje, ba da shawarwarin ingantawa ko samar da ƙididdiga.

### Hakar kudaden dijital

Masu hakar ma'adinan crypto suna buƙatar full node domin samun damar RPC da suka shafi hakar kudaden dijital, kamar `getblocktemplate` da `getmininginfo`.

Ku karanta [Jagorar Hakar kudaden dijital](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ko ku shiga sashen dandalin tattaunawa na [Zcash Masu hakar ma'adinan crypto](https://forum.zcashcommunity.com/c/mining/13).

### Sirrin kudi

Gudanar da full node yana ba ku damar tantance duk mu'amalolin kudi da tubalan bayanai na hanyar sadarwar Zcash da kanku, kuma yana kauce wa wasu haɗurran sirrin kudi da ke tattare da sabis na ɓangare na uku.

Haka kuma kuna iya haɗawa da hanyar sadarwar ta [Tor](https://zcash.github.io/zcash/user/tor.html), wanda ke ba sauran masu amfani damar isa ga node ɗinku ta adireshin karbar kudi na `.onion`.

## Kurakurai na yau da kullum

- Gina zcashd bisa tsoffin umarni da tsammanin samun node mai aiki. Waɗannan shirye-shiryen binary suna tsayawa idan sun kai tsayin tubalin bayanai na dakatarwa.
- Gudanar da node da tsammanin cewa wallet ɗin wayarku yanzu yana amfani da shi. Wallet mai sauƙi yana ci gaba da sadarwa da sabar da aka saita masa har sai kun nuna masa taku. Duba [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes).
- Gudanar da `zebrad` kaɗai da tsammanin cewa wallets masu sauƙi za su haɗu da shi. Node yana buƙatar mai tsara ma'auni kusa da shi, ko dai lightwalletd ko [Zaino](/zcash-tech/zaino).
- Neman RPC na wallet a kan node. An koma da makullai da ma'aunin kuɗi zuwa Zallet.

## Jagorori masu alaƙa

**Saita da nau'ikansa**
- [Zebra Cikakken Node](/zcash-tech/zebra-full-node) — girka, daidaita kuma gudanar da node ɗin da ake ba da shawarar
- [Gudanar da Cikakken Node a kan Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Cikakken Node na Zebra mai tsaro sosai](/guides/hardened-zebrad) — keɓe shi ta systemd
- [Tarin Z3](/zcash-tech/z3-stack) — kunshin Zebra + Zallet (+ Zaino na zaɓi)
- [Gudanar da Sabis na Zcash a kan NixOS](/guides/zcash-nixos)
- [Zakura Node](/zcash-tech/zakura-node)

**Ƙaura da gudanarwa**
- [Jagorar ƙaura: zcashd zuwa zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Jagora ta aikace: RPC na node na Zcash da tsara bayanan blockchain](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — turawar Kubernetes / Docker Compose

**Abubuwan da ke da alaƙa**
- [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing)
- [Zcash Jagorar Hakar kudaden dijital](/using-zcash/zcash-mining-guide)

## Ƙarin koyo

- [Takardun tallafi](https://zcash.readthedocs.io/en/latest/)
- [Discord Sabar](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
