<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Viewing Keys

Adireshoshin Mai kariya ta sirri [shielded] suna ba ku damar yin mu'amalar kudi tare da bayyana kaɗan gwargwadon iko a kan Zcash blockchain. To me ke faruwa idan *kuna* buƙatar nuna wa wani takamaiman ɓangare abin da kuke da shi, ko abin da kuka aika? Viewing key [viewing key] yana ba da damar karantawa ba tare da ba da ikon kashe kudi ba. Viewing keys sun riga sun wanzu don Sprout; Sapling ya ƙara wasu ƙwarewa, kamar gano lokacin da aka kashe Kimar kudi ta sirri [note] da aka karɓa. [ZIP 310](https://zips.z.cash/zip-0310) daftarin bayani ne da ke rubuta siffofin tsaron viewing keys na Sapling, ba sabuntawar da ta gabatar da viewing keys ba.

Viewing key kayan aiki ne na bayyana zababbun bayanai [selective disclosure]: ku zaɓi wanda zai ga me, kuma ba za ku taɓa miƙa ikon kashe kudi don yin hakan ba.

## A taƙaice

Viewing key yana ba da damar **karantawa kawai** ga ayyukan adireshin karbar kudi ko asusun Zcash mai kariya ta sirri: duk wanda yake da shi zai iya ganin mu'amalar kudi masu shigowa (da masu fita, idan full viewing key ne), amma ba zai iya kashe kudi ba.

- **Abin da yake:** Kayan aikin bayyana zababbun bayanai na rukunin masu kariya ta sirri, tare da ƙwarewar da ta bambanta bisa ga pool da nau'in maballin. [ZIP 310](https://zips.z.cash/zip-0310) ya rubuta abin da full viewing key na Sapling ke bayyanawa da kuma bayanan da aka tabbatar, waɗanda ba a tantance ba, waɗanda ba a fayyace ba ko waɗanda ba a bayyana ba.
- **Abin da yake bayarwa:** Gano ajiya (`uivk…` incoming keys) ko cikakken ganin mu'amalar kudi masu shigowa da fita a asusu (`uview…` unified full viewing keys), da kuma tsoffin maballin Sapling `zxviews…`.
- **Abin da ba ya bayarwa:** Ikon kashe kudi. Babu wani abu da mai riƙe da viewing key zai iya yi da zai motsa kudade.
- **Inda yake aiki a yau:** Fitarwa/shigarwa a [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2+, `z_exportviewingkey` / `z_importviewingkey`) da asusun kallon-kawai a wallet kamar Zkool; duba shafin [Wallets](/using-zcash/wallets) don jadawalin tallafin yanzu.
- **Ka'idar jagora:** Ku fi son maballin da ya fi takaita damar gani amma har yanzu yana amsa tambayar da ake yi, kuma ku tuna cewa ba za a iya janye maballin da aka raba ba — abin da za a iya yi kawai shi ne a bar shi ya tsufa ta hanyar matsar da kudaden.

---

## Me ya sa ake amfani da viewing key?

Rubutun Electric Coin Company kan wannan batu ya bayyana yanayin da aka fi fuskanta, kuma har yanzu su ne aka fi gani a yau:

- **Dandali na cinikin kudaden dijital yana sa ido kan ajiya.** Dandalin cinikin kudaden dijital yana loda incoming viewing key zuwa node mai gano mu'amala da ke fuskantar intanet, domin ya iya gano ajiya daga kwastomomi zuwa adireshin karbar kudi mai kariya ta sirri, yayin da maballin kashe kudi ke nan a na'urar kayan aiki da ba ta taɓa haɗuwa da hanyar sadarwa.
- **Mai kula da kudade yana tabbatar da abin da yake riƙe.** Mai kula da kudade yana ba mai binciken lissafi full viewing key na kowane adireshin karbar kudi mai kariya ta sirri. Mai binciken lissafi zai iya duba ma'aunin kudaden da sake nazarin mu'amalar kudi da aka yi daga waɗannan adireshoshin da zuwa gare su, amma ba zai iya yin wani abu dabam ba.
- **Binciken sahihancin abokin hulɗa.** Idan dandali na cinikin kudaden dijital yana buƙatar nazarin tarihin sirri na kwastoma a matsayin wani ɓangare na zurfafa binciken sahihanci, zai iya neman viewing key maimakon kudaden.

