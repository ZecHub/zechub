<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-iwe"/>
</a>

# Ṣíṣiṣẹ́ Àwọn Iṣẹ́ Zcash lórí NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) jẹ́ àkójọpọ̀ àwọn package Nix àti àwọn module NixOS fún àkójọpọ̀ nódù Zcash, tí [Cypherpunk](https://cypherpunk.com/) ṣe àtẹ̀jáde lábẹ́ ìwé-àṣẹ MIT. A kọ package kọ̀ọ̀kan láti inú àmì tàbí commit upstream tí a ti dì mọ́, iṣẹ́ kọ̀ọ̀kan sì ń ṣiṣẹ́ gẹ́gẹ́ bí unit systemd tí a ti ya sọ́tọ̀. Lórí NixOS, nódù kíkún (full node) pẹ̀lú atọ́ka kan lẹ́gbẹ̀ẹ́ rẹ̀ nílò ìlà ìṣètò díẹ̀ péré dípò kí o kọ́ ọ pẹ̀lú ọwọ́, ṣẹ̀dá àkọọ́lẹ̀ olùlò, kí o sì kọ fáìlì iṣẹ́ fúnra rẹ.

## Ní ṣókí

* Flake kan fún ọ ní `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer àti zpay, tí a kọ láti orísun tí a ti dì mọ́ fún `x86_64-linux`, `aarch64-linux` àti `aarch64-darwin`.
* Lórí NixOS, `services.zcash.<service>.<name>` ń kéde àpẹẹrẹ kan: unit systemd tirẹ̀ `<service>-<name>`, àkójọ ipò tirẹ̀ `/var/lib/<service>-<name>` àti olùlò tirẹ̀. Nódù Mainnet kan àti nódù Testnet kan lè ṣiṣẹ́ lẹ́gbẹ̀ẹ́ ara wọn.
* Àwọn unit náà ní irú ìdáàbòbo systemd kan náà bíi ìtọ́sọ́nà [Nódù Kíkún Tí A Dáàbò Bo Zebra](/guides/hardened-zebrad), tí a kọ lẹ́ẹ̀kan fún iṣẹ́ kọ̀ọ̀kan. RPC dúró lórí localhost pẹ̀lú ìfọwọ́sí cookie, `openFirewall` sì ṣí ibùdó peer-to-peer nìkan.
* Atọ́ka kan lè tẹ̀lé nódù kan lórí kọ̀mpútà agbàlejò kan náà: ó bẹ̀rẹ̀ lẹ́yìn tí RPC nódù bá dáhùn, ó sì ka cookie nódù náà nípasẹ̀ systemd, nítorí náà àwọn méjèèjì ń lo olùlò ọ̀tọ̀ọ̀tọ̀.
* Cache binary àṣàyàn kan ń fi wákàtí ìṣàkójọpọ̀ pamọ́. Lílo rẹ̀ túmọ̀ sí pé o gbẹ́kẹ̀ lé CI iṣẹ́ náà. Láìsí rẹ̀, a máa kọ ohun gbogbo láti orísun.

## Ohun tí ó wà nínú package rẹ̀

Àwọn ẹ̀yà tí a dì mọ́ lórí `main` ní 18 Oṣù kọkànlá 2026. Iṣẹ́ náà máa ń mú wọn ṣe tuntun bí àwọn ìtújáde upstream ṣe ń jáde (ní 17 Oṣù kọkànlá nìkan: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), nítorí náà ṣàyẹ̀wò [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) fún àwọn ẹ̀yà tí a dì mọ́ lọ́wọ́lọ́wọ́.

| Package | Ohun tí ó jẹ́ | Ẹ̀yà tí a dì mọ́ | Àwọn binary |
| --- | --- | --- | --- |
| `zakura` | Nódù kíkún [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Nódù Zcash Foundation[Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | Atọ́ka àti olupin light-wallet ti Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Atọ́ka alpha ti Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Olupin light-wallet pẹ̀lú nódù Zakura tí a fi sínú rẹ̀ | Àwòrán snapshot tí kò dúró ṣinṣin (17 Oṣù kọkànlá 2026) | `ztreamerd` |
| `lightwalletd` | Olupin light-client Go ([Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Olupin light-client Rust kan | 0.2.0 | `lightwalletd-rs` |
| `zallet` | Àpò Owó RPC tí ó rọ́pò Àpò Owó zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Olùrànlọ́wọ́ ìsanwó fún x402 àti MPP | Àwòrán snapshot tí kò dúró ṣinṣin (21 Oṣù Keje 2026) | `zpay-runtime`, `zspend-runtime` |

Package zcashd kò sí: zcashd ti fẹ̀yìntì (wo [Àwọn Nódù Kíkún](/zcash-tech/full-nodes)).

## Gbìyànjú binary kan láìfi sori ẹrọ

Tí Nix bá wà lórí ẹ̀rọ rẹ (tí flakes sì ti ṣiṣẹ́), o lè ṣiṣẹ́ package èyíkéyìí tààrà láti ibi ìpamọ́ náà:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Ṣíṣiṣẹ́ nódù kan lórí NixOS

Fi flake náà kún gẹ́gẹ́ bí input, kí o sì gbe module rẹ̀ wọlé sínú flake ètò rẹ:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Nódù Mainnet Zebra kan, pẹ̀lú RPC rẹ̀ lórí localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Èyí ṣẹ̀dá unit `zebra-mainnet` pẹ̀lú ipò rẹ̀ ní `/var/lib/zebra-mainnet`. A kọ `settings` sílẹ̀ gẹ́gẹ́ bí fáìlì TOML ti nódù náà, nítorí náà gbogbo àṣàyàn inú ìwé [Zebra](https://zebra.zfnd.org) ń ṣiṣẹ́ níbẹ̀. Zakura náà ń ṣiṣẹ́ bákan náà lábẹ́ `services.zcash.zakura.<name>`. Láti fi nódù Testnet kan sí ẹ̀gbẹ́ rẹ̀, fi àpẹẹrẹ kejì kún pẹ̀lú `settings.network.network = "Testnet"` àti ibùdó RPC mìíràn.

`sudo systemctl status zebra-mainnet` àti `journalctl -u zebra-mainnet -f` fi ohun tí ó ń ṣe hàn.

## Fi atọ́ka kún fún àwọn light-wallet

Nódù nìkan kò sin àwọn light-wallet (wo [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes)). Zaino lè tẹ̀lé nódù tí a sọ lókè:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

Tí a bá ṣètò `node`, unit Zaino máa bẹ̀rẹ̀ nígbà tí RPC nódù bá dáhùn, ó máa tún bẹ̀rẹ̀ nígbà tí nódù náà bá tún bẹ̀rẹ̀, ó sì ń fi cookie RPC nódù náà ṣe ìfọwọ́sí; systemd ló ń fi cookie náà fún un gẹ́gẹ́ bí ẹ̀rí ìfọwọ́sí. lightwalletd àti lightwalletd-rs ní àwọn module tiwọn (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Wọn kì yóò kọ́ láìsí ìwé-ẹ̀rí TLS àti kọ́kọ́rọ́ (`tls.certFile`, `tls.keyFile`). Àṣàyàn `insecureNoTLS` wà, ṣùgbọ́n ìwé rẹ̀ fúnra rẹ̀ kìlọ̀ pé àwọn Àpò Owó máa ń fi àwọn àpẹẹrẹ ìbéèrè viewing key wọn ránṣẹ́ lórí ìsopọ̀ náà. Nítorí náà, lò ó lẹ́yìn aṣojú reverse proxy tí ń parí TLS lórí kọ̀mpútà agbàlejò kan náà nìkan, tàbí nínú ìdánwò.

Àkójọ àṣàyàn pípé wà ní [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Àwọn àṣàyàn pàtàkì láti mọ̀

* **`services.zcash.binaryCache.enable`** ń fi `cypherpunktech.cachix.org` kún gẹ́gẹ́ bí substituter. Láìsí rẹ̀, Zebra nìkan lè gba ìdajì wákàtí tàbí jù bẹ́ẹ̀ lọ láti ṣàkójọpọ̀. Module náà ń fi í kún nípasẹ̀ `nix.settings` nítorí pé Nix máa ń kọbi ara sí `nixConfig` flake náà láìsọ̀rọ̀ fún àwọn olùlò tí Nix kò gbẹ́kẹ̀ lé. Ó ti wa ni pipa ní ìbẹ̀rẹ̀, nítorí náà fífi module náà wọlé kì í fi gbòǹgbò ìgbẹ́kẹ̀lé kún fúnra rẹ̀.
* **`zakura.<name>.snapshot.enable`** ń mú snapshot ipò chain tí a tẹ̀ jáde padà dípò ìmúṣiṣẹpọ̀ láti ìbẹ̀rẹ̀. Nódù tí a mú padà báyìí gbẹ́kẹ̀ lé ẹni tó tẹ snapshot náà jáde fún ìtàn inú rẹ̀; nódù tí ó ń múṣiṣẹpọ̀ láti inú nẹ́tíwọ́ọ̀kì ló ń ṣàyẹ̀wò rẹ̀. A máa gba fáìlì náà sí ẹ̀gbẹ́ ipò kí a tó tú u jáde, nítorí náà disk nílò ààyè fún méjèèjì ní ìgbà kan.
* **`zakura.<name>.watchdog.enable`** tún bẹ̀rẹ̀ nódù tí ó ṣì ń ṣiṣẹ́ ṣùgbọ́n tí ó ti dáwọ́ títẹ̀lé chain dúró. Ó ń ṣàyẹ̀wò ibi ìparí ìlera `/ready`, nítorí náà a gbọ́dọ̀ ṣètò `settings.health.listen_addr`; ó sì máa ń ṣe bẹ́ẹ̀ lẹ́yìn tí nódù bá ti múra tán lẹ́ẹ̀kan, nítorí náà a kì yóò tún nódù tí ń múṣiṣẹpọ̀ láti ìbẹ̀rẹ̀ bẹ̀rẹ̀ léraléra. `watchdog.stallAfter` (àkókò àkọ́kọ́ 1800 ìṣẹ́jú-àáyá) ń ṣètò àkókò tí `/ready` gbọ́dọ̀ kùnà kí ó tó ṣiṣẹ́.
* **`services.zcash.zallet.acceptBetaRisk`** gbọ́dọ̀ jẹ́ `true` kí module Zallet tó lè kọ́ rárá. Zallet jẹ́ sọ́fítíwè beta tí ó ń tọ́jú spending key; upstream sì gba ọ nímọ̀ràn pé kí o má lò ó fún owó tó pọ̀.
* **`user`**: ní ìbẹ̀rẹ̀, àpẹẹrẹ kọ̀ọ̀kan máa ń ṣiṣẹ́ gẹ́gẹ́ bí `DynamicUser` systemd. Yan olùlò tí a ti pinnu ṣáájú kìkì bí iṣẹ́ mìíràn bá nílò láti ka àwọn fáìlì àpẹẹrẹ náà.
* Tí o bá pa ìfọwọ́sí cookie nígbà tí RPC ń fetí sí àdírẹ́sì tí kì í ṣe loopback, ìkìlọ̀ ìkọ́lé máa sọ pé RPC kò ní ìfọwọ́sí, ó sì ṣeé dé láti inú nẹ́tíwọ́ọ̀kì.

## Ohun tí ìmúgbòòrò ààbò bo

Gbogbo iṣẹ́ ló ń lo ìdènà ààbò kan náà ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), pẹ̀lú àlàyé fún ìlà kọ̀ọ̀kan. Ní ṣókí: iṣẹ́ náà lè kọ sí àkójọ ipò tirẹ̀ nìkan; `/home` àti `/root` kò hàn sí i; ó bẹ̀rẹ̀ láìní agbára kankan, kò sì lè ní agbára tuntun; kò lè wọ̀lé sí àwọn àtúnṣe kernel, module àti àkọsílẹ̀ iṣẹ́; ó sì lè ṣí socket IPv4 àti IPv6 nìkan. A tún ń bẹ̀rẹ̀ module kọ̀ọ̀kan nínú ìdánwò VM ní CI.

## Ohun tí o gbẹ́kẹ̀ lé

[ÌWÉ Ààbò](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) iṣẹ́ náà sọ̀rọ̀ ní tààrà nípa èyí, ó sì yẹ kó o kà á kí o tó ṣiṣẹ́ nódù láti ibẹ̀:

* **A dì mọ́, a kò ṣe àyẹ̀wò ààbò.** Package kọ̀ọ̀kan dì mọ́ àmì tàbí commit àti hash igi orísun rẹ̀, pẹ̀lú hash àwọn ìgbẹ́kẹ̀lé tí a kó sínú package rẹ̀; nítorí náà, bí àmì kan bá yí padà tàbí tarball bá yí padà, ìkọ́lé náà yóò kùnà dípò kí ó kọ́ ohun mìíràn. Ṣíṣe package náà kò ṣe àtúnyẹ̀wò kóòdù upstream.
* **A máa ń ṣàyẹ̀wò àwọn àmì upstream tí a fọwọ́ sí níbi tí wọ́n bá wà.** Lónìí, èyí ni Zinder àti lightwalletd-rs; àwọn upstream yòókù ń fọwọ́ sí àwọn binary tàbí wọn kò fọwọ́ sí ohunkóhun. Nítorí náà, fún wọn, dídì mọ́ ẹ̀yà jẹ́ ẹ̀rí pé orísun kò yí padà lẹ́yìn tí a dì í mọ́, kì í ṣe pé ó ti ọ̀dọ̀ olùtọ́jú wá.
* **A ṣe àkójọ àwọn ìgbẹ́kẹ̀lé tí a mọ̀ pé wọ́n ní àìlera, a kò sì tún wọn ṣe.** Àwọn ìṣiṣẹ́ `cargo-audit` àti `govulncheck` ojoojúmọ́ ń ròyìn àwọn ìkìlọ̀ nínú lockfile upstream kọ̀ọ̀kan. Àwọn tí a gbà, pẹ̀lú ìdí àti ọjọ́ àtúnyẹ̀wò wọn, wà ní [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **A kì í ṣiṣẹ́ àwọn àkójọpọ̀ ìdánwò upstream** (wọ́n nílò àwọn ẹlẹgbẹ́ nẹ́tíwọ́ọ̀kì àti ipò chain tó ń ṣiṣẹ́). A máa ń ṣiṣẹ́ binary kọ̀ọ̀kan lẹ́ẹ̀kan, a sì máa ń bẹ̀rẹ̀ module kọ̀ọ̀kan nínú VM.
* **Cache binary ń pèsè ohun tí CI kọ́.** CI nìkan lórí àwọn ìfìránṣẹ́ sí `main` ló lè kọ sí i; àwọn ìbéèrè pull àti forks kò lè ṣe bẹ́ẹ̀. Binary inú cache lè má tíì kọjá ìdánwò smoke. Láti ṣàyẹ̀wò ọ̀kan láìgbẹ́kẹ̀ lé cache náà, tún un kọ́ ní agbègbè rẹ (`nix build --rebuild`), kí o sì fi wéra.
* **Ibi tí o ti lè ròyìn.** Ìṣòro package kan yẹ kí a ròyìn rẹ̀ gẹ́gẹ́ bí ìkìlọ̀ ààbò lórí ibi ìpamọ́ zcash.nix. Àìlera inú Zebra, Zallet, Zaino tàbí iṣẹ́ package mìíràn yẹ kí o ròyìn fún upstream, kì í ṣe fún zcash.nix.

## Àṣìṣe tí a sábà máa ń ṣe

* **Rírò pé `nixConfig` yóò mú cache ṣiṣẹ́.** Fún olùlò Nix tí a kò gbẹ́kẹ̀ lé, a máa kọbi ara sí `--accept-flake-config` láìsọ̀rọ̀, àmì àkọ́kọ́ sì ni àkókò ìṣàkójọpọ̀ tó gùn gan-an. Lo `services.zcash.binaryCache.enable` (tàbí `nix.settings` tirẹ̀).
* **Ṣíṣiṣẹ́ nódù kan ṣoṣo, kí o sì retí pé àwọn light-wallet yóò lè so pọ̀.** Fi Zaino, ohun tí ń bá Zinder sọ̀rọ̀ lightwalletd, tàbí lightwalletd sí ẹ̀gbẹ́ rẹ̀.
* **Ṣíṣí RPC síta láti ṣàtúnṣe ìṣòro ìsopọ̀.** Jẹ́ kí RPC dúró lórí `127.0.0.1`, kí o sì ṣiṣẹ́ àwọn atọ́ka lórí kọ̀mpútà agbàlejò kan náà pẹ̀lú `node` tí a ti ṣètò. `openFirewall` kò ṣí ibùdó RPC rárá.
* **Ṣíṣí watchdog láìsí àdírẹ́sì ìlera.** Module náà máa dáwọ́ dúró pẹ̀lú àṣìṣe títí tí a ó fi ṣètò `settings.health.listen_addr`.
* **Rírò pé ẹ̀yà tí a dì mọ́ jẹ́ àbá fún lílo.** Zinder wà ní ìpele alpha, Zallet wà ní beta, Ztreamer sì jẹ́ àwòrán snapshot tí a kò tíì tú jáde. Dídì mọ́ ẹ̀yà mú kí o ṣe é tún ṣe, kò sọ pé ó dúró ṣinṣin.

## Àwọn ojú-ewé tó jọ mọ́ ọn

* [Àwọn Nódù Kíkún](/zcash-tech/full-nodes) - ohun tí nódù kíkún ń ṣe, àti àwọn ìmúṣẹ̀ tó wà
* [Nódù Kíkún Tí A Dáàbò Bo Zebra](/guides/hardened-zebrad) - irú ìdènà systemd kan náà, tí a fi ọwọ́ ṣètò lórí Ubuntu
* [Zakura Nódù](/zcash-tech/zakura-node) - ìmúṣẹ̀ nódù kejì, tí a fork láti inú Zebra
* [Zaino](/zcash-tech/zaino) àti [Zinder](/zcash-tech/zinder) - àwọn atọ́ka tí zcash.nix lè ṣiṣẹ́ lẹ́gbẹ̀ẹ́ nódù kan
* [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - àwọn olupin tí light-wallet ń béèrè lọ́wọ́ wọn
* [Ìtọ́sọ́nà Ìṣípadà: zcashd sí zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - bí a ṣe ń kúrò lórí zcashd tí a ti fẹ̀yìntì

## Níbo ni mo ti lè kẹ́kọ̀ọ́ sí i?

* [zcash.nix lórí GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING àti SECURITY
* [Gbogbo àṣàyàn NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Ìwé ìtọ́sọ́nà NixOS: flakes àti modules](https://nixos.org/manual/nixos/stable/)
