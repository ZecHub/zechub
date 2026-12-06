<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Kuendesha Huduma za Zcash kwenye NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) ni mkusanyiko wa vifurushi vya Nix na moduli za NixOS kwa rundo la node la Zcash, uliochapishwa na [Cypherpunk](https://cypherpunk.com/) chini ya leseni ya MIT. Kila kifurushi hujengwa kutoka kwa tagi au commit iliyobandikwa ya chanzo cha juu, na kila huduma huendeshwa kama kitengo cha systemd kilichowekwa kwenye sandbox. Kwenye NixOS, full node yenye indexer pembeni yake huhitaji mistari michache ya usanidi badala ya ujengaji wa mkono, akaunti ya mtumiaji na faili ya huduma iliyoandikwa kwa mkono.

## Kwa ufupi

* Flake moja hukupa `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer na zpay, zilizojengwa kutoka chanzo kilichobandikwa kwa `x86_64-linux`, `aarch64-linux` na `aarch64-darwin`.
* Kwenye NixOS, `services.zcash.<service>.<name>` hutangaza instance moja: kitengo chake cha systemd `<service>-<name>`, saraka yake ya hali `/var/lib/<service>-<name>`, na mtumiaji wake mwenyewe. Node ya Mainnet na node ya Testnet zinaweza kufanya kazi sambamba.
* Vitengo hubeba aina ileile ya sandboxing ya systemd kama mwongozo wa [Hardened Zebra Full Node](/guides/hardened-zebrad), iliyoandikwa mara moja kwa kila huduma. RPC hubaki kwenye localhost kwa uthibitishaji wa cookie, na `openFirewall` hufungua tu porti ya peer-to-peer.
* Indexer inaweza kufuatilia node kwenye hosti hiyohiyo: huanza baada ya RPC ya node kujibu na husoma cookie ya node kupitia systemd, hivyo hizo mbili hubaki na watumiaji tofauti.
* Cache ya binary ya hiari huokoa saa nyingi za compilation. Kuitumia kunamaanisha kuiamini CI ya mradi. Bila hiyo, kila kitu hujengwa kutoka chanzo.

## Inachofungasha

Matoleo yaliyobandikwa kwenye `main` kufikia 18 Novemba 2026. Mradi huyasasisha matoleo ya chanzo cha juu yanapotolewa (tarehe 17 Novemba pekee: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), kwa hivyo angalia [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) kwa mabandiko ya sasa.

| Kifurushi | Ni nini | Kilichobandikwa | Binaries |
| --- | --- | --- | --- |
| `zakura` | Full node ya [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Node ya Zcash Foundation ya [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | Indexer ya Zingo Labs na seva ya pochi nyepesi ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Indexer ya alpha ya Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Seva ya pochi nyepesi yenye node ya Zakura iliyopachikwa | Snapshot isiyo thabiti (17 Novemba 2026) | `ztreamerd` |
| `lightwalletd` | Seva ya Go light-client ([Nodi za Lightwallet](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Seva ya light-client ya Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | Pochi ya RPC inayochukua nafasi ya pochi ya zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Kimsimamizi cha malipo kwa x402 na MPP | Snapshot isiyo thabiti (21 Julai 2026) | `zpay-runtime`, `zspend-runtime` |

Hakuna kifurushi cha zcashd: zcashd imestaafishwa (tazama [Full Nodes](/zcash-tech/full-nodes)).

## Jaribu binary bila kusakinisha

Nix ikiwa imesakinishwa (flakes zimewezeshwa), kifurushi chochote huendeshwa moja kwa moja kutoka kwenye hazina:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Endesha node kwenye NixOS

Ongeza flake kama ingizo na uagize moduli yake kwenye flake ya mfumo wako:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Node ya Mainnet ya Zebra, yenye RPC yake kwenye localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Hii huunda kitengo cha `zebra-mainnet` chenye hali yake katika `/var/lib/zebra-mainnet`. `settings` huandikwa kama faili ya TOML ya node yenyewe, kwa hivyo kila chaguo kutoka kwenye kitabu cha [Zebra](https://zebra.zfnd.org) hufanya kazi hapo. Zakura hufanya kazi vivyo hivyo chini ya `services.zcash.zakura.<name>`. Kwa node ya Testnet kando yake, ongeza instance ya pili kwa `settings.network.network = "Testnet"` na porti tofauti ya RPC.

`sudo systemctl status zebra-mainnet` na `journalctl -u zebra-mainnet -f` huonyesha inachofanya.

## Ongeza indexer kwa pochi nyepesi

Node pekee haihudumii pochi nyepesi (tazama [Nodi za Lightwallet](/zcash-tech/lightwallet-nodes)). Zaino inaweza kufuatilia node iliyo hapo juu:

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

Kwa `node` iliyowekwa, kitengo cha Zaino huanza mara RPC ya node inapojibu, huanza upya node inapoanza upya, na huthibitisha kwa cookie ya RPC ya node, ambayo systemd huikabidhi kama credential. lightwalletd na lightwalletd-rs zina moduli zao (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Hazitajengwa bila cheti na ufunguo wa TLS (`tls.certFile`, `tls.keyFile`). Swichi ya `insecureNoTLS` ipo, lakini nyaraka zake zinaonya kuwa pochi hutuma mifumo yao ya hoja ya ufunguo wa kutazama [viewing key] kupitia muunganisho huo, kwa hivyo itumie tu nyuma ya reverse proxy inayomaliza TLS kwenye hosti hiyohiyo, au katika jaribio.

Orodha kamili ya chaguo ipo katika [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Chaguo muhimu kujua

* **`services.zcash.binaryCache.enable`** huongeza `cypherpunktech.cachix.org` kama substituter. Bila hiyo, Zebra pekee inaweza kuchukua nusu saa au zaidi kucompile. Moduli huiongeza kupitia `nix.settings` kwa sababu `nixConfig` ya flake yenyewe hupuuzwa kimyakimya kwa watumiaji ambao Nix haiwaamini. Imezimwa kwa chaguomsingi, kwa hivyo kuagiza moduli hakuongezi trust root kivyake.
* **`zakura.<name>.snapshot.enable`** hurejesha snapshot iliyochapishwa ya hali ya mnyororo [chain] badala ya kusawazisha kutoka genesis. Node iliyorejeshwa kwa njia hii humwamini mchapishaji wa snapshot kwa historia iliyomo; node inayosawazisha kutoka mtandaoni huihakiki. Upakuaji hukaa kando ya hali kabla ya kufunguliwa, kwa hivyo diski inahitaji nafasi kwa zote mbili mara moja.
* **`zakura.<name>.watchdog.enable`** huanzisha upya node inayofanya kazi lakini ambayo imeacha kufuatilia mnyororo. Hupiga kura endpoint ya afya ya `/ready`, kwa hivyo `settings.health.listen_addr` lazima iwekwe, na huchukua hatua tu baada ya node kuwa tayari mara moja, hivyo node inayosawazisha kutoka genesis haianzishwi upya kwenye mzunguko. `watchdog.stallAfter` (chaguomsingi sekunde 1800) huweka muda ambao `/ready` lazima ishindwe kwanza.
* **`services.zcash.zallet.acceptBetaRisk`** lazima iwekwe kuwa `true` kabla moduli ya Zallet haijajengwa kabisa. Zallet ni programu ya beta inayoshikilia funguo za kutumia pesa [spending keys], na chanzo cha juu kinashauri dhidi ya kuitumia kwa fedha kubwa.
* **`user`**: kwa chaguomsingi kila instance huendeshwa kama `DynamicUser` ya systemd. Weka mtumiaji thabiti tu wakati huduma nyingine lazima isome faili za instance.
* Ukizima uthibitishaji wa cookie huku RPC ikisikiliza kwenye anwani isiyo ya loopback, ujengaji huonya kuwa RPC haina uthibitishaji na inaweza kufikiwa kutoka mtandaoni.

## Uimarishaji unashughulikia nini

Kila huduma hushiriki kizuizi kimoja cha uimarishaji ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), chenye maoni yanayoeleza kila mstari. Kwa ufupi: huduma inaweza kuandika tu kwenye saraka yake ya hali, `/home` na `/root` hazionekani, huanza bila capabilities na haiwezi kupata zozote, tunables za kernel, modules na logs haziruhusiwi, na inaweza kufungua tu soketi za IPv4 na IPv6. Kila moduli pia huanzishwa katika jaribio la VM kwenye CI.

## Unachokiamini

[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) ya mradi iko wazi isivyo kawaida kuhusu hili, na inafaa kusomwa kabla ya kuendesha node kutoka humo:

* **Yamebandikwa, hayajakaguliwa.** Kila kifurushi hubandika tagi au commit na hash ya mti wake wa chanzo, pamoja na hash ya dependencies zake zilizounganishwa, hivyo tagi iliyohamishwa au tarball iliyobadilishwa husababisha ujengaji kushindwa badala ya kujenga kitu kingine. Ufungashaji haukagui msimbo wa chanzo cha juu.
* **Tagi zilizosainiwa za chanzo cha juu hukaguliwa pale zinapokuwepo.** Leo hayo ni Zinder na lightwalletd-rs; vyanzo vingine vya juu husaini binaries au havisaini chochote, kwa hivyo kwao kubandika huthibitisha kuwa chanzo hakikubadilika baada ya kubandikwa, si kwamba kilitoka kwa maintainer.
* **Dependencies zinazojulikana kuwa hatarishi huorodheshwa, hazipachwi marekebisho.** Uendeshaji wa kila siku wa `cargo-audit` na `govulncheck` huripoti advisories katika lockfile ya kila chanzo cha juu. Zilizokubaliwa, zenye sababu na tarehe za ukaguzi, ziko katika [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Suiti za majaribio za chanzo cha juu haziendeshwi** (zinahitaji peers hai na hali ya mnyororo). Kila binary huendeshwa mara moja na kila moduli huanzishwa kwenye VM.
* **Cache ya binary huhudumia kile CI ilichojenga.** CI pekee kwenye pushes kwenda `main` inaweza kuiandikia; pull requests na forks haziwezi. Binary iliyohifadhiwa kwenye cache huenda haijapita smoke test yake. Ili kuikagua bila kuamini cache, ijenge upya ndani ya mfumo wako (`nix build --rebuild`) na ulinganishe.
* **Mahali pa kuripoti.** Tatizo la ufungashaji liende kwenye security advisory katika hazina ya zcash.nix. Udhaifu katika Zebra, Zallet, Zaino au mradi mwingine uliofungashwa uende kwenye chanzo cha juu, si zcash.nix.

## Makosa ya Kawaida

* **Kutarajia `nixConfig` kuwezesha cache.** Kwa mtumiaji wa Nix asiyeaminika, `--accept-flake-config` hupuuzwa kimyakimya, na ishara ya kwanza ni compilation ndefu sana. Tumia `services.zcash.binaryCache.enable` (au `nix.settings` yako mwenyewe) badala yake.
* **Kuendesha node pekee na kutarajia pochi nyepesi ziunganishwe.** Ongeza Zaino, adapta ya lightwalletd ya Zinder, au lightwalletd kando yake.
* **Kufichua RPC ili kurekebisha tatizo la muunganisho.** Weka RPC kwenye `127.0.0.1` na endesha indexers kwenye hosti hiyohiyo huku `node` ikiwa imewekwa. `openFirewall` haifungui kamwe porti ya RPC kimakusudi.
* **Kuwasha watchdog bila anwani ya afya.** Moduli husimama kwa kosa hadi `settings.health.listen_addr` iwekwe.
* **Kuchukulia toleo lililobandikwa kuwa pendekezo.** Zinder ni alpha, Zallet ni beta na Ztreamer ni snapshot ambayo haijatolewa. Kubandika huzifanya ziweze kuzalishwa tena, si thabiti.

## Kurasa zinazohusiana

* [Full Nodes](/zcash-tech/full-nodes) - kile full node hufanya, na utekelezaji unaopatikana
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - aina ileile ya sandbox ya systemd, iliyosanidiwa kwa mkono kwenye Ubuntu
* [Zakura Node](/zcash-tech/zakura-node) - utekelezaji wa pili wa node, uliogawanywa kutoka Zebra
* [Zaino](/zcash-tech/zaino) na [Zinder](/zcash-tech/zinder) - indexers ambazo zcash.nix inaweza kuendesha kando ya node
* [Nodi za Lightwallet](/zcash-tech/lightwallet-nodes) - seva ambazo pochi nyepesi huuliza
* [Mwongozo wa Uhamishaji: zcashd hadi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - kuondoka kwenye zcashd iliyostaafishwa

## Ninaweza kujifunza zaidi wapi?

* [zcash.nix kwenye GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING na SECURITY
* [Chaguo zote za NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Mwongozo wa NixOS: flakes na moduli](https://nixos.org/manual/nixos/stable/)