## Abin da viewing key yake bayyanawa da wanda ba ya bayyanawa

Akwai nau'o'in maballai fiye da ɗaya, kuma bambancinsu ne ke ƙayyade yawan abin da kuke bayyanawa.

| Maballi | Farko | Abin da yake bayarwa |
|---|---|---|
| Unified full viewing key (UFVK) | `uview…` | Yana ganin mu'amalar kudi masu shigowa **da** masu fita a kowane pool na asusun |
| Unified incoming viewing key (UIVK) | `uivk…` | Yana ganin mu'amalar kudi masu shigowa kawai, a kowane pool na asusun |
| Sapling extended full viewing key | `zxviews…` | Yana ganin ayyukan Sapling masu shigowa da fita na adireshoshin da ke ƙarƙashin maballin |

Babu ɗaya daga cikin waɗannan da zai iya kashe kudi. Dukansu na dindindin ne ta fuskar da ta fi muhimmanci: ba za a iya janye maballin da kuka raba ba, sai dai a bar shi ya tsufa ta hanyar matsar da kudade zuwa asusun da ɗayan ɓangaren ba shi da maballan sa.

Akwai haɗarurrukan bayyana bayanai guda biyu da ya kamata ku sani kafin raba komai.

**Shigowa ba yana nufin takaitaccen gani ba.** Unified incoming viewing key yana aiki ga duk asusun, ba adireshin karbar kudi ɗaya da aka tambaye ku ba. Fitar da UIVK don adireshin karbar kudi guda na Sapling har yanzu yana ba da damar ganin mu'amalar kudi masu shigowa a kowane pool na asusun, don haka yana bayyana fiye da adireshin karbar kudi da ya ambata. Littafin [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) ya faɗi wannan a fili.

