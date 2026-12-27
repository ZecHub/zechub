<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Thus Spoke Zakura (THS) — Ìdàgbàsókè Regtest Lórí Ẹ̀rọ Àdáni

Thus Spoke Zakura (`ths`) jẹ́ àyíká Regtest Zcash tí a lè sọ nù, tó ń ṣiṣẹ́ Zakura, lightwalletd, àti Pẹpẹ Àfihàn tí a so mọ́ Àpò Owó. Ó jẹ́ ọ̀nà tó yára jù lọ láti dán àwọn Àpò Owó, àwọn ohun èlò, àti ìṣe protocol (pẹ̀lú NU7) wò lórí ẹ̀rọ rẹ.

**v0.5.0** (25 Oṣù kọkànlá 2026) mú runtime abinibi jẹ́ àṣàyàn àiyipada, ó sì fi àwọn ìṣàkóso mining tó rọrùn láti ṣètò, gíga ìmúṣiṣẹ́ NU7 tí a lè ṣètò, àwọn irinṣẹ́ CLI tuntun, àti ìṣọ̀kan ìdánwò Node.js kún un.

> **Ìkìlọ̀**: Regtest nìkan ni. Owó ìdánwò kò ní iye kankan, àwọn kọ́kọ́rọ́ ìdàgbàsókè sì jẹ́ ti gbogbo ènìyàn. Má ṣe fi owó gidi ránṣẹ́ sí Àdírẹ́sì Kírípítò tí àyíká yìí dá sílẹ̀ láé.

---

## Ìbẹ̀rẹ̀ kíákíá

Lórí macOS 12+ tàbí Linux pẹ̀lú glibc 2.35+ (Intel tàbí ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Ó lè gba ìṣẹ́jú díẹ̀ kí ìbẹ̀rẹ̀ parí. Nígbà tí `ths` bá tẹ̀ jáde pé àpẹẹrẹ náà ti ṣetán, yóò ṣí Pẹpẹ Àfihàn. Jẹ́ kí window terminal ṣí nígbà tí o bá ń lò ó.

Àkọọ́lẹ̀ 1 bẹ̀rẹ̀ pẹ̀lú 5 Ironwood ZEC. Lo Pẹpẹ Àfihàn tàbí CLI láti fi owó kún àwọn àkọọ́lẹ̀ mìíràn kí o sì fi Ìsanwó ránṣẹ́.

---

## Àwọn ìṣàkóso mining

v0.5.0 fi ọ̀pọ̀ ọ̀nà kún un láti ṣàkóso bí a ṣe ń ṣẹ̀dá Búlọ́ọ̀kù:

| Ipo | Àṣẹ | Àpẹẹrẹ lílò |
|------|---------|----------|
| Afọwọ́ṣe | Àṣàyàn àiyipada tàbí `--no-auto-mine` | Ṣàkóso ní pàtó ìgbà tí a ó ṣẹ̀dá Búlọ́ọ̀kù |
| Àkókò tó dúró | `ths start --block-time <SECONDS>` | Ṣe àfarawé àkókò Búlọ́ọ̀kù tó dúró ṣinṣin |
| Ìmúṣẹ̀ nígbà tí ìṣípò bá dé mempool | `ths start --mine-on-mempool` | Ṣe mining lẹ́sẹ̀kẹsẹ̀ tí Ìṣípò Owó bá farahàn |
| Pa mining aládàáṣe | `--no-auto-mine` | Ìṣàkóso afọwọ́ṣe pátápátá |

Àpẹẹrẹ fún àkókò Búlọ́ọ̀kù tó jẹ́ ìṣẹ́jú-àáyá 10:

```bash
ths start --block-time 10
```

---

## Ìmúṣiṣẹ́ NU7 tí a lè ṣètò

O lè yan gíga Búlọ́ọ̀kù tí NU7 yóò ti ṣiṣẹ́:

```bash
ths start --nu7-height 100
```

A ó fi gíga tí o yàn hàn lójú-ewé Network ti Pẹpẹ Àfihàn. Èyí wúlò fún dídán ìṣe Àpò Owó àti protocol wò ṣáájú àti lẹ́yìn ìmúṣiṣẹ́ NU7 lórí chain àdáni kan.

---

## Ṣíṣe ìbéèrè RPC

Beèrè lọ́wọ́ nódù Zakura tààrà:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (tàbí `--env`) ń tẹ̀ jáde API àdúgbò, RPC Zakura, àti Àdírẹ́sì Kírípítò lightwalletd fún àpẹẹrẹ tó ń ṣiṣẹ́.

---

## Àwọn àṣẹ CLI mìíràn tó wúlò

- `ths completions` — ṣẹ̀dá ìparí àṣẹ fún shell
- `ths wallet send --to-address <ADDRESS>` — fi ránṣẹ́ sí Àdírẹ́sì Kírípítò òde
- `ths wallet quote` — gba ìṣírò Ìsanwó
- `ths reorg --depth 3` / `ths rollback --depth 3` — dán àwọn àtúnṣètò chain wò

---

## Ìdánwò Node.js

Pákẹ́ẹ̀jì `@zcashlabs/thsjs` (tí a lè rí láti orísun) jẹ́ kí o bẹ̀rẹ̀ àti dá àwọn nẹ́tíwọ́ọ̀kì THS tó ya sọ́tọ̀ dúró láti inú àwọn ìdánwò Node.js. Èyí wúlò fún àwọn ìdánwò ìṣọ̀kan aládàáṣe tó nílò chain Regtest mímọ́ kan.

Wo ibi ìpamọ́ koodu fún àlàyé lílo: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Àṣàyàn Docker

Runtime abinibi ni àṣàyàn àiyipada nínú v0.5.0. Láti lo Docker dípò rẹ̀:

```bash
ths start --docker
```

---

## Àwọn tó jọmọ́

- [Zakura Nódù](/zcash-tech/zakura-node)
- [Thus Spoke Zakura lórí Akash](/guides/thus-spoke-zakura-akash) (ìgbékalẹ̀ sórí cloud)
- [Zcash RPC àti Ìtọ́kasí Nódù](/guides/zcash-node-rpc-and-indexing)
- Ìwé àti àwọn ìwé àlàyé àṣẹ: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Ojú-òpó wẹ́ẹ̀bù: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
