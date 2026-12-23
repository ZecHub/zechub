# Zero to Zero Knowledge: Bayyane ga jama'a [transparent] ko Mai kariya ta sirri [shielded] Mu'amalar kudi da Adireshoshin Haɗaka

**Jeri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash tana da nau'ikan mu'amalar kudi guda biyu, masu bayyane ga jama'a da masu kariya ta sirri, da kuma hanyar haɗa adireshoshinsu, wato Adireshin Haɗaka (Unified Address). Wannan shafi yana bayyana bambancin da ke tsakaninsu, yadda ake gina Adireshin Haɗaka, da abin da ya kamata ku duba a cikin wallet.

## Mu'amalar kudi masu bayyane ga jama'a da masu kariya ta sirri

| | Bayyane ga jama'a | Mai kariya ta sirri |
|---|---|---|
| Adireshoshin | t-addresses (Base58Check) | Adireshoshin karbar kudi na pool mai kariya ta sirri (Sapling, Orchard, da pools na baya) |
| Abin da ke bayyane ga jama'a | Mai aikawa, mai karɓa da adadin kuɗi, kamar yadda yake a Bitcoin | Babu wani abu sai proof na cewa mu'amalar kudin tana da inganci |
| Yadda sirrin kudi ke aiki | Babu | Zero-knowledge proofs |

“Mu'amalar kudi mai kariya ta sirri” na nufin kowace mu'amalar kudi wadda adireshoshinta suke cikin pool mai kariya ta sirri. Motsa ƙima tsakanin pools na iya bayyana adadin kuɗin ga mai sa ido daga waje, shi ya sa ake bin diddigin ma'aunin kuɗin pools (duba [Tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile)).

## Nau'ikan adireshoshi

| Nau'i | Tsarawa | Bayani |
|---|---|---|
| Bayyane ga jama'a | Base58Check | A bayyane yake, kamar Bitcoin |
| Sapling | Bech32 | Mai kariya ta sirri |
| Adireshin Haɗaka (UA) | Bech32m | Yana haɗa masu karɓa da dama a adireshi guda |

Kowane nau'i ya fi wanda ya gabace shi tsawo, don haka lambobin QR su ma suna ƙaruwa.

## Yadda Adireshin Haɗaka ke aiki

UA adireshi guda ne wanda ke ɗauke da mai karɓa ɗaya ga kowane pool da mai adireshin ke tallafawa. Wallet na mai aikawa yana zaɓar mafi kyawun mai karɓa da zai iya amfani da shi, don haka ba sai mai aikawa ya zaɓi pool ba.

A cikin tsarin (ZIP 316):

- Ana tsara kowane mai karɓa ta hanyar **typecode**, **tsawo** da **bayanan adireshi**.
- Typecodes ɗin su ne: `0x00` bayyane ga jama'a (P2PKH), `0x01` bayyane ga jama'a (P2SH), `0x02` Sapling, `0x03` Orchard.
- Ana haɗa masu karɓa, sannan a tsara su da Bech32m.
- Dole ne UA ya ƙunshi aƙalla mai karɓa ɗaya mai kariya ta sirri, don haka sirrin kudi yana samuwa koyaushe. Adireshoshin Sprout ba za su iya kasancewa cikin UA ba.

Cikakken bayani: [ZIP 316: Adireshoshin Haɗaka](https://zips.z.cash/zip-0316). Duba kuma [Adireshoshin haɗaka](/zcash-tech/unified-addresses).

## Dalilin da ya sa Adireshoshin Haɗaka suke da muhimmanci

- **Sauƙi ga dandalan musayar kuɗi da 'yan kasuwa.** Adireshi guda na iya karɓar ajiyar kuɗi masu kariya ta sirri cikin aminci ba tare da buƙatar tsarin karɓa dabam ga kowane pool ba.
- **Shirye don nan gaba.** Ana iya ƙara sabbin pools a matsayin sababbin masu karɓa ba tare da lalata wallet ɗin da ake da su ko sa adireshoshin da mutane ke amfani da su su daina aiki ba.
- **Kariya ta sirri ta tsohuwa.** Tun da kowane UA yana ƙunshe da mai karɓa mai kariya ta sirri, amfani da shi yana matsar da ƙima zuwa ga pools masu kariya ta sirri.

## Orchard da Ayyuka

Pool na Orchard ya gabatar da **Ayyuka (Actions)**. Action yana haɗa abin da Sapling ke aiwatarwa a matsayin Spend da Output dabam zuwa commitment guda na ƙima. Wannan yana da fa'idodi biyu:

- Dukkan Actions a cikin mu'amalar kudi suna raba **anchor guda**, wanda ke rage fitar bayanan metadata.
- Tsarin da aka haɗa yana ba da damar inganta tsarin proof na Halo 2.

Daira-Emma Hopwood ta yi bayani kan matsayin Anchor a cikin [Bayani kan Tsaron Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Tun bayan sabuntawar NU6.3, an rufe pool na Orchard ga sababbin kuɗaɗen shiga, kuma wallet za su iya matsar da kuɗi zuwa pool na Ironwood. Don ganin matsayin kowane pool, duba [Pools masu kariya ta sirri](/using-zcash/shielded-pools).

## Ma'aunin ƙima da sirrin kudi

A wasu yanayi, kamar mu'amalar kudi tsakanin pools, adadin kuɗin na iya bayyana ga mai sa ido daga waje. Kowane pool yana ɗauke da ma'aunin ƙima da aka gina daga commitments masu alaƙa da juna ta hanyar lissafi, wanda ke tabbatar da jimillar ƙima a cikin pool kuma yake hana yin jabun kuɗi. Duba [ZIP 209: Hana Ma'aunin Ƙimar Chain da Ya Wuce Iyaka a cikin Pool](https://zips.z.cash/zip-0209).

## Zaɓar wallet

Ku fifita wallet da ake kula da shi, wanda ke nuna abin da mu'amalar kudi za ta bayyana kafin ku aika ta. Kwatancen wallet a shafin [Wallets](/wallets) ya lissafa wallet ɗin da ake kula da su da kuma waɗanda ke tallafawa sabbin pools. Wallet ɗin da ba a ƙara kula da su ba ba za su iya bin sabuntawar dokokin network ba, kuma bai kamata a yi amfani da su wajen sababbin kuɗi ba.

## Karin karatu

- [Adireshoshin haɗaka](/zcash-tech/unified-addresses)
- [Pools masu kariya ta sirri](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakken jerin rubuce-rubucen
