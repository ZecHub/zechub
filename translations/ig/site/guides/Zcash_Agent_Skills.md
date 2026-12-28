<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Zcash Nkà Onye Nnọchiteanya: Ihe Ọmụma Zcash Dị Ugbu a Maka Ndị Mmepụta Koodu AI

[zcash-skills](https://github.com/zcashlabs/zcash-skills) bụ mkpokọta nkà onye nnọchiteanya mepere emepe nke [Zcash Labs](/zcash-organizations/zcash-labs) bipụtara. Nkà bụ faịlụ `SKILL.md` nke onye nnọchiteanya AI na-emepụta koodu na-agụ tupu ọ rụọ ọrụ, tinyere ndetu ntụaka dị ogologo n'akụkụ ya. Mkpokọta a dị adị n'ihi na ọtụtụ ụdị mmụta mụtara Zcash ochie: n'okwu nke ya, "`zcashd` emebiela, emechiela pool Orchard na NU6.3 maka Ironwood, ebe ngwá ọrụ mmepe bụ Zakura + lightwalletd/Zaino + crates `librustzcash`/`zakura-*`."

Peeji a na-achịkọta ihe nkà ndị ahụ kpuchiri, otu esi etinye ha na ókè a ga-atụkwasị ha obi. Ọ na-agbaso ebe nchekwa koodu ahụ ruo ngwụcha Nọvemba 2026 (e nyochara nkà ndị ahụ ikpeazụ na 26 Nọvemba 2026). [README](https://github.com/zcashlabs/zcash-skills#readme) nke ọrụ ahụ bụ isi ntụaka.

## Nchịkọta Dị Mkpa

- **Nkà 14 n'ìgwè abụọ.** Nkà izugbe asatọ (e-akpa ego, Kwụọ ụhwọ, light clients, iwu protocol, node Zakura, SDK zcash.js, mbugharị Sprout, na router na-ahọrọ nke dabara adaba) na isii maka ịrụ ọrụ n'ime mkpokọta Regtest [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Wụnye folda ahụ dum.** Nkà ndị ahụ jikọtara ibe ha, ya mere iṅomi naanị ụfọdụ n'ime ha na-emebi usoro ịhọrọ nke a ga-eji.
- **A na-edekọ eziokwu n'otu tebụl.** Nkwupụta ndị dabere na ụdị na ụbọchị dị na [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), ma ihe nyocha na ọrụ a na-eme kwa abalị na-akọwa ederede nkà ndị na-ekwekọghị na ya.
- **Lelee ụbọchị tupu ịdabere na ozi ha.** Ebe nchekwa nkà ahụ nyochara eziokwu ya ikpeazụ na 26 Nọvemba 2026, ma ugbu a ọ na-edekọ nke ọma na NU7 na-arụ ọrụ. NU7 malitere ịrụ ọrụ na Mainnet na block 3,543,405 na 6 Nọvemba 2026 (lee [NU7](/zcash-tech/nu7)). Mkpado onyonyo na ụdị ngwugwu ka nwere ike ịgbanwe; nyochaa ọzọ ihe ọ bụla metụtara ịdị elu block ma ọ bụ ụdị.
- **Ikikere MIT.** Alaka ndabara bụ `add-initial-skills`, ọ bụghị `main`.

## Nkà Ndị Ahụ

| Nkà | Ihe ọ na-ekpuchi |
|:--|:--|
| `zcash` | Ebe a ga-amalite mgbe ọrụ metụtara e-akpa ego, Kwụọ ụhwọ, light client, node ma ọ bụ protocol, ma ọ bụ mgbe o doro anya na nkeji nke ọrụ ahụ abụghị |
| `zcash-wallet` | Akaụntụ, mkpụrụokwu mmalite, igodo, viewing keys, Adreesị jikọtara ọnụ, nhọrọ onye nnata na arịrịọ Kwụọ ụhwọ ZIP 321 |
| `zcash-payments` | Ịrụ, ịbịanye aka, izipu, ịnwale izipu ọzọ na iso Kwụọ ụhwọ: ịhọrọ ntinye, ugwo ZIP 317, memo, ngafe oge, nkwenye |
| `zcash-light-client` | Mmekọrịta compact-block, ụbọchị mmalite, ịchọpụta note, osisi commitment, reorg na iweghachi e-akpa ego site na lightwalletd ma ọ bụ Zaino |
| `zcash-protocol` | Iwu consensus, ịmalite network upgrade, ụdị Azụmahia (v5/v6), nyocha proof na nkwado node |
| `zcashjs` | SDK [`@zcashlabs/zcash.js`](/guides/zcash-js) na Node.js na ihe nchọgharị: ajụjụ chain, e-akpa ego dị n'igwe mpaghara, izipu, ime ka ego bụrụ nke nzuzo, ịbịanye aka PCZT |
| `zakura` | Iji full node [Zakura](/zcash-tech/zakura-node) arụ ọrụ ma ọ bụ ijikọ ya: ọnọdụ ndakọrịta zcashd, iwepụ block ochie na snapshots, Regtest, usoro P2P v2 nnwale ya |
| `sprout-rescue` | Ịkwaga ego Sprout ochie site na ngwá ọrụ mbugharị zcashd (`z_setmigration`, `z_getmigrationstatus`) na mgbanwe nke ikpughe ya nye ọha (lee [Sprout](/zcash-tech/sprout)) |
| `ths` na nkà `ths-*` ise | Mgbanwe n'ime ebe nchekwa koodu Thus Spoke Zakura: ngwa mmalite `ths`, sava e-akpa ego, dashboard, nkwenye Docker dị ndụ na mwepụta |

E dere nkà `zcash-*` ka ha na-arụ ọrụ na node ma ọ bụ ọba akwụkwọ ọ bụla ọrụ ji. Nkà `ths-*` na-akọwa otu ebe nchekwa koodu, ọrụ ahụ na-agwakwa ndị nnọchiteanya ka ha jiri `AGENTS.md` na koodu isi nke ebe nchekwa ahụ n'onwe ya kwenye omume ya.

Nkà nke ọ bụla na-akọwa iwu ndị onye nnọchiteanya na-emekarị njehie na ha. Lee ihe atụ ole na ole sitere na nkà izugbe: debe ego ole na integer zatoshis ma hazie ZEC naanị maka igosi; were izipu nke oge ya gafere dịka nsonaazụ a na-amaghị nke a ga-enyocha, ọ bụghị ọdịda a ga-emegharị n'ebughị ụzọ tụgharịa uche; arịrịọ ZIP 321 nwere paramita `req-` a na-amaghị adịghị mma kpamkpam; ugwo nkịtị ZIP 317 bụ iwu nke e-akpa ego, ọ bụghị iwu consensus.

## Ịwụnye

Mepee oyiri ebe nchekwa koodu ahụ ma detuo folda `skills/` dum banye na ndekọ nkà nke onye nnọchiteanya gị. README na-enye ebe abụọ a ga-etinye ya:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Maka onye nnọchiteanya na-agụ URL, duzie ya na [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Faịlụ mgbọrọgwụ ahụ na-eduga na nkà ndị dị iche iche; ọ bụ ebe mbata, ọ bụghị nkà n'onwe ya. Enwere ike ịchọgharị otu nkà ahụ na [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Iji nwalee nkà ndị ahụ na sistemụ dị adị, mee [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), gburugburu Regtest a ga-atụfu mgbe e mechara (node, sava light wallet, dashboard, faucet na e-akpa ego mmepe) nke e dere ọtụtụ nkà ndị ahụ ka ha dabere na ya. Ntuziaka ZecHub's [Thus Spoke Zakura na Akash](/guides/thus-spoke-zakura-akash) na-egosi otu ụzọ e si akwado ya.

## Otu E Si Edekọ Eziokwu Ka Ha Dị Ugbu a

A na-edebe nkwupụta ndị na-adịteghị aka, dị ka ịdị elu mmelite, ID alaka, mkpado onyonyo na ụdị ngwugwu, n'otu tebụl, `docs/versioned-facts.md`, nke ọ bụla nwere uru, ụbọchị "e nyochara" ya na isi mmalite. `python3 docs/check-facts.py` na-akọ ederede nkà ọ bụla na-emegide tebụl ahụ, `--upstream` na-atụlekwa tebụl ahụ na isi mmalite ndị dị elu ọ kpọrọ. Usoro nyocha mgbanwe a na-eme kwa abalị na-adaba ma ọ bụrụ na ụdị esemokwu abụọ ahụ emee. Kemgbe 5 Nọvemba 2026, ihe nyocha ahụ na-anabata naanị isi mmalite GitHub sitere n'aka òtù Zcash gọọmentị.

Nke a na-achọpụta ederede nkà na-ekwekọghị na tebụl, ma ọ naghị achọpụta mgbe tebụl ahụ anaghịzi adabara ọnọdụ netwọk. Ebe nchekwa nkà ahụ nyochara eziokwu ya ikpeazụ na 26 Nọvemba 2026, ma ugbu a ọ na-edekọ na NU7 na-arụ ọrụ na Mainnet. Ihe ndekọ tebụl ochie ka na-akọwa NU7 dịka akwụkwọ nnwale ma tụdo onyonyo node Thus Spoke Zakura na `zakuracore/zakura:1.7.0` (kemgbe ahụ Zakura ewepụtala 1.8.x). Lelee ihe ọ bụla metụtara ịdị elu, ụdị ma ọ bụ mmelite na peeji [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) na [Network Upgrades](/start-here/network-upgrades) ma ọ bụ ZIPs tupu i mee ihe dabere na ya.

## Nyocha

Ebe nchekwa koodu ahụ gụnyere [nyocha onye nnọchiteanya](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) dị iche na ihe nyocha eziokwu. E nwere ọrụ nyocha isi mmalite atọ na Thus Spoke Zakura, nke ọ bụla nwere ụkpụrụ nyocha anọ, yana arịrịọ ịhọrọ ụzọ iri na asaa (iri nke kwesịrị ịhọrọ otu nkà e nyere na asaa yiri ha nso nke na-ekwesịghị ịhọrọ ya). A na-eme ọrụ nke ọ bụla ugboro abụọ site n'iji otu isi mmalite e tụdo, otu ugboro na nkà ndị a na-enyocha ma otu ugboro na-enweghị ha, n'ime nnọkọ `codex exec` ọhụrụ nwere ikike ịgụ naanị na otu ntọala ụdị. README kpọrọ nke a "nnwale iwepụ nbudata nkà doro anya, ọ bụghị nnwale oku akpaghị aka sitere n'okike": ọ na-atụle ma nkà ndị ahụ na-enyere aka mgbe e bugoro ha, ọ bụghị ma onye nnọchiteanya ga-achọta ha n'onwe ya.

## Ihe Ndị Ha Na-apụghị Ime

- **Ha bụ ntụziaka, ọ bụghị nkọwapụta iwu.** [nkọwapụta protocol](https://zips.z.cash/protocol/protocol.pdf) na [ZIPs](https://zips.z.cash) ka bụ isi iyi ikike. `SKILL.md` mgbọrọgwụ ahụ n'onwe ya na-adọ ndị nnọchiteanya aka ná ntị na akwụkwọ nnwale ZIP, nkwekọrịta e-akpa ego na iwu consensus adịghị otu ibu.
- **Ozi e sere n'otu oge.** Gụọ ụbọchị "e nyochara" n'ime tebụl eziokwu. Nkà ziri ezi maka otu mwepụta nwere ike bụrụ ihe na-ezighi ezi mgbe mmelite netwọk ọzọ bịara.
- **E kpachapụrụ anya mee ka oke ha dị warara.** Isii n'ime nkà iri na anọ metụtara naanị Thus Spoke Zakura. Ọrụ e wuru na Zebra, Zallet ma ọ bụ SDK ekwentị mkpanaaka na-enweta naanị nkà izugbe.

## Akụkọ Ihe Mere Eme

E si na [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) nweta mmalite nkà `zcash-*` na `ths-*`, ma emelitere ha site n'iji koodu isi Thus Spoke Zakura dị ugbu a. Zcash Labs mepụtara ebe nchekwa koodu ahụ na 30 Septemba 2026, tinye nkà `zcashjs` na `sprout-rescue` n'ọnwa Ọktoba, ma nwee arịrịọ mgbanwe koodu mepere emepe maka nkà nyocha ShieldedScan.

## Peeji Ndị Ọzọ Metụtara

- [Zcash Labs](/zcash-organizations/zcash-labs): òtù dị n'azụ nkà ndị a, zcash.js na Thus Spoke Zakura.
- [Zcash JS Developer Guide](/guides/zcash-js): SDK nke nkà `zcashjs` na-akọwa.
- [Thus Spoke Zakura na Akash](/guides/thus-spoke-zakura-akash): ịkwado mkpokọta Regtest nke nkà `ths-*` kọwara.
- [Zakura Node](/zcash-tech/zakura-node): full node nke nkà `zakura` na-akọwa.
- [Developer Resources](/start-here/developer-resources): nkọwa sara mbara gbasara ngwá ọrụ onye mmepụta Zcash.

## Isi Mmiri

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (ebe nchekwa koodu)
- [Ndekọ nkà na saịtị](https://zcashlabs.github.io/zcash-skills/)
- [Tebụl eziokwu nke ụdị](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Nyocha onye nnọchiteanya](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Emelitere ikpeazụ:** Nọvemba 2026
