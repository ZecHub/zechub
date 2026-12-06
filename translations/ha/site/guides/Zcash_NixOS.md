<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Gudanar da Ayyukan Zcash a kan NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) tarin fakitin Nix da na’urorin NixOS ne don tarin node na Zcash, wanda [Cypherpunk](https://cypherpunk.com/) suka wallafa ƙarƙashin lasisin MIT. Ana gina kowane fakiti daga alamar sigar upstream ko commit da aka kulle, kuma kowane sabis yana aiki a cikin keɓaɓɓen rukunin systemd. A kan NixOS, saita full node tare da indexer kusa da shi yana buƙatar layukan daidaitawa kaɗan, maimakon gina shi da hannu, ƙirƙirar asusun mai amfani da rubuta fayil ɗin sabis da hannu.

## A taƙaice

* Flake guda yana ba ku `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer da zpay, waɗanda aka gina daga lambar tushe da aka kulle don `x86_64-linux`, `aarch64-linux` da `aarch64-darwin`.
* A kan NixOS, `services.zcash.<service>.<name>` yana ayyana misali guda: yana da nasa rukunin systemd `<service>-<name>`, nasa kundin yanayi `/var/lib/<service>-<name>` da nasa mai amfani. Ana iya gudanar da node na Mainnet da na Testnet a lokaci guda.
* Rukunonin suna da irin keɓewar systemd da ke cikin jagorar [Hardening Zebra Full Node](/guides/hardened-zebrad), kuma an rubuta ta sau ɗaya ga kowane sabis. RPC yana kasancewa a localhost tare da tantancewa ta cookie, kuma `openFirewall` yana buɗe tashar sadarwar tsara-da-tsara kawai.
* Ana iya haɗa indexer da node a kan na’ura ɗaya: yana farawa bayan RPC na node ya amsa, kuma yana karanta cookie na node ta systemd, don haka kowannensu yana amfani da nasa mai amfani.
* Ma’ajiyar binary ta zaɓi tana rage awannin gini. Amfani da ita yana nufin amincewa da CI na aikin. Idan ba a yi amfani da ita ba, ana gina komai daga lambar tushe.

## Fakitin da ke cikinsa

Sigogin da aka kulle a kan `main` tun daga 18 ga Nuwamba 2026. Aikin yana sabunta su yayin da sabbin sigogin upstream ke fitowa (a ranar 17 ga Nuwamba kaɗai: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), don haka ku duba [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) don ganin waɗanda aka kulle a yanzu.

| Fakiti | Abin da yake | An kulle sigarsa | Binaries |
| --- | --- | --- | --- |
| `zakura` | full node na [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | node na Zcash Foundation[Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | indexer da sabar wallet Mai sauki na Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | alpha indexer na Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Sabar wallet Mai sauki mai ɗauke da node na Zakura | hoton sigar gwaji mara tabbas (17 ga Nuwamba 2026) | `ztreamerd` |
| `lightwalletd` | Sabar light-client ta Go ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Sabar light-client ta Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | Wallet na RPC da ke maye gurbin wallet na zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Mai sauƙaƙa biyan kuɗi na x402 da MPP | hoton sigar gwaji mara tabbas (21 ga Yuli 2026) | `zpay-runtime`, `zspend-runtime` |

Babu fakitin zcashd: an yi ritaya da zcashd (duba [Full Nodes](/zcash-tech/full-nodes)).

## Gwada binary ba tare da girkawa ba

Idan an girka Nix (kuma an kunna flakes), kowane fakiti yana aiki kai tsaye daga ma’ajiyar lambar:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Gudanar da node a kan NixOS

Ƙara flake ɗin a matsayin input kuma ku shigo da na’urarsa a cikin flake na tsarin ku:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Node na Mainnet na Zebra, tare da RPC ɗinsa a localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Wannan yana ƙirƙirar rukunin `zebra-mainnet`, tare da yanayinsa a cikin `/var/lib/zebra-mainnet`. Ana rubuta `settings` a matsayin fayil ɗin TOML na node ɗin, don haka duk zaɓuɓɓukan da ke cikin littafin [Zebra](https://zebra.zfnd.org) suna aiki a cikinsa. Zakura yana aiki haka nan a ƙarƙashin `services.zcash.zakura.<name>`. Don ƙara node na Testnet kusa da shi, ku ƙara misali na biyu da `settings.network.network = "Testnet"` da wata tashar RPC dabam.

`sudo systemctl status zebra-mainnet` da `journalctl -u zebra-mainnet -f` suna nuna abin da yake yi.

## Ƙara indexer don wallet Mai sauki

Node shi kaɗai ba ya yi wa wallet Mai sauki hidima (duba [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Zaino na iya bin node ɗin da ke sama:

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

Idan an saita `node`, rukunin Zaino yana farawa da zarar RPC na node ya amsa, yana sake farawa idan node ya sake farawa, kuma yana tantance kansa ta amfani da cookie na RPC na node, wanda systemd ke miƙa masa a matsayin shaida. lightwalletd da lightwalletd-rs suna da nasu na’urori (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Ba za a iya gina su ba sai da takardar shaidar TLS da maballinta (`tls.certFile`, `tls.keyFile`). Akwai zaɓin `insecureNoTLS`, amma takardunsa na gargaɗin cewa wallet suna aika tsarin tambayoyin viewing key ɗinsu ta wannan haɗin, don haka ku yi amfani da shi ne kawai a bayan wakilin baya mai ƙare TLS a kan na’ura ɗaya, ko a gwaji.

Cikakken jerin zaɓuɓɓukan yana cikin [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Zaɓuɓɓukan da ya dace a sani

* **`services.zcash.binaryCache.enable`** yana ƙara `cypherpunktech.cachix.org` a matsayin madadin fakiti. Idan ba a kunna shi ba, gina Zebra kaɗai na iya ɗaukar rabin sa’a ko fiye. Na’urar tana ƙara shi ta hanyar `nix.settings` domin Nix yana watsi da `nixConfig` na flake ɗin idan bai amince da mai amfani ba. An kashe wannan zaɓi ta tsohuwa, don haka shigo da na’urar ba ya ƙara tushen amincewa da kansa.
* **`zakura.<name>.snapshot.enable`** yana dawo da hoton ajiyar yanayin chain da aka wallafa, maimakon daidaitawa tun daga farkon tarihi. Node da aka dawo da shi ta wannan hanya yana amincewa da mai wallafa hoton ajiyar game da tarihin da ke cikinsa; node da ya daidaita daga hanyar sadarwa yana tantance shi. Ana sauke fayil ɗin kusa da kundin yanayi kafin a cire masa kunshin, don haka faifan ajiya yana buƙatar sarari ga duka biyun sau ɗaya.
* **`zakura.<name>.watchdog.enable`** yana sake farawa da node da yake aiki amma ya daina bin chain. Yana bincika ƙarshen health na `/ready`, don haka dole ne a saita `settings.health.listen_addr`, kuma yana aiki ne kawai bayan node ɗin ya taɓa kasancewa cikin shiri, don haka node da ke daidaitawa tun daga farkon tarihi ba ya shiga sake farawa marar iyaka. `watchdog.stallAfter` (da aka saita zuwa daƙiƙa 1800 ta tsohuwa) yana ƙayyade tsawon lokacin da `/ready` zai kasa kafin a ɗauki mataki.
* Dole ne a saita **`services.zcash.zallet.acceptBetaRisk`** zuwa `true` kafin a iya gina na’urar Zallet. Zallet manhaja ce ta beta mai riƙe da maballan kashe kuɗi, kuma upstream yana ba da shawarar kada a yi amfani da ita wajen riƙe kuɗi masu yawa.
* **`user`**: Ta tsohuwa kowane misali yana aiki a matsayin `DynamicUser` na systemd. Ku saita tsayayyen mai amfani ne kawai idan wani sabis yana buƙatar karanta fayilolin misalin.
* Idan kun kashe tantancewa ta cookie yayin da RPC ke sauraro a adireshin da ba na loopback ba, ginin zai yi gargaɗin cewa RPC ba shi da tantancewa kuma ana iya samunsa daga hanyar sadarwa.

## Abin da ƙarfafa tsaro ya ƙunsa

Kowane sabis yana amfani da toshe guda na ƙarfafa tsaro ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), tare da sharhin da ke bayyana kowace layi. A taƙaice: sabis ɗin na iya rubutawa ne kawai a cikin nasa kundin yanayi; ba a iya ganin `/home` da `/root`; yana farawa ba tare da izini na musamman ba kuma ba zai iya samun ko ɗaya ba; ba zai iya samun dama ga saitunan kernel, na’urori da rajistan ayyuka ba; kuma yana iya buɗe soket na IPv4 da IPv6 kawai. Ana kuma kunna kowace na’ura a cikin gwajin VM na CI.

## Abin da kuke amincewa da shi

[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) na aikin ya yi bayani kai tsaye game da wannan, kuma ya dace a karanta shi kafin ku gudanar da node daga wannan aikin:

* **An kulle sigogi, ba a tantance su ba.** Kowane fakiti yana kulle alama ko commit da hash na bishiyar lambar tushe, da kuma hash na dependencies ɗin da aka haɗa, don haka idan alama ta koma wani wuri ko tarball ya canza, ginin zai gaza maimakon gina wani abu dabam. Marufin fakitin ba ya duba lambar upstream.
* **Ana tantance alamun upstream da aka sa hannu idan akwai.** A halin yanzu, waɗannan su ne Zinder da lightwalletd-rs; sauran upstream suna sa wa binaries hannu ko kuma ba sa yin komai, don haka kulle sigogi yana tabbatar da cewa lambar tushe ba ta canza ba bayan an kulle ta, amma ba ya tabbatar da cewa ta fito daga mai kula da aikin.
* **Ana jera dependencies da aka sani suna da rauni, ba a yi musu faci ba.** Gudanar da `cargo-audit` da `govulncheck` na kullum yana bayar da rahoton matsalolin tsaro a cikin lockfile na kowane upstream. Ana jera waɗanda aka amince da su, tare da dalilai da ranakun bita, a cikin [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Ba a gudanar da rukunonin gwajin upstream ba** (suna buƙatar peers masu aiki da yanayin chain). Ana gudanar da kowane binary sau ɗaya, kuma ana kunna kowace na’ura a cikin VM.
* **Ma’ajiyar binary tana rarraba abin da CI ya gina.** CI kawai a kan tura canje-canje zuwa `main` ne zai iya rubutawa a cikinta; buƙatun haɗa canje-canje da forks ba za su iya ba. Ba lallai ne binary da aka ɗauko daga ma’ajiyar ya wuce gwajin fara aiki ba. Don duba shi ba tare da amincewa da ma’ajiyar ba, ku sake gina shi a kan na’urarku (`nix build --rebuild`) sannan ku kwatanta.
* **Inda za a kai rahoto.** Matsalar marufin fakiti a kai ta ga sanarwar tsaro a ma’ajiyar zcash.nix. Raunin tsaro a cikin Zebra, Zallet, Zaino ko wani aikin da aka haɗa a fakiti a kai shi ga upstream, ba ga zcash.nix ba.

## Kurakurai da ake yawan yi

* **Zaton cewa `nixConfig` yana kunna ma’ajiyar fakiti.** Ga mai amfani da Nix wanda ba a amince da shi ba, ana watsi da `--accept-flake-config` a ɓoye, kuma alamar farko ita ce gini mai tsawo sosai. Ku yi amfani da `services.zcash.binaryCache.enable` (ko `nix.settings` naku).
* **Gudanar da node kaɗai da tsammanin wallet Mai sauki za su iya haɗawa.** Ku ƙara Zaino, adaftar lightwalletd ta Zinder, ko kuma lightwalletd kusa da shi.
* **Buɗe RPC don gyara matsalar haɗi.** Ku bar RPC a `127.0.0.1` kuma ku gudanar da indexer a kan na’ura ɗaya tare da saita `node`. Da gangan ne `openFirewall` ba ya taɓa buɗe tashar RPC.
* **Kunna watchdog ba tare da adireshin health ba.** Na’urar za ta tsaya da kuskure har sai an saita `settings.health.listen_addr`.
* **Ɗaukar sigar da aka kulle a matsayin shawara.** Zinder sigar alpha ce, Zallet sigar beta ce, kuma Ztreamer hoton sigar gwaji ne da ba a fitar ba. Kulle sigogi yana tabbatar da cewa ana iya sake gina su da sakamako iri ɗaya, ba ya tabbatar da cewa sun daidaita.

## Shafuka masu alaƙa

* [Full Nodes](/zcash-tech/full-nodes) - abin da full node ke yi, da ire-iren aiwatarwarsa
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - irin wannan keɓewar systemd, da aka saita da hannu a kan Ubuntu
* [Zakura Node](/zcash-tech/zakura-node) - aiwatarwa ta biyu ta node, wadda aka samar daga Zebra
* [Zaino](/zcash-tech/zaino) da [Zinder](/zcash-tech/zinder) - indexer ɗin da zcash.nix zai iya gudanarwa kusa da node
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - sabar da wallet Mai sauki ke yi wa tambayoyi
* [Jagorar Ƙaura: zcashd zuwa zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - ƙaura daga zcashd da aka yi wa ritaya

## A ina zan ƙara koyo?

* [zcash.nix a kan GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING da SECURITY
* [Duk zaɓuɓɓukan NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Littafin NixOS: flakes da modules](https://nixos.org/manual/nixos/stable/)
