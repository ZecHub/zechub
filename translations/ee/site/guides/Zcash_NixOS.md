<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Services ƒe Ŋudzedze le NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) nye Nix packages kple NixOS modules ƒe ʋuʋu aɖe na Zcash ɣaɣla dzesi ŋɔŋlɔ ƒe stack, si [Cypherpunk](https://cypherpunk.com/) ɖe go kple MIT licence. Package ɖesiaɖe wowɔ tso upstream tag alo commit si woɖo ɖe te me, eye service ɖesiaɖe zɔna abe systemd unit si wode sandbox me ene. Le NixOS dzi la, full node kple indexer si le egbɔe nye configuration ƒe gɔmeɖoɖo sue aɖe ko, eye wòhiã be wòawɔ manual build, user account kple service file si ŋlɔ ɖe asi o.

## TL;DR

* Flake ɖeka na wò `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer kple zpay, woɖo woƒe source ɖe te me na `x86_64-linux`, `aarch64-linux` kple `aarch64-darwin`.
* Le NixOS dzi la, `services.zcash.<service>.<name>` ɖo instance ɖeka: eƒe systemd unit `<service>-<name>`, eƒe state directory `/var/lib/<service>-<name>`, kple eƒe user. Mainnet kple Testnet node ate ŋu azɔ ɖeka kple ɖeka.
* Unitwo ƒo systemd sandboxing ƒomevi si le [Hardened Zebra Full Node](/guides/hardened-zebrad) guide me, woŋlɔ na service ɖesiaɖe. RPC le localhost dzi kple cookie authentication, eye `openFirewall` ʋuna peer-to-peer port ko.
* Indexer ate ŋu adze node yome le host ma dzi: etrɔna ne node ƒe RPC ɖo ŋu, eye exɔa node ƒe cookie tso systemd, ale be ame eveawo zɔna kple user vovovowo.
* Binary cache si wotsɔna vevie ate ŋu axɔ compilation ƒe gaƒoƒo geɖe. Esia zãna hia be wòaka ɖe project ƒe CI dzi. Ne mèzãe o la, nuwo katã wòabuild tso source.

## Nu si wòetsɔe

Woɖo versionwo ɖe te me le `main` abe 2026 ƒe November 18 ene. Project la trɔna wo ne upstream releasewo va (November 17 koe: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), ekema kpɔ [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) be nànya pin siwo nye fifia.

| Package | Nu kae wònye | Pin | Binaries |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) full node | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation ƒe [Zebra](/zcash-tech/zebra-full-node) ɣaɣla dzesi ŋɔŋlɔ | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs ƒe indexer kple light-wallet server ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation ƒe alpha indexer ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Light-wallet server si me ɣaɣla Zakura le | snapshot si mewòtsɔ yi edzi (2026 ƒe November 17) | `ztreamerd` |
| `lightwalletd` | Go light-client server ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust light-client server | 0.2.0 | `lightwalletd-rs` |
| `zallet` | RPC gakotoku si ɖo eƒe te na zcashd ƒe gakotoku | 0.1.0-beta.3 | `zallet` |
| `zpay` | X402 kple MPP ƒe fexexe facilitator | snapshot si mewòtsɔ yi edzi (2026 ƒe July 21) | `zpay-runtime`, `zspend-runtime` |

zcashd package mele esi o: woɖe zcashd ɖa (kpɔ [Full Nodes](/zcash-tech/full-nodes)).

## Ɖe binary dzi kpɔm, nètsɔe ɖe eme o

Ne Nix le asiwò (flakes si woɖe mɔ na), package ɖesiaɖe zɔna tso repository la me:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Zɔ node ɖe NixOS dzi

Tsɔ flake la kpe ɖe inputwo ŋu eye ʋu eƒe module le wò system flake me:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Zebra Mainnet node, si eƒe RPC le localhost dzi:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Esia wɔa unit `zebra-mainnet` si state le `/var/lib/zebra-mainnet`. Wò ŋlɔ `settings` ɖi abe ɣaɣla dzesi ŋɔŋlɔ [node] ƒe TOML file ene, eye esia ta, ɖoɖo ɂe sia ɂe tso [Zebra book](https://zebra.zfnd.org) la wɔa dɔ le afi ma. Zakura wɔa dɔ nenema ke le `services.zcash.zakura.<name>` te. Ne Testnet ɣaɣla dzesi ŋɔŋlɔ le egbɔ la, tsɔ instance evelia kpe ɖe eŋu, kple `settings.network.network = "Testnet"` eye RPC port bubu.

`sudo systemctl status zebra-mainnet` kple `journalctl -u zebra-mainnet -f` fia nu si wònawɔ.

## Tsɔ indexer kpe ɖe eŋu na light walletwo

Node ɖeka koe ména light walletwo dɔ o (kpɔ [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Zaino ate ŋu adze node si le etame la yome:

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

Ne wòɖo `node` la, Zaino unit dzea edzi ne node ƒe RPC ɖo ŋu, trɔna ne node trɔ, eye ɖoa eŋu kple node ƒe RPC cookie, si systemd ɖena na wò abe credential ene. lightwalletd kple lightwalletd-rs hã le woƒe modules (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Woabuild o ne TLS certificate kple key mele esi o (`tls.certFile`, `tls.keyFile`). Wotsɔ `insecureNoTLS` switch hã ɖo, gake eƒe ŋutɔ documentation ɖe gbe be walletwo ɖoa woƒe viewing-key query patterns ɖe connection ma dzi, ekema zãe le TLS-terminating reverse proxy si le host ma dzi gbɔ ko, alo le test me.

Optionwo ƒe xexlẽme blibo le [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Option siwo wòakpɔ nyuie

* **`services.zcash.binaryCache.enable`** tsɔna `cypherpunktech.cachix.org` abe substituter ene. Ne mètsɔe o la, Zebra ɖeka koe ate ŋu axɔ gaƒoƒo afã alo wu hena compilation. Module la tsɔna eŋu to `nix.settings`, elabena flake la ŋutɔ ƒe `nixConfig` medoa dɔ le dɔwɔla siwo Nix meɖe mɔ na o ƒe ŋu o. Wòɖe eŋu ɖi le gɔmedzedze me, ale be module la ʋu wòwɔ trust root aɖeke o.
* **`zakura.<name>.snapshot.enable`** trɔa chain-state snapshot si woɖe go la ɖo, evɔe wòsynchronise tso genesis o. Node si wòtrɔ ɖo alea ka ɖe snapshot la ƒe publisher dzi le ŋuti si le e me la ta; node si synchronise tso network la mekpɔa ŋuti ma. Download la nɔa state la gbɔ hafi wòatrɔe ɖe nu, ale be disk hia mɔ na wo eveawo zi ɖeka.
* **`zakura.<name>.watchdog.enable`** trɔna node si le dɔ me gake megale ɖoa ɖoɖonu la yome o. Ekpɔa `/ready` health endpoint, ale be wòɖo `settings.health.listen_addr`, eye wɔa dɔ le megbe ko node la dze dɔ ƒe ɣeyiɣi ɖeka, ale be wometrɔa node si synchronise tso genesis o ɖe ʋuʋu me o. `watchdog.stallAfter` (default 1800 seconds) ɖoa ɖe ɣeyiɣi si `/ready` ate ŋu anɔ vevie hafi womawɔ dɔ o.
* **`services.zcash.zallet.acceptBetaRisk`** ele be wòɖo ɖe `true` hafi Zallet module la ate ŋu abuild. Zallet nye beta software si dzra gazazãsafuiwo, eye upstream de gbe be mètsɔe wɔ dɔ na ga geɖe o.
* **`user`**: le gɔmedzedze me la instance ɖesiaɖe zɔna abe systemd `DynamicUser` ene. Ɖo user si le afisia hafi ko ne service bubu hia be yeakpɔ instance ƒe files.
* Ne èɖe cookie authentication ɖa le ɣeyiɣi si RPC ɖona le address si menye loopback o dzi la, build ƒe nyametsotso gblɔna be RPC mewoauthenticate o eye network ate ŋu akpɔe.

## Nu si hardening ɖoa ta

Service ɖesiaɖe zãna hardening block ɖeka ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), kple ŋuɖoɖo si ɖe line ɖesiaɖe gɔme. Le nyateƒe me: service la ate ŋu aŋlɔ ɖe eya ŋutɔ state directory ko, wotsɔ `/home` kple `/root` ɖe ŋku me o, edzea dɔ kple capabilities aɖeke o eye mate ŋu axɔ bubuwo o, kernel tunables, modules kple logs mekpɔna o, eye ate ŋu aʋu IPv4 kple IPv6 sockets ko. Wotsɔ module ɖesiaɖe hã trɔa dɔ le VM test me le CI.

## Nu si wòkpea ɖe eŋu

Project la ƒe [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) le eŋu ŋutɔ, eye nyo be wòaxlẽe hafi nàzɔ node tso eŋu:

* **Pin ɖo, mewòaudit o.** Package ɖesiaɖe ɖoa tag alo commit kple eƒe source tree hash, kple eƒe vendored dependencies hash ɖe te me, ale be tag si woɖo tsitre alo tarball si wotrɔ la ɖea build ƒe vodada, eye mewɔna nu bubu o. Packaging la mekpɔa upstream code o.
* **Wokpɔ signed upstream tags le teƒe siwo woŋlɔe.** Egbe la enye Zinder kple lightwalletd-rs; upstream bubuwo ɖoa binaries signature alo womawɔ naneke o, ekema pinning ɖea pepee ɖe egbe be source la metrɔ le megbe si wotsɔe ɖo te o, eye meɖea fia be maintainer lae va tsoe o.
* **Woŋlɔ known vulnerable dependencies ɖi, gake wometsɔ patch ɖe wo ŋu o.** Ŋkeke sia ŋkeke ƒe `cargo-audit` kple `govulncheck` run ɖea advisories le upstream ɖesiaɖe ƒe lockfile ŋu. Woƒe xɔxɔ siwo kple gɔmeɖoɖowo kple review dates le [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Upstream test suites méwɔa dɔ o** (wòhiã peer siwo le agbe kple chain state). Wotsɔ binary ɖesiaɖe zã zi ɖeka, eye wotsɔ module ɖesiaɖe boot le VM.
* **Binary cache naa nu si CI build.** CI si wozɔna le pushwo ɖe `main` ko ate ŋu aŋlɔ ɖe eŋu; pull requestwo kple forkwo mate ŋu o. Binary si le cache me la ate ŋu mètsɔ smoke test va edzi o. Ne èdi be nàkpɔe le cache ka me o la, gbugbɔe build le wò kple `nix build --rebuild`, eye wɔ compare.
* **Afika nàɖo nya.** Packaging ƒe vodada nàɖo ɖe security advisory le zcash.nix repository me. Vulnerability le Zebra, Zallet, Zaino alo project bubu si woɖe package la me la, nàɖo ɖe upstream, menye zcash.nix o.

## Vodada siwo wɔna zi geɖe

* **Bubu be `nixConfig` ɖea cache ƒe dɔwɔwɔ.** Na Nix user si womexɔe dzi o la, `--accept-flake-config` wotsɔna le dɔ me o, eye compile sesẽa ɖe ŋgɔe. Zã `services.zcash.binaryCache.enable` (alo wò ŋutɔ ƒe `nix.settings`).
* **Zɔ node ɖeka ko eye wòbu be light walletwo ate ŋu aɖo eŋu.** Tsɔ Zaino, Zinder ƒe lightwalletd adapter, alo lightwalletd kpe ɖe eŋu.
* **Ɖe RPC ɖe go be nàɖo connection ƒe gɔmeɖeɖe.** Na RPC nɔ `127.0.0.1` dzi eye zɔ indexerwo le host ma dzi kple `node` si wòɖo. `openFirewall` meɖea RPC port ɖe go o.
* **Ɖe watchdog dɔwɔwɔ, eye health address mele esi o.** Module la dzea dɔ le vodada kple error hafi wòɖo `settings.health.listen_addr`.
* **Bu be version si woɖo ɖe te la nye nyatakaka si wòaƒo nu ɖe edzi.** Zinder nye alpha, Zallet nye beta eye Ztreamer nye snapshot si womeɖe go haɖe o. Pinning wɔa wo reproducible, menye stable o.

## Nyatakaka siwo kpe ɖe eŋu

* [Full Nodes](/zcash-tech/full-nodes) - nu si full node wɔna, kple implementations siwo li
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - systemd sandbox ƒomevi ma, si woɖo ɖe anyi kple asi le Ubuntu
* [Zakura Node](/zcash-tech/zakura-node) - node implementation evelia, si woɖe tso Zebra
* [Zaino](/zcash-tech/zaino) kple [Zinder](/zcash-tech/zinder) - indexer siwo zcash.nix ate ŋu azɔ kpe ɖe node ŋu
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - server siwo light walletwo bia nya
* [Migration Guide: zcashd yi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - dzudzɔ tso zcashd si woɖe ɖa

## Afika mate ŋu axlẽ nu bubuwo?

* [zcash.nix le GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING kple SECURITY
* [NixOS ƒe optionwo katã](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS manual: flakes kple modules](https://nixos.org/manual/nixos/stable/)