**Adireshin karbar kudi da aka wallafa ya riga ya tona incoming viewing key ga abokin gaba na gaba.** [ZIP 326](https://zips.z.cash/zip-0326) ya lura cewa abokin gaba mai kwamfutar quantum zai iya dawo da incoming viewing key daga adireshin karbar kudi mai bambance-bambance da aka wallafa, kuma wannan abu ne mai yiwuwa ta hanyar da dawo da maballin alamar hana sake kudi ba zai yiwu ba. Wallafa adireshin karbar kudi ba ɗaya yake da wallafa viewing key a yau ba, amma abubuwan biyu suna ƙara kusantar juna idan aka yi la'akari da dogon lokaci.

## Viewing keys bayan Ironwood

NU6.3 ya gabatar da shielded pool na Ironwood kuma ya mayar da pool na Orchard na kashe kudi kawai, don haka kudade suna ƙaura daga wannan zuwa wancan a kan lokaci. Duba [Ironwood](/zcash-tech/ironwood) da [The turnstile](/zcash-tech/the-turnstile) don cikakken bayani kan sabuntawar.

**Viewing key da aka bayar kafin Ironwood zai ci gaba da aiki bayan ƙaurawar.** ZIP 326 ya fayyace cewa mai karɓa, da incoming viewing key ɗinsa, suna aiki a matakin *protocol* na Orchard, ba a matakin pool ba: incoming viewing key ɗin nan yana gwada warware ɓoyayyun bayanan note na pool ɗin Orchard da na pool ɗin Ironwood. Zallet yana aiwatar da hakan haka, yana bayyana notes na Ironwood a matsayin masu siffar Orchard kuma ana gwada warware su da viewing keys na asusun na Orchard a ƙarƙashin yankin rufaffen bayanai na note na Ironwood.

Abubuwa uku da ke biyo baya ga duk mai riƙe da maballi ko bayar da shi:

1. **Ma'aunin kudade yana motsawa tsakanin pools, kuma mai kallo yana ganin hakan.** [ZIP 318](https://zips.z.cash/zip-0318) ya fayyace ƙaura a matsayin jerin mu'amalar kudi ƙanana masu daidaito da gangan daga Orchard zuwa Ironwood, ana watsa su bisa jadawalin bazuwar, kowacce tana kashe note ɗaya ta Orchard kuma tana samar da fitarwa ɗaya ta Ironwood mai ƙimar da aka daidaita. Mai binciken lissafi da ke sa ido da viewing key yana ganin abin da ake riƙe yana sauyawa daga wani pool zuwa wani a matakai cikin makonni, ba a motsa su sau ɗaya tak ba. Wallet na iya sake gina yadda ƙaurawar take tafiya daga bayanan chain ta amfani da viewing keys ɗinsa.
2. **Kowane matakin ƙaura yana bayyana ƙimar da yake motsawa.** Wannan na faruwa ne idan ana tsallakawa ta tsarin daidaita kudin shiga da fita, kuma shi ne ke sa a iya tantance ƙaurawar. Raba ma'aunin kudade zuwa ƙimomin da aka daidaita yana nufin babu mu'amalar kudi guda da ke bayyana dukan ma'aunin pool na Orchard.
3. **Asusun da aka ƙirƙira bayan Ironwood na iya samo maballansa ta wata hanya dabam.** [ZIP 2005](https://zips.z.cash/zip-2005) yana ƙara alamar `use_qsk` don maballan da za a iya dawo da su ta quantum, kuma yana canza yadda ake samo maballan shigowa, fita da diversifier, don haka maballan `use_qsk = true` maballai ne mabambanta da gaske. ZIP 326 yana buƙatar alamar ta zama iri ɗaya a duk asusu kuma ya hana samar da maballan `use_qsk = true` kafin NU6.3 ya fara aiki a Mainnet. Saboda haka maballin da aka fitar daga asusun da ya wanzu kafin Ironwood maballin `use_qsk = false` ne, kuma ya dace da wannan asusun. Kada ku ɗauka cewa maballin da aka fitar daga wani asusu yana bayanin wani asusun.

## Fitar da viewing key

### Zallet

[Zallet](https://github.com/zcash/zallet) wallet ne na full node da ya maye gurbin wallet ɗin da ke cikin zcashd. An ƙara fitarwa da shigar da viewing key a **v0.1.0-beta.2 (28 Yuli 2026)**, don haka ku fara duba nau'in da kuke amfani da shi; tsofaffin sigogi ba su da waɗannan hanyoyin. Kowace hujja bayan sunan hanyar dole ta zama ingantacciyar JSON, wanda ke nufin ƙimomin rubutu suna buƙatar alamomin zance biyu nasu. [Zallet Quick Reference Guide](/using-zcash/zallet-quick-reference-guide) ya yi bayani kan salon umarni na gaba ɗaya.

Jera abin da wallet ɗin yake riƙe:

```bash
zallet rpc listaddresses
```

Fitar da unified full viewing key na asusun ta hanyar miƙa unified address:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

A madadin haka, fitar da unified incoming viewing key na asusun ta amfani da hujjar zaɓi ta `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Miƙa adireshin karbar kudi na Sapling yana mayar da extended full viewing key na Sapling na wannan asusun (`zxviews…`), daidai da halayen tsohon zcashd. Akwai iyakoki biyu da aka rubuta: ana ƙin adireshoshin Sprout, kuma ba za a iya fitar da extended full viewing key na Sapling daga asusun da aka shigo da shi da kallon-kawai ba, domin wallet ɗin ba zai iya sake gina shi ba. Salon `ivk` yana aiki ga asusun kallon-kawai da aka shigo da su.

### Wallets da ke fitar da viewing keys daga nasu manhaja

Shafin [Wallets](/using-zcash/wallets) yana bin diddigin tallafin viewing key da matsayin shirin Ironwood na kowace wallet. A lokacin rubutawa, wallet ɗin da aka jera masu tallafin viewing key da kuma **Ironwood: A shirye** sun haɗa da ZODL, Zingo!, Zkool, Cake, Zallet, zecd da Nozy. Ku duba wannan shafin maimakon wannan shafin kafin dogaro da wata wallet guda, domin shiri yana canzawa.

## Shigar da viewing key a matsayin asusun kallon-kawai

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) ita ce mafi sassaucin zaɓi a nan, domin tana karɓar unified keys da tsofaffin maballai. README ɗinta ya yi bayanin asusun kallon-kawai da aka ƙirƙira daga **unified viewing key** ko **Sapling extended viewing key**, tare da tsoffin extended keys masu kariya ta sirri da aka fitar daga zcashd. Ku ƙara sabon asusu, zaɓi hanyar kallon-kawai, sannan ku manna maballin `uview…` ko `zxviews…`; asusun zai daidaita bayanansa sannan ya nuna ma'aunin kudade da tarihi ba tare da ikon kashe kudi ba.

Tallafin protocol na Ironwood da ƙaura daga Orchard zuwa Ironwood sun zo a Zkool 6.24.0 (20 Yuli 2026), kuma 6.26.1 (2 Agusta 2026) ya gyara gano mu'amalar kudi na Ironwood a mempool. Tun da NU7 ya fara aiki a Mainnet (tubalin bayanai 3,543,405), ku yi amfani da [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 Oktoba 2026) ko sabuwar sigar: ita ce sigar farko ta Zkool da aka gina da tsayin tubalin bayanai na fara aikin Mainnet na NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

6.35.0 kuma tana karɓar **unified incoming viewing keys**. Ku manna maballin `uivk…` a inda za a saka kowane maballi, kuma Zkool za ta ƙirƙiri asusun mai shigowa-kawai: yana nuna abin da asusun asali ke karɓa, har da sakonnin sirri, amma ba abin da yake aikawa ba ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Incoming key ba zai iya ganin kashe kudi ba, don haka ma'aunin kudaden asusun jimillar abin da aka karɓa ne, ba abin da ya rage ba, kuma asusun ba zai iya kashe kudi ba. Zkool kuma na iya fitar da UIVK na asusu ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Hujja ta biyu ita ce manufar sake dubawa: `"whenkeyisnew"` (tsohuwar zaɓi), `"yes"` ko `"no"`. Ta uku ita ce tsayin tubalin bayanai da za a fara sake dubawa daga gare shi. Zallet yana shigar da maballin a matsayin asusun kallon-kawai, kuma yana bin diddigin mu'amalar kudi masu shigowa da fita na adireshoshinsa ba tare da ikon kashe kudi ba.

**Zallet yana shigar da extended full viewing keys na Sapling kawai.** Ba zai shigar da unified full viewing key na `uview…` ba, duk da cewa yana iya fitar da ɗaya. Don ba wani damar karantawa ga cikakken asusun unified, ku fitar da UFVK daga Zallet sannan ku shigar da shi cikin wallet da ke karɓar unified keys, kamar Zkool.

Don mayar da maballin da aka shigo da shi zuwa fayil ɗin cikakken tarihin mu'amalar kudi, tare da txids, kudin sarrafa mu'amalar da sakonnin sirri, duba [Exporting Transaction History from a Viewing Key](/guides/viewing-key-transaction-export).

## Abin da ya canza da abin da ya kamata ku daina nema

Idan kun bi tsohuwar sigar wannan shafi, ko fassararsa, hanyoyi uku ba sa aiki kuma.

- **`zcash-cli z_exportviewingkey` da `z_importviewingkey`.** zcashd ya kai ƙarshen tallafi kuma ya tsaya aiki a ranar 18 Yuli 2026. Hanyoyin da ke da sunaye iri ɗaya a Zallet su ne maye gurbinsa; duba [jagorar ƙaura](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Jagorar Ywallet.** Shafin Wallets ya nuna Ywallet **Ironwood: Bai shirya ba**, don haka ba ita ce wallet ɗin da za a nuna wa mutane don viewing keys na zamanin Ironwood ba. Zkool, daga mai habbaka manhaja ɗin nan, tana karɓar irin waɗannan maballai kuma an nuna tana shirye.
- **zcashblockexplorer.com/vk.** Sabis ɗin yana mayar da HTTP 503 tare da takardar shaida mara inganci, kuma an cire shi ba tare da maye gurbinsa ba. Manna viewing key a gidan yanar gizo yana miƙa cikakken tarihin mu'amalar kudin ku ga mai gudanar da wannan gidan yanar gizon, kuma hakan shi ne mafi raunin zaɓi cikin uku a tsohon shafin tun farko. Ku shigar da maballin cikin wallet ɗin da kuke sarrafawa.

## Hoto / Kwatanci

### Tagar mai binciken lissafi

Ku ɗauki asusun mai kariya ta sirri a matsayin ɗakin ajiyar banki:

- **Maballin kashe kudi** shi ne maballin ɗakin. Duk wanda yake da shi zai iya buɗe akwatuna ya fitar da abin da ke ciki.
- **Viewing key** tagar mai binciken lissafi ce zuwa wannan ɗakin. Mai binciken lissafi zai iya kallon kowane akwati yayin shigarwa da fita, karanta alamominsu, da adana rajista — amma tagar ba ta da abin buɗewa. Mai kallon ba zai iya motsa komai a cikin ɗakin ba.

### Abin da tagar ba za ta iya nunawa ba

Tagar tana kallon ɗakin, ba duniyar waje ba. Tana nuna ayyukan kariya ta sirri na asusun da ake sa ido a kai; ba ta mai da mai sa ido wanda zai iya kallon sarkar blockchain gaba ɗaya ba, kuma ba ta ba shi damar danganta ayyukan asusun da tarihin kowa na bayyane ba. Kuma tun da an sanya tagar a matakin asusu, bai wa wani ƙaramin rami don kallon akwatin ajiya ɗaya (adireshin karbar kudi guda) har yanzu yana ba shi cikakken kallon abin da ke shigowa ɗakin — shi ne ainihin dalilin da ya sa ake amfani da ka'idar zaɓar maballin mafi takaita.

### Dalilin da ba za ku iya dawo da tagar ba

Viewing key bayanai ne, ba izinin da ke cikin jerin ba. Da zarar an kwafe shi, zai wanzu har sai kudaden sun bar asusun da yake sa ido a kai. Mafita ta aikace ita ce sauya shi: matsar da ma'aunin kudade zuwa sabon asusu wanda ɗayan ɓangaren bai taɓa samun maballansa ba, sai tsohuwar tagar ta fuskanci ɗakin da babu komai.

## Cikakken bayani

### Gwada warware ɓoyayyun bayanai: yadda kallon bayanai ke aiki

Kowace mu'amalar kudi mai kariya ta sirri tana ɓoye bayanan note ga wanda aka nufa ya karɓa. Wallet mai viewing key tana yin **gwajin warware ɓoyayyun bayanai**: ga kowace mu'amalar kudi da ta samu a chain, tana ƙoƙarin warware ɓoyayyun bayanan note da maballin. Idan ya yi nasara, zai bayyana ƙimar note, diversifier na mai karɓa da sakon sirri. Gwajin da bai yi nasara ba yana cin kusan irin kuɗin da wanda ya yi nasara, domin mataki mai tsada, yarjejeniyar maballi, yana faruwa kafin wallet ta iya gane ko note nata ne. Saboda haka kuɗin bincike yana ƙaruwa da kowane maballi da wallet ke sa wa ido (duba [Detecting shielded payments](Detecting_Shielded_Payments.md)). Wannan ne ya sa incoming viewing key ɗin nan ke ci gaba da aiki a pools na Orchard da Ironwood — [ZIP 326](https://zips.z.cash/zip-0326) yana sanya mai karɓa a ƙarƙashin *protocol* na Orchard, don haka ɓoyayyun bayanan note na Ironwood suna da siffar Orchard kuma ana gwada warware su da viewing keys na asusun na Orchard ƙarƙashin yankin rufaffen bayanai na note na Ironwood.

### Full da incoming: abin da samo maballi ke ƙayyadewa

**Full** viewing key na iya samo damar ganin ayyukan fita, abin da ke ba mai binciken lissafi damar sake gina ɓangaren *mai aikawa* na canja wuri bayan an warware mu'amalar kudi. **Incoming** viewing key yana tsayawa da gangan kafin wannan: yana gano notes masu shigowa ya warware su, amma ba zai iya sake gina alaƙar ayyukan fita ba. Samo ɗaya daga cikin waɗannan damar daga ɗayan yana tafiya hanya ɗaya ne — ana samo incoming key *daga* full key, ba akasin haka ba — shi ne ke sa “shigowa kawai” ya zama takaita damar gaske maimakon alƙawari kawai. Alamar `use_qsk` daga [ZIP 2005](https://zips.z.cash/zip-2005) tana canza yadda ake samo maballi, don haka maballan da za a iya dawo da su ta quantum iyali ne dabam na maballai, ba salo dabam na tsoffin maballai ba.

### Yadda mai kallo ke ganin ƙaura

Tun da ƙaura ta [ZIP 318](https://zips.z.cash/zip-0318) jerin mu'amalar kudi ƙanana ne, masu daidaito, kuma bisa tsarin bazuwar daga Orchard zuwa Ironwood, mai kallo mai maballin yana ganin matakai kamar na bene: matakai da yawa na ƙimar da aka daidaita maimakon tsalle guda. Babu mataki guda da ke bayyana jimillar ma'aunin kudaden da ake ƙaura da su, amma ana iya gane *tsarin* — wannan shi ne abin da aka yi niyyar miƙawa domin a iya tantance tsarin daidaita kudin shiga da fita.

## Tasirin aikace

- **Ga dandalan cinikin kudaden dijital da masu sarrafa biyan kudi:** ku loda incoming viewing key na asusun (ko UFVK don cikakken gani) zuwa node na gano mu'amala, sannan ku daidaita ajiyar kwastomomi kai tsaye, kamar yadda za ku yi da adireshin karbar kudi na bayyane ga jama'a — amma maballin kashe kudi na kwastoma ba ya barin ajiyar sanyi.
- **Ga masu binciken lissafi da tabbatar da ajiyar kudade:** full viewing key yana mayar da “ku amince da mu” zuwa “ku tantance wannan”: ma'aunin kudade da cikakken tarihin mu'amalar kudi na asusun da ake sa ido a kai, ba tare da ikon taɓa su ba. Ku haɗa shi da [Bayyananniyar Biyan Kudi](/zcash-tech/payment-disclosures) don hujjar lokaci guda kan biyan kudi ɗaya.
- **Ga binciken sahihanci:** ku miƙa wa abokin hulɗa maballin asusun da ya shafi aikin, ba duk wallet ɗinku ba. Idan hulɗar ta ƙare, ku sauya asusun.
- **Ga zaɓin kayan aikin software:** Zallet tana fitar da UFVKs kuma tana shigar da extended full viewing keys na Sapling; Zkool tana karɓar unified keys da tsoffin maballai a matsayin asusun kallon-kawai. Ku duba shafin [Wallets](/using-zcash/wallets) don jadawalin matsayin shirin Ironwood na yanzu kafin ku daidaita amfani da wata wallet.
- **Kudin bayyana bayanai na dindindin ne:** kowane ƙarin mai riƙe da maballi yana zama layin bashi na sirrin kudi na dindindin wanda ba za ku iya rufewa ba. Ku bayar da maballai ga kowane alaƙa dabam, ku takaita su ga asusu guda, kuma ku rubuta wanda yake da me.

## Kurakurai da aka saba yi

| Imani da aka saba | Abin da yake faruwa a zahiri |
| --- | --- |
| “Viewing key zai iya kashe kudaden idan ya zube.” | Ba zai iya ba. Viewing keys ba sa ɗauke da ikon kashe kudi; mafi munin abin da zubar su zai yi shi ne bayyana tarihi. |
| “Zan iya soke viewing key daga baya.” | Ba za ku iya ba. Maballin da aka raba zai yi aiki har sai an matsar da kudaden zuwa asusun da ɗayan ɓangaren ba shi da maballan sa. |
| “Fitar da UIVK don adireshin karbar kudi guda yana nuna wannan adireshin kawai.” | Viewing keys suna aiki a matakin asusu. UIVK yana nuna mu'amalar kudi masu shigowa a kowane pool na asusun. |
| “`zcash-cli z_exportviewingkey` har yanzu yana aiki.” | A'a. zcashd ya kai ƙarshen tallafi kuma ya tsaya aiki a ranar 18 Yuli 2026; ku yi amfani da Zallet `z_exportviewingkey` / `z_importviewingkey` maimakon haka. |
| “Manna viewing key a kayan aikin yanar gizo yana da aminci domin karantawa kawai ne.” | Karantawa kawai har yanzu yana nufin miƙa wa mai gudanar da gidan yanar gizon cikakken tarihin mu'amalar kudin asusun. Ku shigar da maballin cikin wallet ɗin da kuke sarrafawa. |
| “Zallet na iya shigar da kowane viewing key da Zallet ke iya fitarwa.” | A'a. Zallet yana shigar da extended full viewing keys na Sapling kawai; unified `uview…` keys dole ne su shiga wallet da ke karɓar unified keys, kamar Zkool. |

## Shafuka masu alaƙa

- [Bayyananniyar Biyan Kudi](/zcash-tech/payment-disclosures) — tabbatar da zaɓaɓɓun bayanai na biyan kudi guda ba tare da ba da damar shiga asusu kai tsaye ba
- [Adireshoshin Unified](/zcash-tech/unified-addresses) — matakin adireshin karbar kudi da ke ɗauke da masu karɓa na viewing key
- [Ironwood](/zcash-tech/ironwood) — pool mai kariya ta sirri na NU6.3 da Orchard ke ƙaura zuwa gare shi
- [The Turnstile](/zcash-tech/the-turnstile) — hanyar ƙaura daga Orchard zuwa Ironwood da masu kallo za su iya sa wa ido
- [Wallets](/using-zcash/wallets) — cikakken kundin wallets, tallafin viewing key da matsayin shirin Ironwood
- [Exporting Transaction History from a Viewing Key](/guides/viewing-key-transaction-export) — mayar da maballin da aka shigo da shi zuwa fayil ɗin cikakken tarihin txid/kudin sarrafa mu'amala/sakon sirri

## Bayanai

Ku yi amfani da viewing keys idan ana buƙatarsu, kuma ku fi son maballin da ya fi takaita damar gani amma har yanzu yana amsa tambayar da ake yi.

- [Bayyananniyar biyan kudi](/zcash-tech/payment-disclosures) - tabbatar da zaɓaɓɓun bayanai na biyan kudi guda ba tare da ba da damar shiga asusu kai tsaye ba
- [ZIP 326: NU6.3 Sakamako ga Wallets](https://zips.z.cash/zip-0326) — yadda viewing keys ke aiki a pools na Orchard da Ironwood
- [ZIP 229: Tsarin Mu'amalar Kudi na Sigarsa ta 6](https://zips.z.cash/zip-0229) — yana fayyace pools na Orchard da Ironwood
- [ZIP 310](https://zips.z.cash/zip-0310) — ƙa'idar viewing key
- [Zallet changelog](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — wace siga ce ta ƙara wace hanyar RPC
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — nau'ikan asusu da maballai da ake tallafawa
- [ECC, Bayanin Viewing Keys](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Bayyana Zababbun Bayanai da Viewing Keys](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key Gabatarwar Bidiyo](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
