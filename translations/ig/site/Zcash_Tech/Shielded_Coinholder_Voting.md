<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe"/>
</a>

# Ịtụ vootu nke ndị ji mkpụrụ ego e chebere echebe

> N’ọnwa Ọgọst 2026, Zcash mere ntuli aka maka ndị ji mkpụrụ ego, ebe e debere vootu ndị ahụ n’ụzọ nzuzo, ma kpughee naanị ngụkọta ikpeazụ, site na iji usoro ịtụ vootu nke e chebere echebe nke Valar Group wuru.

Ihe ị ga-amụta: otu e si atụ vootu dabere n’otú ZEC ị nwere si dị, debe ya na nzuzo, ma gụọ ya nke ọma, n’enweghị onye mụtara otú i si votu ma ọ bụ ego ole i nwere.

Ịtụ vootu nke ndị ji mkpụrụ ego e chebere echebe na-enye ndị ji Zcash ohere ịtụ vootu n’ajụjụ gbasara gburugburu ebe obibi site n’iji ZEC ha e chebere echebe. Ọ dịghị onye na-amụta otú onye ọ bụla si votu ma ọ bụ ole ZEC o nwere, ma onye ọ bụla nwere ike inyocha ma ngụkọta ahụ ziri ezi. Ọ na-arụ ọrụ na chain ịtụ vootu pụrụ iche nke Valar Group wuru, nke dị iche na mainnet Zcash, ya mere ego gị n’ezie anaghị agagharị. Maka ịmatakwu otú Zcash si eme mkpebi n’ụzọ sara mbara, lee nchịkọta [Zcash Ego na Gọọmentị](/zcash-community/zcash-governance). Ibe a na-ekwu naanị gbasara usoro ịtụ vootu nke cryptography na-akwado.

Ọ bụrụ na ị ka bụ onye ọhụrụ na Zcash, bido na [Gịnị bụ ZEC na Zcash](/start-here/what-is-zec-and-zcash), [Pool ndị e chebere echebe](/using-zcash/shielded-pools), na [zk-SNARKs](/zcash-tech/zk-snarks), ma laghachi ebe a.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## TL;DR

<FaqGlance items='[{"label":"What it is","text":"A private, stake-weighted poll of shielded ZEC holders"},{"label":"Weight","text":"One Ironwood ZEC at the snapshot block equals one vote"},{"label":"Built by","text":"Valar Group, on a separate voting chain"},{"label":"NU7 poll","text":"NU7 scope poll, results published in September 2026"}]' />

## Nsonaazụ ntuli aka NU7

Emechiri ntuli aka NU7 na Septemba 14, 2026. Dị ka [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings) si kwuo, ihe dị ka nde 2.4 nke ZEC sonyere, nke ruru ihe dịka ụzọ abụọ n’ime ụzọ atọ nke nde 3.6 nke ZEC tozuru oke n’oge snapshot ahụ. Nke a karịrị nke ukwuu ọnụ ọgụgụ kacha nta a chọrọ, bụ́ 1,000,000 ZEC.

| Ajụjụ | Nsonaazụ |
|---|---|
| Oge block | 99.9% kwadoro ibelata ya site na sekọnd 75 ruo sekọnd 25 |
| Halvings | 98.9% voturu ka e debe halvings dị ka nke bitcoin, kama iji usoro nkesa ego na-adị larịị karị |
| Iweghachite ugwo (Usoro Ịkwado Ịrụ Ọrụ Network) | 96.6% voturu ka e yigharịa iweghachite ugwo anakọtara ruo Febụwarị 2031 |
| Oge NU7 | Ihe dịka 99.3% voturu ka e wepụta NU7 ozugbo enwere ike, wepụkwa atụmatụ ọ bụla na-adịbeghị njikere tupu ngwụcha oge Septemba 30 |
| Sprout | Ndị votu kwadoro iwepụ azụmahịa Sprout (e bipụtaghị pasentị) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) kọrọkwa otu nsonaazụ ndị ahụ ma kwuo na ndị otu ndụmọdụ họọrọ ka iweghachite ugwo malite n’oge mbụ. NU7 malitere ịrụ ọrụ na Nọvemba 6, 2026, na block ndị e zubere ka ha were sekọnd 25, yana nkewa nke ugwo azụmahịa nke na-etinye ego n’ime nchekwa ga-amalite ihe dịka Febụwarị 2031 ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Lee [NU7](/start-here/network-upgrades) maka network upgrade ahụ n’onwe ya.

