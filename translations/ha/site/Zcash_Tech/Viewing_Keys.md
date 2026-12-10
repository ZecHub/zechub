<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

Adireshoshin Mai kariya ta sirri (shielded) suna ba ku damar yin mu'amalar kudi yayin da kuke bayyana ɗan ƙaramin bayani gwargwadon iko a kan Zcash blockchain. To, me ke faruwa idan *kun* buƙaci nuna wa wani takamaiman ɓangare abin da kuke da shi, ko abin da kuka aika? Viewing key (maballin duba bayanai) yana ba da damar karanta bayanai ba tare da ba da ikon kashe kuɗi ba. Viewing keys sun riga sun kasance don Sprout; Sapling ya ƙara wasu fasaloli kamar gano lokacin da aka kashe Kimar kudi ta sirri da aka karɓa. [ZIP 310](https://zips.z.cash/zip-0310) daftarin bayani ne da ke rubuta halayen tsaro na viewing keys na Sapling, ba haɓakawar da ta kawo viewing keys ba.

Viewing key shi ne kayan aiki na bayyana zababbun bayanai: ku zaɓi wanda zai ga wane bayani, kuma ba za ku taɓa ba da ikon kashe kuɗi don yin hakan ba.

## A taƙaice

- Viewing key yana ba da damar **karatu kawai** ga asusun Mai kariya ta sirri. Mai riƙe da shi zai iya ganin ayyukan asusun amma ba zai taɓa iya kashe kuɗi ba.
- Cikakken key (UFVK) yana nuna mu'amalar kudi masu shigowa da masu fita. Key mai shigowa (UIVK) yana nuna masu shigowa kawai.
- Ba za a iya janye key ɗin da kuka raba ba. Ku raba key mafi ƙuntatawa da zai amsa tambayar.
- Kuna iya fitarwa da shigo da keys ta amfani da [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 ko sabo) da asusun da ake kallo kawai a wallets kamar Zkool. Duba [Wallets](/using-zcash/wallets) don ganin tallafin da ake da shi yanzu.

---

## Me ya sa ake amfani da viewing key?

Rubutun Electric Coin Company game da wannan batu ya bayyana yanayin da aka fi fuskanta, kuma har yanzu su ne waɗanda aka fi gani a yau:

- **Dandali na cinikin kudaden dijital yana sa ido kan kuɗaɗen ajiya.** Dandalin cinikin kudaden dijital yana ɗora incoming viewing key a kan node mai gano bayanai da ke fuskantar intanet, don ya iya lura da kuɗaɗen da kwastomomi suka aika zuwa adireshin Mai kariya ta sirri, yayin da maballin kashe kudi ke nan a kan na'urar ajiya da ba ta taɓa haɗuwa da hanyar sadarwa ba.
- **Mai kula da kuɗi yana tabbatar da kadarorinsa.** Mai kula da kuɗi yana ba mai binciken lissafi full viewing key na kowane adireshin Mai kariya ta sirri. Mai binciken lissafi zai iya duba ma'aunin kuɗin da ke waɗannan adireshoshin da kuma bitar ayyukan da suka gabata zuwa da daga gare su, amma ba zai iya yin wani abu dabam ba.
- **Binciken sahihancin abokin hulɗa.** Idan dandali na cinikin kudaden dijital yana buƙatar duba tarihin Mai kariya ta sirri na kwastoma a matsayin wani ɓangare na zurfafa binciken sahihanci, zai iya neman viewing key maimakon kuɗaɗen.

## Abin da viewing key yake bayyanawa da abin da ba ya bayyanawa

Akwai nau'ikan keys fiye da ɗaya, kuma bambancinsu ne ke ƙayyade yawan bayanan da kuke bayarwa.

| Key | Gabatarwa | Abin da yake bayarwa |
|---|---|---|
| Unified full viewing key (UFVK) | `uview…` | Yana nuna mu'amalar kudi masu shigowa **da** masu fita a kowane pool na asusun |
| Unified incoming viewing key (UIVK) | `uivk…` | Yana nuna mu'amalar kudi masu shigowa kawai, a kowane pool na asusun |
| Sapling extended full viewing key | `zxviews…` | Yana nuna ayyukan Sapling masu shigowa da masu fita na adireshoshin da key ɗin ya shafa |

Babu ɗaya daga cikin waɗannan da zai iya kashe kuɗi. Dukkansu na dindindin ne ta fuskar abin da ya fi muhimmanci: ba za a iya janye key ɗin da kuka raba ba; za a iya barinsa a baya ne kawai ta hanyar matsar da kuɗi zuwa asusun da ɗayan ɓangaren ba ya riƙe da keys ɗinsa.

