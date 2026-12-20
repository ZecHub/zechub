<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zallet

Zallet, Rust ile yazılmış tam düğüm Zcash cüzdanıdır. Eskiden `zcashd` içine gömülü olan cüzdanın yerini alır. `zcashd`, 18 Temmuz 2026'da 3417100 blok yüksekliğinde Destek Sonu nedeniyle durduktan sonra konsensüs ve cüzdan görevleri ayrıldı: Zinciri **Zebra** veya **Zakura** doğrular; **Zallet** ise anahtarları tutar, note'ları tarar ve cüzdan JSON-RPC'sini sunar.

Zallet şu anda **beta** aşamasındadır. Tam olarak incelenmemiştir. Geriye dönük uyumsuz değişiklikler, cüzdanı silip yeniden oluşturmanızı gerektirebilir. [The Zallet Book](https://zcash.github.io/zallet/) içindeki güvenlik uyarılarını okumadan, yüksek miktarda ZEC için üretim ortamında saklama çözümü olarak değerlendirmeyin.

---

## Kısaca

- Zallet bir **tam düğüm RPC cüzdanıdır**; mobil hafif cüzdan veya konsensüs düğümü değildir.
- `zcashd`'nin cüzdan bölümünün yerini alır. Düğüm bölümü ise [Zebra](/zcash-tech/zebra-full-node) veya [Zakura](/zcash-tech/zakura-node)'tir.
- **Rust** ile yazılmıştır, MIT / Apache-2.0 çift lisansına sahiptir ve [zcash/zallet](https://github.com/zcash/zallet) adresinde geliştirilir.
- Yayımlanan son sürüm: **v0.1.0-beta.4** (2 Kasım 2026). [NU7](NU7.md) sürümünü temel alır ve **7.0.0 veya üstü** `zebrad` gerektirir.
- Zincir verilerini tek bir arka uç olan zebra üzerinden okur: Aynı makinedeki bir `zebrad`'ün durum dizinine karşı `ReadStateService` ve ayrıca Zebra'in JSON-RPC'si. Zaino arka ucu v0.1.0-beta.4 sürümünde kaldırılmıştır.
- **zcashd uyumlu JSON-RPC** alt kümesi sunar. Bazı yöntemler değişmiştir; bazıları bilerek eklenmemiştir.
- Anahtar materyali her zaman **age** ile şifrelenir. İşlem geçmişi, adresler ve görüntüleme anahtarları `wallet.db` içinde şifresiz tutulur.
- Tek bir imzalı arşivde iki ikili dosya sunulur: `zallet` (başlatıcı) ve `zallet-zebra`. Cüzdanı eşitlemek için yalnızca **Linux** kullanılabilir: Şu an için macOS veya Windows üzerinde zincir arka ucu çalışmaz.
- `zallet backup` (beta.4'te eklendi), çalışan veya durmuş bir cüzdanın tutarlı anlık görüntüsünü alır.
- Resmî belgeler: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Zallet neden var?

`zcashd`, Bitcoin Core'dan türetilmiş bir konsensüs düğümünü ve cüzdanı tek bir süreçte bir araya getiriyordu. Bu tasarım artık yok.

| Rol | Eski yığın | Mevcut yığın |
|------|-----------|---------------|
| Konsensüs / P2P | `zcashd` | Zebra (`zebrad`) veya Zakura |
| Cüzdan / anahtarlar / bakiyeler | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Hafif istemci indeksleyicisi | `lightwalletd` | Zaino veya `lightwalletd` |

Cüzdanı düğümden ayırmanın sonuçları:

- Anahtarları taşımadan düğüm yazılımını değiştirebilirsiniz (Zebra yerine Zakura).
- Cüzdan tarama ve harcama yetkisi, ayrı olarak kilitlenebilen bir süreçte bulunur.
- RPC anlambilimi ZIP 32 hesaplarına, Birleşik Adreslere ve PCZT'lere doğru gelişebilir; `zcashd` tuhaflıklarında sabit kalmak zorunda değildir.

Zallet, daha önce `zcashd`'i sıcak cüzdan, borsa arka ucu, faucet veya madencilik ödeme cüzdanı olarak çalıştıran operatörlere yönelik cüzdandır.

---

## Durum

Zallet **beta** aşamasındadır. Zallet v0.1.0-beta.2 (28 Temmuz 2026), [Zcash Community Forum cüzdan izleyicisinde Ironwood özellikli olarak listelenmiştir](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ne bu izleyicide ne de Zallet Book'ta NU7'ten bahsedilir.

Uygulamada bunun anlamı:

- Herhangi bir beta sürümünde geriye dönük uyumsuz değişiklikler yapılabilir. Veri dizinini silip baştan başlamanız gerekebilir.
- Her `zcashd` cüzdan RPC'si taşınmış değildir.
- Taşınan bazı yöntemlerin anlambilimi `zcashd`'ten farklıdır. Entegrasyonların [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html) sayfasını okuması gerekir.
- Crate'ler geliştirme aşamasındadır ve tam olarak incelenmemiştir.
- Zallet bir **Rust kitaplığı değildir**. Kitaplık olarak kullanırsanız hiçbir garanti verilmez.

Geri bildirim için [GitHub issues](https://github.com/zcash/zallet/issues/new) adresini veya [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) üzerindeki `#wallet-dev` kanalını kullanın.

Amaçlanan RPC yüzeyi oluşturulduğunda sonraki aşamada kararlı sürüme geçilmesi planlanmaktadır. Bu aşamada çağıranların, belgelenmiş anlamsal farklılıklar da dahil olmak üzere, Zallet’in yöntemlerine geçmesi beklenecektir.

---

## Mimari

Zallet, her zincir arka ucunun kendi bağımlılık grafiğini izleyebilmesi için Cargo çalışma alanlarına ayrılmıştır. v0.1.0-beta.4 sürümünden itibaren yalnızca zebra arka ucu sunulmaktadır.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Her iki ikili dosya da aynı `wallet.db`'i açar. v0.1.0-beta.3 sürümüne kadar ayrıca bir `zallet-zaino` arka ucu da vardı. `zallet.toml` dosyanızda `backend = "zaino"` yazıyorsa bunu `backend = "zebra"` olarak değiştirin. Cüzdan veritabanının taşınması gerekmez; veri dizinindeki eski `zaino` klasörünü silebilirsiniz.

zebra arka ucu, `zebrad`'in durum veritabanını doğrudan okur. Bu nedenle `indexer` özelliğiyle derlenmiş bir `zebrad` ve onun durum dizini **aynı makinede** olmalıdır. Bir kapsayıcıdaki Zallet'ın ağ üzerinden başka bir kapsayıcıdaki `zebrad` ile iletişim kurması desteklenen bir kurulum değildir; yalnızca ağ üzerinden çalışan arka uç çıkana kadar bu mümkün olmayacaktır ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Tipik dağıtım:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet bir **tam düğüm cüzdanıdır**: Yerel bir doğrulayıcı düğüm bekler. Hafif istemci değildir. Hafif cüzdanlar ve kompakt blok sunucuları için [Zaino](/zcash-tech/zaino) ve [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) sayfalarına bakın.

Zcash Foundation’in [Z3](https://github.com/ZcashFoundation/z3) compose yığını, Zebra + Zallet'i birlikte çalıştırır; harici hafif istemciler için isteğe bağlı bağımsız Zaino da sunar. Sabitlenmiş imajları NU7 ve Zallet beta.4 sürümünden öncedir; kullanmadan önce [Z3 Stack](Z3_Stack.md) sayfasına bakın.

---

## Hesaplar, adresler ve anahtarlar

Zallet, `zcashd`’ün tek örtük hesabı yerine ZIP 32 hesapları temel alınarak oluşturulmuştur.

- Bir cüzdanda **birden çok BIP 39 anımsatıcı** bulunabilir. Her anımsatıcı, **tohum parmak izi**yle tanımlanan bağımsız bir harcama köküdür (`zip32seedfp1…`).
- **Hesaplar**, tohumdan ZIP 32 hesap diziniyle türetilir. Tek bir Zallet örneğinde ayrıca yerel bir **UUID**'ye sahip olurlar. Bir hesabın taşınabilir kimliği `(seedfp, account index)`'dir.
- Adresler, `z_getaddressforaccount` kullanılarak oluşturulan **ZIP 316 Birleşik Adreslerdir**. Bir hesapta çeşitlendirilmiş birçok adres bulunabilir; korumalı alıcılar zincir üstünde birbirleriyle ilişkilendirilemez.
- İçe aktarılan harcama anahtarları (`z_importkey`) ve yalnızca izleme amaçlı adresler (`z_importaddress`), hiçbir anımsatıcının kapsamadığı UUID hesaplarına dönüşür.
- Görüntüleme anahtarları dışa ve içe aktarılabilir (`z_exportviewingkey`, `z_importviewingkey`); Birleşik tam görüntüleme anahtarları ve gelen görüntüleme anahtarları da buna dahildir.

`getnewaddress` uygulanmamıştır. `z_getnewaccount` ve `z_getaddressforaccount` kullanın.

`keystore.require_backup` açıksa (`zcashd`’in `walletrequirebackup` ayarının taşınmış biçimi), Zallet yedeği onaylanmamış bir anımsatıcıdan yeni harcama yetkisi türetmeyi reddeder.

---

## Şifreleme ve yedekler

Anahtar materyali **her zaman** şifrelenir. Şifrelenmemiş kip veya `encryptwallet` RPC'si yoktur — bu `zcashd` yöntemi hiçbir zaman tam olarak desteklenmemiştir.

- Kurulum, varsayılan yolu `{datadir}/encryption-identity.txt` olan bir **age** kimliği oluşturur.
- Anımsatıcılar ve içe aktarılan harcama anahtarları `wallet.db` içinde age şifreli metinleri olarak saklanır.
- Veritabanının geri kalanı **şifrelenmez**. Birisi dosyayı ele geçirirse geçmiş, adresler ve görüntüleme anahtarları okunabilir.
- Kimlik, parola ifadesiyle sarılabilir (`generate-encryption-identity -p`). `walletpassphrase` RPC'siyle kilidi açın; `walletlock` ile kilitleyin.
- Kimlik dosyasını veya parola ifadesini kaybederseniz harcama anahtarları kurtarılamaz. Kimliği, her anımsatıcıyı ve sakladığınız `wallet.db` kopyalarını (ayrıca şifreleyerek) yedekleyin.

Zallet çalışırken `wallet.db`'i elle kopyalamak güvenli bir yedekleme yöntemi değildir: SQLite verileri bozulabilir. v0.1.0-beta.4 sürümünden itibaren [`backup` komutunu](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) kullanın:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Bu komut, çalışan veya durmuş bir cüzdanın işlem tutarlılığı olan, bütünlüğü denetlenmiş bir anlık görüntüsünü yazar. Bir dizin verilirse dosyaya `zallet-wallet-backup-<UTC time>.db` adını verir ve mevcut bir dosyanın üzerine asla yazmaz. Sürekli cüzdan yazma işlemleri (örneğin ilk eşitleme sırasında) kopyalama işlemini tekrar tekrar başlatırsa, on dakika sonra açıkça başarısız olur: Daha sonra yeniden deneyin veya önce cüzdanı durdurun. Yedek, age kimlik dosyasını **içermez**. Bu dosyanın yedeğini bir kez alın ve veritabanı yedeklerinden ayrı saklayın; çünkü her ikisine de sahip olan biri anahtarların şifresini çözebilir.

---

## JSON-RPC

Zallet, `zcashd` cüzdan RPC'lerinin bir alt kümesini Basic kimlik doğrulamayla HTTP üzerinden uygular. Döngüsel arabirime bağlayın. Uzaktan kullanımda şifreli tünel kullanın. `rpc.allow_insecure_remote_bind` mevcuttur ve güvenli değildir.

`zcashd`'den önemli farkları:

- `getwalletinfo` üzerindeki bakiye alanları boştur. `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance` kullanın.
- Ücretler **ZIP 317** standardına uyar. `settxfee` yoktur.
- Harcama oluşturma işlemleri **PCZT**'lere (Kısmen Oluşturulmuş Zcash İşlemleri, ZIP 374) taşınmaktadır. PCZT RPC'leri beta sürüm serisinde eklendi.
- Genel bir **eşitleme kilidi**, cüzdan eşitlenirken veya bir zincir yeniden düzenlenmesinden kurtarılırken bakiye ve harcama RPC'lerini engeller (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Bilerek eklenmeyen yöntemlerden bazıları: `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` ve `encryptwallet`. Yerlerine kullanılacak yöntemler [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) içinde listelenmiştir.

---

## Gereksinimler ve bilinen sorunlar

[Zebra kitap sayfasındaki Zallet](https://zebra.zfnd.org/user/zallet.html) bölümüne göre:

- **Sürümleri eşleştirin.** Zallet 0.1.0-beta.3, Zebra 6.x'in yazdığı 28. veritabanı biçimini okur. Zebra 7.0.0, 29. biçimi yazar; bu nedenle beta.3'ün `zebra` arka ucu kendi durumunu okuyamaz (Zebra yükseltme kılavuzu, `zaino` arka ucunun etkilenmediğini söylüyor). NU7, 7.0.0 veya üstü Zebra gerektirir. Bu yüzden ikisinden herhangi birini yükseltmeden önce, desteklenen Zebra sürümü için Zallet'in sürüm notlarına bakın.
- **Aynı makineyi kullanın.** Zallet, zebrad'in önbellek dizinini doğrudan okur; bu nedenle zebrad ile aynı makinede çalışmalıdır. Uzak arka uç şimdilik yalnızca bir öneridir ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **İndeksleyici derlemesi.** zebrad, `indexer` özelliğiyle derlenmelidir. Yayım ikili dosyalarında ve yayımlanmış Docker imajlarında bu özellik yoktur. Özellik olmadan Zallet başlar, ancak boş bir harcama işlemi dizini okur.
- **İndeksleyiciyi gizli tutun.** İndeksleyicinin gRPC hizmetinde kimlik doğrulama yoktur. Döngüsel arabirime bağlayın (kitapta JSON-RPC için 127.0.0.1:8232, indeksleyici için 127.0.0.1:8230 kullanılıyor).
- **Arka uçlar.** Kitapta, beta.3'ten sonraki sürümden itibaren Zebra'in Zallet için tek Zincir arka ucu olacağı belirtiliyor. Aşağıda açıklanan Zaino arka ucu beta.3 ve önceki sürümler için geçerlidir.

---

## Başlarken

Debian paketleri, Docker ve yayım ikili dosyaları gibi resmî kurulum seçenekleri [installation guide](https://zcash.github.io/zallet/guide/installation/index.html) sayfasındadır. Yayım arşivleri `zallet-v<version>-linux-<amd64|arm64>.tar.gz` adını taşır ve `zallet` ile `zallet-zebra` dosyalarını içerir. Docker imajları `zodlinc/zallet` olarak yayımlanır.

Yeni cüzdan oluşturmak için temel adımlar:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

`[indexer]`'ı yerel `zebrad` JSON-RPC uç noktasına `validator_address` ile yönlendirin. Bu ayar gereklidir ve varsayılan olarak localhost kullanılmaz. zebra arka ucu ayrıca `[indexer.read_state_service]` ve `indexer` özelliğiyle derlenmiş 7.0.0 veya üstü bir `zebrad` gerektirir. Durum dizini aynı makinede olmalıdır; böylece Zallet zincir durumunu doğrudan okuyabilir. `indexer.db_path` yalnızca kaldırılmış olan Zaino arka ucunu yapılandırıyordu: artık bir uyarıyla yok sayılır.

Yeniden üretilebilir imajlar [StageX](https://codeberg.org/stagex/stagex/) ile oluşturulabilir (Docker 25+, containerd imaj deposu, GNU Make).

---

## zcashd'den geçiş

Bakiyeleri doğrulayana ve geri yüklemeyi test edene kadar eski `zcashd` veri dizinini saklayın.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` yalnızca `zcashd-import` özelliğiyle derlenmiş sürümlerde bulunur. `wallet.dat`'i okumak için `zcashd`'in kullandığı **Berkeley DB 6.2** sürümünden `db_dump` gerekir.

Operatörler için adım adım notlar: [Migration Guide: zcashd'ten Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)'e.

---

## Zallet diğer yazılımlarla nasıl ilişkilidir?

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Nedir? | Tam düğüm RPC cüzdanı | Korumalı işlemleri önceleyen cüzdan sunucusu | Son kullanıcı cüzdanları | Konsensüs düğümü | İndeksleyici / lightwalletd alternatifi |
| Yerini aldığı | `zcashd` cüzdanı | Doğrudan kullanılabilir bir `zcashd` klonu değildir | Mobil/masaüstü uygulamalar | `zcashd` düğümü | `lightwalletd` |
| Yerel düğüm gerektirir mi? | Evet | Evet (varsayılan olarak Zebra) | Hayır (hafif istemci) | Düğümün kendisidir | Evet |
| zcashd RPC uyumluluğu | Uyumluluk yolu olarak tasarlanmıştır | Yalnızca seçilmiş küçük bir alt küme | Uygulanamaz | Kısmi / Zakura uyumluluk kipi | Farklı API |
| Saklama modeli | Operatör, anahtarları `wallet.db` içinde tutar | Tohumla kurtarılabilir sunucu | Kullanıcının cihazındaki anahtarlar | Cüzdan yok | Anahtar yok |

Zallet ve **zecd** de Zebra'ün önünde çalışabilir. Zallet cüzdan arayüzüne ve `wallet.dat`'den geçiş yoluna ihtiyaç duyduğunuzda `z_*`'i seçin. Korumalı işlemleri önceleyen ve açıkça bir `zcashd` klonu olmayan sunucu istediğinizde zecd'i seçin.

Aynı adı kullanan ayrı bir tüketici ürünü [zallet.io](https://www.zallet.io/) adresinde bulunur. Bu uygulama bu proje değildir.

---

## İlgili sayfalar

- [Tam Düğümler](/zcash-tech/full-nodes) — Zebra, Zakura ve kullanımdan kaldırılan `zcashd` düğümü
- [Zebra Tam Düğümü](/zcash-tech/zebra-full-node) — Zallet düğümünün varsayılan arka ucu okur
- [Zakura Düğümü](/zcash-tech/zakura-node) — alternatif doğrulayıcı düğüm
- [Zaino](/zcash-tech/zaino) — indeksleyici ve hafif istemci sunucusu (beta.4'ten beri artık Zallet arka ucu değil)
- [Z3 Yığını](Z3_Stack.md) — Zebra + Zallet birleştirme yığını
- [zecd](/zcash-tech/zecd) — librustzcash üzerinde başka bir cüzdan sunucusu tasarımı
- [Zcash Cüzdan Eşitleme](/zcash-tech/zcash-wallet-syncing) — korumalı cüzdanların Zincir'i nasıl taradığı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys)

## Kaynaklar

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
