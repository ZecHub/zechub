<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Thus Spoke Zakura (THS) — Ɖoɖoɖo Ŋgɔdɔ Ŋutɔ Regtest

Thus Spoke Zakura (`ths`) nye **Regtest** ɖoɖoƒe si wòate ŋu aɖeɖe, eye wòatsɔ Zcash, Zakura, lightwalletd, kple ɖoɖowo ƒuƒopé si gakotoku wɔ dɔ kple la azã. Esia nye mɔ kaba wu siawo katã be wòalé gakotoku, dɔwɔƒe kple protocol ƒe nuwɔnawo kpɔ (NU7 hã) le wò ŋutɔ ƒe dɔwɔƒe dzi.

**v0.5.0** (Ŋɖɔdzɔ 25, 2026) wɔ native runtime be wòanye nu si wozãna le gɔmedzedze me, eye etsɔ nukuku ƒe ɖoɖo didiɖe, NU7 ƒe gɔmedzedze ƒe ƒexexlẽ si wòate ŋu aɖo ɖe wò didi nu, CLI dɔwɔnu yeyewo, kple Node.js test ƒe ŋudɔwɔwɔ vɛ.

> **De dzesii**: Zã Regtest ko. Test gaɖoɖowo menye nu ŋutɔ o, eye development ƒe kɔdziwo le xexlẽ me. Mègade ga ŋutɔ aɖe ɖe gaɖoƒe ƒe dzesi si dɔwɔƒe sia wɔ o.

---

## Ɖoɖo kaba

Le macOS 12+ alo Linux si glibc 2.35+ wɔ (Intel alo ARM) dzi:

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Dɔ wɔwɔ gɔmedzedze ate ŋu axɔ ɣeyiɣi sue aɖe. Ne `ths` tsɔe fia be instance la azɔ, eʋua ɖoɖowo ƒuƒopé la. Ɖe terminal la ɖe ŋgɔ ne wòele zãm.

Account 1 la gɔmedzea kple 5 Ironwood ZEC. Zã ɖoɖowo ƒuƒopé alo CLI atsɔ ga ade account bubuwo me, eye nàɖo fexexe.

---

## Nukuku ƒe ɖoɖowo

v0.5.0 tsɔ mɔ geɖewo vɛ be nàɖo gaɖoɖowo ƒe wɔwɔ:

| Ɖoɖo | Dɔwɔna | Zã nyawo |
|------|---------|----------|
| Ŋutɔ | Default alo `--no-auto-mine` | Ɖo gaɖoɖowo wɔwɔ ƒe ɣeyiɣi ŋu ɖoɖo blibo |
| ɣeyiɣi si wodo ɖo | `ths start --block-time <SECONDS>` | Ɖo gaɖoɖowo ƒe ɣeyiɣi si le ɖoɖo me kpɔ |
| Mempool ƒe dɔwɔwɔ | `ths start --mine-on-mempool` | Ɖe gaɖoɖo aɖe si va le transaction ƒe nɔnɔme me ko |
| Ɖe auto-mine ɖa | `--no-auto-mine` | Ŋutɔ ƒe ɖoɖo blibo |

Kpɔɖeŋu na gaɖoɖo ƒe ɣeyiɣi 10:

```bash
ths start --block-time 10
```

---

## NU7 ƒe gɔmedzedze si wòate ŋu aɖo ɖe wò didi nu

Àte ŋu atia gaɖoɖowo ƒe xexlẽƒe si NU7 gɔmedzea le:

```bash
ths start --nu7-height 100
```

Wò xexlẽ si wòtia la le Network ƒe axa ɖe ɖoɖowo ƒuƒopé la me. Esia wɔ dɔ vevie na gakotoku kple protocol ƒe dɔwɔwɔ kpɔɖeŋu le NU7 ƒe gɔmedzedze ŋgɔ kple megbe le ɖoɖonu privet aɖe dzi.

---

## RPC ƒe biabiawo

Bia Zakura node la tẽ:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (alo `--env`) tsɔ API ƒe gaɖoƒe ƒe dzesi, Zakura RPC, kple lightwalletd ƒe gaɖoƒe ƒe dzesiwo ŋu nya le instance si le dɔ wɔm la ŋu vɛ.

---

## CLI ƒe dɔwɔnu bubu siwo naa ŋudɔ

- `ths completions` — wɔ shell completions
- `ths wallet send --to-address <ADDRESS>` — ɖo gaɖoɖo ɖe gaɖoƒe ƒe dzesi si le goƒe
- `ths wallet quote` — xɔ fexexe ƒe nyaŋuɖoɖo
- `ths reorg --depth 3` / `ths rollback --depth 3` — kpɔ ɖoɖonu ƒe megatrɔtrɔwo

---

## Node.js ƒe testing

`@zcashlabs/thsjs` package la (si le source me) naa wòate ŋu aɖo eye aɖe THS network siwo bɔ ɖe wo ŋutɔwo dzi tso Node.js tests me. Esia wɔ dɔ na automated integration tests siwo hia Regtest ɖoɖonu yeye si me nu aɖeke mele o.

Kpɔ repository la be nàkpɔ zãɖoɖo ƒe nya: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Docker ƒe mɔ bubu

Native runtime nye nu si wozãna le gɔmedzedze me le v0.5.0. Ne èdi be nàzã Docker la:

```bash
ths start --docker
```

---

## Ɖoɖo siwo kpe ɖe eŋu

- [Zakura Node](/zcash-tech/zakura-node)
- [Thus Spoke Zakura le Akash](/guides/thus-spoke-zakura-akash) dzi (cloud deployment)
- [Zcash Node RPC kple Indexing](/guides/zcash-node-rpc-and-indexing)
- Book kple docs siwo le official: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Website: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
