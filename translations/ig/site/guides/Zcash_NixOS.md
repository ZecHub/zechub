<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Ịgba Ọrụ Zcash na NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) bụ nchịkọta ngwugwu Nix na modulu NixOS maka nchịkọta node Zcash, nke [Cypherpunk](https://cypherpunk.com/) bipụtara n'okpuru ikikere MIT. A na-ewu ngwugwu ọ bụla site na tag ma ọ bụ commit upstream etinyere kpọmkwem, ọrụ ọ bụla na-agbakwa dịka unit systemd e kewapụrụ. Na NixOS, full node nwere indexer n'akụkụ ya bụ ahịrị nhazi ole na ole kama iwulite ya aka, akaụntụ onye ọrụ, na faịlụ ọrụ e ji aka dee.

## Nchịkọta ngwa ngwa

* Otu flake na-enye gị `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer na zpay, nke e wuru site na isi mmalite etinyere kpọmkwem maka `x86_64-linux`, `aarch64-linux` na `aarch64-darwin`.
* Na NixOS, `services.zcash.<service>.<name>` na-ekwupụta otu instance: unit systemd nke ya `<service>-<name>`, ndekọ ọnọdụ nke ya `/var/lib/<service>-<name>`, na onye ọrụ nke ya. Mainnet na Testnet node nwere ike ịgba n'akụkụ ibe ha.
* Units ndị a nwere ụdị nchekwa systemd dị ka nke nduzi [Hardened Zebra Full Node](/guides/hardened-zebrad), nke e dere otu ugboro maka ọrụ ọ bụla. RPC na-anọ na localhost site n'iji cookie authentication, `openFirewall` na-emeghekwa naanị port peer-to-peer.
* Indexer nwere ike iso node n'otu host ahụ: ọ na-amalite mgbe RPC node zara, wee si na systemd gụọ cookie node ahụ, ya mere ha abụọ na-edobe ndị ọrụ iche.
* Binary cache nhọrọ nwere ike ịzọpụta ọtụtụ awa nke compilation. Iji ya pụtara ịtụkwasị CI nke ọrụ ahụ obi. Enweghị ya, ihe niile na-ewu site na isi mmalite.

## Ihe ọ na-akwakọba

Ụdị e tinyere kpọmkwem na `main` dịka nke 18 Novemba 2026. Ọrụ a na-emelite ha mgbe upstream wepụtara ụdị ọhụrụ (naanị na 17 Novemba: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), yabụ lelee [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) maka ụdị ndị a tinyere ugbu a.

| Ngwugwu | Ihe ọ bụ | Etinyere kpọmkwem | Binaries |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) full node | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | node Zcash Foundation nke [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | indexer nke Zingo Labs na sava light-wallet ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | alpha indexer nke Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Sava light-wallet nwere node Zakura agbakwunyere n'ime ya | snapshot na-adịghị akwụsi ike (17 Novemba 2026) | `ztreamerd` |
| `lightwalletd` | Sava Go light-client ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Sava light-client Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | e-akpa ego RPC nke na-anọchi e-akpa ego zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Onye nhazi Kwụọ ụhwọ maka x402 na MPP | snapshot na-adịghị akwụsi ike (21 Julaị 2026) | `zpay-runtime`, `zspend-runtime` |

Enweghị ngwugwu zcashd: zcashd alala ezumike nka (lee [Full Nodes](/zcash-tech/full-nodes)).

## Nwale binary n'etinyeghị ya

Mgbe etinyere Nix (ma flakes rụọ ọrụ), ngwugwu ọ bụla na-agba ozugbo site na repository:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Gbaa node na NixOS

Tinye flake ahụ dị ka input ma bubata modulu ya n'ime system flake gị:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Mainnet node Zebra, yana RPC ya na localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Nke a na-emepụta unit `zebra-mainnet`, nke ọnọdụ ya dị na `/var/lib/zebra-mainnet`. A na-ede `settings` dị ka faịlụ TOML nke node n'onwe ya, yabụ nhọrọ ọ bụla sitere na akwụkwọ [Zebra](https://zebra.zfnd.org) na-arụ ọrụ ebe ahụ. Zakura na-arụkwa otu ụzọ ahụ n'okpuru `services.zcash.zakura.<name>`. Maka Testnet node n'akụkụ ya, tinye instance nke abụọ na `settings.network.network = "Testnet"` na port RPC dị iche.

`sudo systemctl status zebra-mainnet` na `journalctl -u zebra-mainnet -f` na-egosi ihe ọ na-eme.

## Tinye indexer maka e-akpa ego ọkụ

Node naanị ya anaghị eje ozi e-akpa ego ọkụ (lee [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Zaino nwere ike iso node dị n'elu:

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

Mgbe etinyere `node`, unit Zaino na-amalite ozugbo RPC node zara, na-amaliteghachi mgbe node malitegharịrị, ma jiri RPC cookie nke node mee authentication, nke systemd na-enye ya dịka credential. lightwalletd na lightwalletd-rs nwere modulu nke ha (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Ha agaghị arụ ọrụ na-enweghị asambodo TLS na igodo (`tls.certFile`, `tls.keyFile`). Mgbanwe `insecureNoTLS` dị, mana akwụkwọ ya dọrọ aka ná ntị na e-akpa ego na-eziga usoro ajụjụ viewing key ha n'elu njikọ ahụ, yabụ jiri ya naanị n'azụ reverse proxy na-emechi TLS n'otu host ahụ, ma ọ bụ n'ule.

Ndepụta nhọrọ zuru ezu dị na [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Nhọrọ dị mkpa ịmara

* **`services.zcash.binaryCache.enable`** na-agbakwunye `cypherpunktech.cachix.org` dịka substituter. Enweghị ya, naanị Zebra nwere ike iwe ọkara awa ma ọ bụ karịa iji compile. Modulu ahụ na-agbakwunye ya site na `nix.settings` n'ihi na a na-eleghara `nixConfig` nke flake ahụ n'onwe ya anya nwayọọ maka ndị ọrụ Nix na-enweghị ntụkwasị obi. A gbanyụrụ ya na ndabara, yabụ ibubata modulu ahụ anaghị etinye trust root n'onwe ya.
* **`zakura.<name>.snapshot.enable`** na-eweghachi snapshot ọnọdụ chain e bipụtara kama ime sync site na genesis. Node e weghachiri otú a na-atụkwasị onye bipụtara snapshot ahụ obi maka akụkọ ihe mere eme dị n'ime ya; node na-eme sync site na netwọk na-enyocha ya. Download ahụ na-anọ n'akụkụ ọnọdụ ahụ tupu a kpọpụta ya, ya mere disk chọrọ ohere maka ha abụọ otu oge.
* **`zakura.<name>.watchdog.enable`** na-amaliteghachi node na-agba ma kwụsịrị iso chain. Ọ na-enyocha endpoint ahụike `/ready`, yabụ a ga-edobe `settings.health.listen_addr`, ọ na-emekwa ihe naanị mgbe node dịla njikere otu ugboro, ka a ghara ịmalitegharị node na-eme sync site na genesis n'ime loop. `watchdog.stallAfter` (ndabara sekọnd 1800) na-edobe ogologo oge `/ready` ga-ebu ụzọ daa.
* **`services.zcash.zallet.acceptBetaRisk`** ga-edoberịrị na `true` tupu modulu Zallet arụkwaa ma ọlị. Zallet bụ sọftụwia beta nke na-echekwa Igodo ego, upstream na-adụ ọdụ ka a ghara iji ya maka ego buru ibu.
* **`user`**: na ndabara, instance ọ bụla na-agba dịka systemd `DynamicUser`. Debe onye ọrụ kwụ ọtọ naanị mgbe ọrụ ọzọ ga-agụ faịlụ instance ahụ.
* Ọ bụrụ na ị gbanyụọ cookie authentication ebe RPC na-ege ntị na Adreesị na-abụghị loopback, build ahụ na-adọ aka ná ntị na RPC enweghị authentication ma netwọk nwere ike iru ya.

## Ihe nchekwa siri ike ahụ kpuchiri

Ọrụ ọ bụla na-ekekọrịta otu block nchekwa siri ike ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), yana nkọwa na-akọwa ahịrị ọ bụla. Na nkenke: ọrụ ahụ nwere ike ide naanị n'ime ndekọ ọnọdụ nke ya, `/home` na `/root` anaghị ahụ anya, ọ na-amalite enweghị capabilities ma ọ pụghị inweta nke ọ bụla, kernel tunables, modulu na logs anaghị ekwe ya aka, ọ pụkwara imeghe naanị sockets IPv4 na IPv6. A na-ebukwa modulu ọ bụla na ule VM n'ime CI.

## Ihe ị na-atụkwasị obi

[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) nke ọrụ a doro anya nke ukwuu banyere nke a, ọ dịkwa mma ịgụ ya tupu ịgba node site na ya:

* **Etinyere kpọmkwem, anaghị audit.** Ngwugwu ọ bụla na-etinye tag ma ọ bụ commit kpọmkwem na hash nke source tree ya, tinyere hash nke dependencies ya e vendored, yabụ tag akwagoro ma ọ bụ tarball agbanwere na-eme ka build daa kama iwu ihe ọzọ. Packaging ahụ anaghị enyocha code upstream.
* **A na-enyocha tags upstream e binyere aka ebe ha dị.** Taa, ndị ahụ bụ Zinder na lightwalletd-rs; upstream ndị ọzọ na-abinye binaries aka ma ọ bụ enweghị ihe ọ bụla, ya mere maka ha pinning na-egosi na isi mmalite agbanwebeghị kemgbe etinyere ya kpọmkwem, ọ bụghị na ọ sitere n'aka maintainer.
* **A na-edepụta dependencies amaara na ha nwere adịghị ike, anaghị patch ha.** Ọsọ `cargo-audit` na `govulncheck` kwa ụbọchị na-akọ advisories dị na lockfile nke upstream ọ bụla. Ndị anabatara, yana ihe kpatara ya na ụbọchị nyocha, dị na [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Test suites nke upstream anaghị agba** (ha chọrọ peers dị ndụ na ọnọdụ chain). A na-agba binary ọ bụla otu ugboro, na-ebukwa modulu ọ bụla na VM.
* **Binary cache na-eje ozi ihe CI wuru.** Naanị CI na pushes gaa `main` nwere ike ide na ya; pull requests na forks enweghị ike. Binary echekwara na cache agabeghịrị smoke test ya. Iji lelee otu n'atụghị cache ahụ obi, wughachi ya na mpaghara (`nix build --rebuild`) ma tulee.
* **Ebe a ga-akọ.** Nsogbu packaging na-aga na security advisory na repository zcash.nix. Adịghị ike dị na Zebra, Zallet, Zaino ma ọ bụ ọrụ ọzọ a kwakọbara na-aga upstream, ọ bụghị na zcash.nix.

## Njehie ndị a na-ahụkarị

* **Ịtụ anya `nixConfig` ka ọ gbanye cache.** Maka onye ọrụ Nix a na-atụghị obi, a na-eleghara `--accept-flake-config` anya nwayọọ, akara mbụ bụ compilation na-ewe ogologo oge. Jiri `services.zcash.binaryCache.enable` (ma ọ bụ `nix.settings` nke gị) kama.
* **Ịgba naanị node ma na-atụ anya e-akpa ego ọkụ ijikọta.** Tinye Zaino, adapter lightwalletd nke Zinder, ma ọ bụ lightwalletd n'akụkụ ya.
* **Ikpughe RPC iji dozie nsogbu njikọ.** Debe RPC na `127.0.0.1` ma gbaa indexers n'otu host ahụ ebe edobere `node`. `openFirewall` anaghị emeghe port RPC n'ebumnobi.
* **Ịgbanye watchdog na-enweghị Adreesị ahụike.** Modulu ahụ na-akwụsị na njehie ruo mgbe edobere `settings.health.listen_addr`.
* **Iwere ụdị etinyere kpọmkwem dịka nkwado.** Zinder bụ alpha, Zallet bụ beta, Ztreamer bụ snapshot a tọhapụbeghị. Pinning na-eme ka ha mụta otu oge ọ bụla, ọ naghị eme ka ha kwụsie ike.

## Peeji metụtara

* [Full Nodes](/zcash-tech/full-nodes) - ihe full node na-eme, na implementations ndị dị
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - otu ụdị systemd sandbox ahụ, nke ejiri aka hazie na Ubuntu
* [Zakura Node](/zcash-tech/zakura-node) - implementation node nke abụọ, nke sitere na fork Zebra
* [Zaino](/zcash-tech/zaino) na [Zinder](/zcash-tech/zinder) - indexers zcash.nix nwere ike ịgba n'akụkụ node
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - sava ndị e-akpa ego ọkụ na-ajụ
* [Nduzi Mbugharị: zcashd gaa zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - isi na zcashd lara ezumike nka pụọ

## Ebee ka m nwere ike ịmụtakwu?

* [zcash.nix na GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING na SECURITY
* [Nhọrọ NixOS niile](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Akwụkwọ ntuziaka NixOS: flakes na modulu](https://nixos.org/manual/nixos/stable/)
