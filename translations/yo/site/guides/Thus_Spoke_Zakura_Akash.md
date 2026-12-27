# Báyìí Spoke Zakura lórí Akash (Regtest)

Ṣiṣe àkójọpọ̀ **Báyìí Spoke Zakura v0.4.1** lórí Akash: Zakura Regtest, lightwalletd, àti **Pẹpẹ Àfihàn / HTTP API** Àpò Owó. Owó ìdánwò kò ní iye kankan. Má ṣe fi ZEC mainnet ránṣẹ́ síbí.

Àdàkọ: [awesome-akash/thus-spoke-zakura](https://github.com/akash-network/awesome-akash/tree/master/thus-spoke-zakura)

Orísun òkè: [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura) tag **v0.4.1**

### Àwọn àwòrán

| Iṣẹ́ | Àwòrán |
| --- | --- |
| Pẹpẹ Àfihàn + API (`app`) | `ghcr.io/zcashlabs/thus-spoke-zakura-app:0.4.1` |
| lightwalletd | `ghcr.io/zcashlabs/thus-spoke-zakura-lightwalletd:0.4.1` |
| Zakura | `zakuracore/zakura:1.6.0` (títẹ̀ mọ́ inú olùfilọ́lẹ̀ 0.4.1) |

### Ìbẹ̀rẹ̀ ara-ẹni

Ní ìgbà àkọ́kọ́ tí a bá bẹ̀rẹ̀, àpótí `app` máa ń ṣiṣẹ́ `ths-server init` lórí ìwọ̀n ìpamọ́ rẹ̀ tó wà títí láé, lẹ́yìn náà `ths-server serve`. Serve máa ń tún gbìyànjú títí tí Zakura JSON-RPC àti lightwalletd yóò fi ṣiṣẹ́. O kò nílò láti ṣiṣẹ́ `ths` lórí olùpèsè; SDL ni àyíká iṣẹ́ náà.

### Bí Akash ṣe ń tẹ àwọn pọ́ọ̀tì jáde

SDL `port` / `as` jẹ́ àwọn pọ́ọ̀tì **àpótí**. Ohun èlò náà ń tẹ́tí sí **8080** (`THS_LISTEN`); lightwalletd lórí **9067**; Zakura RPC lórí **18232** àti P2P lórí **18233**. Nínú ìfisílẹ̀ náà, àwọn iṣẹ́ ti ń lo àwọn wọ̀nyí tẹ́lẹ̀ (`http://zakura:18232`, `http://lightwalletd:9067`).

Àwọn wọ̀nyí **kì í ṣe** àwọn pọ́ọ̀tì tó wà lórí IP gbogbo ènìyàn ti olùpèsè.

**Àpẹẹrẹ àkọ́kọ́ (àdàkọ yìí):** kò sí IP àdáni.

| Iṣẹ́ | Pọ́ọ̀tì ìgbọ́ràn àpótí | SDL `as` | Bí ó ṣe fara hàn lórí lease |
| --- | --- | --- | --- |
| `app` (Pẹpẹ Àfihàn + HTTP API) | 8080 | 80 (HTTP) | Orúkọ agbàlejò ingress, èyí tó sábà máa ń wà lórí 80/443 — **ṣí URI yìí nínú ẹ̀rọ aṣàwákiri** |
| `lightwalletd` | 9067 | 9067 (TCP, gbogbo ayé) | `host:&lt;random-high-port&gt;` |
| `zakura` RPC | 18232 | 18232 (TCP, gbogbo ayé) | `host:&lt;random-high-port&gt;` |
| `zakura` P2P | 18233 | 18233 (TCP, gbogbo ayé) | `host:&lt;random-high-port&gt;` |

Lẹ́yìn tí lease bá ti múra tán, **Leases → URIs** ni orísun òtítọ́. Ṣí URI **`app`** fún Pẹpẹ Àfihàn (UI kan náà tí `ths` ń ṣí ní agbègbè). Darí àwọn oníbàárà kékeré sí URI **lightwalletd** (`THS_LIGHTWALLETD_TLS=false`). Má ṣe tẹ `:8080`, `:80`, tàbí `:9067` sínú IP olùpèsè àyàfi tí lease IP àdáni bá ti mú àwọn pọ́ọ̀tì wọ̀nyẹn hàn sí gbogbo ènìyàn.

**Àwọn IP àdáni** (`endpoints` / `kind: ip`) jẹ́ àfikún tí a sanwó fún, wọn kò sì sí nínú àdàkọ yìí. Wọ́n lè so IP gbogbo ènìyàn mọ́ ibi kan, nígbà míì sì tún so pọ́ọ̀tì `as` mọ́ ọn. Fi wọ́n sílẹ̀ ní pípà, àyàfi tí o bá nílò wọn.

### Ojú òpó wo ni o yẹ kí o lò (ìsanwó)

SDL kan náà ni. Àwọn UI wẹ́ẹ̀bù Akash méjèèjì yàtọ̀ ní **ọ̀nà ìsanwó**.

| Ojú òpó | Ìsanwó | Àpò Owó |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Ṣíṣe àdéhùn ìsanwó wẹ́ẹ̀bù ìbílẹ̀ (káàdì / ọ̀nà owó ìjọba tí Console ń fúnni) | Àkáǹtì Console |
| [air.akash.network](https://air.akash.network) | Ìsanwó lórí chain Akash ìbílẹ̀ (AKT / ACT) | **Keplr** |

Lo **Air** nígbà tí o bá fẹ́ sanwó pẹ̀lú Keplr lórí chain. Lo **Console** nígbà tí o bá fẹ́ ọ̀nà ìsanwó wẹ́ẹ̀bù àṣà.

### Fisílẹ̀

**Ìsanwó wẹ́ẹ̀bù (Console)**

[![Deploy on Akash Console](https://raw.githubusercontent.com/akash-network/console/refs/heads/main/apps/deploy-web/public/images/deploy-with-akash-btn.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-thus-spoke-zakura)

**Ìsanwó Akash ìbílẹ̀ pẹ̀lú Keplr (Air)**

[Ṣí àdàkọ yìí lórí Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-thus-spoke-zakura)

Ṣẹ̀dá ìfisílẹ̀ láti inú àdàkọ náà, gba ìfilọ́lẹ̀ kan, dúró títí àwọn àkọsílẹ̀ `app` yóò fi fi hàn pé `ths-server serve` ṣì ń ṣiṣẹ́, lẹ́yìn náà ṣí **URI `app`** fún Pẹpẹ Àfihàn.

### Tó jọ mọ́ èyí

- [Zakura lórí Akash](/guides/akash-network-zakura) — Nódù ìmúdájú Mainnet/Testnet
- [Zebra lórí Akash](/guides/akash-network-zebra)
- Ìwé: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