## Ihe mere ịtụ vootu na nzuzo ji sie ike

Ntuli aka dị mma maka ndị ji mkpụrụ ego chọrọ imezu ihe anọ n’otu oge, ma ụzọ ndị kacha doo anya e si eme ya na-emegiderịta onwe ha.

1. Tụọ vootu dabere n’ego e tinyere, ka inwe ZEC karịa nwekwuo ibu.
2. Nzuzo nke nhọrọ, ka onye ọ bụla ghara ịmụta otú i si votu.
3. Nzuzo nke ego dị n’aka, ka onye ọ bụla ghara ịmụta ole ZEC i nwere.
4. Ngụkọ ziri ezi nke onye ọ bụla nwere ike inyocha.

Iji tụọ vootu dabere n’ego e tinyere, o yiri ka ị ga-achọ ịma ego onye ọ bụla nwere. Iji gụọ vootu, o yiri ka ị ga-emeghe ha. Ime nke ọ bụla n’ụzọ na-enweghị nchebara echiche ga-ekpughe kpọmkwem ozi nzuzo nke [pool e chebere echebe](/using-zcash/shielded-pools) dị iji chebe, ọ bụkwa n’ihi nke a ka ntuli aka mkpụrụ ego ndị gara aga kpughere ozi gbasara ego ndị mmadụ nwere. Ịtụ vootu e chebere echebe na-edozi esemokwu a site n’iji otu ngwá ọrụ ndị na-akwado ịkwụ ụgwọ e chebere echebe: [proofs zero-knowledge](/zcash-tech/zk-snarks), nullifiers, na Nzobe ederede.

## Echiche dị n’azụ ya: igbe ntuli aka nke na-agụ onwe ya

> Turnstile na-enye gị ohere ịgụ ihe gafere n’ime ụlọ akụ echekwara n’enweghị ịhụ ihe dị n’ime ya. Igbe ntuli aka e chebere echebe na-aga n’ihu otu nzọụkwụ: ọ na-agbakọta vootu e mechiri emechi n’enweghị imeghe ha.

Were ya na e nwere igbe ntuli aka nwere ikike atọ pụrụ iche. Ọ nwere ike itinye envelopu mechiri emechi n’ime ngụkọta na-aga n’ihu n’enweghị imeghe ya. Otu ndị ọrụ, nke onye ọ bụla n’ime ha na-enweghị igodo n’onwe ya, na-ekpughe naanị ngụkọta ikpeazụ ma emechaa. Tupu ị tụba envelopu, ị na-egosi nwayọ na i nwere ZEC n’oge gara aga a kapịrị ọnụ nakwa na i votubeghị mbụ, n’enweghị igosi mkpụrụ ego ndị bụ nke gị. Ihe niile dị n’okpuru na-akọwa otú e si arụ igbe ahụ n’ezie.

## Tozuru oke na snapshot

Oge ịtụ vootu na-akọwapụta ịdị elu snapshot, ya bụ otu block Zcash mainnet kpọmkwem, ibu vootu gị bụkwa ego e chebere echebe dị n’aka gị nke ị nwere ike imefu na pool [Ironwood](/zcash-tech/ironwood) n’ime block ahụ. Iwu ya dị mfe: otu Ironwood ZEC dị na snapshot hà otu vootu. Maka ntuli aka gbasara NU7, snapshot ahụ bụ block 3,459,350 nke mainnet, ihe dịka Ọgọst 24, 2026 n’elekere 19:00 UTC, e mechikwara oge ịtụ vootu na Septemba 14, 2026 n’elekere 19:00 UTC. Naanị ego e chebere echebe nke a pụrụ imefu ka a na-agụ, ya mere ZEC Oha anaghị esonye.

