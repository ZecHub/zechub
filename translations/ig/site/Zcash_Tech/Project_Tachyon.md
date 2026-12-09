<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Ọrụ Tachyon

<FaqGlance items='[{"label":"Ọnọdụ","text":"Atụmatụ a ka na-emepe emepe. Emebeghị ya ka ọ rụọ ọrụ, ọ bụghịkwa akụkụ nke NU7 (nke na-arụ ọrụ kemgbe Nov 6, 2026)"},{"label":"Onye dere ya","text":"Sean Bowe, nke e bipụtara na mbụ na April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet mmekọrịta na-agbaso ihe ị na-eme, ọ bụghị nha chain ahụ"},{"label":"Ebumnuche ogologo oge","text":"Ihe karịrị ịkwụ ụgwọ nzuzo 50,000 kwa sekọnd"}]' />

## TL;DR

- E-akpa ego nke e chebere echebe taa aghaghị ịnwa imeghe akụkụ buru ibu nke blockchain iji chọta ịkwụ ụgwọ nke ya. Nke a bụ isi ihe mere mmekọrịta nke e chebere echebe ji nwayọ.
- Tachyon na-eji **mmekọrịta na-eme n'amaghị ama** dochie nke ahụ: e-akpa ego na-enweta naanị ihe ọ chọrọ n’ebughị ụzọ nyochaa ihe niile, n’agwaghịkwa sava akụkụ ndị ọ chọrọ.
- Ọ na-ebupụkwa nkọwa ịkwụ ụgwọ na blockchain, tinye ha n'ime arịrịọ ịkwụ ụgwọ ahụ, nke na-eme ka protocol dị mfe ma nyekwuo e-akpa ego ọrụ.
- Ọ bụ atụmatụ, ọ bụghị ihe e wepụtara ka ndị mmadụ jiri, ọ chọkwara ọrụ injinia ruru ogo nke upgrade Sapling.

## Nsogbu Tachyon na-edozi

Zcash na-ezo onye a na-akwụ ụgwọ. Nke ahụ bụ isi ihe e ji eme ya, ma ọ na-eweta nsogbu na-adịghị mfe: ọ bụrụ na onye ọ bụla enweghị ike ịmata onye ịkwụ ụgwọ bụ nke ya, kedu ka e-akpa ego nke gị si achọta nke gị?

Na Bitcoin nke a dị mfe. Adreesị bụ nke ọha, ya mere e-akpa ego nwere ike ịjụ sava …gịnị ka e zitere na adreesị a?… ma nweta azịza. E-akpa ego Zcash enweghị ike ịjụ ajụjụ ahụ, n’ihi na ịjụ ya ga-ekpughe kpọmkwem ihe e mere pool nke e chebere echebe iji zoo.

Ya mere Zcash na-eme ihe dị iche. Onye zitere ya na-ezo nkọwa ịkwụ ụgwọ ahụ, tinye ya n'ime Azụmahia ahụ n'onwe ya. E-akpa ego gị na-enyocha Azụmahia ndị dị na chain, na-anwa imeghe nke ọ bụla. Ihe fọrọ nke nta ka ọ bụrụ mbọ niile anaghị aga nke ọma, ole na ole ga-aga nke ọma bụ ịkwụ ụgwọ gị. A na-akpọ nke a **imeghe site n’ịnwale**. Ọ na-echekwa nzuzo ma zie ezi, ma ọ na-ewe oge.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Nsogbu ya bụ ihe ọrụ ahụ dabere na ya. Ọrụ e-akpa ego gị na-arụ dabere n’otú chain ahụ hà, ọ bụghị n’ọnụọgụ ịkwụ ụgwọ ị nwetara. Onye na-enwetụbeghị ịkwụ ụgwọ na-arụ ihe fọrọ nke nta ka ọ bụrụ otu ọrụ ahụ onye na-enweta ha kwa ụbọchị na-arụ. Ka Zcash na-etowanye, ọnọdụ ahụ na-akawanye njọ nye onye ọ bụla. Dị ka atụmatụ ahụ si kwuo, ọ …enweghị ike ịba ụba n'ụzọ bara uru.…

