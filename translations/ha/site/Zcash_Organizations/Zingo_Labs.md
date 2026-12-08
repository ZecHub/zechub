#  <img src="/content-images/e38b13a9-d410-426a-a1e6-2dde105d56c4-6b8154e5ae.webp" alt="Alt Text" width="50"/> ZingoLabs

[Shafin Yanar Gizo](https://zingolabs.org/) - [GitHub](https://github.com/zingolabs) - [X/Twitter](https://x.com/ZingoLabs) - [Instagram](https://www.instagram.com/zingolabesp/)

ZingoLabs ƙungiya ce ta masu hangen nesa da suka himmatu wajen inganta rayuwar mutane. Mun yi imani cewa ya kamata fasaha ta amfani bil'adama, kuma muna bunƙasa ta hanyar mu'amala da aka amince da ita. Muna gano tsarin da ke sa hakan ya yiwu.

Zingo Lab Cyan tana aiki a matsayin DAO Mai kariya ta sirri. Muna adana kuɗaɗenmu a cikin taskar kuɗin al'umma inda kowane memba ke da viewing key. Ana kashe kuɗi daga taskar kuɗin al'umma idan membobi suka kaɗa ƙuri'a don amincewa da shawara.

## Ayyuka

### Zingo! Wallet ([GitHub](https://github.com/zingolabs/zingo-mobile))
Zingo Wallet wallet ne mai cike da fasaloli na Zcash, an tsara shi domin sauƙaƙa amfani, ko da yake yana da wasu fasaloli na ci gaba ga masu amfani da ƙwarewa. Yana tallafa wa pool na bayyane ga jama'a, Sapling da Ironwood, yana da littafin adireshoshin karɓar kuɗi don biyan kuɗi akai-akai, kuma ana samunsa cikin harsuna daban-daban. Shi ne wallet na farko da ya tallafa wa Orchard kuma ya aiwatar da tsarin NU5.

Ɗaya daga cikin manyan fasalolin Zingo! ita ce ikon amfani da filin sakon sirri don bayar da bayanai masu amfani game da mu'amalar kudinku.

Zingo 3.0 na wayar hannu (31 ga Oktoba, 2026) yana tallafa wa NU7 kuma yana ƙara swap tsakanin blockchain daban-daban ta cikin SwapKit. Manhajar PC tana da swap na SwapKit tun daga sigar 2.0.26, da tallafin Mainnet NU7 tun daga sigar 2.0.27.

Zingo! yana samuwa don na'urorin wayar hannu da PC. Za ku sami duk zazzagewa [a nan](https://zingolabs.org/)

### Zingolib ([GitHub](https://github.com/zingolabs/zingolib))
API da manhajar gwaji da ke buɗe ayyukan zcash don amfani da manhajoji. Zingolib yana samar da ɗakin karatu don zingo-mobile, da kuma manhajar cli da aka haɗa mai suna zingo-cli, wallet Mai sauki na layin umarni da ke sadarwa da mai tsara bayanan chain kamar [Zaino](/zcash-tech/zaino).

### Zaino Mai tsara bayanai ([GitHub](https://github.com/zingolabs/zaino))
Zaino mai tsara bayanai ne na Rust don blockchain na Zcash, wanda ƙungiyar Zingo ta ƙirƙira. Shi ne mai tsara bayanai a cikin tsarin [Z3 stack](/zcash-tech/z3-stack): yana tsara bayanan chain daga mai tabbatarwa na [Zebra](/zcash-tech/zebra-full-node) kuma yana samar da su ga wallets, masu bincike, da sauran abokan hulɗa. Shi ne hanyar maye gurbin lightwalletd.

Zaino yana samar da muhimman fasaloli ga wallet Mai sauki, kamar wallets da manhajojin da ba sa buƙatar cikakken tarihin blockchain, da kuma cikakkun abokan ciniki ko wallets. Haka kuma yana tallafa wa masu binciken block, yana ba da damar shiga sarkar tubalan da aka kammala da kuma mafi kyawun chain da ba a kammala ba, tare da mempool ɗin da cikakken mai tabbatarwa na Zebra ke sarrafawa.

`zcashd` ya kai lokacin dakatar da tallafi a ranar 18 ga Yuli, 2026, a tubalin bayanai na 3,417,100 kuma ba ya tallafa wa Ironwood (NU6.3). Zaino yana karanta mai tabbatarwa na Zebra.

###  ZLN (zcash-local-net) ([GitHub](https://github.com/zingolabs/infrastructure/tree/dev/zcash_local_net))

Tarin kayan amfani da ke ƙaddamar da kuma sarrafa matakan Zcash. Ana amfani da shi don gwajin haɗaɗɗiyar aiki wajen haɓaka:
- wallets masu sauƙi
- masu tsara bayanai
- masu tabbatarwa

Manufarsa ita ce samar da ingantaccen yanayin gwaji mai sauƙin daidaitawa ga muhimman nodes (masu tabbatarwa) kamar Zebra, masu tsara bayanai kamar Zaino, da wallets na wallet Mai sauki kamar zingo-cli.

Tsarin da yake ƙaddamarwa ta tsohuwa shi ne Zebrad, zainod, da zcash-devtool. Matakan `zcashd` da lightwalletd na gado suna ƙarƙashin fasalin `legacy-stack` da ba a tallafa masa ba, kuma an tsara cire su.

Baya ga samar da kayan aikin software don farawa, adanawa, da loda bayanan chain na Zcash (na mainnet, testnet, da regtest), ana amfani da zcash-local-net daga rukunin gwajin Zaino don tantance ayyukan Lightwallet RPC da aka shirya a cikin Zaino (duba takardun gwaji na [Zaino](https://github.com/zingolabs/zaino/blob/dev/docs/testing.md)).