1. Ego gị anaghị agagharị, ọ dịghịkwa mgbe a na-akpọchi ya. A na-ekpebi iru eru n’oge snapshot, ya mere ị nwere ike imefu ma ọ bụ bugharịa ZEC ozugbo oge ahụ gafere n’enweghị emetụta vootu gị.
2. Enweghị usoro ndebanye aha. Naanị ịdị elu snapshot ka achọrọ, nke na-eme ka usoro ahụ dị mfe ma gbochie ikpughe ndị bu n’obi ịtụ vootu.

## Igosipụta ego ị nwere n’enweghị ikpughe ya

Mgbe ị na-atụ vootu, e-akpa ego gị na-ewepụta proof zero-knowledge nke na-egosi na n’oge snapshot, ị na-achịkwa ZEC e chebere echebe ụfọdụ nke a na-emefubeghị. Ọ na-egosi igwe nzuzo nke na-agụ vootu na ego ziri ezi na ole ha hà, ma ọ naghị ekpughe note ọ bụla ma ọ bụ mepụta azụmahịa na mainnet Zcash.

Proof ahụ na-emepụta kredit ịtụ vootu na chain ịtụ vootu, nke hà na ego ị nwere n’oge snapshot, ma ọ bụ igodo ịtụ vootu ọhụrụ nke e-akpa ego gị mepụtara maka oge a naanị ka ọ na-achịkwa. Ebe ọ bụ na igodo ahụ dị ọhụrụ, enweghịkwa njikọ ya na Adreesị akpa ego Zcash gị, ọ dịghị ihe dị na chain ịtụ vootu a pụrụ iji chọpụta ebe note gị n’ezie dị. A haziri ya ka a ghara ijikọ njirimara gị na chain na vootu gị.

## Igbochi ịtụ vootu ugboro abụọ na nzuzo

Iji gbochie onye ọ bụla ịtụ vootu ugboro abụọ site n’iji otu mkpụrụ ego, usoro ahụ ga-ekwenye na e mefubeghị note ndị dị n’azụ ego gị n’oge snapshot. Na mainnet, a na-eme nke a site n’igosipụta nullifier nke note, akara pụrụ iche nke na-egosi na e mefuru ya, nke full node na-enyocha ka e jide n’aka na ejighị ya ọzọ. Ma igosi nullifier gị ebe a ga-ejikọta vootu gị ozugbo na note gị.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Ya mere, usoro ahụ na-egosi ihe megidere nke ahụ na nzuzo. Ọ na-ewu ndepụta nke nullifier ọ bụla ejirila ruo n’oge snapshot, e-akpa ego gị egosikwa na zero-knowledge na nullifier note gị adịghị na ndepụta ahụ. Nke a na-egosi na e mefubeghị note ahụ n’enweghị ikpughe note ọ bụ.

Otu nsogbu ka dị. Iweta akụkụ dị mkpa nke ndepụta ahụ n’aka sava ga-ekpughere nullifier gị nye sava ahụ, ndepụta ahụ dum bukwara ibu. [Inweta Ozi na Nzuzo (PIR)](/zcash-tech/private-information-retrieval) na-edozi nsogbu abụọ a: e-akpa ego gị na-enweta naanị data ọ chọrọ, ma na-eji cryptography ezobe data ọ rịọrọ. A na-enyocha nsonaazụ ya megide nchịkọta e bipụtara nke ndepụta nullifier ahụ, ya mere sava na-eme aghụghọ enweghị ike ịmepụta nsonaazụ ụgha.

## Ịtụ vootu e zoro ezo

Maka ajụjụ ọ bụla, e-akpa ego gị na-eme ihe atọ.

