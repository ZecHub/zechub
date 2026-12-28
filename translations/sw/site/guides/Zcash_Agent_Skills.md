<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Ujuzi wa Wakala: Maarifa ya Sasa Zcash kwa Mawakala wa Usimbaji wa AI

[zcash-skills](https://github.com/zcashlabs/zcash-skills) ni mkusanyiko wa ujuzi wa wakala wa chanzo huria uliochapishwa na [Zcash Labs](/zcash-organizations/zcash-labs). Ujuzi ni faili ya `SKILL.md` ambayo wakala wa usimbaji wa AI huisoma kabla ya kufanya kazi fulani, pamoja na madokezo marefu ya marejeleo yaliyo kando yake. Mkusanyiko huu upo kwa sababu miundo mingi ilijifunza Zcash ya zamani: kwa maneno yake yenyewe, “`zcashd` imepitwa na wakati, bwawa la Orchard lilifungwa kwenye NU6.3 kwa kupendelea Ironwood, na mkusanyiko wa teknolojia za usanidi ni Zakura + lightwalletd/Zaino + vifurushi vya `librustzcash`/`zakura-*`.”

Ukurasa huu unatoa muhtasari wa mambo yanayoshughulikiwa na ujuzi huu, jinsi ya kuusakinisha na kiwango cha kuuamini. Unafuata hali ya hazina mwishoni mwa Novemba 2026 (ujuzi ulithibitishwa mara ya mwisho tarehe 26 Novemba 2026). [README](https://github.com/zcashlabs/zcash-skills#readme) ya mradi ndiyo rejeleo.

## Kwa muhtasari

- **Ujuzi 14 katika makundi mawili.** Nane za jumla (pochi, malipo, light clients, kanuni za itifaki, node ya Zakura, SDK ya zcash.js, uhamishaji wa Sprout na kipanga njia kinachochagua ujuzi unaofaa) na sita za kufanya kazi ndani ya mkusanyiko wa Regtest wa Thus [Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Sakinisha folda nzima.** Ujuzi huu una viungo baina yake, kwa hiyo kunakili baadhi yake pekee huvuruga uelekezaji.
- **Ukweli hufuatiliwa katika jedwali moja.** Madai yanayotegemea toleo na tarehe huhifadhiwa kwenye [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), na kikagua pamoja na kazi ya kila usiku huashiria maandishi ya ujuzi yanayokinzana na jedwali hilo.
- **Kagua tarehe kabla ya kuyategemea.** Hazina ya ujuzi ilithibitisha ukweli wake mara ya mwisho tarehe 26 Novemba 2026 na sasa inaandika kwa usahihi kwamba NU7 iko hewani. NU7 iliwashwa kwenye Mainnet katika block ya 3,543,405 tarehe 6 Novemba 2026 (tazama [NU7](/zcash-tech/nu7)). Lebo za picha na matoleo ya vifurushi bado yanaweza kubadilika; kagua tena kila kitu kinachohusu urefu wa mnyororo au toleo.
- **Imepewa leseni ya MIT.** Tawi chaguomsingi ni `add-initial-skills`, si `main`.

## Ujuzi

| Ujuzi | Mambo unayoshughulikia |
|:--|:--|
| `zcash` | Mahali pa kuanzia pale kazi inapohusisha pochi, malipo, light client, node au itifaki, au pale ambapo haijulikani ni tabaka gani linalohusika |
| `zcash-wallet` | Akaunti, mbegu, funguo, funguo za kutazama, Anwani Zilizounganishwa, uteuzi wa kipokezi na maombi ya malipo ya ZIP 321 |
| `zcash-payments` | Kuunda, kusaini, kutuma, kujaribu tena na kufuatilia malipo: uteuzi wa pembejeo, ada za ZIP 317, jumbe, kuisha kwa muda na uthibitishaji |
| `zcash-light-client` | Usawazishaji wa compact block, tarehe za kuanza, ugunduzi wa dokezo, miti ya commitment, upangaji upya na urejeshaji wa pochi kwa kutumia lightwalletd au Zaino |
| `zcash-protocol` | Kanuni za makubaliano, uanzishaji wa maboresho ya mtandao, miundo ya miamala (v5/v6), uthibitishaji wa mathibitisho na uthibitishaji wa node |
| `zcashjs` | SDK ya [`@zcashlabs/zcash.js`](/guides/zcash-js) kwenye Node.js na vivinjari: hoja za mnyororo, pochi za ndani, kutuma, kuweka kwenye pochi iliyofichwa, kusaini kwa PCZT |
| `zakura` | Kuendesha au kuunganisha full node ya [Zakura](/zcash-tech/zakura-node): hali ya uoanifu ya zcashd, kupunguza data na nakala za hali, Regtest na mkusanyiko wake wa majaribio wa P2P v2 |
| `sprout-rescue` | Kuhamisha fedha za zamani za Sprout kwa kutumia kifaa cha uhamishaji cha zcashd (`z_setmigration`, `z_getmigrationstatus`) na mabadilishano yanayotokana na kufichua uwazi (tazama [Sprout](/zcash-tech/sprout)) |
| `ths` na ujuzi tano za `ths-*` | Mabadiliko ndani ya hazina ya Thus Spoke Zakura: kizindua cha `ths`, seva ya pochi, dashibodi, uthibitishaji wa moja kwa moja wa Docker na matoleo |

Ujuzi wa `zcash-*` umeandikwa kufanya kazi na node au maktaba yoyote inayotumiwa na mradi. Ujuzi wa `ths-*` unaeleza hazina moja, na mradi unawaelekeza mawakala kuthibitisha tabia zao dhidi ya `AGENTS.md` na msimbo chanzo wa hazina hiyo.

Kila ujuzi unaeleza kanuni ambazo mawakala hukosea mara kwa mara. Mifano michache kutoka kwa ujuzi wa jumla: hifadhi kiasi kama namba kamili za zatoshi na uumbize ZEC kwa ajili ya kuonyesha tu; chukulia utumaji uliokwama kwa muda kama matokeo yasiyojulikana yanayohitaji kupatanishwa, wala si kushindwa kunakopaswa kujaribiwa tena bila kufikiri; ombi la ZIP 321 lenye kigezo cha `req-` kisichojulikana si sahihi lote; ada ya kawaida ya ZIP 317 ni sera ya pochi, si kanuni ya makubaliano.

## Kusakinisha

Nakili hazina na uhamishe folda nzima ya `skills/` kwenye saraka ya ujuzi ya wakala wako. README inaeleza maeneo mawili ya kunakili:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Kwa wakala anayesoma URL badala yake, mwelekeze kwenye [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Faili hiyo ya msingi huelekeza kwenye ujuzi mahususi; ni sehemu ya kuanzia, si ujuzi wenyewe. Mkusanyiko huo wa ujuzi pia unaweza kuvinjariwa kwenye [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Ili kujaribu ujuzi huu kwenye mkusanyiko halisi, endesha [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), mazingira ya Regtest ya matumizi ya muda (node, seva ya pochi nyepesi, dashibodi, chanzo cha sarafu za bure na pochi ya usanidi) ambayo ujuzi kadhaa umeandikwa kwa ajili yake. Mwongozo wa ZecHub wa [Thus Spoke Zakura kwenye Akash](/guides/thus-spoke-zakura-akash) unaonyesha njia moja ya kuyaendesha.

## Jinsi ukweli unavyosasishwa

Madai yanayopitwa na wakati, kama vile urefu wa uanzishaji wa maboresho, vitambulishi vya matawi, lebo za picha na matoleo ya vifurushi, huhifadhiwa kwenye jedwali moja, `docs/versioned-facts.md`, kila moja likiwa na thamani, tarehe ya “kuthibitishwa” na chanzo. `python3 docs/check-facts.py` huripoti maandishi yoyote ya ujuzi yanayokinzana na jedwali, na `--upstream` pia hulinganisha jedwali na vyanzo asilia inavyovitaja. Mchakato wa kila usiku wa kutambua mabadiliko hushindwa iwapo kuna aina yoyote ya kutolingana. Tangu tarehe 5 Novemba 2026, kikagua kinakubali vyanzo vya GitHub kutoka kwa mashirika rasmi ya Zcash pekee.

Hii hutambua maandishi ya ujuzi yanayokinzana na jedwali, lakini si jedwali lililopitwa na hali ya mtandao. Hazina ya ujuzi ilithibitisha ukweli wake mara ya mwisho tarehe 26 Novemba 2026 na sasa inaandika kwamba NU7 iko hewani kwenye Mainnet. Nakala za awali za jedwali bado zilieleza NU7 kama rasimu na ziliweka picha ya node ya Thus Spoke Zakura kwenye `zakuracore/zakura:1.7.0` (Zakura imeshatoa toleo la 1.8.x tangu wakati huo). Kagua kila kitu kinachohusu urefu, toleo au uboreshaji dhidi ya kurasa za [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) na [Maboresho ya Mtandao](/start-here/network-upgrades) au ZIP kabla ya kuchukua hatua.

## Tathmini

Hazina ina [tathmini za mawakala](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) ambazo ni tofauti na kikagua ukweli. Kuna kazi tatu za kuchunguza vyanzo kwenye Thus Spoke Zakura, kila moja ikiwa na vigezo vinne vya ukaguzi, pamoja na maombi kumi na saba ya uelekezaji (kumi yanayopaswa kuchagua ujuzi fulani na saba yanayokaribia kufaa lakini hayapaswi kuuchagua). Kila kazi huendeshwa mara mbili kwa chanzo kilekile kilichowekwa, mara moja kwa kutumia ujuzi husika na mara moja bila, katika vipindi vipya vya `codex exec` vya kusoma pekee vilivyo na mipangilio ileile ya modeli. README inaita hili “jaribio la wazi la kuondoa upakiaji wa ujuzi, si jaribio la mwito wa kiotomatiki wa asili”: hupima iwapo ujuzi husaidia baada ya kupakiwa, si iwapo wakala huzipata wenyewe.

## Mipaka

- **Ni mwongozo, si vipimo rasmi.** [vipimo rasmi vya itifaki](https://zips.z.cash/protocol/protocol.pdf) na [ZIP](https://zips.z.cash) zinaendelea kuwa mamlaka. `SKILL.md` ya msingi yenyewe huwaonya mawakala kwamba rasimu ya ZIP, desturi ya pochi na kanuni ya makubaliano zina uzito tofauti.
- **Ni picha ya wakati fulani.** Soma tarehe za “kuthibitishwa” kwenye jedwali la ukweli. Ujuzi ulio sahihi kwa toleo moja unaweza kuwa si sahihi baada ya uboreshaji unaofuata wa mtandao.
- **Upeo wake umewekewa mipaka kimakusudi.** Ujuzi sita kati ya kumi na nne ni mahususi kwa Thus Spoke Zakura. Miradi iliyojengwa juu ya Zebra, Zallet au SDK za simu hupata ujuzi wa jumla pekee.

## Historia

Ujuzi wa `zcash-*` na `ths-*` ulianzishwa kutokana na [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) na kusasishwa kwa kutumia msimbo chanzo wa sasa wa Thus Spoke Zakura. Zcash Labs iliunda hazina tarehe 30 Septemba 2026, ikaongeza ujuzi wa `zcashjs` na `sprout-rescue` mwezi Oktoba, na ina ombi la kuunganisha mabadiliko lililo wazi kwa ujuzi wa kichunguzi cha ShieldedScan.

## Kurasa Zinazohusiana

- [Zcash Labs](/zcash-organizations/zcash-labs): shirika lililo nyuma ya ujuzi huu, zcash.js na Thus Spoke Zakura.
- [Zcash Mwongozo wa Wasanidi wa JS](/guides/zcash-js): SDK inayoshughulikiwa na ujuzi wa `zcashjs`.
- [Thus Spoke Zakura kwenye Akash](/guides/thus-spoke-zakura-akash): kuendesha mkusanyiko wa Regtest unaoelezwa na ujuzi wa `ths-*`.
- [Zakura Node](/zcash-tech/zakura-node): full node inayoshughulikiwa na ujuzi wa `zakura`.
- [Rasilimali za Wasanidi](/start-here/developer-resources): ramani pana ya vifaa vya usanidi vya Zcash.

## Rasilimali

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (hazina)
- [Tovuti ya faharasa ya ujuzi](https://zcashlabs.github.io/zcash-skills/)
- [Jedwali la ukweli lenye matoleo](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Tathmini za mawakala](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Ilisasishwa mara ya mwisho:** Novemba 2026
