# Bí a ṣe lè ṣiṣẹ́ Zakura lórí Nẹ́tíwọ́ọ̀kì Akash

Ọ̀nà ìgbésẹ̀-ní-ìgbésẹ̀ fún nódù kíkún Zcash **Zakura** nípa lílo àdàkọ [awesome-akash zcash-zakura](https://github.com/akash-network/awesome-akash/tree/master/zcash-zakura).

Zakura jẹ́ nódù Zcash tó bá Ìfohùnṣọ̀kan mu (tí a dá láti inú Zebra), tó ń mú ìṣọ̀kan ṣẹ́yìn kíákíá, tó ní ìdínkù ìpamọ́ abinibi, àti ìbẹ̀rẹ̀ pẹ̀lú àwòrán ìpamọ́. Àdàkọ yìí so mọ́ **`zakuracore/zakura:1.8.1`** (a so mọ́ digest; má ṣe lo `:latest` tàbí `1.1.1`).

### Ohun tí o máa rí

- Mainnet P2P: àpótí **8233**, tí a tẹ̀ jáde kárí ayé (wo ìyàsọ́tọ̀ pọ́ọ̀tù ní ìsàlẹ̀)
- Ipò tí a dínkù tí ó wà pẹ́ títí (64 GiB ní ìbẹ̀rẹ̀) pẹ̀lú ìbẹ̀rẹ̀ pẹ̀lú àwòrán ìpamọ́ Valar ní ìgbà àkọ́kọ́ tí a bá bẹ̀rẹ̀
- Prometheus **9999** àti ìṣàyẹ̀wò ìlera **8080** (ti inú, kò sí URI gbogbogbò)
- JSON-RPC **8232** ti inú fún **lightwalletd** tí a gbé sí ẹ̀gbẹ́ kan náà; LWD ń gbọ́ lórí àpótí **9067**, a sì tẹ̀ ẹ́ jáde kárí ayé

Àwọn àmì ẹ̀yà ara nínú SDL (òtítọ́/èké): `ENABLE_METRICS`, `ENABLE_HEALTH`, `ENABLE_RPC`, `ENABLE_LIGHTWALLETD`. Ìfàṣẹsí Cookie máa ń wa ní pipa tí lightwalletd bá wà ní ṣíṣí, nítorí lightwalletd kò lè ka àwọn fáìlì cookie.

### Ojú-òpó wo ni o yẹ kí o lò (ìsanwó)

SDL náà jọra. Àwọn ojú-ìbánisọ̀rọ̀ wẹ́ẹ̀bù Akash méjèèjì yàtọ̀ ní ti **bí o ṣe ń sanwó**.

| Ojú-òpó | Ìsanwó | Àpò Owó |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Ìsanwó ìparí rírà lórí wẹ́ẹ̀bù àṣà (káàdì / ọ̀nà owó fiat tí Console ń fúnni) | Àkáǹtì Console |
| [air.akash.network](https://air.akash.network) | Ìsanwó chain abinibi Akash (AKT / ACT) | **Keplr** |

Lo **Air** tí o bá fẹ́ sanwó pẹ̀lú Keplr on-chain. Lo **Console** tí o bá fẹ́ ọ̀nà ìsanwó wẹ́ẹ̀bù àṣà. Má ṣe retí ìsanwó ìkẹyìn abinibi Keplr lórí Console.

### Gbé sórí ayélujára

**Ìsanwó wẹ́ẹ̀bù (Console)**

[![Deploy on Akash Console](https://raw.githubusercontent.com/akash-network/console/refs/heads/main/apps/deploy-web/public/images/deploy-with-akash-btn.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

**Ìsanwó Akash abinibi pẹ̀lú Keplr (Air)**

[Ṣí àdàkọ yìí lórí Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

1. Ṣí ìjápọ̀ tó bá mu lókè (Console tàbí Air).
2. Lórí Air, so **Keplr** pọ̀, kí o sì jẹ́rìí pé o ní AKT/ACT fún ìfipamọ́ owó àti yíyá. Lórí Console, parí ìsanwó wẹ́ẹ̀bù tí ojú-ìbánisọ̀rọ̀ náà fihàn.
3. Kó `zcash-zakura/deploy.yaml` wọlé tí kò bá ti kún tẹ́lẹ̀.
4. Fi owó sílẹ̀, gba ìdíje kan, kí o sì dúró de yíyá náà.
5. Àkọsílẹ̀ yẹ kí ó fi ìgbàsílẹ̀ àwòrán ìpamọ́ hàn (ìbẹ̀rẹ̀ àkọ́kọ́), lẹ́yìn náà `zakurad start`.
6. Ṣí **Leases → URIs**. Lo host:port tí olùpèsè yàn fún ọ, má ṣe lo 8233 tàbí 9067 lórí IP gbogbogbò.

### Bí Akash ṣe ń tẹ̀ àwọn pọ́ọ̀tù jáde

Àwọn pọ́ọ̀tù SDL `port` / `as` (8233, 9067, 8232) jẹ́ pọ́ọ̀tù **àpótí**. Zakura ṣì ń gbọ́ lórí 8233; lightwalletd lórí 9067; RPC lórí 8232 fún LWD sidecar (`zakura:8232`).

Àwọn wọ̀nyí **kì í ṣe** àwọn pọ́ọ̀tù lórí IP gbogbogbò olùpèsè.

**Ìpìlẹ̀ (àdàkọ yìí):** kò sí IP pàtó. A máa ya TCP expose `global: true` kọ̀ọ̀kan sọ́tọ̀ sí **pọ́ọ̀tù gíga àrìnàkò** lórí host olùpèsè tí a pín. Console/Air máa ń ṣàfihàn wọn gẹ́gẹ́ bí lease URI, fún àpẹẹrẹ:

```
zakura-8233: provider.example:31482
lightwalletd-9067: provider.example:32011
```

Àwọn ẹlẹgbẹ́ máa ń pe URI **8233** (`provider.example:31482`). Àwọn Àpò Owó kékeré máa ń lo URI **9067** (TLS kò ṣiṣẹ́ àfi tí o bá parí TLS fúnra rẹ). Ṣètò `ZAKURA_NETWORK__EXTERNAL_ADDR` sí URI P2P tí a yà sọ́tọ̀, kì í ṣe `:8233`.

Àwọn expose **ti inú** (RPC `8232`, metrics `9999`, ìlera `8080`) máa wà lórí nẹ́tíwọ́ọ̀kì ìgbéjáde. Kò sí URI gbogbogbò.

**Àwọn IP pàtó** (`endpoints` / `kind: ip`) jẹ́ àfikún tí a ń sanwó fún, wọn kò sì sí nínú àdàkọ yìí. Wọ́n lè so IP gbogbogbò àti nígbà míì pọ́ọ̀tù `as` mọ́ ọn. Fi èyí kún un kìkì tí o bá nílò `host:8233` tí ó dúró ṣinṣin.

### Pamosí sí ìdínkù

Ìpìlẹ̀ jẹ́ **ìdínkù** (~11 GiB àwòrán ìpamọ́, 64 GiB disiki). Fún ìtàn kíkún, ṣètò `SNAPSHOT_KIND=archive`, gbé disiki sókè sí 350 GiB+, kí o sì ṣètò `ZAKURA_STATE__STORAGE_MODE=archive`.

### Àwọn tó jọ mọ́ ọn

- [Zebra lórí Akash](/guides/akash-network-zebra) — Zcash Foundation `zebrad` (ìtàn kíkún, kò sí àwòrán ìpamọ́)
- [Bẹ́ẹ̀ náà ni Spoke Zakura lórí Akash](/guides/thus-spoke-zakura-akash) — Pẹpẹ Àfihàn Regtest + app (v0.4.1)
- Zakura orísun: [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- Àwọn àwòrán ìpamọ́: [zakura.com/snapshots/](https://zakura.com/snapshots/)