1. Ọ na-eji Nzobe ederede homomorphic zoo ibu vootu gị nye kọmitii na-agụ vootu. Nke a bụ ụdị Nzobe ederede nke ciphertext ya nwere ike ịgbakọta ọnụ n’enweghị izo ya. Nke a na-eme ka igbe ahụ nwee ike ịgụkọta vootu ndị ọ na-enweghị ike ịgụ.
2. Ọ na-ekewa vootu gị gaa n’akụkụ 16 dị iche iche, ka ọbụna kọmitii niile jikọrọ aka wee nwee ihe isi ike ịchịkọta ha ọzọ ma chọpụta ole otu onye voturu.
3. Ọ na-eziga akụkụ ndị ahụ n’oge a na-agbanwe agbanwe site n’ọtụtụ sava, ka onye na-ekiri ghara ịmata na akụkụ ndị ahụ bụ nke otu onye votu dabere n’oge ha rutere.

Akụkụ nke ọ bụla nwere proof zero-knowledge nke ya, nke na-egosi na ọ bụ akụkụ ziri ezi nke vootu ziri ezi, ya mere ọ dịghị onye nwere ike itinye vootu na-enweghị nkwado. A na-agbakọta akụkụ ndị a nyochara nke ọma site na usoro homomorphic n’ime ngụkọta e zoro ezo na-aga n’ihu maka azịza ị họọrọ.

## Ịgụ vootu n’enweghị imeghe vootu ọ bụla

Ọ bụ ikike ntuli aka ekesara ekesa na-agụ vootu ahụ: o nwere opekata mpe validators 10 nke chain ịtụ vootu, ọ dịghịkwa otu n’ime ha nwere ike izochapụ ihe ọ bụla n’onwe ya. Ná mmalite oge ịtụ vootu, ha na-eme emume ọnụ nke imepụta igodo, nke na-ewepụta igodo Nzobe ederede, ma na-ekewa igodo Nzobe ederede dabara adaba n’etiti ha niile ka a ghara ịchịkọta ya n’otu ebe.

> Ọ dịghị otu onye ọrụ nwere igodo ahụ. Igbe ahụ na-emeghe naanị mgbe ụzọ abụọ n’ime ụzọ atọ n’ime ha jikọtara igodo ha, ọbụna mgbe ahụ, naanị ngụkọta ka ọ na-ekpughe.

Mgbe oge ịtụ vootu mechiri, ngụkọta e zoro ezo adịlarị n’ihi ịgbakọta homomorphic a kọwara n’elu. Validator nke ọ bụla na-ebipụta akụkụ nke izochapụ yana proof na-egosi na o mere izochapụ ahụ nke ọma. Mgbe opekata mpe ụzọ abụọ n’ime ụzọ atọ nyere nke ha, a na-ejikọta akụkụ ha ka e nweta ngụkọta doro anya ikpeazụ maka ajụjụ nke ọ bụla, ọ dịghịkwa ihe ọzọ a na-eme izochapụ ya. Full node ọ bụla nwere ike inyocha proof jikọtara ọnụ nke ziri ezi, ya mere ọha na eze nwere ike ịchọpụta na ngụkọta ahụ ziri ezi n’enweghị ịtụkwasị validators obi.

## Ndị na-arụ ya na ihe ha na-enweghị ike ime

Nhazi ahụ kewara ọrụ abụọ ka otu otu ghara inwe ikike gabiga ókè.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Coordinator multisig bụ otu mmadụ 5, nke 2 n’ime ha ga-ekwenye, ndị nnọchiteanya si Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs), na Valar Group so na ya. Ọ na-ekpebi ajụjụ ndị a ga-etinye na chain ma kwenye na igodo Nzobe ederede nke oge ịtụ vootu ọ bụla ziri ezi, ma ọ pụghị ịhụ, ịgbanwe, ma ọ bụ igbochi vootu nke onye ọ bụla. Onye ọ bụla na-ekwenyeghị n’ajụjụ ndị ahụ nwere ike ịrụ chain ịtụ vootu nke ya, ebe ọ bụ na ngwanrọ ahụ bụ nke emeghe, ọ chọghịkwa ikike.

