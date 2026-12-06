<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Thus Spoke Zakura (THS) — Ci gaban Regtest na cikin gida

Thus Spoke Zakura (`ths`) yanayin **Regtest** ne na wucin gadi Zcash wanda ke tafiyar da Zakura, lightwalletd, da shafin takaitaccen bayanai mai haɗe da wallet. Wannan ita ce hanya mafi sauri don gwada wallet, manhajoji, da halayen ƙa'ida (har da NU7) a kan kwamfutarku.

**v0.5.0** (25 Nuwamba 2026) ya mai da tsarin tafiyar da shirye-shirye na asali zaɓin tsoho, kuma ya ƙara sassauƙan sarrafa hakar kudaden dijital, tsayin kunnawa na NU7 da za a iya daidaitawa, sabbin kayan aikin CLI, da haɗin gwajin Node.js.

> **Gargaɗi**: Regtest kawai. Kuɗaɗen gwaji ba su da ƙima, kuma makullan ci gaba na bayyane ne. Kada ku taɓa aika kuɗaɗen gaske zuwa adireshin karbar kudi da wannan yanayi ya samar.

---

## Farawa da sauri

A kan macOS 12+ ko Linux mai glibc 2.35+ (Intel ko ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Farawa na iya ɗaukar 'yan mintuna. Idan `ths` ya nuna cewa an shirya yanayin, zai buɗe shafin takaitaccen bayanai. Ku bar tashar umarni a buɗe yayin amfani da shi.

Asusu na 1 yana farawa da Ironwood ZEC guda 5. Ku yi amfani da shafin takaitaccen bayanai ko CLI don saka kuɗi a wasu asusu da aika biyan kudi.

---

## Sarrafa hakar kudaden dijital

v0.5.0 ya ƙara hanyoyi da dama na sarrafa samar da tubalin bayanai:

| Yanayi | Umarni | Amfanin aikace aikace |
|------|---------|----------|
| Da hannu | Zaɓin tsoho ko `--no-auto-mine` | Daidaitaccen sarrafa lokacin samar da tubalan bayanai |
| Tazara ƙayyadadde | `ths start --block-time <SECONDS>` | Kwaikwayon tsayayyun lokutan samar da tubalan bayanai |
| Abin da ke cikin mempool ya tayar | `ths start --mine-on-mempool` | Hakar kuɗi da zarar mu'amalar kudi ta bayyana |
| Kashe hakar kuɗi ta atomatik | `--no-auto-mine` | Cikakken sarrafawa da hannu |

Misali na tazarar tubalin bayanai ta daƙiƙa 10:

```bash
ths start --block-time 10
```

---

## Kunnawar NU7 da za a iya daidaitawa

Za ku iya zaɓar tsayin tubalin bayanai da NU7 zai fara aiki:

```bash
ths start --nu7-height 100
```

Ana nuna tsayin da aka zaɓa a shafin Network na shafin takaitaccen bayanai. Wannan yana da amfani wajen gwada halayen wallet da ƙa'ida kafin da kuma bayan kunna NU7 a kan keɓaɓɓiyar chain.

---

## Tambayar RPC

Ku tambayi node ɗin Zakura kai tsaye:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (ko `--env`) yana nuna adireshoshin API na cikin gida, RPC na Zakura, da na lightwalletd don yanayin da ke aiki.

---

## Wasu umarnin CLI masu amfani

- `ths completions` — samar da kammala umarnin harsashi
- `ths wallet send --to-address <ADDRESS>` — aika kuɗi zuwa adireshin karbar kudi na waje
- `ths wallet quote` — samun ƙiyasin biyan kudi
- `ths reorg --depth 3` / `ths rollback --depth 3` — gwada sake tsara chain

---

## Gwajin Node.js

Kunshin `@zcashlabs/thsjs` (ana samunsa daga lambar tushe) yana ba ku damar fara da dakatar da keɓaɓɓun hanyoyin sadarwar THS daga gwaje-gwajen Node.js. Wannan yana da amfani ga gwaje-gwajen haɗin kai na atomatik da ke buƙatar tsaftatacciyar chain ta Regtest.

Duba ma'ajiyar lambar don bayanan yadda ake amfani da shi: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Madadin Docker

Tsarin tafiyar da shirye-shirye na asali shi ne zaɓin tsoho a v0.5.0. Don amfani da Docker maimakon haka:

```bash
ths start --docker
```

---

## Masu alaƙa

- [Zakura Node](/zcash-tech/zakura-node)
- [Thus Spoke Zakura a kan Akash](/guides/thus-spoke-zakura-akash) (tura aiki zuwa gajimare)
- [Zcash Node RPC da tsara fihirisa](/guides/zcash-node-rpc-and-indexing)
- Littafi da takardun hukuma: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Yanar gizo: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
