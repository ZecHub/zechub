<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOS Üzerinde Zcash Hizmetlerini Çalıştırma (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix), MIT lisansı kapsamında [Cypherpunk](https://cypherpunk.com/) tarafından yayımlanan Zcash düğüm yığını için bir Nix paketi ve NixOS modülü kümesidir. Her paket sabitlenmiş bir upstream etiketi veya commit'inden derlenir ve her hizmet korumalı alanlı bir systemd birimi olarak çalışır. NixOS'ta, yanında bir indeksleyici bulunan bir tam düğüm, manuel derleme, kullanıcı hesabı ve elle yazılmış hizmet dosyası yerine birkaç satır yapılandırmayla kurulabilir.

## Kısaca

* Tek bir flake; `x86_64-linux`, `aarch64-linux` ve `aarch64-darwin` için sabitlenmiş kaynaktan derlenmiş `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer ve zpay sunar.
* NixOS'ta `services.zcash.<service>.<name>` tek bir örnek tanımlar: kendi systemd birimi `<service>-<name>`, kendi durum dizini `/var/lib/<service>-<name>` ve kendi kullanıcısı. Bir Mainnet ve bir Testnet düğümü yan yana çalışabilir.
* Birimler, her hizmet için bir kez yazılmış, [Güçlendirilmiş Zebra Tam Düğüm](/guides/hardened-zebrad) rehberindekiyle aynı türde systemd korumalı alanını taşır. RPC, cookie kimlik doğrulamasıyla localhost üzerinde kalır ve `openFirewall` yalnızca eşler arası bağlantı noktasını açar.
* Bir indeksleyici, aynı ana bilgisayardaki bir düğümü takip edebilir: düğümün RPC'si yanıt verdikten sonra başlar ve düğümün cookie'sini systemd aracılığıyla okur; böylece ikisi ayrı kullanıcıları korur.
* İsteğe bağlı bir ikili önbellek, saatler süren derleme işlemlerinden tasarruf sağlar. Bunu kullanmak, projenin CI sistemine güvenmek anlamına gelir. Bu olmadan her şey kaynaktan derlenir.

## Paketledikleri

18 Kasım 2026 itibarıyla `main` üzerinde sabitlenmiş sürümler. Proje, upstream sürümleri yayımlandıkça bunları günceller (yalnızca 17 Kasım'da: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4); güncel sabitlemeleri görmek için [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) adresini kontrol edin.

| Paket | Nedir | Sabitlenmiş | İkili dosyalar |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) tam düğümü | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation'ın [Zebra](/zcash-tech/zebra-full-node) düğümü | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs'ın indeksleyicisi ve hafif cüzdan sunucusu ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation'ın alfa indeksleyicisi ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Gömülü bir Zakura düğümü bulunan hafif cüzdan sunucusu | kararsız anlık görüntü (17 Kasım 2026) | `ztreamerd` |
| `lightwalletd` | Go hafif istemci sunucusu ([Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Bir Rust hafif istemci sunucusu | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashd'ın cüzdanının yerini alan RPC cüzdanı | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 ve MPP için ödeme kolaylaştırıcısı | kararsız anlık görüntü (21 Temmuz 2026) | `zpay-runtime`, `zspend-runtime` |

zcashd paketi yoktur: zcashd kullanımdan kaldırılmıştır (bkz. [Tam Düğümler](/zcash-tech/full-nodes)).

## Yüklemeden bir ikili dosyayı deneyin

Nix kuruluysa (flakes etkin), herhangi bir paket doğrudan depodan çalışır:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS'ta bir düğüm çalıştırın

Flake'i bir girdi olarak ekleyin ve modülünü sistem flake'inize içe aktarın:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPC'si localhost üzerinde olan bir Zebra Mainnet düğümü:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Bu işlem, durumu `/var/lib/zebra-mainnet` içinde olan `zebra-mainnet` birimini oluşturur. `settings`, düğümün kendi TOML dosyası olarak yazılır; dolayısıyla [Zebra kitabındaki](https://zebra.zfnd.org) tüm seçenekler burada çalışır. Zakura, `services.zcash.zakura.<name>` altında aynı şekilde çalışır. Yanına bir Testnet düğümü eklemek için `settings.network.network = "Testnet"` ve farklı bir RPC bağlantı noktasıyla ikinci bir örnek ekleyin.

`sudo systemctl status zebra-mainnet` ve `journalctl -u zebra-mainnet -f`, ne yaptığını gösterir.

## Hafif cüzdanlar için bir indeksleyici ekleyin

Tek başına bir düğüm hafif cüzdanlara hizmet vermez (bkz. [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes)). Zaino yukarıdaki düğümü takip edebilir:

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

`node` ayarlandığında, Zaino birimi düğümün RPC'si yanıt verdiğinde başlar, düğüm yeniden başladığında yeniden başlar ve systemd'nin kimlik bilgisi olarak aktardığı düğümün RPC cookie'siyle kimlik doğrular. lightwalletd ve lightwalletd-rs için kendi modülleri vardır (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). TLS sertifikası ve anahtarı olmadan derlenmezler (`tls.certFile`, `tls.keyFile`). `insecureNoTLS` anahtarı mevcuttur; ancak kendi belgeleri, cüzdanların görüntüleme anahtarı (viewing key) sorgu kalıplarını bu bağlantı üzerinden gönderdiği konusunda uyarır. Bu nedenle onu yalnızca aynı ana bilgisayarda TLS sonlandıran bir ters proxy arkasında veya bir testte kullanın.

Seçeneklerin tam listesi [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md) içindedir.

## Bilinmesi gereken seçenekler

* **`services.zcash.binaryCache.enable`**, ikame edici olarak `cypherpunktech.cachix.org` ekler. Bu olmadan yalnızca Zebra derlemek yarım saat veya daha uzun sürebilir. Modül bunu `nix.settings` üzerinden ekler; çünkü flake'in kendi `nixConfig` ayarı, Nix'in güvenmediği kullanıcılar için sessizce yok sayılır. Varsayılan olarak kapalıdır; dolayısıyla modülü içe aktarmak tek başına bir güven kökü eklemez.
* **`zakura.<name>.snapshot.enable`**, genesis'ten eşitlemek yerine yayımlanmış bir Zincir durumu anlık görüntüsünü geri yükler. Bu şekilde geri yüklenen bir düğüm, içerdiği geçmiş için anlık görüntünün yayımcısına güvenir; ağdan eşitlenen bir düğüm ise bunu doğrular. İndirme, açılmadan önce durumun yanında bulunur; bu nedenle disk üzerinde ikisi için de bir defalık alan gerekir.
* **`zakura.<name>.watchdog.enable`**, çalışan ancak Zincir'i takip etmeyi bırakmış bir düğümü yeniden başlatır. `/ready` sağlık uç noktasını yoklar; bu nedenle `settings.health.listen_addr` ayarlanmalıdır. Ayrıca yalnızca düğüm bir kez hazır olduktan sonra işlem yapar; böylece genesis'ten eşitlenen bir düğüm döngü içinde yeniden başlatılmaz. `watchdog.stallAfter` (varsayılan 1800 saniye), önce `/ready`'ün ne kadar süre başarısız olması gerektiğini belirler.
* **`services.zcash.zallet.acceptBetaRisk`**, Zallet modülü derlenmeden önce `true` olarak ayarlanmalıdır. Zallet, harcama anahtarlarını (spending key) tutan beta yazılımdır ve upstream, önemli miktardaki fonlar için kullanılmamasını önerir.
* **`user`**: Varsayılan olarak her örnek bir systemd `DynamicUser` olarak çalışır. Sabit bir kullanıcıyı yalnızca başka bir hizmetin örneğin dosyalarını okuması gerektiğinde ayarlayın.
* RPC, loopback olmayan bir adreste dinlerken cookie kimlik doğrulamasını kapatırsanız, derleme RPC'nin kimlik doğrulamasız olduğu ve ağdan erişilebilir olduğu konusunda uyarır.

## Güçlendirme neleri kapsar

Her hizmet, her satırı açıklayan bir yorumla birlikte tek bir güçlendirme bloğunu paylaşır ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)). Kısaca: hizmet yalnızca kendi durum dizinine yazabilir, `/home` ve `/root` görünmezdir, hiçbir yetenekle başlamaz ve herhangi bir yetenek kazanamaz, çekirdek ayarları, modüller ve günlükler erişim dışıdır ve yalnızca IPv4 ile IPv6 soketlerini açabilir. Her modül ayrıca CI'da bir VM testinde başlatılır.

## Güvendikleriniz

Projenin [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) dosyası bu konuda alışılmadık derecede doğrudandır ve ondan bir düğüm çalıştırmadan önce okunmaya değerdir:

* **Sabitlenmiş, denetlenmiş değil.** Her paket bir etiketi veya commit'i ve kaynak ağacının hash'ini, ayrıca satıcıya alınmış bağımlılıklarının hash'ini sabitler; böylece taşınmış bir etiket veya değiştirilmiş bir tarball, başka bir şey derlemek yerine derlemeyi başarısız kılar. Paketleme, upstream kodunu incelemez.
* **İmzalı upstream etiketleri mevcut olduklarında doğrulanır.** Günümüzde bunlar Zinder ve lightwalletd-rs'dir; diğer upstream'ler ikili dosyaları imzalar veya hiçbir şeyi imzalamaz. Bu nedenle onlar için sabitleme, kaynağın sabitlendikten sonra hiç değişmediğini kanıtlar; bakımcıdan geldiğini değil.
* **Bilinen güvenlik açığı bulunan bağımlılıklar yamalanmak yerine listelenir.** Günlük `cargo-audit` ve `govulncheck` çalıştırmaları, her upstream'in kendi lockfile'ındaki güvenlik uyarılarını raporlar. Kabul edilenler, gerekçeleri ve inceleme tarihleriyle birlikte [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt) içindedir.
* **Upstream test paketleri çalıştırılmaz** (canlı eşlere ve Zincir durumuna ihtiyaç duyarlar). Her ikili dosya bir kez çalıştırılır ve her modül bir VM'de başlatılır.
* **İkili önbellek, CI'ın derlediği içerikleri sunar.** Yalnızca `main`'e yapılan push işlemlerindeki CI ona yazabilir; pull request'ler ve fork'lar yazamaz. Önbelleğe alınmış bir ikili dosya, smoke testini mutlaka geçmiş olmayabilir. Önbelleğe güvenmeden birini doğrulamak için onu yerel olarak yeniden derleyin (`nix build --rebuild`) ve karşılaştırın.
* **Nereye bildirilir.** Bir paketleme sorunu, zcash.nix deposunda bir güvenlik uyarısına bildirilir. Zebra, Zallet, Zaino veya paketlenmiş başka bir projedeki güvenlik açığı zcash.nix'e değil upstream'e bildirilir.

## Yaygın Hatalar

* **`nixConfig`'ün önbelleği etkinleştirmesini beklemek.** Güvenilmeyen bir Nix kullanıcısı için `--accept-flake-config` sessizce yok sayılır ve ilk belirti çok uzun süren bir derlemedir. Bunun yerine `services.zcash.binaryCache.enable` (veya kendi `nix.settings`'ünüzü) kullanın.
* **Yalnızca bir düğüm çalıştırıp hafif cüzdanların bağlanmasını beklemek.** Yanına Zaino, Zinder'ın lightwalletd bağdaştırıcısını veya lightwalletd ekleyin.
* **Bağlantı sorununu gidermek için RPC'yi dışarı açmak.** RPC'yi `127.0.0.1` üzerinde tutun ve `node` ayarlanmış şekilde indeksleyicileri aynı ana bilgisayarda çalıştırın. `openFirewall`, RPC bağlantı noktasını kasıtlı olarak asla açmaz.
* **Sağlık adresi olmadan watchdog'u etkinleştirmek.** `settings.health.listen_addr` ayarlanana kadar modül bir hatayla durur.
* **Sabitlenmiş bir sürümü öneri olarak değerlendirmek.** Zinder alfa, Zallet beta ve Ztreamer yayımlanmamış bir anlık görüntüdür. Sabitleme onları kararlı değil, yeniden üretilebilir yapar.

## İlgili sayfalar

* [Tam Düğümler](/zcash-tech/full-nodes) - tam düğümün ne yaptığı ve hangi uygulamaların bulunduğu
* [Güçlendirilmiş Zebra Tam Düğüm](/guides/hardened-zebrad) - Ubuntu'da elle kurulmuş, aynı türde systemd korumalı alanı
* [Zakura Düğümü](/zcash-tech/zakura-node) - Zebra'dan fork edilmiş ikinci düğüm uygulaması
* [Zaino](/zcash-tech/zaino) ve [Zinder](/zcash-tech/zinder) - zcash.nix'in bir düğümün yanında çalıştırabileceği indeksleyiciler
* [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) - hafif cüzdanların sorguladığı sunucular
* [Geçiş Rehberi: zcashd'dan zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)'a - kullanımdan kaldırılmış zcashd'dan geçiş

## Nereden daha fazla bilgi edinebilirim?

* [GitHub üzerindeki zcash.nix](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING ve SECURITY
* [Tüm NixOS seçenekleri](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS kılavuzu: flakes ve modüller](https://nixos.org/manual/nixos/stable/)