Validators bụ node opekata mpe 10 na-ejide igodo izochapụ nke e kewara ekewa ma na-arụ izochapụ nke dabere n’oke ndị so na ya. Ha enweghị ike izochapụ vootu nke mmadụ n’otu n’otu ma ọ bụ mepụta ngụkọta ụgha, n’ihi na proof ọha na eze na-egosi na izochapụ ọ bụla ziri ezi na-eso ya.

## Ihe ọnụ ọgụgụ kacha nta a chọrọ pụtara

Ndị na-ahazi na-edobe ọnụ ọgụgụ kacha nta nke ndị ga-esonye: a na-ewere nsonaazụ ntuli aka ahụ dị ka ihe nnọchianya nke ndị ji mkpụrụ ego naanị ma ọ bụrụ na opekata mpe 1,000,000 ZEC esonye n’opekata mpe otu ajụjụ, tinyere ndị ahọrọla ịghara ịtụ vootu. Ọnụ ọgụgụ a kacha nta anaghị ekpebi ajụjụ ọ bụla, a naghị etinyekwa ya n’ajụjụ nke ọ bụla n’otu n’otu. Ọ bụ naanị otu nlele a na-eme n’elu ntuli aka ahụ dum, ka e wee were nsonaazụ ahụ kpọrọ ihe naanị mgbe ZEC buru ibu sonyere. Ọ bụrụ na ọnụọgụ ahụ erughị ọkwa ahụ, a naghị ewere nsonaazụ ya dị ka ozi bara uru.

## Ihe usoro a anaghị echebe pụọ na ya

Ịghọta ókè ihe usoro a nwere ike ime bụ akụkụ nke ịghọta nhazi ya.

1. Ọ bụ akara echiche, ọ bụghị mkpebi iwu ji onye ọ bụla. Ntuli aka ndị ji mkpụrụ ego na-atụle echiche dabere n’ego e tinyere, na-enye aka na usoro Gọọmentị nkịtị Zcash[](/zcash-community/zcash-governance) kama dochie ya.
2. A na-atụ ya dabere n’ọnụ ọgụgụ mkpụrụ ego, ya mere mmetụta na-eso ego mmadụ nwere. Ibelata ihe isi ike nwere ike ime ka ndị sonyere bawanye, ma ọ naghị agbanwe nchịkọta ZEC.
3. Coordinator multisig na-ahazi usoro ajụjụ, na-ahọrọ ndị a ga-ajụ. Ọ pụghị imetụ vootu aka, onye ọ bụla nwekwara ike ịrụ chain nke ya nke ga-asọmpi, ma ịhazi ajụjụ ka bụ ebe mmadụ nwere ike inwe mmetụta.
4. Ịgụ vootu chọrọ ka validators nọrọ n’ọrụ. Iwepụta ngụkọta chọrọ ka opekata mpe ụzọ abụọ n’ime ụzọ atọ n’ime ha kwado ya, ya mere nnukwu nkwụsị ọrụ ma ọ bụ ịjụ imekọ ihe ọnụ nwere ike igbu oge nsonaazụ.
5. Nzuzo nke ego mmadụ nwere mgbe kọmitii niile jikọrọ aka bụ nchekwa nwere ọtụtụ ọkwa, ọ bụghị ihe e ji nkwenye mgbakọ na mwepụ kwenye kpamkpam. Ọ bụrụ na kọmitii ahụ dum wughachi igodo ahụ na nzuzo, ikewa akụkụ na izipu ha n’oge a kapịrị ọnụ bụ ihe ga-echebe ego ị nwere, ndị haziri ya kwetakwara na nchekwa ndị a esighị ike otú ahụ ma ọ bụrụ na ha ejikọ aka. Nyocha miri emi nke usoro nkwukọrịta ka bụ ihe ize ndụ fọdụrụ.
6. O nwere akụkụ na-arụkọ ọrụ ọnụ karịa nhazi ochie. Sava PIR, sava izipu vootu, igodo ịtụ vootu ọhụrụ, na proofs nwere ọtụtụ ọkwa bụ ebe njehie ma ọ bụ nhazi na-ezighị ezi nwere ike ịpụta. Sistemụ ahụ bụ open source, e nyochawokwa ụfọdụ akụkụ ya n’onwe ha, nke na-enyere aka ijikwa ihe ize ndụ ahụ kama iwepụ ya.