## Ihe Tachyon na-agbanwe

Tachyon na-awakpo nsogbu ahụ na mgbọrọgwụ ya: ọ kwụsịrị iji blockchain dị ka ụzọ e si ebufe ihe nzuzo ịkwụ ụgwọ.

Kama nke ahụ, nkọwa ndị ị chọrọ na-eso arịrịọ ịkwụ ụgwọ ahụ n'onwe ya, n'ụzọ dị iche. Arịrịọ ịkwụ ụgwọ, URI ma ọ bụ koodu QR na-ebu ozi a na-ezobu n'ime Azụmahia ahụ. Sean Bowe kọwara nke a dị ka nnabata **ịkwụ ụgwọ na-abụghị n'ime chain** na nke mbụ n'ime protocol nke Zcash e chebere echebe. Ozugbo chain ahụ kwụsịrị ibu ozi ahụ, e-akpa ego gị enweghịzi ihe mere ọ ga-eji chọọ ya, nsogbu imeghe site n’ịnwale agwụkwa.

E-akpa ego gị ka kwesịrị ịma ọnọdụ chain dị ugbu a ka o wee nwee ike imefu ego. Nke a bụ akụkụ nke abụọ nke atụmatụ ahụ, **mmekọrịta na-eme n'amaghị ama**: ụzọ e-akpa ego si enweta ihe ndị a kapịrị ọnụ ọ chọrọ n’egbughị onye sava ahụ na ihe ndị ọ rịọrọ.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## Ihe nke a ga-apụtara onye ji e-akpa ego

- **Mmekọrịta agaghịzi na-etowanye ka chain na-etowanye.** Oge e-akpa ego gị ga-eji na-emekọrịta ga-adabere n’ihe ị na-eme, ọ bụghị nha Zcash.
- **Ịkwụ ụgwọ ga-adị ka inyefe mmadụ ụgwọ ọ ga-akwụ.** Arịrịọ ịkwụ ụgwọ ahụ na-ebu ihe onye nnata chọrọ, ya mere mmekọrịta dị n'etiti onye zitere na onye nnata ga-adị mkpa karịa ka ọ dị taa.
- **E-akpa ego ga-ebukwu ibu ọrụ.** Ebe chain ahụ agaghịzi echekwa otu e zoro ezo nke nkọwa ịkwụ ụgwọ gị, ihe ga-eme ma data e-akpa ego gị efuo ga-adị mkpa karịa. Ndabere na iweghachi data ga-esi n'ịbụ atụmatụ protocol ghọọ ihe ngwanrọ e-akpa ego kwesịrị ime nke ọma.
- **Ụfọdụ akụkụ ndị amaara nke ọma ga-agbanwe ebe ha dị.** Tachyon na-ewepụta ịgbanwe igodo ka ha dị iche iche, viewing keys na adreesị ịkwụ ụgwọ n'ime protocol bụ isi, hapụ ha n’aka oyi akwa e-akpa ego. Nke a bụ otu n'ime akụkụ atụmatụ ahụ ga-enwe nnukwu mmetụta, a ka na-arụkwa ọrụ na ya.

## Ihe mere kemgbe e wepụtara atụmatụ ahụ

