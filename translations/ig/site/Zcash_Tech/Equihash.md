<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe a"/>
</a>

# Equihash

> Equihash bụ ajụjụ proof-of-work Zcash ndị na-egwụputa na-edozi iji mepụta blocks. Zcash ejirila ya na paramita n = 200 na k = 9 kemgbe chain malitere na Ọktoba 2016.

Ihe ị ga-amụta: ụdị ajụjụ onye na-egwụputa Equihash na-edozi n’ezie, ihe mere idozi ya ji achọ nnukwu ebe nchekwa ebe ịlele azịza ya anaghị achọ ihe fọrọ nke nta ka ọ bụrụ ihe ọ bụla, ebe azịza ya dị na block, otú ihe isi ike si eme ka blocks na-abịa kwa sekọnd 25, na otú arụmụka 2018 gbasara ngwaike ịgụpụta ego dijitalụ si kwụsị.

Equihash bụ proof of work chọrọ nnukwu ebe nchekwa, nke Alex Biryukov na Dmitry Khovratovich nke Mahadum Luxembourg chepụtara ma gosipụta na nzukọ NDSS na Febụwarị 2016. E wuru ya n’elu nsogbu ụbọchị ọmụmụ n’ozuzu: site n’ime ogologo ndepụta nke eriri ọnụọgụ pseudorandom, chọta obere otu n’ime ha nke XOR ha bụ efu. Ndị mmepe Zcash tinyere ya na alpha testnet n’April 2016, dochie proof of work SHA-256d ji. [protocol specification](https://zips.z.cash/protocol/protocol.pdf) kọwara ebumnuche ya otu a: Zcash "gbalịrị idozi nsogbu nke etiti nchịkwa ịgụpụta ego dijitalụ site n’iji algọridim proof-of-work Equihash chọrọ nnukwu ebe nchekwa."

Ihe mere nke a ji dị mkpa. Proof of work bụ ihe na-eme ka idegharị akụkọ ihe mere eme Zcash dị oke ọnụ. Block ọ bụla ga-enwe azịza Equihash ziri ezi, nodes na-esokwa chain ziri ezi nke nwere ọrụ achịkọtara kacha ukwuu. Nhọrọ ajụjụ ahụ na-ekpebikwa ụdị ngwaike nwere ike ịgụpụta ego dijitalụ, nke mere Equihash ji nọrọ n’etiti otu n’ime nnukwu arụmụka obodo.

## TL;DR

- **Ihe ọ bụ:** proof of work chọrọ nnukwu ebe nchekwa, dabere n’ụdị nsogbu ụbọchị ọmụmụ n’ozuzu ([Biryukov na Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Ụdị Zcash:** n = 200 na k = 9 na Mainnet na Testnet. Azịza bụ ọnọdụ 512 n’ime ndepụta nwere eriri 2,097,152, nke nke ọ bụla nwere bit 200, BLAKE2b mepụtara site na nkụnye eji isi mee block.
- **E mere ya ka akụkụ abụọ nwee ọdịiche:** ndị na-edozi ya na asọmpi onye na-egwụputa Zcash nke 2016 chọrọ opekata mpe 144 MiB RAM iji chọta ihe fọrọ nke nta ka ọ bụrụ azịza niile, otu ịgba ọsọ na-achọtakwa ihe dịka azịza 1.88 na nkezi. Node na-enyocha azịza site n’ịgbakọ naanị eriri 512 ọzọ.
- **Nyocha block:** azịza byte 1,344 na-abanye na nkụnye eji isi mee block, hash SHA-256d nke nkụnye eji isi mee ahụ dum ga-abụkwa nke hà ma ọ bụ dị ala karịa ebumnuche e dere na `nBits`.
- **Ihe isi ike:** a na-agbakọgharị ya mgbe block ọ bụla gasịrị. Kemgbe [NU7](./NU7.md), ọ na-achọ otu block kwa sekọnd 25 ma na-eme nkezi n’elu blocks 102 ikpeazụ.
- **ASICs:** ngwaike ịgụpụta ego dijitalụ Equihash bịara n’afọ 2018. Panel obodo nke Zcash Foundation haziri mechara votu megide ibute iguzogide ASICs ụzọ, Zcash agbanweghikwa proof of work ya.
- **Ilele n’ihu:** [Crosslink](./Crosslink_Protocol.md), atụmatụ sitere na Shielded Labs, ga-agbakwunye nkwenye ikpeazụ proof-of-stake ma debe ịgụpụta ego dijitalụ proof-of-work. Ọ naghị arụ ọrụ na Mainnet.

## Ntụnyere anya

Were ya na e nyere gị kaadị ihe dị ka nde abụọ, nke nke ọ bụla e dere n’elu ya ụkpụrụ akara 200 nke na-enweghị usoro, dabere na block ịchọrọ ịgụpụta ego dijitalụ. Ọrụ gị bụ ịchọta kaadị 512 nke ụkpụrụ ha na-akagbu ibe ha kpamkpam mgbe ị tụkọtara ha ọnụ. Ụzọ bara uru bụ ịrụ ọrụ n’usoro agba: jikọta kaadị ndị akara 20 mbụ ha dabara, jikọta ụzọ abụọ ahụ ọzọ dịka akara 20 na-esote si dị, gaa n’ihu otu a, agba itoolu n’ozuzu ya. Ị chọrọ nnukwu tebụl ị ga-agbasasị kaadị ndị ahụ n’elu ya, tebụl ahụ bụkwa ebe nchekwa. Onye na-enyocha azịza gị achọghị tebụl ọ bụla: ị na-enye ya nọmba kaadị 512 ahụ, ọ na-ebipụta naanị kaadị ndị ahụ ọzọ, nyochaa na ụkpụrụ ndị ahụ na-akagbu ibe ha nakwa na e jikọtara ụzọ abụọ ahụ n’usoro ziri ezi.

## Otu onye na-egwụputa si achọta azịza

Iwu ndị ahụ dị na ngalaba 7.7.1 na 5.4.1.11 nke [protocol specification](https://zips.z.cash/protocol/protocol.pdf).

1. **Were nkụnye eji isi mee ahụ n’enweghị azịza.** Ihe ntinye bụ ụdị block, hash block gara aga, mgbọrọgwụ Merkle, hash commitments nke block, oge, `nBits` na nonce byte 32.
2. **Mepụta ndepụta ahụ.** A na-etinye BLAKE2b, nke e haziri onwe ya na `ZcashPoW` na ụkpụrụ n na k, n’ihe ntinye ahụ tinyere counter. Oku ọ bụla na-enye byte 50, nke bụ eriri abụọ bit 200, ya mere oku 1,048,576 na-emepụta ndepụta eriri 2,097,152 dum.
3. **Chọọ n’ime ya.** Chọta ọnọdụ dị iche iche 512 na ndepụta ahụ nke XOR eriri ha bụ efu. Equihash na-agbakwunye iwu a na-akpọ njikọ algọridim: n’ime azịza ahụ, otu ọ bụla ahaziri nke nwere eriri 2, 4, 8 na ihe ndị ọzọ ruo 256 ga-abụrịrị na XOR ha ruru uru na-amalite na bit efu 20, 40, 60 na ihe ndị ọzọ ruo 160, akụkụ abụọ nke otu ọ bụla ga-anọkwa n’usoro a kapịrị ọnụ. Ndị chepụtara ya tinyere iwu ndị a ka ụzọ ndị ọzọ ghara iji otu ndepụta ahụ mepụta ọtụtụ azịza ọzọ n’ụzọ dị ọnụ ala, nakwa ka a ghara iziga otu ọnọdụ ahụ ọzọ n’usoro dị iche.
4. **Hazie ya.** A na-ede ọnọdụ nke ọ bụla dịka nọmba bit 21. Ugboro 512 nke bit 21 bụ byte 1,344.
5. **Nwaa ihe isi ike ahụ.** Tinye azịza ahụ na nkụnye eji isi mee ma jiri SHA-256d mee hash nkụnye eji isi mee ahụ dum. Ọ bụrụ na nsonaazụ ya hà ma ọ bụ dị ala karịa ebumnuche ahụ, block ahụ gafere nyocha proof-of-work. Ọ bụrụ na ọ bụghị, gbanwee nonce ma malite ọzọ. Ịgba ọsọ ọ bụla na-achọta ihe dịka azịza ziri ezi 1.88 na nkezi ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), nke ọ bụla na-enwetakwa nnwale nke ya megide ebumnuche ahụ.

## Ebe azịza dị na block

Nkụnye eji isi mee block Zcash na-agbaso nhazi Bitcoin, tinyere ngalaba commitment ọzọ, nonce ka ukwuu na azịza Equihash agbakwunyere (protocol specification, ngalaba 7.6).

| Ngalaba | Byte | Ihe o nwere |
|---|---|---|
| `nVersion` | 4 | Ụdị block, ugbu a bụ 4 |
| `hashPrevBlock` | 32 | Hash SHA-256d nke nkụnye eji isi mee block gara aga |
| `hashMerkleRoot` | 32 | Mgbọrọgwụ Merkle nke Azụmahia block |
| `hashBlockCommitments` | 32 | Kemgbe NU5, hash nke mgbọrọgwụ akụkọ chain na mgbọrọgwụ data na-enye ikike maka Azụmahia ([ZIP 244](https://zips.z.cash/zip-0244)); upgrades ndị gara aga jiri ngalaba a maka mgbọrọgwụ ndị ọzọ |
| `nTime` | 4 | Oge, n’usoro oge Unix |
| `nBits` | 4 | Ebumnuche n’ụdị dị mkpirikpi, otu usoro Bitcoin |
| `nNonce` | 32 | Ngalaba efu onye na-egwụputa na-agbanwe n’etiti nnwale (byte 4 na Bitcoin) |
| `solutionSize` | 3 | Na-abụ 1,344 mgbe niile |
| `solution` | 1,344 | Azịza Equihash |

Nke ahụ bụ byte 1,487 maka nkụnye eji isi mee ọ bụla. Ngalaba nha ga-eji usoro ide kacha mkpụmkpụ enwere ike. Nkọwapụta ahụ kọwara ihe kpatara ya: ma ọ bụghị ya, onye na-egwụputa nwere ike iji ọtụtụ usoro ide azịza otu ahụ nwalee ya megide ebumnuche ahụ kama iji otu.

## Ihe mere idozi ji achọ ebe nchekwa ma nyocha achọghị

- **Idozi.** Ụzọ agba n’usoro (algọridim Wagner) na-edobe ndepụta ahụ dum, tinyere njikọ ọ na-ewu, n’ebe nchekwa ma hazie ya n’agba ọ bụla. [nyochaOpenwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) bipụtara na Nọvemba 2016, nke Zcash ụlọ ọrụ kwadoro ego, chọpụtara na ndị na-edozi nke sonyere na asọmpi onye na-egwụputa Zcash [open-source miner challenge](https://zodl.com/open-source-miner-winners/) chọrọ opekata mpe 144 MiB iji chọta ihe fọrọ nke nta ka ọ bụrụ azịza niile nke ọma, ụdị e kpachibidoro na 128 MiB ka nwekwara ike ịchọta 97% n’ime ha.
- **Nyocha.** Node na-agbakọgharị naanị eriri 512 azịza ahụ kpọrọ aha, na-enyocha iwu XOR na usoro. Akwụkwọ Equihash kpọrọ nkwenye ahụ "ngwa ngwa", ebe ọ chọrọ naanị otu hash kwa eriri dị n’ime azịza ahụ: 512 maka Zcash.
- **Ebe nchekwa karịrị akarị apụtaghị ọsọ ka ukwuu.** Karịa opekempe, ebe nchekwa ọzọ na-enyere ntakịrị, ọkachasị site n’ịhapụ igwe ka ọ gbaa ọtụtụ mmemme idozi n’otu oge (Openwall).
- **Atụmatụ amamihe, ọ bụghị ihe akaebe.** Ndị chepụtara Equihash kwuru na iji obere ebe nchekwa na-efu nnukwu mgbakọ karịa. [akwụkwọ 2017](https://doi.org/10.1145/3140649.3140652) nke Leo Alcock na Ling Ren kwuru na amaghị oke doro anya maka mgbanwe a, kwuo na ihe ha chọpụtara egosighi ihe egwu dị ozugbo, ma kwubie na a ga-ewere Equihash dịka atụmatụ amamihe nke enweghị nkwa nchekwa e gosipụtara n’ụzọ iwu mgbakọ.

## Ihe isi ike na oge blocks

N’adịghị ka Bitcoin, Zcash na-agbakọgharị ebumnuche ahụ, ya bụ ihe isi ike, mgbe block ọ bụla gasịrị. Iwu a dabere na DigiShield v3/v4, nwere mfegharị ụfọdụ (protocol specification, ngalaba 7.7.3):

1. Were nkezi ebumnuche nke blocks 102 gara aga (17 tupu NU7).
2. Tụọ ogologo oge blocks ndị ahụ were, jiri oge etiti nke blocks 11 dị n’akụkụ ọ bụla nke windo ahụ kama iji otu oge.
3. Belata ọdịiche ahụ site n’oge a tụrụ anya ya: naanị otu ụzọ n’ime anọ ya ka a na-agụ.
4. Kpaa nsonaazụ ahụ n’agbata 84% na 132% nke oge a tụrụ anya ya. Ya mere, ebumnuche ọhụrụ ahụ agaghị adị karịa 16% n’okpuru ma ọ bụ 32% n’elu nkezi ebumnuche.
5. Gbanwee nkezi ebumnuche ahụ site n’ịba ụba ya na oge a tụrụ na nke a tụrụ anya ya, ghara ịgafe ebumnuche kacha dị mfe iwu kwadoro.

Oge a tụrụ anya n’etiti blocks agbanweela ugboro abụọ:

| Malite na | Oge etiti ebumnuche | Windo nkezi |
|---|---|---|
| Mmalite, Ọktoba 2016 | sekọnd 150 | blocks 17 (sekọnd 2,550) |
| [Blossom](./Blossom.md), block 653,600, Disemba 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | sekọnd 75 | blocks 17 (sekọnd 1,275) |
| [NU7](./NU7.md), block 3,543,405, Nọvemba 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | sekọnd 25 | blocks 102 (sekọnd 2,550) |

[ZIP 218](https://zips.z.cash/zip-0218) mere ka windo ahụ bụrụ blocks 102 ka e wee mee ka ihe isi ike dị nro n’elu sekọnd 2,550 nke oge n’ezie ọzọ, dịka ọ dị na mmalite. O nyere ihe kpatara abụọ: ka mwakpo imegharị ihe isi ike ghara ịdị mfe, na ka ọ belata mgbanwe dị mkpirikpi n’oge blocks.

Iwu ndị ọzọ dị mkpa nye ndị na-egwụputa:

- **Oge:** oge block ga-abụrịrị mgbe oge etiti nke blocks 11 bu ya ụzọ gachara, ọ gaghị agafekwa ya nkeji 90. Nodes na-ajụkwa blocks e dere oge ha ihe karịrị awa 2 n’ihu elekere nke ha.
- **Naanị Testnet:** enwere ike ịgụpụta block Testnet n’ihe isi ike kacha nta ma ọ bụrụ na oge ya karịrị sekọnd 450 ka block gara aga gasịrị. Mainnet enweghị iwu dị otu a.
- **Chain kacha mma:** block ọ bụla na-agụ dịka ọrụ n’ụzọ na-agbanwe n’ụzọ megidere ebumnuche ya, nodes na-esokwa chain ziri ezi nwere ọrụ ngụkọta kacha ukwuu.

## Ịgụpụta ego dijitalụ n’omume

- **Pools** na ndị na-egwụputa na-akparịta ụka site n’ụdị protocol Stratum Zcash, [ZIP 301](https://zips.z.cash/zip-0301). Pool na-edozi akụkụ mbụ nke nonce byte 32 maka njikọ ọ bụla, ka ndị na-egwụputa ghara imegharị ọrụ ibe ha, onye na-egwụputakwa na-agbanwe nke fọdụrụ. Pool na-eziga ebumnuche nwere `mining.set_target`, onye na-egwụputakwa na-eziga azịza ọ bụla ruru ya site na `mining.submit`. Ihe ndị a bụ shares pool na-agụta mgbe ọ na-akwụ ndị na-egwụputa ụgwọ.
- **Hashrate** bụ ọnụọgụ azịza kwa sekọnd (Sol/s) na ọtụtụ ya, dịka kSol/s. Enweghị ike iji ya tụnyere hash kwa sekọnd a na-eji maka mkpụrụ ego SHA-256.
- **Ngwaike:** GPUs na CPUs ka nwere ike ịgba ndị na-edozi Equihash, ma ha na-asọrịta mpi na ASICs Equihash n’otu network ahụ. [Zcash Mining Guide](/using-zcash/zcash-mining-guide) na-akọwa ngwaike, pools na uru a ga-enweta.

## ASICs na arụmụka 2018

- **Eprel 2016:** post [Why Equihash?](https://zodl.com/why-equihash/) nke Zcash Company kwuru na ọ chere na ASICs bara uru agaghị adị "n’ọdịnihu a pụrụ ịhụ anya", nakwa na ọ nwere ike ịgbanwe proof of work ọzọ ma ọ bụrụ na ọ chọta ntụpọ na Equihash.
- **Nọvemba 2016:** nyocha [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) kwuru na Equihash chọrọ nnukwu ebe nchekwa ma ọ bụghị usoro ebe nchekwa n’usoro, ma tụọ anya na ngwaike ịgụpụta ego dijitalụ e mere kpọmkwem ga-apụta "ma ọ bụrụ na/mgbe mkpali a na-ahụ anya zuru ezu dị".
- **Mee 2018:** Bitmain [kwupụtara](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) Antminer Z9 mini, ASIC maka Equihash, nke a ga-amalite izipu na Juun. [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) kwuru na ọ ga-enyocha iguzogide ASICs ma kwadebe ZIP ma ọ bụrụ na o kpebie na nke ahụ dị mkpa. Zcash Company [kwuru](https://zodl.com/zcash-company-statement-on-asics/) na ọ naghị akwado echiche teknụzụ ọ bụla ka ọ na-eziga Overwinter na Sapling, ma ọ ga-atụle upgrade ga-agafe usoro ZIP.
- **Juun 2018:** na Zcon0 dị na Montreal, panel governance obodo nke Zcash Foundation haziri votu 45 megide 19 megide ibute iguzogide ASICs ụzọ, 38 megide 26 kwadoro nyocha nhọrọ ga-adịte aka ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Nsonaazụ:** enweghị mgbanwe. Nkọwapụta protocol dị ugbu a ka na-edobe n = 200 na k = 9. Mkpụrụ ego ndị ọzọ jiri paramita Zcash mee nhọrọ nke aka ha: dịka ọmụmaatụ Bitcoin Gold [kwupụtara na Juun 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) na ọ ga-akwaga na Equihash na n = 144 na k = 5.

## Ọdịnihu Equihash na Zcash

- **NU7 hapụrụ ajụjụ ahụ otú ọ dị.** Maka ndị na-egwụputa, ọ gbanwere oge etiti blocks, windo nkezi, ụgwọ enyemaka block na otu e si ekewa ugwo. Paramita Equihash ka dị otu.
- **Crosslink ka na-eme ịgụpụta ego dijitalụ.** FAQ [Crosslink nke Shielded Labs](https://shieldedlabs.net/crosslink-faq/) kwuru na Zcash "ka bụ blockchain Proof-of-Work" dịka atụmatụ ya si dị: ndị na-egwụputa ka na-emepụta blocks, finalizers nke ZEC e kpọchiri ego dijitalụ kwadoro na-agbakwunye ọkwa nkwenye ikpeazụ n’akụkụ ha. Crosslink ka bụ atụmatụ. Ọ ga-achọ ZIP na nkwado siri ike sitere n’obodo na ndị ji mkpụrụ ego tupu ọ bụrụ akụkụ nke network upgrade.

## Mmejọ a na-emekarị

- **"Equihash bụ ọrụ hash."** Ọ bụ ajụjụ proof-of-work. Ọ na-eji BLAKE2b wuo ndepụta ya, nyocha ihe isi ike ikpeazụ na-ejikwa SHA-256d.
- **"Enweghị ike iji ASICs gụọpụta Equihash."** Enwere ike. A na-ere ASICs Equihash kemgbe 2018.
- **"RAM karịa pụtara hashrate ka ukwuu."** Naanị ruo n’ókè ebe nchekwa onye na-edozi chọrọ. Mgbe nke ahụ gachara, ebe nchekwa ọzọ na-enyekarị ohere ịgba ọtụtụ mmemme idozi.
- **"Sol/s bụ otu ihe na H/s."** Mba. Sol/s na-agụ azịza Equihash, otu ịgba ọsọ onye na-edozi na-achọtakwa ihe dịka abụọ.
- **"NU7 gbanwere algọridim ịgụpụta ego dijitalụ."** Mba. Ndozi ihe isi ike belatara ọrụ a ga-arụ maka block ọ bụla iji ruo blocks sekọnd 25, ma ndị na-egwụputa ka na-edozi otu ajụjụ ahụ.
- **"Crosslink ga-anọchi ndị na-egwụputa."** Ọ bụghị dịka ndị chepụtara ya si kwuo. Ọ na-agbakwunye nkwenye ikpeazụ n’elu proof of work.

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| Proof of work (PoW) | Ajụjụ dị ọnụ iji dozie ma dị ọnụ ala ịlele, nke a na-eji ekpebi onye ga-agbakwunye block na-esote |
| Equihash | Proof of work chọrọ nnukwu ebe nchekwa nke Zcash na-eji, nke nwere n = 200 na k = 9 |
| Generalized birthday problem | Ịchọta ọtụtụ eriri dị na ndepụta nke XOR ha bụ efu; nsogbu mgbakọ na mwepụ e wuru Equihash n’elu ya |
| Wagner's algorithm | Ụzọ agba n’usoro e si edozi nsogbu ụbọchị ọmụmụ n’ozuzu |
| Algorithm binding | Iwu Equihash ndị ọzọ na-anabata naanị azịza e haziri dịka ihe ụzọ agba n’usoro na-emepụta |
| Nonce | Ngalaba byte 32 dị na nkụnye eji isi mee nke onye na-egwụputa na-agbanwe n’etiti nnwale |
| Target | Nọmba hash nkụnye eji isi mee na-agaghị agafe; ebumnuche dị ala pụtara ihe isi ike ka elu |
| `nBits` | Usoro mkpirikpi e ji dee ebumnuche echekwara na nkụnye eji isi mee block ọ bụla |
| Block target spacing | Oge etiti n’etiti blocks ihe isi ike na-achọ iru: sekọnd 25 kemgbe NU7 |
| Sol/s | Azịza kwa sekọnd, nkeji e ji atụ hashrate Equihash |
| Stratum | Protocol pools na ndị na-egwụputa na-eji ekekọrịta ọrụ ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Chip e wuru maka otu ọrụ, ebe a iji dozie Equihash |

## Ajụjụ a na-ajụkarị

**Zcash agbanweela proof of work ya mbụ?** Mba. Paramita ya bụ n = 200 na k = 9 kemgbe mmalite. Blossom na NU7 gbanwere ugboro ole blocks na-abịa, ọ bụghị ajụjụ ahụ.

**Gịnị mere nkụnye eji isi mee block Zcash ji buru ibu karịa nke Bitcoin?** Karịsịa n’ihi azịza Equihash byte 1,344, yana nonce byte 32 kama nke byte 4.

**Gịnị mere e ji achọta blocks Testnet mgbe ụfọdụ n’enweghị nnukwu ọrụ?** Testnet na-anabata block nwere ihe isi ike kacha nta mgbe oge ya karịrị sekọnd 450 ka block gara aga gasịrị. Mainnet anaghị eme otú ahụ.

**Enwere m ike iji kaadị eserese gụọpụta Zcash?** Ị nwere ike ịgba onye na-edozi GPU, ma ị ga-asọrịta mpi na ASICs n’otu network ahụ. Gụọ [Zcash Mining Guide](/using-zcash/zcash-mining-guide) ma buru ụzọ lelee uru a ga-enweta.

**Equihash ọ na-emetụta Nzuzo m?** Mba. Proof of work na-echekwa mmepụta blocks. Ihe Azụmahia na-ekpughe dabere na pools nke e chebere echebe na ụdị Adreesị akpa ego ọ na-eji; lee [Onye nwere ike ịhụ Kwụọ Zcash](/start-here/who-can-see-your-zcash-payment). (Zcash payment)

## Nwalee nghọta gị

1. Ọnọdụ ole dị na ndepụta ka azịza Zcash Equihash nwere, gịnịkwa mere nke ahụ ji bụrụ byte 1,344?
2. Nyocha abụọ dị aṅaa ka proof of work block ga-agafe?
3. Gịnị mere NU7 ji bulie windo nkezi site na blocks 17 ruo 102?
4. Gịnị ka panel obodo nke Juun 2018 kpebiri gbasara iguzogide ASICs?

Azịza: (1) ọnọdụ 512 nke nke ọ bụla nwere bit 21, na 512 × 21 bits = byte 1,344; (2) azịza ahụ ga-abụ azịza Equihash ziri ezi, hash SHA-256d nke nkụnye eji isi mee ahụ dum ga-abụkwa nke hà ma ọ bụ dị ala karịa ebumnuche; (3) iji mee ka ihe isi ike dị nro n’elu sekọnd 2,550 nke oge n’ezie na oge etiti sekọnd 25, ka imegharị ihe isi ike ghara ịdị mfe ma mgbanwe oge blocks belata; (4) o votu 45 megide 19 megide ibute iguzogide ASICs ụzọ, Zcash debere Equihash.

### Ihe ndị ọzọ

[Equihash: Asymmetric Proof-of-Work Based on the Generalized Birthday Problem (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), ụdị zuru ezu dị na [Cryptology ePrint Archive](https://eprint.iacr.org/2015/946)

[Zcash Protocol Specification, ngalaba 7.6 na 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Protocol Stratum Zcash](https://zips.z.cash/zip-0301)

[ZIP 208: Oge Etiti Ebumnuche Block Dị Mkpirikpi](https://zips.z.cash/zip-0208)

[ZIP 218: Oge Etiti Ebumnuche Block Sekọnd 25](https://zips.z.cash/zip-0218)

[Mwepụta Alpha Ọhụrụ: Equihash na Ụgwọ Ndị Ntọala (Eprel 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Gịnị mere Equihash? (Eprel 2016)](https://zodl.com/why-equihash/)

[Nyocha gbasara ojiji Zcash nke atụmatụ proof-of-work Equihash (Openwall, Nọvemba 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Ịkpọsa Ndị Meriri n’Asọmpi Onye Na-egwụputa Isi Iyi Mepere Emepe (Disemba 2016)](https://zodl.com/open-source-miner-winners/)

[Ihe E Dere Banyere Nchekwa Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[Bitmain Crypto ASIC Kacha Ọhụrụ Nwere Ike Ịgụpụta Zcash (CoinDesk, Mee 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Ọrụ Zcash Foundation na Arụmụka Iguzogide ASIC Zcash (Mee 2018, echekwara na ebe nchekwa)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Nkwupụta Ụlọ Ọrụ Zcash Banyere ASICs (Mee 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash Votu Megide Iguzogide ASIC N’Ụzọ Bara Uru Maka Ndị Na-egwụputa Ego Dijitalụ Ukwu (CoinDesk, Juun 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Ajụjụ A Na-ajụkarị Crosslink (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Ibe ndị metụtara ya

| Ibe | Ihe mere o ji metụta ya |
|---|---|
| [Zcash Mining Guide](/using-zcash/zcash-mining-guide) | otu esi eduzi ngwaike ịgụpụta ego dijitalụ gaa na pool |
| [Zcash Mining Pools](/using-zcash/zcash-mining-pools) | pools na-anabata ndị na-egwụputa Equihash |
| [NU7](./NU7.md) | upgrade mere ka blocks bụrụ sekọnd 25 |
| [Blossom](./Blossom.md) | upgrade mere ka blocks si na sekọnd 150 gaa na 75 |
| [Ihe Blocks Sekọnd 25 Na-agbanwe N’Ezie](/research/what-25-second-blocks-actually-change) | windo ihe isi ike na blocks ochie mgbe NU7 |
| [Protocol Crosslink](./Crosslink_Protocol.md) | ọkwa nkwenye ikpeazụ a tụrụ aro nke ga-anọ n’akụkụ proof of work |
| [Ọrụ Hash](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 na ọrụ hash ndị ọzọ dị n’azụ Zcash |

---