Ihe ọ na-echebe nke ọma, n’ụzọ a pụrụ iji nyochaa, bụ ihe abụọ kacha mkpa: enweghị ike ijikọ vootu gị na njirimara gị, naanị ngụkọta ikpeazụ ka a na-ekpughe.

## Nkọwa okwu

| Okwu | Nkọwa dị mfe |
|---|---|
| Chain ịtụ vootu | Blockchain dị iche nke Valar Group wuru, nke na-arụ ọrụ ịtụ vootu; note Zcash gị anaghị agagharị n’ime ya |
| Ịdị elu snapshot | Block mainnet nke ego dị na ya na-ekpebi ibu vootu (block 3,459,350 maka ntuli aka NU7) |
| Nullifier | Akara pụrụ iche nke note na-egosi na e mefuru ya; igosi ya ga-ejikọta vootu na note, ya mere ịtụ vootu na-egosi na ọ bụghị akụkụ nke ndepụta ahụ |
| Inweta Ozi na Nzuzo (PIR) | Iweta data n’aka sava ma zoo data ị rịọrọ |
| Nzobe ederede homomorphic | Nzobe ederede nke ciphertext ya nwere ike ịgbakọta ọnụ n’enweghị izochapụ ha |
| Coordinator multisig | Otu mmadụ 5, nke 2 n’ime ha ga-ekwenye, nke na-enye ikike maka ajụjụ na igodo oge ịtụ vootu, ma ọ pụghị ịhụ ma ọ bụ ịgbanwe vootu |
| Ikike ntuli aka | Validators 10 ma ọ bụ karịa ndị ji igodo izochapụ e kewara ekewa ọnụ ma na-ekpughe naanị ngụkọta ikpeazụ |
| Izochapụ dabere n’oke ndị so na ya | Ịweghachite nsonaazụ naanị mgbe ndị ji akụkụ igodo zuru ezu, ebe a bụ ụzọ abụọ n’ime ụzọ atọ, kwadoro ya |
| Quorum | Ọnụ ọgụgụ kacha nta nke ndị ga-esonye na ntuli aka ka e were ya dị ka ihe nnọchianya: 1,000,000 ZEC |

## Ajụjụ a na-ajụkarị

<FaqItem q="Do my coins move or get locked when I vote?">

Mba. A na-atụle iru eru n’oge snapshot, ya mere ZEC gị na-anọ otu ebe, ị nwekwara ike imefu ya. Ịtụ vootu na-emepụta proofs na chain dị iche, ọ bụghị azụmahịa Zcash.

</FaqItem>

<FaqItem q="Can anyone tell how I voted or how much I hold?">

Mba. A na-ezo vootu, a na-eme izochapụ naanị ngụkọta jikọtara ọnụ. Enweghị ike ijikọ vootu gị na njirimara gị, a na-ekewakwa ego ị nwere gaa n’akụkụ 16 e ziga n’oge dị iche iche iji chebe ya ọbụna ma kọmitii jikọọ aka.

</FaqItem>

<FaqItem q="What stops someone voting twice, or voting with coins they do not have?">

Votu nke ọ bụla nwere proofs zero-knowledge nke na-egosi na ezigbo ego dị n’oge snapshot, nke a na-emefubeghị, kwadoro ya; proof PIR nke na-egosi na note dị n’azụ ya esoghị na ndepụta nke ndị e mefuru egosi na e mefubeghị note ahụ, n’enweghị ikpughe note ọ bụ.

</FaqItem>

<FaqItem q="Who counts the votes?">