Akwai wata matsalar bayyana bayanai da ya dace ku sani kafin ku raba komai.

**Mai shigowa ba yana nufin iyakancewa ba ne.** Unified incoming viewing key yana aiki ne a kan dukkan asusun, ba adireshin guda ɗaya da aka tambaye ku a kansa ba. Fitar da UIVK don adireshin Sapling guda ɗaya har yanzu yana ba da damar ganin ayyukan da ke shigowa a dukkan pools na wannan asusun, don haka yana bayyana bayanai fiye da adireshin da aka ambata. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) ya faɗi wannan a sarari.

## Viewing keys bayan Ironwood

NU6.3 ya kawo pool na Mai kariya ta sirri na Ironwood, kuma ya mai da pool na Orchard na kashe kuɗi kawai, don haka kuɗi suna ƙaura daga ɗaya zuwa ɗayan yayin da lokaci ke wucewa. Duba [Ironwood](/zcash-tech/ironwood) da [The turnstile](/zcash-tech/the-turnstile) don bayanin haɓakawar da kanta.

**Viewing key da aka bayar kafin Ironwood yana ci gaba da aiki bayan ƙaurawar.** ZIP 326 ya fayyace cewa receiver da incoming viewing key ɗin da ya dace da shi suna aiki ne a kan *protocol* na Orchard, ba a kan pool ba: incoming viewing key iri ɗaya yana gwada warware ciphertexts na Kimar kudi ta sirri na pool na Orchard da na pool na Ironwood. Zallet yana aiwatar da hakan ta wannan hanya, yana bayyana Kimar kudi ta sirri na Ironwood a matsayin masu siffar Orchard, kuma ana gwada warware su da viewing keys na asusun na Orchard ƙarƙashin tsarin ɓoye bayanan Kimar kudi ta sirri na Ironwood.

Abubuwa 3 da hakan ke nufi ga duk mai riƙe da key ko bayar da shi:

1. **Ma'aunin kuɗi yana motsawa tsakanin pools, kuma mai kallo yana ganin hakan.** [ZIP 318](https://zips.z.cash/zip-0318) ya fayyace ƙaura a matsayin jerin ƙananan mu'amalar kudi iri ɗaya da gangan daga Orchard zuwa Ironwood, waɗanda ake watsawa a jadawalin bazuwar, kowace tana kashe Kimar kudi ta sirri guda ɗaya ta Orchard kuma tana samar da fitarwa guda ɗaya ta Ironwood mai ƙayyadadden ƙimar kuɗi. Mai binciken lissafi da ke kallo da viewing key zai ga kadarori suna sauyawa daga wani pool zuwa wani a matakai tsawon lokaci, ba sauyi guda ɗaya ba. Wallet na iya sake gina ci gaban ƙaurarsa daga bayanan chain ta amfani da viewing keys ɗinsa.
2. **Kowane matakin ƙaura yana bayyana ƙimar kuɗin da yake motsawa.** Wannan wajibi ne idan ana tsallaka tsarin daidaita kudin shiga da fita, kuma shi ne ke sa a iya bincika ƙaura. Raba ma'aunin kuɗin zuwa ƙayyadaddun ƙimomi yana nufin cewa babu mu'amalar kudi guda ɗaya da ke bayyana dukkan ma'aunin pool na Orchard.
3. **Asusun da aka ƙirƙira bayan Ironwood na iya samar da keys ɗinsa ta wata hanya dabam.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Quantum Recoverability) yana ƙara alamar `use_qsk` da ke sauya yadda ake samar da incoming, outgoing da diversifier keys, don haka keys na `use_qsk = true` ainihin keys ne dabam. Alamar ba ta ƙayyade ko ana iya dawo da Kimar kudi ta sirri ta note ta hanyar quantum ba: dukkan notes na pool na Ironwood ana iya dawo da su, amma na pool na Orchard ba haka ba ne. Wallet da ake maidowa daga seed bai san ƙimar ba, kuma dole ne ya gwada duka biyun. ZIP 326 ya buƙaci alamar ta kasance iri ɗaya a duk asusun kuma ya hana samar da keys na `use_qsk = true` kafin NU6.3 ya fara aiki a Mainnet. Saboda haka key da aka fitar daga asusun da ya wanzu kafin Ironwood key ne na `use_qsk = false`, kuma zai ci gaba da dacewa da wannan asusun. Kada ku ɗauka cewa key da aka fitar daga wani asusu yana bayyana wani asusun.

