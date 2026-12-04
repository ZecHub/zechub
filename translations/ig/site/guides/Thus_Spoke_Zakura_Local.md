<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Thus Spoke Zakura (THS) — Mmepe Regtest n’Igwe Obodo

Thus Spoke Zakura (`ths`) bụ gburugburu Zcash **Regtest** a na-atụfu, nke na-arụ Zakura, lightwalletd, na dashboard e-akpa ego jikọtara na ya. Ọ bụ ụzọ kacha ọsọ iji nwalee e-akpa ego, ngwa, na omume protocol (gụnyere NU7) n’igwe nke gị.

**v0.5.0** (25 November 2026) na-eme ka runtime nke ala bụrụ nke ndabara ma tinye njikwa ịgwụputa na-agbanwe agbanwe, ogo mmalite NU7 a na-ahazi, ngwá ọrụ CLI ọhụrụ, na njikọta ule Node.js.

> **Ịdọ aka ná ntị**: Ọ bụ Regtest naanị. Mkpụrụ ego ule enweghị uru, igodo mmepe bụkwa nke ọha. Ezitụla ego n’ezie na Adreesị akpa ego ọ bụla gburugburu ebe a mepụtara.

---

## Mmalite ngwa ngwa

Na macOS 12+ ma ọ bụ Linux nwere glibc 2.35+ (Intel ma ọ bụ ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Mmalite nwere ike iwe nkeji ole na ole. Mgbe `ths` bipụtara na ihe atụ adịla njikere, ọ ga-emepe dashboard. Mepee ọnụ-ụlọ ọrụ ahụ mgbe ị na-eji ya.

Akaụntụ 1 na-amalite na 5 Ironwood ZEC. Jiri dashboard ma ọ bụ CLI tinye ego na akaụntụ ndị ọzọ ma zipụ ụgwọ.

---

## Njikwa ịgwụputa

v0.5.0 na-agbakwunye ọtụtụ ụzọ isi chịkwaa mmepụta block:

| Ụdị | Iwu | Ojiji |
|------|---------|----------|
| Aka | Nke ndabara ma ọ bụ `--no-auto-mine` | Njikwa ziri ezi banyere mgbe a ga-emepụta block |
| Oge a kapịrị ọnụ | `ths start --block-time <SECONDS>` | Ime ka oge block kwụsie ike |
| Mmemool kpalitere | `ths start --mine-on-mempool` | Ịgwụputa ozugbo Azụmahia pụtara |
| Gbanyụọ ịgwụputa akpaaka | `--no-auto-mine` | Njikwa aka zuru oke |

Ọmụmaatụ maka oge block nke sekọnd 10:

```bash
ths start --block-time 10
```

---

## Mmalite NU7 a na-ahazi

Ị nwere ike ịhọrọ ogo block nke NU7 ga-amalite na ya:

```bash
ths start --nu7-height 100
```

A na-egosi ogo ahọpụtara na ibe Network nke dashboard. Nke a bara uru maka ịnwale omume e-akpa ego na protocol tupu na mgbe mmalite NU7 gasịrị n’elu chain nkeonwe.

---

## Ịjụ RPC

Jụọ node Zakura ozugbo:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (ma ọ bụ `--env`) na-ebipụta Adreesị API nke mpaghara, RPC Zakura, na lightwalletd maka ihe atụ na-arụ ọrụ.

---

## Iwu CLI ndị ọzọ bara uru

- `ths completions` — mepụta mmecha iwu shei
- `ths wallet send --to-address <ADDRESS>` — zipu ego na Adreesị akpa ego mpụga
- `ths wallet quote` — nweta ọnụego Kwụọ ụhwọ
- `ths reorg --depth 3` / `ths rollback --depth 3` — nwalee nhazigharị chain

---

## Nnwale Node.js

Ngwugwu `@zcashlabs/thsjs` (nke dị site na koodu isi mmalite) na-enye gị ohere ịmalite ma kwụsị netwọk THS dịpụrụ adịpụ site na ule Node.js. Nke a bara uru maka ule njikọta akpaka chọrọ chain Regtest dị ọcha.

Lee ebe nchekwa koodu maka nkọwa ojiji: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Nhọrọ Docker

Runtime nke ala bụ nke ndabara na v0.5.0. Iji Docker kama:

```bash
ths start --docker
```

---

## Ihe ndị metụtara ya

- [Zakura Node](/zcash-tech/zakura-node)
- [Thus Spoke Zakura na Akash](/guides/thus-spoke-zakura-akash) (ntinye n’igwe ojii)
- [Zcash RPC Node na Ịdepụta](/guides/zcash-node-rpc-and-indexing)
- Akwụkwọ na akwụkwọ nduzi gọọmentị: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Weebụsaịtị: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