Otu validators ekesara ekesa nke nwere opekata mpe mmadụ 10, ọ dịghịkwa otu n’ime ha nwere ike izochapụ ihe ọ bụla naanị ya. Ụzọ abụọ n’ime ụzọ atọ ga-arụkọ ọrụ ọnụ iji kpughee ngụkọta, proof ọha na eze nke ziri ezi na-esokwa izochapụ ọ bụla.

</FaqItem>

<FaqItem q="Is the result binding?">

Ọ bụ akara echiche ndị ji mkpụrụ ego, nke a tụrụ dabere n’ego e tinyere. Ọ na-enye aka na Gọọmentị nkịtị Zcash kama ime mgbanwe n’onwe ya na-akpaghị aka.

</FaqItem>

<FaqItem q="Can I run or audit this myself?">

Ee. Ngwanrọ chain ịtụ vootu, circuits, sistemụ PIR, na ngwa nyocha ngụkọta bụ Valar Group bipụtara ha ka onye ọ bụla nwee ike nyochaa ma rụọ ha.

</FaqItem>

## Nyochaa ihe ị ghọtara

**Ọ bụrụ na e zochiri vootu ọ bụla, onye ọ bụla na-atụ vootu enweghịkwa aha, olee otú mmadụ ga-esi jide n’aka na ngụkọta e bipụtara ziri ezi nakwa na ọ dịghị onye tụtụrụ vootu ugboro abụọ?**

Proof atọ na-arụ ọrụ ahụ. Votu nke ọ bụla nwere proof zero-knowledge nke na-egosi na ezigbo ego dị n’oge snapshot kwadoro ya, ya mere anaghị agụ vootu na-enweghị nkwado. Proof PIR nke na-egosi na note dị n’azụ vootu ahụ esoghị na ndepụta nke ndị e mefuru na-egbochi ịtụ vootu ugboro abụọ n’enweghị ikpughe note ahụ. Mgbe validators na-izochapụ ngụkọta ahụ, onye ọ bụla n’ime ha na-ebipụta proof nke ziri ezi, ya mere full node ọ bụla nwere ike ikwenye na e ji eziokwu izochapụ nọmba ikpeazụ ndị ahụ site na vootu e zoro ezo.

## Akụrụngwa

- [NU7 Ọkwa ọkwa ntuli aka ndị ji mkpụrụ ego (Valar Group na Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - ozi ọgbakọ kọwara oke ntuli aka ahụ, ịdị elu snapshot, na usoro oge
- [Nhazi teknụzụ nke Chain Ịtụ Vootu Ndị Ji Mkpụrụ Ego](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - nkọwa usoro nke e si nweta ibe a
- [Valar Group akwụkwọ ntụaka gbasara ịtụ vootu e chebere echebe](https://valargroup.gitbook.io/shielded-vote-docs) - akwụkwọ ntụaka a na-emelite mgbe niile maka chain ịtụ vootu
- [Valar Group koodu ịtụ vootu na nyocha (GitHub)](https://github.com/valargroup/vote-sdk) - mmejuputa open source na nyocha ya

## Ibe ndị metụtara ya

- [Inweta Ozi na Nzuzo](/zcash-tech/private-information-retrieval) - usoro proof nke na-egosi na note adịghị na ndepụta ahụ, bụ́ ihe na-akwado igbochi ịtụ vootu ugboro abụọ na nzuzo
- [Ironwood](/zcash-tech/ironwood) - pool e chebere echebe nke ego dị na ya na-ekpebi ibu vootu
- [zk-SNARKs](/zcash-tech/zk-snarks) - sistemụ proof nke na-akwado proofs gbasara ego na iru eru
- [Pool ndị e chebere echebe](/using-zcash/shielded-pools) - ihe ego e chebere echebe pụtara na ihe mere o ji dị na nzuzo
- [Zcash nchịkọta Ego na Gọọmentị](/zcash-community/zcash-governance) - otú akara echiche a si enye aka na usoro mkpebi sara mbara nke Zcash
- [Shielded Labs](/zcash-organizations/shielded-labs) - otu n’ime mmadụ ise so na coordinator multisig