## Viewing keys da wallets na na'urar ajiya

Sa hannu ba tare da haɗin intanet ba yana dogara ne a kan irin wannan rarrabuwar. Wallet na na'urar ajiya yana fitar da viewing key (UFVK, ko FVK na Orchard a kan Ledger) zuwa manhajar haɗin gwiwa, wadda ke amfani da shi don sa ido kan asusun da shirya mu'amalar kudi. Maballin kashe kudi yana nan a kan na'urar. Manhajar haɗin gwiwar na iya ganin duk ayyukan Mai kariya ta sirri na ku, don haka ku ɗauke ta kamar kowane mai riƙe da key. Duba [Shielded Cold Signing](/zcash-tech/shielded-cold-signing).

## Fitar da viewing key

### Zallet

[Zallet](https://github.com/zcash/zallet) wallet ne na full node da ya maye gurbin wallet ɗin da ke cikin zcashd. An ƙara fitarwa da shigo da viewing key a **v0.1.0-beta.2 (28 July 2026)**, don haka ku fara duba sigar da kuke amfani da ita; tsofaffin gini ba su da waɗannan hanyoyin. Kowace hujja bayan sunan hanyar dole ne ta zama ingantaccen JSON, ma'ana ƙimar rubutu dole ne ta ci gaba da kasancewa cikin alamomin zance biyu nata. [Zallet Quick Reference Guide](/using-zcash/zallet-quick-reference-guide) ya ƙunshi bayanin tsarin umarni gabaɗaya.

Jera abin da wallet ɗin yake riƙe da shi:

```bash
zallet rpc listaddresses
```

Fitar da unified full viewing key na asusun ta hanyar bayar da unified address:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

A maimakon haka, fitar da unified incoming viewing key na asusun, ta amfani da hujjar zaɓi ta `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Bayar da adireshin Sapling yana dawo da extended full viewing key na asusun na Sapling (`zxviews…`), kamar yadda tsohuwar hanyar zcashd take yi. Akwai iyakoki 2 da aka rubuta: ana ƙin adireshoshin Sprout, kuma ba za a iya fitar da extended full viewing key na Sapling daga asusun da aka shigo da shi a matsayin na kallo kawai ba, domin wallet ɗin ba zai iya sake gina shi ba. Tsarin `ivk` yana aiki ga asusun da aka shigo da su na kallo kawai.

### Wallets da ke fitar da viewing keys ta hanyar kansu

Shafin [Wallets](/using-zcash/wallets) yana nuna tallafin viewing key da matsayin shirye-shiryen Ironwood na kowane wallet. A lokacin rubuta wannan bayani, wallets da ke nuna tallafin viewing key da **Ironwood: Ready** sun haɗa da ZODL, Zingo!, Zkool, Cake, Zallet, zecd da Nozy. Ku duba wannan shafin maimakon wannan kafin ku dogara da kowane wallet guda ɗaya, domin matsayin shirye-shirye yana sauyawa.

## Shigo da viewing key a matsayin asusun kallo kawai

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) shi ne mafi sassauƙan zaɓi a nan, domin yana karɓar unified keys da na tsohon tsari. README ɗinsa ya bayyana asusun kallo kawai da aka ƙirƙira daga **unified viewing key** ko **Sapling extended viewing key**, tare da legacy shielded extended keys da aka fitar daga zcashd. Ku ƙara sabon asusu, zaɓi hanyar kallo kawai, sannan ku manna key na `uview…` ko `zxviews…`; asusun zai daidaita bayanansa, ya kuma nuna ma'aunin kuɗi da tarihi ba tare da ikon kashe kuɗi ba.

Tallafin protocol na Ironwood da ƙaurar daga Orchard zuwa Ironwood sun fara aiki a Zkool 6.24.0 (20 July 2026), kuma sigar 6.26.1 (2 August 2026) ta gyara gano mu'amalar kudi na Ironwood a mempool. Tun da NU7 ya fara aiki a Mainnet (tubalin bayanai na 3,543,405), ku yi amfani da [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 October 2026) ko sabo: ita ce sigar farko ta Zkool da aka gina tare da tsayin tubalin bayanai na fara aiki a Mainnet na NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

Sigar 6.35.0 kuma tana karɓar **unified incoming viewing keys**. Ku manna key na `uivk…` a duk wurin da ake shigar da key, kuma Zkool zai ƙirƙiri asusun masu shigowa kawai: zai nuna abin da asusun asali ya karɓa, har da sakonnin sirri, amma ba abin da ya aika ba ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Incoming key ba zai iya ganin kuɗaɗen da aka kashe ba, don haka ma'aunin kuɗin asusun shi ne jimillar abin da aka karɓa, ba abin da ya rage ba, kuma asusun ba zai iya kashe kuɗi ba. Zkool kuma zai iya fitar da UIVK na asusu ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Hujja ta biyu ita ce tsarin sake dubawa: `"whenkeyisnew"` (tsohon zaɓi), `"yes"` ko `"no"`. Ta uku ita ce tsayin tubalin bayanai da za a sake dubawa daga gare shi. Zallet yana shigo da key ɗin a matsayin asusun kallo kawai, kuma yana bin diddigin mu'amalar kudi masu shigowa da masu fita na adireshoshinsa ba tare da ikon kashe kuɗi ba.

**Zallet yana shigo da extended full viewing keys na Sapling kawai.** Ba ya shigo da unified full viewing key na `uview…`, duk da cewa yana iya fitar da ɗaya. Don ba da damar karanta bayanai daga dukkan unified account, ku fitar da UFVK daga Zallet ku shigo da shi cikin wallet da ke karɓar unified keys, kamar Zkool.

Don mayar da key da aka shigo da shi zuwa cikakken fayil ɗin tarihin mu'amalar kudi mai ɗauke da txids, kudin sarrafa mu'amalar da sakonnin sirri, duba [Exporting Transaction History from a Viewing Key](/guides/viewing-key-transaction-export).

## Abin da ya sauya, da abin da ya kamata ku daina nema

Idan kun bi tsohuwar sigar wannan shafi ko fassararsa, hanyoyi 3 ba sa aiki kuma.

- **`zcash-cli z_exportviewingkey` da `z_importviewingkey`.** zcashd ya kai ƙarshen tallafinsa a ranar 18 July 2026, kuma ba ya aiki yanzu. Hanyoyin da suke da sunaye iri ɗaya a cikin Zallet sun maye gurbinsa; duba [migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Jagorar amfani ta Ywallet.** Ba a ƙara sabunta Ywallet, kuma Zkool ya gaje shi, yana karɓar nau'ikan keys iri ɗaya. Shafin Wallets ya nuna Ywallet **Ironwood: Not Ready**, don haka ku nuna wa mutane Zkool a maimakon haka.
- **zcashblockexplorer.com/vk.** Sabis ɗin yana mayar da HTTP 503 tare da takardar shaida mara inganci, kuma an cire shi ba tare da maye gurbinsa ba. Manna viewing key a shafin yanar gizo yana miƙa duk tarihin mu'amalar kudinku ga mai gudanar da shafin, kuma wannan shi ne mafi raunin zaɓi a cikin ukun da ke tsohon shafin. Ku shigo da key ɗin cikin wallet ɗin da kuke gudanarwa maimakon haka.

## Misali / Kwatanci

### Tagar mai binciken lissafi

Ku ɗauki asusun Mai kariya ta sirri a matsayin ɗakin ajiyar kaya a banki:

- **Maballin kashe kudi** shi ne makullin ɗakin. Duk wanda ya riƙe shi zai iya buɗe akwatuna ya fitar da abin da ke cikinsu.
- **Viewing key** ita ce tagar da mai binciken lissafi ke amfani da ita don kallon ɗakin. Mai binciken lissafi zai iya kallon kowane akwati da aka shigar ko aka fitar, karanta alamominsu, ya kuma rubuta bayanan lissafi — amma tagar ba ta da abin buɗewa. Mai kallon ba zai iya motsa komai da ke cikin ɗakin ba.

### Abin da tagar ba za ta iya nunawa ba

Tagar tana fuskantar ɗakin, ba duniyar waje ba. Tana nuna ayyukan Mai kariya ta sirri na asusun da ake sa ido a kansa; ba ta mayar da mai kallo mai sa ido a dukkan sarkar tubalan ba, kuma ba ta ba shi damar haɗa ayyukan asusun da tarihin bayyane ga jama'a na wani ba. Kuma domin an girka tagar a matakin asusu, ba wa wani ƙaramar rami ta akwatin ajiya guda ɗaya (adireshi guda) har yanzu yana ba shi damar kallon duk abin da ke shigowa ɗakin — shi ya sa aka kafa ƙa'idar amfani da key mafi ƙuntatawa.

## Bayani Mai Zurfi

### Gwajin warwarewa: yadda kallon bayanai ke aiki

Kowace mu'amalar kudi ta Mai kariya ta sirri tana ɓoye rubutattun bayanan Kimar kudi ta sirri don mai karɓar da aka nufa. Wallet mai riƙe da viewing key yana yin **gwajin warwarewa**: ga kowace mu'amalar kudi da ya samu a chain, yana ƙoƙarin warware ciphertexts na Kimar kudi ta sirri da key ɗin. Idan ya yi nasara, ana ganin ƙimar kuɗin Kimar kudi ta sirri, diversifier na mai karɓa da sakon sirri. Ƙoƙarin da bai yi nasara ba yana cin kusan irin kuɗin da ya yi nasara, domin mataki mafi tsada, wato yarjejeniyar key, yana faruwa kafin wallet ya iya gane ko Kimar kudi ta sirri tasa ce. Saboda haka, kuɗin bincike yana ƙaruwa da kowane key da wallet ke sa ido a kansa (duba [Detecting shielded payments](Detecting_Shielded_Payments.md)). Wannan shi ne dalilin da ya sa incoming viewing key iri ɗaya ke ci gaba da aiki a pools na Orchard da Ironwood — [ZIP 326](https://zips.z.cash/zip-0326) yana ɗora receiver a kan *protocol* na Orchard, don haka ciphertexts na Kimar kudi ta sirri na Ironwood suna da siffar Orchard, kuma ana gwada warware su da viewing keys na asusun na Orchard ƙarƙashin tsarin ɓoye bayanan Kimar kudi ta sirri na Ironwood.

### Cikakke da mai shigowa: abin da tsarin samarwa ke ƙayyade

**Full** viewing key na iya samar da ikon kallon masu fita, wanda ke ba mai binciken lissafi damar sake gina ɓangaren *mai aikawa* na canja wuri bayan an warware mu'amalar kudi. **Incoming** viewing key kuwa yana tsayawa da gangan kafin wannan mataki: yana gano kuma yana warware Kimar kudi ta sirri masu shigowa, amma ba zai iya sake gina alaƙar masu fita ba. Hanyar samarwa tsakanin waɗannan ikon tana tafiya ta hanya ɗaya — ana samar da incoming key *daga* full key, ba akasin haka ba — kuma wannan ne ke sa “masu shigowa kawai” ya zama takaita ikon gaske, ba alƙawari kawai ba. Alamar `use_qsk` daga [ZIP 2005](https://zips.z.cash/zip-2005) tana sauya tsarin samarwa da kansa, don haka keys na `use_qsk = true` dangin keys ne dabam, ba wani nau'in tsohon key ba.

## Tasirin Aiki

- **Ga dandalan cinikin kudaden dijital da masu sarrafa biyan kuɗi:** ku ɗora incoming viewing key na asusun (ko UFVK don cikakken ɗaukar bayanai) a kan node mai gano bayanai, sannan ku daidaita kuɗaɗen da kwastomomi suka ajiye kai tsaye, kamar yadda za ku yi da adireshin bayyane ga jama'a — amma maballin kashe kudi na kwastoma ba zai taɓa barin wurin ajiyar sanyi ba.
- **Ga masu binciken lissafi da proof-of-reserves:** full viewing key yana mayar da “ku yarda da mu” zuwa “ku tabbatar da wannan”: ma'aunin kuɗi da cikakken tarihin mu'amalar kudi na asusun da ake sa ido a kansu, ba tare da ikon taɓa su ba. Ku haɗa shi da [Payment disclosures](/zcash-tech/payment-disclosures) don samun tabbacin lokaci guda game da biyan kuɗi guda ɗaya.
- **Ga binciken sahihanci:** ku ba abokin hulɗa key na asusun da ya shafi aikin, ba dukkan wallet ɗinku ba. Idan dangantakar ta ƙare, ku sabunta asusun.
- **Ga zaɓin kayan aikin software:** Zallet yana fitar da UFVKs kuma yana shigo da extended full viewing keys na Sapling; Zkool yana karɓar unified keys da na tsohon tsari a matsayin asusun kallo kawai. Ku duba shafin [Wallets](/using-zcash/wallets) don ganin jadawalin matsayin shirye-shiryen Ironwood na yanzu kafin ku daidaita amfani da wani wallet.
- **Bayyana bayanai ba ya juyawa:** duk wani ƙarin mai riƙe da key yana zama damar samun bayanan sirrin kudi ta dindindin da ba za ku iya rufewa ba. Ku bayar da keys bisa kowace dangantaka, ku takaita su ga asusu guda ɗaya, sannan ku rubuta wanda ke riƙe da wane key.

## Kurakurai da Aka Fi Yi

| Ra'ayin da aka saba | Abin da yake faruwa a zahiri |
| --- | --- |
| “Viewing key na iya kashe kuɗin idan ya fallasa.” | Ba zai iya ba. Viewing keys ba su da ikon kashe kuɗi; mafi munin abin da fallasar za ta iya yi shi ne bayyana tarihi. |
| “Zan iya soke viewing key daga baya.” | Ba za ku iya ba. Key ɗin da kuka raba yana aiki har sai an matsar da kuɗaɗen zuwa asusun da ɗayan ɓangaren ba ya riƙe da keys ɗinsa. |
| “Fitar da UIVK na adireshi guda ɗaya yana nuna adireshin kawai.” | Viewing keys suna aiki ne a kan asusu. UIVK yana nuna ayyukan masu shigowa a kowane pool na asusun. |
| “`zcash-cli z_exportviewingkey` har yanzu yana aiki.” | A'a. zcashd ya kai ƙarshen tallafinsa a ranar 18 July 2026; ku yi amfani da Zallet `z_exportviewingkey` / `z_importviewingkey`. |
| “Manna viewing key a kayan aikin yanar gizo ba shi da matsala domin karatu kawai yake yi.” | Karatu kawai har yanzu yana nufin cewa ana miƙa duk tarihin mu'amalar kudi na wannan asusun ga mai gudanar da shafin. Ku shigo da key ɗin cikin wallet ɗin da kuke gudanarwa. |
| “Zallet na iya shigo da kowane viewing key da Zallet zai iya fitarwa.” | A'a. Zallet yana shigo da extended full viewing keys na Sapling kawai; dole ne a shigo da unified `uview…` keys cikin wallets da ke karɓar unified keys, kamar Zkool. |

## Shafuka Masu Alaƙa

- [Payment Disclosures](/zcash-tech/payment-disclosures) — tabbatar da zaɓaɓɓun bayanai na biyan kuɗi guda ɗaya ba tare da ba da damar shiga asusu a ci gaba ba
- [Unified Addresses](/zcash-tech/unified-addresses) — tsarin adireshi da ke ɗauke da receivers na viewing key
- [Ironwood](/zcash-tech/ironwood) — pool na Mai kariya ta sirri na NU6.3 da Orchard ke ƙaura zuwa gare shi
- [The Turnstile](/zcash-tech/the-turnstile) — tsarin ƙaura daga Orchard zuwa Ironwood da masu kallo za su iya sa ido a kai
- [Shielded Cold Signing](/zcash-tech/shielded-cold-signing) — yadda wallets na na'urar ajiya ke raba viewing key tare da kiyaye maballin kashe kudi
- [Wallets](/using-zcash/wallets) — cikakken kundin wallets, tallafin viewing key da matsayin shirye-shiryen Ironwood
- [Exporting Transaction History from a Viewing Key](/guides/viewing-key-transaction-export) — mayar da key da aka shigo da shi zuwa cikakken fayil ɗin tarihin txid/kudin sarrafa mu'amalar/sakon sirri

## Albarkatu

Ku yi amfani da viewing keys idan buƙata ta taso kawai, kuma ku fifita key mafi ƙuntatawa da zai amsa tambayar da aka yi.

- [Payment disclosures](/zcash-tech/payment-disclosures) - tabbatar da zaɓaɓɓun bayanai na biyan kuɗi guda ɗaya ba tare da ba da damar shiga asusu a ci gaba ba
- [ZIP 326: NU6.3 Consequences for Wallets](https://zips.z.cash/zip-0326) — yadda viewing keys ke aiki a pools na Orchard da Ironwood
- [ZIP 318: Migration from Orchard to Ironwood](https://zips.z.cash/zip-0318) — yadda wallet ke ƙaura da kuɗaɗen Orchard nasa, da abin da viewing key zai iya ganewa
- [ZIP 310](https://zips.z.cash/zip-0310) — ƙayyadaddun bayanan viewing key
- [Zallet changelog](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — wace siga ce ta ƙara wace hanyar RPC
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — nau'ikan asusu da keys da ake tallafawa
- [ECC, Explaining Viewing Keys](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Selective Disclosure and Viewing Keys](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key Video Presentation](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
