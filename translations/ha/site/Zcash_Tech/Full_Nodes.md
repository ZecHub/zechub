<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Full Node

## Takaitaccen bayani

- Full node yana adana cikakken kwafin Zcash sarkar tubalan (blockchain) na Zcash kuma yana duba kowane sabon tubalin bayanai (block) da mu'amalar kudi (transaction) bisa ƙa'idojin yarjejeniyar nodes (consensus).
- Zebra (`zebrad`) ne node ɗin da ya kamata a girka a yau. Zakura wani aiwatarwa ne na biyu, wanda aka samar daga Zebra.
- An dakatar da zcashd. An kai matakin dakatarwa na Ƙarshen Tallafi (End-of-Support) a ranar 18 ga Yuli 2026, a tsayin tubalan 3417100, kuma waɗannan nodes ba sa farawa kuma.
- Yanzu node da wallet shirye-shirye ne dabam. [Zallet](https://github.com/zcash/zallet) yana aiki da node kuma yana riƙe da makullai.
- Gudanar da node na kanku yana ba ku damar tantance bayanai da kanku, kuma yana kawar da buƙatar amincewa da sabar wani.

## Bayani kan Muhimman Abubuwa

Full node manhaja ce da ke tafiyar da cikakken kwafin sarkar tubalan cryptocurrency, tana ba ku damar amfani da fasalullukan tsarin.

Tana riƙe da cikakken tarihin kowace mu'amalar kudi da ta faru tun daga farko, don haka tana iya tantance ingancin sabbin mu'amalolin kudi da tubalan bayanai da ake ƙarawa cikin sarkar tubalan.

## Nau'ikan Nodes

### Zebra

Zebra aiwatarwa ce mai zaman kanta, shirye don amfani a samarwa, ta full node na tsarin Zcash, wadda Zcash Foundation suka ƙirƙira kuma aka rubuta da Rust. Da yake an dakatar da zcashd, ana ba da shawarar amfani da Zebra (`zebrad`) a matsayin full node don sabbin tsarin girkawa.

Zebra yana tantance tubalan bayanai da mu'amalolin kudi, yana shiga cikin hanyar sadarwar tsara-da-tsara, kuma yana samar da mahaɗin RPC ga manhajoji. Wallet yanzu wani ɓangare ne dabam: [Zallet](https://github.com/zcash/zallet) yana aiki da Zebra node kuma yana sarrafa makullai da ma'aunin kuɗi. Wannan ya maye gurbin zcashd, wanda ya haɗa node da wallet a cikin tsari guda.

Don yi wa wallet ɗin haske mai kariya ta sirri hidima, node yana aiki tare da manhajar tsara fihirisa, ko dai tsohuwar [lightwalletd](https://github.com/zcash/lightwalletd) ko sabuwar [Zaino](https://zechub.wiki/zcash-tech/zaino).

Ku tabbata kun karanta littafin Zebra don umarnin saitawa, kuma ku shiga sabar R&D ta Discord don samun tallafi.

[GitHub](https://github.com/ZcashFoundation/zebra/)

[Littafin Zebra](https://zebra.zfnd.org)

Duba [Zebra Full Node](/zcash-tech/zebra-full-node) don matakan girkawa, daidaitawa da buƙatun kayan aiki.

### Zakura

Zakura full node ce ta biyu mai bin yarjejeniyar nodes, wadda aka samar daga Zebra kuma Valar Group suka haɓaka tare da Project Tachyon. Tana bin ƙa'idojin tsarin iri ɗaya, kuma tana ƙara saurin daidaita bayanai, rage bayanan tubalan da adanawa, da shimfiɗar dacewa da RPC ta zcashd. Duba [Zakura Node](/zcash-tech/zakura-node).

### zcashd (an dakatar)

> **Bayani:** An dakatar da zcashd. Electric Coin Company [sun sanar da dakatar da amfani da shi](https://z.cash/support/zcashd-deprecation/), kuma an kai matakin dakatarwa ta atomatik na Ƙarshen Tallafi a ranar 18 ga Yuli 2026, a tsayin tubalan 3417100. Duk node ɗin zcashd 6.20.0 da ba a gyara ba ya tsaya a wannan tsayin kuma ya ƙi sake farawa, kuma manhajar ba ta goyon bayan NU6.3. Ku yi amfani da Zebra. Idan kuna da zcashd `wallet.dat`, ku bi [Jagorar Hijira: zcashd zuwa zebrad/Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd shi ne ainihin aiwatarwar Full Node ta Zcash, wadda Electric Coin Company suka haɓaka kuma suka kula da ita. An bar umarnin gina manhajar da ke ƙasa don tunani da kuma taimaka wa masu gudanarwa su yi ƙaura daga zcashd.

zcashd yana samar da wasu API ta mahaɗinsa na RPC. Waɗannan API suna ba da ayyukan da ke ba manhajojin waje damar hulɗa da node ɗin.

[lightwalletd](https://github.com/zcash/lightwalletd) misali ne na manhajar da ke amfani da full node don bai wa masu haɓaka manhaja damar gina da kula da wallet ɗin haske masu kariya ta sirri da suka dace da wayoyin hannu, ba tare da yin hulɗa kai tsaye da zcashd ba.

[Cikakken jerin umarnin RPC da ake tallafawa](https://zcash.github.io/rpc/)

[Littafin zcashd](https://zcash.github.io/zcash/)

#### Fara node (Linux)

- Sanya abubuwan da ake buƙata

      sudo apt update

      sudo apt-get install \
      build-essential pkg-config libc6-dev m4 g++-multilib \
      autoconf libtool ncurses-dev unzip git python3 python3-zmq \
      zlib1g-dev curl bsdmainutils automake libtinfo5

- Ɗauko sabon sigar, zaɓi sigar da za a yi amfani da ita, saita, sannan gina manhajar:

      git clone https://github.com/zcash/zcash.git

      cd zcash/

      git checkout v5.4.1
      ./zcutil/fetch-params.sh
      ./zcutil/clean.sh
      ./zcutil/build.sh -j$(nproc)

- Daidaita sarkar tubalan (wannan na iya ɗaukar sa'o'i da dama)

    Don fara node ɗin, ku gudanar da:

      ./src/zcashd

- Ana adana makullai na sirri a cikin ~/.zcash/wallet.dat

[Jagorar zcashd a kan Raspberry Pi](https://zechub.notion.site/Raspberry-Pi-4-a-zcashd-full-node-guide-6db67f686e8d4b0db6047e169eed51d1)

## Tasirin Aiki

### Hanyar Sadarwa

Ta hanyar gudanar da full node, kuna taimaka wa ƙarfafa hanyar sadarwar zcash ta hanyar tallafa wa rarraba iko.

Wannan yana taimakawa wajen hana masu adawa samun iko da kuma sa hanyar sadarwar ta jure wasu nau'ikan katsewa.

Masu samar da adireshoshin DNS suna fitar da jerin wasu nodes amintattu ta hanyar sabar da aka gina a ciki. Wannan yana ba mu'amalolin kudi damar yaɗuwa a cikin hanyar sadarwar. Masu samar da adireshoshi na Zcash Foundation suna gudanar da [Zeeder](https://github.com/ZcashFoundation/zeeder), mai samar da adireshoshin DNS da aka rubuta da Rust, wanda ya maye gurbin tsohon dnsseeder ɗinsa na tushen CoreDNS. Ana wallafa hotunan manhajarsa a matsayin `zfnd/zeeder`; ana daina amfani da tsohon sunan `zfnd/dnsseeder`.

### Ƙididdigar Hanyar Sadarwa

Ga wasu dandamali misali da ke ba da damar samun bayanan hanyar sadarwar Zcash:

[Zcash Mai binciken Tubalan](https://mainnet.zcashexplorer.app)

[Coin Metrics bayanan hanyar sadarwa](https://docs.coinmetrics.io/network-data/network-data-overview) — takardun bayanin ma'aunai da hanyoyin haɗi zuwa kadarorin da ake tallafawa a halin yanzu.

Kuna iya kuma ba da gudummawa ga haɓaka hanyar sadarwar ta hanyar gudanar da gwaje-gwaje ko ba da shawarwarin ingantawa da samar da ma'aunai.

### Hakar Kuɗaɗen Dijital

Masu hakar ma'adinan crypto suna buƙatar full nodes don samun damar duk RPC da suka shafi hakar kuɗaɗen dijital, kamar getblocktemplate da getmininginfo.

zcashd yana kuma ba da damar hakar kuɗaɗen dijital zuwa coinbase mai kariya ta sirri. Masu hakar ma'adinan crypto da pool ɗin hakar kuɗaɗen dijital za su iya haƙa kai tsaye don tara ZEC masu kariya ta sirri a adireshin z, a matsayin tsoffin saituna.

Ku karanta [Jagorar Hakar Kuɗaɗen Dijital](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ko ku shiga shafin Dandalin Al'umma na [Zcash Masu hakar ma'adinan crypto](https://forum.zcashcommunity.com/c/mining/13).

### Sirrin Kudi

Gudanar da full node yana ba ku damar tantance duk mu'amalolin kudi da tubalan bayanai a hanyar sadarwar Zcash da kanku.

Gudanar da full node yana kauce wa wasu haɗurran sirrin kudi da ke da alaƙa da amfani da ayyukan wasu don su tantance mu'amalolin kudi a madadinku.

Amfani da node ɗinku yana kuma ba ku damar haɗawa da hanyar sadarwa ta [Tor](https://zcash.github.io/zcash/user/tor.html).
Wannan yana da ƙarin fa'idar ba wa sauran masu amfani damar haɗawa da adireshin .onion na node ɗinku a ɓoye.

## Kurakuran da Aka Fi Yi

- Gina zcashd bisa umarnin da ke sama, sannan ku yi tsammanin samun node mai aiki. Waɗannan fayilolin aiwatarwa suna tsayawa a tsayin da aka dakatar da tallafi.
- Gudanar da node sannan ku ɗauka cewa wallet ɗin wayarku yana amfani da shi yanzu. Wallet mai haske yana ci gaba da magana da sabar da aka saita masa har sai kun nuna masa naku. Duba [Nodes na Wallet Mai Haske](/zcash-tech/lightwallet-nodes).
- Gudanar da `zebrad` shi kaɗai sannan ku yi tsammanin wallet masu haske za su iya haɗawa. Node ɗin yana buƙatar manhajar tsara fihirisa tare da shi, ko dai lightwalletd ko [Zaino](/zcash-tech/zaino).
- Neman RPC na wallet a kan node. An koma da makullai da ma'aunin kuɗi zuwa Zallet.

## Shafuka Masu Alaƙa

- [Zebra Full Node](/zcash-tech/zebra-full-node) - girka, daidaita, da gudanar da node ɗin da aka ba da shawarar
- [Zakura Node](/zcash-tech/zakura-node) - aiwatarwar node ta biyu, wadda aka samar daga Zebra
- [Nodes na Wallet Mai Haske](/zcash-tech/lightwallet-nodes) - sabar da wallet masu haske ke tambaya
- [Zaino](/zcash-tech/zaino) - manhajar tsara fihirisa ta Rust da ke yi wa wallet masu haske hidima
- [Zinder](/zcash-tech/zinder) - manhajar tsara fihirisa ta alpha ta Zcash Foundation don Zebra da Zakura
- [Gudanar da Ayyukan Zcash a kan NixOS](/guides/zcash-nixos) - Zebra, Zakura da manhajojin tsara fihirisa a matsayin ayyukan NixOS masu keɓe da zcash.nix
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing) - dalilin da ya sa daidaitawa ke aiki yadda yake

## Ƙarin Koyo

Ku karanta [Takardun Tallafi](https://zcash.readthedocs.io/en/latest/)

Ku shiga [Discord Sabar](https://discord.gg/zcash) ko ku tuntube mu a [X](https://X.com/ZecHub)
