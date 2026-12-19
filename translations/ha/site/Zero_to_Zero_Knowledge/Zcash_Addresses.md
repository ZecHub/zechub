# Zero to Zero Knowledge: Mu'amalar kuɗi na bayyane ga jama'a da masu kariya ta sirri da Adireshoshin Haɗe-haɗe

**Jerin:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash tana da nau'ikan mu'amalar kuɗi guda biyu, na bayyane ga jama'a da masu kariya ta sirri, da kuma hanyar haɗa adireshoshinsu, wato Adireshin Haɗe-haɗe. Wannan shafi yana bayyana bambancin, yadda ake ƙirƙirar Adireshin Haɗe-haɗe, da abin da za ku duba a cikin wallet.

## Mu'amalar kuɗi na bayyane ga jama'a da masu kariya ta sirri

| | Na bayyane ga jama'a | Mai kariya ta sirri |
|---|---|---|
| Adireshoshin karɓar kuɗi | t-addresses (Base58Check) | Adireshoshin karɓar kuɗi na rukunin ZEC masu kariya ta sirri (Sapling, Orchard, da rukunoni na gaba) |
| Abin da jama'a ke iya gani | Mai aikawa, mai karɓa da adadin kuɗi, kamar a Bitcoin | Babu wani abu sai proof cewa mu'amalar kuɗin tana da inganci |
| Yadda sirrin kuɗi ke aiki | Babu | Tabbacin zero-knowledge |

“Mu'amalar kuɗi mai kariya ta sirri” na nufin kowace mu'amalar kuɗi da adireshoshinta ke cikin rukunin ZEC masu kariya ta sirri. Motsa ƙima tsakanin pools na iya bayyana adadin kuɗin ga wanda ke sa ido daga waje, shi ya sa ake bibiyar ma'aunin kuɗin pools (duba [The turnstile](/zcash-tech/the-turnstile)).

## Nau'ikan adireshin karɓar kuɗi

| Nau'i | Tsarin rubutawa | Bayani |
|---|---|---|
| Na bayyane ga jama'a | Base58Check | Jama'a na iya gani, kamar Bitcoin |
| Sapling | Bech32 | Mai kariya ta sirri |
| Adireshin Haɗe-haɗe (UA) | Bech32m | Yana haɗa masu karɓa da dama a adireshin karɓar kuɗi guda |

Kowane nau'i ya fi na baya tsawo, saboda haka lambobin QR ma suna ƙaruwa.

## Yadda Adireshin Haɗe-haɗe ke aiki

UA adireshin karɓar kuɗi guda ne da ke ɗauke da mai karɓa guda ga kowane pool da mai shi ke tallafawa. Wallet na mai aikawa yana zaɓar mafi kyawun mai karɓa da zai iya amfani da shi, don haka ba sai mai aikawa ya zaɓi pool ba.

A ɓoye (ZIP 316):

- Ana rubuta kowane mai karɓa da **typecode**, **tsawo** da **bayanan adireshin karɓar kuɗi**.
- Typecode ɗin su ne: `0x00` na bayyane ga jama'a (P2PKH), `0x01` na bayyane ga jama'a (P2SH), `0x02` Sapling, `0x03` Orchard.
- Ana haɗa masu karɓa, sannan a rubuta su da Bech32m.
- Dole ne UA ya ƙunshi aƙalla mai karɓa guda mai kariya ta sirri, don haka ana iya samun sirrin kuɗi a kowane lokaci. Adireshoshin Sprout ba za su iya kasancewa cikin UA ba.

Cikakken bayani: [ZIP 316: Adireshoshin Haɗe-haɗe](https://zips.z.cash/zip-0316). Duba kuma [Adireshoshin Haɗe-haɗe](/zcash-tech/unified-addresses).

## Muhimmancin Adireshoshin Haɗe-haɗe

- **Sauƙaƙa wa dandalan cinikin kuɗaɗen dijital da 'yan kasuwa.** Adireshin karɓar kuɗi guda na iya karɓar kuɗaɗen ajiya masu kariya ta sirri cikin aminci, ba tare da buƙatar hanyoyi dabam-dabam ga kowane pool ba.
- **Shirye don nan gaba.** Ana iya ƙara sabbin pools a matsayin sababbin masu karɓa ba tare da kawo cikas ga wallet ɗin da ake da su ko sa adireshoshin karɓar kuɗi da mutane suka riga suke amfani da su su daina aiki ba.
- **Kariya ta sirri tun daga farko.** Tun da kowane UA yana ƙunshe da mai karɓa mai kariya ta sirri, amfani da shi yana matsar da ƙima zuwa ga pools masu kariya ta sirri.

## Orchard da Actions

Pool na Orchard ya gabatar da **Actions**. Action yana haɗa abin da Sapling ke sarrafawa a matsayin Spend da Output dabam-dabam zuwa commitment guda na ƙima. Wannan yana da fa'idodi biyu:

- Dukkan Actions da ke cikin mu'amalar kuɗi suna amfani da **anchor guda**, wanda ke rage fallasa bayanan meta.
- Tsarin da aka haɗa yana ba da damar inganta tsarin proof na Halo 2.

Daira-Emma Hopwood ta yi bayani kan wuraren Anchor a cikin [Bayyana Tsaron Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Tun bayan sabuntawar NU6.3, an rufe pool na Orchard ga sabbin kuɗaɗen shigowa, kuma wallet na iya matsar da kuɗi zuwa pool na Ironwood. Don ganin matsayin kowane pool, duba [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools).

## Ma'aunin ƙima da sirrin kuɗi

A wasu lokuta, kamar mu'amalar kuɗi tsakanin pools, wanda ke sa ido daga waje na iya ganin adadin kuɗin. Kowane pool yana da ma'aunin ƙima da aka gina ta amfani da commitments masu haɗa ƙima; wannan yana tabbatar da jimillar ƙimar da ke cikin pool kuma yana hana ƙirƙirar kuɗin bogi. Duba [ZIP 209: Hana Ma'aunin Ƙimar Pool na Chain da Ya Wuce Iyaka](https://zips.z.cash/zip-0209).

## Zaɓar wallet

Ku fi son wallet da ake kula da shi kuma yake nuna abin da mu'amalar kuɗi za ta fallasa kafin ku aika ta. Kwatanta wallet a shafin [Wallets](/wallets) ya lissafa waɗanne wallet ake ci gaba da kula da su da waɗanda ke tallafawa sabbin pools. Wallet da ba a ci gaba da kula da su ba ba za su iya bin sabunta dokokin Zcash ba, don haka bai kamata a yi amfani da su wajen sabbin kuɗi ba.

## Ƙarin karatu

- [Adireshoshin Haɗe-haɗe](/zcash-tech/unified-addresses)
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakken jerin maudu'ai
