<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Tsitsitsi Zcash ƒe Dɔwɔwɔwo le NixOS dzi (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) nye Nix package kple NixOS module ƒe ƒuƒo na Zcash ɣaɣla dzesi ŋɔŋlɔ ƒe stack, si [Cypherpunk](https://cypherpunk.com/) do go le MIT mɔɖoɖo te. Wotu package siawo katã tso upstream tag alo commit si woŋlɔ ɖe teƒe dzi, eye dɔwɔwɔ ɖesiaɖe doa dɔ abe systemd unit si le sandbox me ene. Le NixOS dzi la, ɣaɣla dzesi ŋɔŋlɔ blibo kple indexer si le eƒe gbɔ la nye ɖoɖowɔwɔ ƒe fli aɖewo ko, menye asitɔtɔtɔ, dɔwɔla ƒe account, kple service file si wòŋlɔ kple asi o.

## TL;DR

* Flake ɖeka naa wò `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer kple zpay, siwo wotu tso source si woŋlɔ ɖe teƒe dzi na `x86_64-linux`, `aarch64-linux` kple `aarch64-darwin`.
* Le NixOS dzi la, `services.zcash.<service>.<name>` ɖe instance ɖeka fia: eya ŋutɔ ƒe systemd unit `<service>-<name>`, eya ŋutɔ ƒe state directory `/var/lib/<service>-<name>`, kple eya ŋutɔ ƒe user. Mainnet kple Testnet ƒe ɣaɣla dzesi ŋɔŋlɔ ate ŋu atsitsi ɖe anyigba ɖeka dzi.
* Unit siawo tsɔ systemd sandboxing si ƒome kple [Hardened Zebra Full Node](/guides/hardened-zebrad) fiafia la vɛ, si woŋlɔ zi ɖeka na dɔwɔwɔ ɖesiaɖe. RPC nɔ anyi le localhost kple cookie authentication, eye `openFirewall` ʋu peer-to-peer port ko.
* Indexer ate ŋu awɔ ɣaɣla dzesi ŋɔŋlɔ aɖe si le host ma ke dzi yome: edze egɔme le ɣaɣla dzesi ŋɔŋlɔ la ƒe RPC wɔ ŋuɖoɖo megbe, eye exle ɣaɣla dzesi ŋɔŋlɔ la ƒe cookie to systemd me, ale be woƒe userwo le vovototo me.
* Binary cache si wòate ŋu atia kekeɖeɖe ƒe gaƒoƒo geɖe le. Ne wozãm la, ele be nàtsɔ dzɔdzɔ le project la ƒe CI dzi. Ne mèzãm o la, woatu nu siawo katã tso source me.

## Nu si wòpackage

Version si woŋlɔ ɖe teƒe dzi le `main` abe 18 November 2026 ene. Project la trɔ wo ɖe esi upstream releases va (le 17 November ko dzi: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), eyata kpɔ [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) be nànya pin si le fifia.

| Package | Nusi wònye | Si woŋlɔ ɖe teƒe dzi | Binaries |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) ɣaɣla dzesi ŋɔŋlɔ blibo | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation ƒe [Zebra](/zcash-tech/zebra-full-node) ɣaɣla dzesi ŋɔŋlɔ | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs ƒe indexer kple light-wallet server ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation ƒe alpha indexer ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Light-wallet server kple Zakura ɣaɣla dzesi ŋɔŋlɔ si le eme | unstable snapshot (17 November 2026) | `ztreamerd` |
| `lightwalletd` | Go light-client server ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust light-client server | 0.2.0 | `lightwalletd-rs` |
| `zallet` | RPC gakotoku si wɔ ɖe zcashd ƒe gakotoku teƒe | 0.1.0-beta.3 | `zallet` |
| `zpay` | Fexexe ƒe kpekpeɖeŋunɔla na x402 kple MPP | unstable snapshot (21 July 2026) | `zpay-runtime`, `zspend-runtime` |

zcashd package aɖeke mele o: zcashd dze tsi (kpɔ [Full Nodes](/zcash-tech/full-nodes)).

## Ɖe binary aɖe wɔ dɔ mekpɔe hafi nàinstalli

Ne Nix le asiwò (flakes wɔ dɔ) la, package ɖesiaɖe ate ŋu adzo tso repository la me tẽ:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Tsitsi ɣaɣla dzesi ŋɔŋlɔ aɖe le NixOS dzi

Tsɔ flake la de eme abe input ene eye nàimport eƒe module le wò system flake me:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Zebra Mainnet ɣaɣla dzesi ŋɔŋlɔ, kple eƒe RPC le localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Esia wɔ unit `zebra-mainnet` kple eƒe state le `/var/lib/zebra-mainnet`. `settings` woŋlɔe ɖe go abe ɣaɣla dzesi ŋɔŋlɔ la ŋutɔ ƒe TOML file ene, eyata option ɖesiaɖe si le [Zebra agbalẽ](https://zebra.zfnd.org) me wɔ dɔ afi ma. Zakura wɔ dɔ ale kee le `services.zcash.zakura.<name>` te. Na Testnet ɣaɣla dzesi ŋɔŋlɔ aɖe si le eƒe gbɔ la, tsɔ instance evelia kpe ɖe eŋu kple `settings.network.network = "Testnet"` kple RPC port bubu.

`sudo systemctl status zebra-mainnet` kple `journalctl -u zebra-mainnet -f` fia nu si wòle wɔm.

## Tsɔ indexer aɖe kpe ɖe eŋu na gakotoku kɔkɔewo

Ɣaɣla dzesi ŋɔŋlɔ ɖeka ko menoa dɔ na gakotoku kɔkɔewo o (kpɔ [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Zaino ate ŋu awɔ ɣaɣla dzesi ŋɔŋlɔ si le afisia yome:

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

Ne woɖo `node` la, Zaino unit la dze egɔme ne ɣaɣla dzesi ŋɔŋlɔ la ƒe RPC wɔ ŋuɖoɖo, egbugbɔ dze egɔme ne ɣaɣla dzesi ŋɔŋlɔ la gbugbɔ dze egɔme, eye wòwɔ authentication kple ɣaɣla dzesi ŋɔŋlɔ la ƒe RPC cookie, si systemd tsɔ naa abe credential ene. lightwalletd kple lightwalletd-rs wɔnɔ wɔn ŋutɔ ƒe modules (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Womate ŋu atu wo o ne TLS certificate kple key mele o (`tls.certFile`, `tls.keyFile`). `insecureNoTLS` switch le, gake eŋutɔ ƒe documentation ƒo nu ɖe ŋu be gakotokuwo ɖoa woƒe nukpɔsafui ƒe biabia ƒe mɔnuwo to kadodo sia dzi, eyata zãe ko le reverse proxy si wɔ TLS termination le host ma ke dzi megbe, alo le test me.

Option ƒe lista blibo le [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Option siwo hiã be nanya

* **`services.zcash.binaryCache.enable`** tsɔ `cypherpunktech.cachix.org` kpe ɖe eŋu abe substituter ene. Ne mele o la, Zebra ɖeka ko ate ŋu axɔ minute 30 alo wu be woatu. Module la tsɔe to `nix.settings` me elabena flake la ŋutɔ ƒe `nixConfig` woɖe asi le eŋu le ame siwo Nix mexɔ se ɖe wo dzi la gbɔ. Woɖee ɖi le gɔmedzedze me, eyata module la ƒe import meɖoa dzɔdzɔ ƒe teƒe aɖeke kpee o.
* **`zakura.<name>.snapshot.enable`** trɔa ɖoɖonu ƒe state snapshot si woɖe go ɖe teƒe ɖe, ɖe esi wòanɔ sync tso genesis me. Ɣaɣla dzesi ŋɔŋlɔ si woɖe ɖo ale sia me la xɔa se ɖe snapshot la ƒe publisher dzi na ŋutinya si le eme; ɣaɣla dzesi ŋɔŋlɔ si wɔ sync tso network me la doa eƒe kpekpe kpɔ. Download la nɔa state la ƒe gbɔ hafi woaɖe eƒe nuwo, eyata disk la hia teƒe na wo eve le ɣeyiɣi ɖeka me.
* **`zakura.<name>.watchdog.enable`** gbugbɔ tsitsia ɣaɣla dzesi ŋɔŋlɔ si le dɔ wɔm gake wòɖe asi le ɖoɖonu la yomewɔwɔ ŋu. Wokpɔa `/ready` health endpoint, eyata ele be woaɖo `settings.health.listen_addr`, eye wòwɔa nu ko ne ɣaɣla dzesi ŋɔŋlɔ la va nɔ dzadzraɖoɖo me kpɔ, ale be ɣaɣla dzesi ŋɔŋlɔ si wɔ sync tso genesis me mabu tsitsi le loop me o. `watchdog.stallAfter` (default nye second 1800) ɖoa ɣeyiɣi si wòle be `/ready` nɔ failure me gbã.
* **`services.zcash.zallet.acceptBetaRisk`** ele be woaɖoe ɖe `true` dzi hafi Zallet module la atu kura. Zallet nye beta software si le gazazãsafuiwo ɖe asi, eye upstream mede ŋugbe be wòazãe na ga si le vevie o.
* **`user`**: Le gɔmedzedze me instance ɖesiaɖe tsitsia abe systemd `DynamicUser` ene. Ɖo user si mele trɔtrɔ me ko ne dɔwɔwɔ bubu aɖe hia be wòaxle instance la ƒe filewo.
* Ne nàtsi cookie authentication dzi le esime RPC le toɖoɖo si menye loopback o, build la ƒoa nu ɖe eŋu be RPC la menye authentication le eŋu o eye network la ate ŋu aɖo egbɔ.

## Nusi hardening la ku ɖo

Dɔwɔwɔ ɖesiaɖe ma ke hardening block ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)) le, kple comment si gblɔ line ɖesiaɖe gɔme. Le nyatakakaka me la: dɔwɔwɔ la ate ŋu aŋlɔ nu ko ɖe eŋutɔ ƒe state directory me, `/home` kple `/root` medzea eŋku me o, wòdzena egɔme kple capability aɖeke mele o eye womate ŋu agaxɔ aɖeke o, kernel tunables, modules kple logs le dɔwɔwɔ la ƒe asitɔ o, eye wòate ŋu aʋu IPv4 kple IPv6 sockets ko. Woatsia module ɖesiaɖe dzi hã le VM test me le CI me.

## Nusi nèle dzɔdzɔ wɔm ɖe eŋu

Project la ƒe [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) gblɔe kple nyateƒe vevie, eye ele be nàxlẽe hafi nàtsitsi ɣaɣla dzesi ŋɔŋlɔ tso ema me:

* **Woŋlɔe ɖe teƒe, womema kpɔe o.** Package ɖesiaɖe ɖoa tag alo commit kple eƒe source tree ƒe hash ɖe teƒe, kpe ɖe hash si le eƒe dependency siwo woɖo le eme ƒe ŋu, ale be tag si woɖe teƒe alo tarball si woɖe tɔtrɔ ana build la agbe o ɖe esi wòatu nu bubu. Packaging la mekpena upstream code la kpɔ o.
* **Woakpɔ upstream tag siwo wode asi ɖe la kpɔ afi si wole.** Egbea la, esia nye Zinder kple lightwalletd-rs; upstream bubuwo dea asi ɖe binaries alo nu aɖeke o, eyata na wo la pin wɔa kpekpe be source la metrɔ tso esime woŋlɔe ɖe teƒe me o, menye be wòdzo tso maintainer la gbɔ o.
* **Woŋlɔ dependency siwo wɔnɔ vulnerability si wònya le ŋu la ƒe list, wometsɔ patch ɖe wo ŋu o.** `cargo-audit` kple `govulncheck` ƒe dɔwɔwɔ le ŋkeke ɖesiaɖe me doa advisory ƒe report le upstream ɖesiaɖe ŋutɔ ƒe lockfile me. Siwo woɖe mɔ na, kple ta si ta kple review ƒe datumwo, le [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Upstream test suites medzea dɔ o** (wohia peers siwo le agbe kple ɖoɖonu ƒe state). Woatsia binary ɖesiaɖe dzi zi ɖeka, eye woatsia module ɖesiaɖe dzi le VM me.
* **Binary cache la naa nu si CI tu.** CI ko si le pushes yi `main` ŋu ate ŋu aŋlɔe ɖe eme; pull requests kple forks mate ŋu o. Binary si dzo tso cache me mele be wònye be wòdze smoke test eŋu zi sia zi o. Be nàkpɔ ɖeka kpɔ mekpɔ cache la dzi o la, tu wo le wòƒe teƒe (`nix build --rebuild`) eye nàtsɔ wo asɔ.
* **Teƒe si nàɖo report.** Packaging ƒe kuxi aɖe yi security advisory le zcash.nix repository la me. Vulnerability si le Zebra, Zallet, Zaino alo project bubu si wo package la yi upstream, menye zcash.nix gbɔ o.

## Vodada siwo dzia gbe

* **Wòbu be `nixConfig` ana cache la nadze dɔ.** Na Nix user si womexɔ se ɖe eŋu o la, woɖea asi le `--accept-flake-config` ŋu kple tsitretsitrenu, eye dzesi gbãtɔe nye compile si xɔa ɣeyiɣi didi. Zã `services.zcash.binaryCache.enable` (alo wò ŋutɔ ƒe `nix.settings`) ɖe eƒe teƒe.
* **Wòtsitsia ɣaɣla dzesi ŋɔŋlɔ ɖeka ko eye wòle mɔ kpɔm be gakotoku kɔkɔewo akpɔ kadodo.** Tsɔ Zaino, Zinder ƒe lightwalletd adapter, alo lightwalletd kpe ɖe eŋu.
* **Wòʋua RPC be nàɖɔ kadodo ƒe kuxi ɖe.** Na RPC nanɔ `127.0.0.1` eye nàtsitsi indexers le host ma ke dzi kple `node` si woɖo. `openFirewall` meʋua RPC port la ɖaa o.
* **Wòtsia watchdog la dzi ne health address mele o.** Module la tsa dɔ kple error va se ɖe esi woaɖo `settings.health.listen_addr`.
* **Wòtsɔ version si woŋlɔ ɖe teƒe dzi la dea dzesi be wòyɛ recommendation.** Zinder nye alpha, Zallet nye beta, eye Ztreamer nye snapshot si womede go haɖe o. Pin wɔa be woate ŋu agbugbɔ awɔ wo, menye be wonɔ dzidzedze me o.

## Axɔɖoɖo siwo srɔ̃

* [Full Nodes](/zcash-tech/full-nodes) - nusi ɣaɣla dzesi ŋɔŋlɔ blibo wɔ, kple implementation siwo le
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - systemd sandbox ƒe ƒome ma ke, si woɖo kple asi le Ubuntu dzi
* [Zakura Node](/zcash-tech/zakura-node) - ɣaɣla dzesi ŋɔŋlɔ ƒe implementation evelia, si woɖe tso Zebra me
* [Zaino](/zcash-tech/zaino) kple [Zinder](/zcash-tech/zinder) - indexer siwo zcash.nix ate ŋu atsitsi le ɣaɣla dzesi ŋɔŋlɔ ƒe gbɔ
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - server siwo gakotoku kɔkɔewo bia nya tso
* [Migration Guide: zcashd yi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - ale si nàɖe asi le zcashd si dze tsi la ŋu

## Afikae mate ŋu asrɔ̃ nu geɖe?

* [zcash.nix le GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING kple SECURITY
* [NixOS ƒe optionwo katã](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS manual: flakes kple modules](https://nixos.org/manual/nixos/stable/)