| Ụbọchị | Ihe mere |
|---|---|
| April 2, 2025 | Sean Bowe bipụtara atụmatụ ahụ, [Tachyon: Ime ka Zcash bawanye site na Mmekọrịta na-eme n'amaghị ama](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| May 15, 2025 | Ihe sochiri ya, [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/), nyochara mmetụta ya n’ebe consensus na protocol dị |
| July 2026 | [Zakura](/zcash-tech/zakura-node), full node nke ndị otu Tachyon na Valar Group rụpụtara ọnụ, ka ewepụtara |
| September 17, 2026 | Oke ọrụ e kwekọrịtara maka NU7 agunyeghị Tachyon ([ZIP 259](https://zips.z.cash/zip-0259)) |
| September 28, 2026 | E wepụtara Udon, akụkụ e mepụtara na mbụ maka Tachyon, n'ime Zakura Common, ọbá akwụkwọ cryptography a na-ekekọrịta ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| November 6, 2026 | NU7 malitere ọrụ na block 3,543,405, na block ndị a na-achọ ka ha bụrụ nke sekọnd 25, n’enweghị usoro ọhụrụ nke Azụmahia ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

Akụkọ CoinDesk banyere mwepụta Udon kwuru nke ọma ókè ihe ọ na-egosi: o kwuru na Udon egosighị ọsọ Tachyon, nakwa na upgrade ahụ ka chọrọ mmepe ọzọ na nyocha nchekwa tupu a tụlee ime ka ọ rụọ ọrụ. Otu akụkọ ahụ kọwakwara ebumnuche ogologo oge nke Sean Bowe na Dev Ojha setịpụrụ: ịkwụ ụgwọ nzuzo karịrị 50,000 kwa sekọnd.

Dị ka nchịkọta BigGo Finance banyere okwu Bowe na Ojha si kwuo, nke bụ isi iyi nke abụọ, atụmatụ ahụ nwere akụkụ atọ: proof na-emegharị ugboro ugboro, ka node wee nyochaa otu proof kwa block kama otu proof maka Azụmahia nke e chebere echebe ọ bụla; mkpakọ nke nchịkọta nullifier; na iweghachite ozi nkeonwe ka e-akpa ego nwee ike ịchọta ịkwụ ụgwọ ha n’ekpugheghị nke ha na-achọ. Were nke a dị ka nkọwa ebumnuche, ọ bụghị nkọwa teknụzụ zuru ezu.

## Nkọwa miri emi maka ndị na-agụ gbasara teknụzụ

A kọwara Tachyon dị ka mgbanwe nke Orchard protocol na-anabata nke gara aga. Enwere ike itinye ya n’ọrụ dịka upgrade n’elu pool Orchard dị ugbu a, ma ọ bụ dịka pool dị iche nke e chebere echebe nke a na-erute site na [turnstile](/zcash-tech/the-turnstile), otu usoro ahụ Zcash ji mee Ironwood. Nhọrọ ahụ na-emetụta itinye ya n'ọrụ, ọ bụghị nhazi ya.

Ọ na-ejigide ọtụtụ ihe sitere na Orchard: ime ka igodo RedPallas bụrụ nke ọhụrụ ọzọ, value commitments nwere ike ịrụkọ ọrụ ọnụ na binding signatures, na nhazi igodo e kewara ekewa nke na-eme ka ngwaọrụ nyefee ọrụ imepụta proof n’ebughị ikike imefu ego.

Ọrụ scaling ahụ dabere na **data na-ebu proof**, usoro data si eso proof nke izi ezi nke ya, ka ijikọta ya na data ọzọ na-ebu proof wee mepụta ihe na-eketa proof ndị ahụ ma gbasaa ha. Nke a na-eme ka e nwee ike ịchịkọta nnukwu ọrụ a nyochara bụrụ ihe dị ntakịrị ma dịkwa ngwa inyocha. Halo, nke ndị otu nọ n'azụ Zcash chọpụtara, bụ ihe mere data na-ebu proof ji bụrụ ihe bara uru nke ga-eme ka e wulite ihe na ya.

Akụkụ nke atọ bụ **nchịkọta Azụmahia nke e chebere echebe**, nke na-agbanwe ụzọ e si ezikọrịta mgbanwe ọnọdụ nke ihe e chebere echebe, ma na-emetụtakwa otú mbinye aka si arụ ọrụ.

## Ọnọdụ ọrụ ahụ

Tachyon bụ **atụmatụ, ọ bụghị ihe ewepụtara ka e jiri ya rụọ ọrụ**. Akpọrọ ya dịka nhọrọ a ga-atụle maka NU7, mana NU7 na-arụ ọrụ ugbu a, o nwekwara ihe dị iche: block ndị a na-achọ ka ha bụrụ nke sekọnd 25, nkewa ọhụrụ nke ugwo Azụmahia, na njedebe nke Azụmahia ụdị nke 4. E nwebeghị ụbọchị a ga-eme ka Tachyon rụọ ọrụ, onye dere atụmatụ ahụ kọwakwara ya dịka atụmatụ a pụrụ ime nke chọrọ ọrụ injinia nke ruru ogo Sapling, ebe e kpachapụrụ anya hapụ ụfọdụ ajụjụ ndị siri ike ka e dozie ha n'ọdịnihu.

A hụlarị ọrụ ndị metụtara ya. [Zakura](/zcash-tech/zakura-node) na-egosi ụfọdụ mgbanwe n'ọkwa network, nyocha [iweghachite ozi nkeonwe](/zcash-tech/private-information-retrieval) na-achọkwa idozi otu ihe mgbochi nyocha ahụ site n’akụkụ ọzọ.

## Nghọtahie ndị a na-ahụkarị

- **Tachyon anaghị arụ ọrụ ugbu a.** E-akpa ego ọ bụla anaghị eji ya taa, ọ dịghịkwa upgrade mere ka ọ rụọ ọrụ.
- **Tachyon adịghị na NU7.** NU7 malitere ọrụ na November 6, 2026 n’enweghị ya. Ọ gụnyere block dị mkpụmkpụ, imegharị ugwo na njedebe nke Azụmahia ụdị nke 4.
- **Tachyon abụghị otu ihe na Ironwood.** Ironwood malitere ọrụ na July 2026, metụtakwa pool Orchard na turnstile. Tachyon bụ atụmatụ dị iche e mere ka e mesịrị banyere scaling.
- **Tachyon anaghị ebelata Nzuzo.** Ebumnuche ya bụ idobe enweghị ike ịmata ọdịiche dị n’akwụkwọ ndekọ, ma wepụ ọnụ ahịa scaling; ọ bụghị ịgbanwe Nzuzo maka ọsọ.
- **Nyocha zk-SNARK abụghị ihe mgbochi ahụ n'oge ọ bụla.** Atụmatụ ahụ kwuru hoo haa na ihe na-eme ka ọ dị nwayọ bụ ụzọ e-akpa ego si achọpụta ma na-ahazi ọnọdụ, ọ bụghị ọnụ ahịa ịlele proof.
- **Udon abụghị Tachyon.** Ọ bụ otu akụkụ e wuru maka Tachyon ma wepụta ya n'oge dị n'ime ngwanrọ a na-ekekọrịta. Ọ naghị eme ka ihe ọ bụla rụọ ọrụ na network.

## Nkọwa okwu

| Okwu | Ihe ọ pụtara |
|---|---|
| Imeghe site n’ịnwale | Ịnwale imeghe Azụmahia otu otu iji chọta ndị ezitere gị |
| Ikesa ihe nzuzo n'ime ụzọ | Itinye ihe nzuzo ịkwụ ụgwọ n'ime Azụmahia dị na blockchain, dị ka Zcash si eme taa |
| Ịkwụ ụgwọ n'èzí ụzọ | Ịbufe nkọwa ịkwụ ụgwọ ozugbo n'etiti onye zitere na onye nnata kama iziga ha site na chain |
| Mmekọrịta na-eme n'amaghị ama | Inweta data chain nke e-akpa ego chọrọ n’ekpugheghị data a rịọrọ |
| Data na-ebu proof (PCD) | Data na-eso proof nke izi ezi nke ya, ka e wee nwee ike ijikọta ma chịkọta proof |
| Nchịkọta Azụmahia nke e chebere echebe | Ụzọ Tachyon si achịkọta mgbanwe ọnọdụ nke ihe e chebere echebe, nke na-agbanwe otú e si ezikọrịta ha ma binye aka na ha |
| Enweghị ike ịmata ọdịiche nke Ledger | Àgwà nke na-eme ka a ghara ịmata ọdịiche dị n'etiti Azụmahia ndị e chebere echebe |

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Nke a ọ ga-eme ka mmekọrịta e-akpa ego m dị ngwa?">
Nke ahụ bụ ebumnuche ya. Oge mmekọrịta ga-adabere n’ihe ị na-eme, kama nha chain. E nwebeghị ihe ewepụtara, ya mere enwebeghị ọnụọgụ e tụrụ atụ a ga-ekwu ugbu a.
</FaqItem>

<FaqItem q="Ọ dị ihe m kwesịrị ime ugbu a?">
Mba. Tachyon bụ atụmatụ. Ọ bụrụ na a nabata ya, ọ ga-abịa site na network upgrade, a ga-enyekwa ọkwa dịka ọ na-adị.
</FaqItem>

<FaqItem q="Iwepụ viewing keys ọ pụtara na agaghịzi enwe ike ịkekọrịta ikike ịgụ?">
Atụmatụ ahụ na-ebupụ ikike ahụ n'ime protocol bụ isi, tinye ya n’ọkwa e-akpa ego. Otu nke a ga-adị n'ezie bụ otu n’ime ajụjụ ndị ka ghe oghe.
</FaqItem>

<FaqItem q="Ego m ọ̀ ga-anọ n'ihe ize ndụ ma ọ bụrụ na e wepụta Tachyon?">
A ga-eme ntinye ya n'ọrụ site na upgrade Orchard ma ọ bụ site na turnstile; e mere ha abụọ ka uru wee na-agagharị n'okpuru iwu ndekọ nke ọha. Ibe [Ironwood](/zcash-tech/ironwood) kọwara otu e si eji turnstile.
</FaqItem>

## Ibe ndị metụtara ya

- [Iweghachite Ozi Nkeonwe](/zcash-tech/private-information-retrieval) - ụzọ ọzọ isi dozie otu ihe mgbochi nyocha e-akpa ego ahụ
- [Zakura Node](/zcash-tech/zakura-node) - node ndị otu Tachyon na Valar Group rụpụtara ọnụ
- [Ironwood](/zcash-tech/ironwood) - upgrade malitere ọrụ na July 2026, a na-agwakọtakarị ya na Tachyon
- [Turnstile](/zcash-tech/the-turnstile) - usoro Tachyon nwere ike iji ma ọ bụrụ na etinye ya n'ọrụ dịka pool nke ya
- [Nchekwa Megide Kọmputa Quantum](/zcash-tech/post-quantum-security) - ọrụ protocol maka ogologo oge
- [Otu E Si Hazie Zcash](/start-here/how-zcash-is-organized) - onye na-arụ ọrụ a na otu usoro ihe ndị dị na gburugburu ebe obibi si arụkọ ọrụ

## Ihe enyemaka

- [Tachyon: Ime ka Zcash bawanye site na Mmekọrịta na-eme n'amaghị ama](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, April 2, 2025, atụmatụ mbụ
- [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, May 15, 2025, mmetụta ya n’ebe consensus na protocol dị
- [Sean Boweblọọgụ](https://seanbowe.com/blog/) - ebe a na-ebipụta usoro Tachyon
- [tachyon.z.cash](https://tachyon.z.cash/) - saịtị ọrụ ahụ
- [CoinDesk, September 29, 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - ewepụtara Udon n'ime Zakura Common
- [CoinDesk, November 6, 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 amalitela ọrụ
