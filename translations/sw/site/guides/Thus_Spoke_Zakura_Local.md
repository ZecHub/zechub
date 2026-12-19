<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Thus Spoke Zakura (THS) — Uendelezaji wa Regtest wa Ndani

Thus Spoke Zakura (`ths`) ni mazingira ya muda ya Zcash **Regtest** yanayoendesha Zakura, lightwalletd, na dashibodi inayotumia pochi. Hii ndiyo njia ya haraka zaidi ya kujaribu pochi, programu na tabia ya itifaki (ikiwemo NU7) kwenye mashine yako mwenyewe.

**v0.5.0** (25 Novemba 2026) inaweka runtime asilia kuwa chaguo-msingi na kuongeza vidhibiti vinavyoweza kubadilishwa vya uchimbaji, kimo cha kuwezesha NU7 kinachoweza kusanidiwa, vifaa vipya vya CLI na muunganisho wa majaribio wa Node.js.

> **Onyo**: Regtest pekee. Sarafu za majaribio hazina thamani na funguo za uendelezaji ziko wazi kwa umma. Kamwe usitume fedha halisi kwa anwani iliyozalishwa na mazingira haya.

---

## Anza haraka

Kwenye macOS 12+ au Linux yenye glibc 2.35+ (Intel au ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Kuanzisha kunaweza kuchukua dakika chache. `ths` inapochapisha kuwa mfano uko tayari, dashibodi hufunguka. Acha terminal ikiwa wazi unapoitumia.

Akaunti ya 1 huanza ikiwa na 5 Ironwood ZEC. Tumia dashibodi au CLI kuweka fedha kwenye akaunti nyingine na kutuma malipo.

---

## Vidhibiti vya uchimbaji

v0.5.0 inaongeza njia kadhaa za kudhibiti uzalishaji wa block:

| Hali | Amri | Matumizi |
|------|---------|----------|
| Kwa mikono | Chaguo-msingi au `--no-auto-mine` | Udhibiti sahihi wa wakati wa kuzalisha block |
| Kipindi kisichobadilika | `ths start --block-time <SECONDS>` | Kuiga vipindi thabiti vya block |
| Huanzishwa na Mempool | `ths start --mine-on-mempool` | Kuchimba mara tu muamala unapoonekana |
| Zima uchimbaji otomatiki | `--no-auto-mine` | Udhibiti kamili wa kufanya kwa mikono |

Mfano wa kipindi cha sekunde 10 kwa block:

```bash
ths start --block-time 10
```

---

## Uwezeshaji wa NU7 unaoweza kusanidiwa

Unaweza kuchagua kimo cha block ambacho NU7 huwashwa:

```bash
ths start --nu7-height 100
```

Kimo kilichochaguliwa huonyeshwa kwenye ukurasa wa Mtandao wa dashibodi. Hii ni muhimu kwa kujaribu tabia ya pochi na itifaki kabla na baada ya kuwezesha NU7 kwenye mnyororo binafsi.

---

## Kuuliza maswali ya RPC

Uliza node ya Zakura moja kwa moja:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (au `--env`) huchapisha anwani za API ya ndani, RPC ya Zakura, na lightwalletd za mfano unaoendeshwa.

---

## Amri nyingine muhimu za CLI

- `ths completions` — zalisha ukamilishaji wa amri za shell
- `ths wallet send --to-address <ADDRESS>` — tuma kwa anwani ya nje
- `ths wallet quote` — pata nukuu ya malipo
- `ths reorg --depth 3` / `ths rollback --depth 3` — jaribu upangaji upya wa mnyororo

---

## Majaribio ya Node.js

Kifurushi cha `@zcashlabs/thsjs` (kinachopatikana kutoka kwenye msimbo chanzo) hukuwezesha kuwasha na kuzima mitandao ya THS iliyotengwa kutoka kwenye majaribio ya Node.js. Hii ni muhimu kwa majaribio ya kiotomatiki ya muunganisho yanayohitaji mnyororo safi wa Regtest.

Tazama hazina kwa maelezo ya matumizi: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Mbadala wa Docker

Runtime asilia ndiyo chaguo-msingi katika v0.5.0. Ili kutumia Docker badala yake:

```bash
ths start --docker
```

---

## Vinavyohusiana

- [Zakura Node](/zcash-tech/zakura-node)
- [Thus Spoke Zakura kwenye Akash](/guides/thus-spoke-zakura-akash) (utekelezaji kwenye wingu)
- [Zcash RPC ya Node na Uorodheshaji](/guides/zcash-node-rpc-and-indexing)
- Kitabu rasmi na nyaraka: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Tovuti: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
