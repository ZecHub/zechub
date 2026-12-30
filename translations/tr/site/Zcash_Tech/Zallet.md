<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet, Rust ile yazılmış tam düğüm Zcash cüzdanıdır. Eskiden `zcashd` içine gömülü olan cüzdanın yerini alır. `zcashd` 18 Temmuz 2026'da 3417100 blok yüksekliğinde Destek Sonu'na ulaştıktan sonra konsensüs ve cüzdan görevleri ayrıldı: **Zebra** veya **Zakura** Zincir'i doğrular, **Zallet** ise anahtarları tutar, note'ları tarar ve cüzdan JSON-RPC'sini sunar.

Zallet şu anda **beta** aşamasındadır. Henüz tam olarak incelenmemiştir. Geriyi bozan değişiklikler cüzdanın silinip yeniden oluşturulmasını gerektirebilir. [The Zallet Book](https://zcash.github.io/zallet/) içindeki güvenlik uyarılarını okumadan, büyük miktarda ZEC için üretim ortamında saklama aracı olarak kullanmayın.

---

## Kısaca

- Zallet bir **tam düğüm RPC cüzdanıdır**; mobil hafif cüzdan veya konsensüs düğümü değildir.
- `zcashd`'nin cüzdan tarafının yerini alır. Düğüm tarafı [Zebra](/zcash-tech/zebra-full-node) veya [Zakura](/zcash-tech/zakura-node)'tir.
- **Rust** ile yazılmıştır, MIT / Apache-2.0 çift lisanslıdır ve bakımı [zcash/zallet](https://github.com/zcash/zallet) içinde yapılır.
- Yayımlanan en son sürüm: **v0.1.0-beta.4** (2 Kasım 2026). [NU7](NU7.md) sürümünü izler ve `zebrad` **7.0.0 veya üzerini** gerektirir.
- Zincir verilerini tek bir arka uç olan **zebra** üzerinden okur: aynı ana makinedeki bir `zebrad`'ün durum dizinine karşı `ReadStateService` ve ayrıca Zebra'in JSON-RPC'si. Zaino arka ucu v0.1.0-beta.4 sürümünde kaldırılmıştır.
- **zcashd uyumlu JSON-RPC** alt kümesi sunar. Bazı yöntemler değişmiştir; bazıları bilerek çıkarılmıştır.
- Anahtar malzemesi daima **age** ile şifrelenir. İşlem geçmişi, adresler ve görüntüleme anahtarları `wallet.db` içinde şifresiz tutulur.
- Tek bir imzalı arşivde iki ikili dosya sunar: `zallet` (başlatıcı) ve `zallet-zebra`. Cüzdanı eşitlemek için yalnızca **Linux**; macOS veya Windows üzerinde henüz zincir arka ucu çalışmaz.
- `zallet backup` (beta.4'te eklendi), çalışır durumdaki veya durdurulmuş bir cüzdanın tutarlı anlık görüntüsünü alır.
- Resmî belgeler: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Zallet neden var?

`zcashd`, Bitcoin Core'dan türetilmiş bir konsensüs düğümünü ve bir cüzdanı tek bir süreçte bir araya getiriyordu. Bu tasarım artık kullanılmıyor.

| Rol | Eski yığın | Mevcut yığın |
|------|------|---------------|
| Konsensüs / P2P | `zcashd` | Zebra (`zebrad`) veya Zakura |
| Cüzdan / anahtarlar / bakiyeler | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Hafif istemci indeksleyicisi | `lightwalletd` | Zaino veya `lightwalletd` |

Cüzdanın düğümden ayrılması şu anlama gelir:

- Anahtarları taşımadan düğüm yazılımı değiştirilebilir (Zebra veya Zakura).
- Cüzdan taraması ve harcama yetkisi, ayrı olarak güvenliği sıkılaştırılabilen bir süreçte bulunur.
- RPC semantiği, `zcashd` tuhaflıklarında donup kalmak yerine ZIP 32 hesaplarına, Birleşik Adreslere ve PCZT'lere doğru gelişebilir.

Zallet, daha önce `zcashd`'i sıcak cüzdan, borsa arka ucu, faucet veya madencilik ödeme cüzdanı olarak çalıştıran operatörlere yönelik cüzdandır.

---

## Durum

Zallet **beta** aşamasındadır.

Uygulamada bunun anlamı:

- Geriyi bozan değişiklikler herhangi bir beta sürümünde gelebilir. Veri dizinini silip baştan başlamanız gerekebilir.
- `zcashd` cüzdan RPC'lerinin tümü taşınmış değildir.
- Taşınan bazı yöntemlerin semantiği `zcashd`'den farklıdır. Entegrasyonların [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html) sayfasını okuması gerekir.
- Crate'ler geliştirme aşamasındadır ve henüz tam olarak incelenmemiştir.
- Zallet bir **Rust kütüphanesi değildir**. Bir kütüphane olarak ona bağımlı olmanız hâlinde hiçbir güvence verilmez.

Geri bildirimlerinizi [GitHub issues](https://github.com/zcash/zallet/issues/new) üzerinden veya [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) üzerindeki `#wallet-dev` kanalına iletebilirsiniz.

Amaçlanan RPC yüzeyi tamamlandığında daha sonra kararlı bir aşamaya geçilmesi planlanıyor. O zaman çağıranların, belgelenmiş anlamsal farklılıklar da dahil olmak üzere Zallet’ün yöntemlerine geçmesi beklenecek.

---

## Mimari

Zallet, her zincir arka ucunun kendi bağımlılık grafiğini izleyebilmesi için Cargo çalışma alanlarına ayrılmıştır. v0.1.0-beta.4'ten itibaren yalnızca zebra arka ucu dağıtılır.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Her iki ikili dosya da aynı `wallet.db`'ü açar. v0.1.0-beta.3'e kadar bir `zallet-zaino` arka ucu da vardı. `zallet.toml` dosyanızda `backend = "zaino"` yazıyorsa bunu `backend = "zebra"` olarak değiştirin. Cüzdan veritabanının taşınması gerekmez; veri dizinindeki eski `zaino` klasörü silinebilir.

Zebra arka ucu `zebrad`'in durum veritabanını doğrudan okur; bu nedenle `indexer` özelliğiyle derlenmiş bir `zebrad` ve onun durum dizininin **aynı ana makinede** bulunması gerekir. Bir kapsayıcıdaki Zallet'ün ağ üzerinden başka bir kapsayıcıdaki `zebrad` ile konuşması için desteklenen bir kurulum yoktur. Yalnızca ağ üzerinden çalışan bir arka uç gelene kadar bu durum geçerlidir ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet bir **tam düğüm cüzdanıdır**: yerel bir doğrulayıcı düğüm bekler. Hafif istemci değildir. Hafif cüzdanlar ve kompakt blok sunucuları için [Zaino](/zcash-tech/zaino) ve [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) sayfalarına bakın.

Zcash Foundation’ün [Z3](https://github.com/ZcashFoundation/z3) compose yığını, Zebra ile Zallet'i birlikte çalıştırır; harici hafif istemciler için isteğe bağlı bağımsız Zaino da sunar. Sabitlenmiş imajları NU7 ve Zallet beta.4 sürümünden eskidir: kullanmadan önce [Z3 Stack](Z3_Stack.md) sayfasına bakın.

---

## Hesaplar, adresler ve anahtarlar

Zallet, `zcashd`’in tek örtük hesabı yerine ZIP 32 hesapları temel alınarak oluşturulmuştur.

- Bir cüzdan **birden fazla BIP 39 anımsatıcı ifadesi** tutabilir. Her ifade, **seed parmak izi** (`zip32seedfp1…`) ile tanımlanan bağımsız bir harcama köküdür.
- **Hesaplar**, bir seed'den ZIP 32 hesap diziniyle türetilir. Tek bir Zallet örneğinde ayrıca yerel bir **UUID**'leri vardır. Bir hesabın taşınabilir kimliği `(seedfp, account index)`'tir.
- Adresler, `z_getaddressforaccount` ile oluşturulan **ZIP 316 Birleşik Adreslerdir**. Bir hesapta çok sayıda çeşitlendirilmiş adres bulunabilir; korumalı alıcılar zincir üstünde birbirleriyle ilişkilendirilemez.
- İçe aktarılan harcama anahtarları (`z_importkey`) ve yalnızca izleme amaçlı adresler (`z_importaddress`), hiçbir anımsatıcı ifadenin kapsamadığı UUID hesaplarına dönüşür.
- Görüntüleme anahtarları dışa ve içe aktarılabilir (`z_exportviewingkey`, `z_importviewingkey`). Birleşik tam görüntüleme anahtarları ve gelen görüntüleme anahtarları da buna dahildir.

`getnewaddress` uygulanmamıştır. `z_getnewaccount` ve `z_getaddressforaccount` kullanın.

`keystore.require_backup` açıksa (`zcashd`’in `walletrequirebackup` ayarının taşınmış biçimi), yedeklemesi doğrulanmamış bir anımsatıcı ifadeden yeni harcama yetkisi türetilmesini Zallet reddeder.

---

## Şifreleme ve yedeklemeler

Anahtar malzemesi **her zaman** şifrelenir. Şifrelenmemiş kip veya `encryptwallet` RPC yoktur; bu `zcashd` yöntemi hiçbir zaman tam olarak desteklenmemiştir.

- Kurulum, varsayılan yolu `{datadir}/encryption-identity.txt` olan bir **age** kimliği oluşturur.
- Anımsatıcı ifadeler ve içe aktarılan harcama anahtarları, `wallet.db` içinde age şifreli metinleri olarak saklanır.
- Veritabanının geri kalanı **şifrelenmez**. Dosyayı ele geçiren biri geçmişi, adresleri ve görüntüleme anahtarlarını okuyabilir.
- Kimlik, parola ifadesiyle korunabilir (`generate-encryption-identity -p`). `walletpassphrase` RPC'siyle kilidini açın; `walletlock` ile kilitleyin.
- Kimlik dosyasını veya parola ifadesini kaybederseniz harcama anahtarları kurtarılamaz. Kimliği ve her anımsatıcı ifadeyi yedekleyin. Sakladığınız tüm `wallet.db` kopyalarını da ayrıca ve şifreli olarak yedekleyin.

Zallet çalışırken `wallet.db`'i elle kopyalamak güvenli bir yedekleme yöntemi değildir: SQLite dosyası bozulabilir. v0.1.0-beta.4'ten itibaren [`backup` komutunu kullanın](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Bu komut, çalışır durumdaki veya durdurulmuş bir cüzdanın işlem tutarlılığı olan ve bütünlüğü denetlenmiş bir anlık görüntüsünü yazar. Bir dizin verilirse dosyaya `zallet-wallet-backup-<UTC time>.db` adını verir ve mevcut bir dosyanın üzerine yazmaz. Sürekli cüzdan yazmaları (örneğin ilk eşitleme sırasında) kopyalama işlemini tekrar tekrar başlatırsa on dakika sonra açık bir hata verir. Daha sonra yeniden deneyin veya önce cüzdanı durdurun. Yedekleme age kimlik dosyasını **içermez**. Kimliği bir kez yedekleyin ve veritabanı yedeklerinden ayrı saklayın; ikisine birden sahip olan herkes anahtarların şifresini çözebilir.

---

## JSON-RPC

Zallet, `zcashd` cüzdan RPC'lerinin bir alt kümesini HTTP üzerinden Basic kimlik doğrulamayla uygular. Loopback adresine bağlayın. Uzaktan kullanımda şifreli tünel kullanın. `rpc.allow_insecure_remote_bind` mevcuttur ve güvenli değildir.

`zcashd`'den dikkate değer farklılıklar:

- `getwalletinfo` üzerindeki bakiye alanları boştur. `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance` kullanın.
- Ücretler **ZIP 317** standardına uyar. `settxfee` yoktur.
- Harcama oluşturma işlemi **PCZT'lere** (Kısmen Oluşturulmuş Zcash İşlemler, ZIP 374) taşınmaktadır. PCZT RPC'leri beta serisinde kullanıma sunuldu.
- Genel bir **eşitleme kilidi**, cüzdan yetişmeye çalışırken veya bir zincir yeniden düzenlemesinden kurtulurken bakiye ve harcama RPC'lerini engeller (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Bilerek çıkarılmış yöntemler arasında `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` ve `encryptwallet` bulunur. Bunların yerini alan yöntemler [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) içinde listelenmiştir.

---

## Gereksinimler ve bilinen sorunlar

[Zebra kitabının Zallet](https://zebra.zfnd.org/user/zallet.html) hakkındaki sayfasından:

- **Sürümleri eşleştirin.** Zallet 0.1.0-beta.4, NU7 sürümünü izler ve `zebra` arka ucu zebrad 7.0.0 veya üzerini gerektirir ([sürüm notları](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Önceki beta sürümleri (0.1.0-beta.3), Zebra 6.x'in yazdığı 28 numaralı veritabanı biçimini okur; Zebra 7.0.0'ın yazdığı 29 numaralı durum biçimini okuyamaz.
- **Aynı makine.** Zallet, zebrad'in önbellek dizinini doğrudan okuduğundan zebrad ile aynı makinede çalışmalıdır. Uzak arka uç yalnızca bir öneridir ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **İndeksleyici derlemesi.** zebrad, `indexer` özelliğiyle derlenmelidir. Sürüm ikili dosyaları ve yayımlanan Docker imajları bu özelliği içermez. Bu özellik olmadan Zallet başlar ancak boş bir harcama işlemi dizinini okur.
- **İndeksleyiciyi gizli tutun.** İndeksleyicinin gRPC hizmetinde kimlik doğrulama yoktur. Loopback adresine bağlayın (kitapta JSON-RPC için 127.0.0.1:8232, indeksleyici için 127.0.0.1:8230 kullanılır).
- **Arka uçlar.** 0.1.0-beta.4'ten itibaren Zebra, Zallet'in tek Zincir arka ucudur. Zaino arka ucu kaldırılmıştır.

---

## Başlarken

Resmî kurulum seçenekleri (Debian paketleri, Docker, sürüm ikili dosyaları) [installation guide](https://zcash.github.io/zallet/guide/installation/index.html) içinde yer alır. Sürüm arşivlerinin adı `zallet-v<version>-linux-<amd64|arm64>.tar.gz` şeklindedir ve `zallet` ile `zallet-zebra` dosyalarını içerir. Docker imajları `zodlinc/zallet` olarak yayımlanır.

Yeni cüzdan kurmak için gereken temel adımlar:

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

`[indexer]`'i yerel `zebrad` JSON-RPC uç noktasına `validator_address` ile yönlendirin. Bu seçenek gereklidir ve varsayılan olarak localhost'u kullanmaz. Zebra arka ucu ayrıca `[indexer.read_state_service]` ve `indexer` özelliğiyle derlenmiş `zebrad` 7.0.0 veya üzerini gerektirir. Durum dizini aynı ana makinede bulunmalıdır; böylece Zallet zincir durumunu doğrudan okuyabilir. `indexer.db_path` yalnızca kaldırılmış olan Zaino arka ucunu yapılandırıyordu; artık bir uyarıyla yok sayılır.

Yeniden üretilebilir imajlar [StageX](https://codeberg.org/stagex/stagex/) ile oluşturulabilir (Docker 25+, containerd imaj deposu, GNU Make).

---

## zcashd'den geçiş

Bakiyeleri doğrulayıp geri yükleme işlemini denediğinizi teyit edene kadar eski `zcashd` veri dizinini saklayın.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` yalnızca `zcashd-import` özelliğinin etkin olduğu derlemelerde bulunur. `wallet.dat`'i okumak için, `zcashd`'in kullandığı sürüm olan **Berkeley DB 6.2**'den `db_dump` gerekir.

Operatörler için adım adım notlar: [Migration Guide: zcashd'den Zebrad/Zallet'e](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Zallet diğer yazılımlarla nasıl ilişkilidir?

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Nedir | Tam düğüm RPC cüzdanı | Korumalı kullanımı önceleyen cüzdan sunucusu | Son kullanıcı cüzdanları | Konsensüs düğümü | İndeksleyici / lightwalletd alternatifi |
| Yerini aldığı | `zcashd` cüzdanı | Doğrudan `zcashd` klonu değildir | Mobil/masaüstü uygulamalar | `zcashd` düğümü | `lightwalletd` |
| Yerel düğüm gerektirir | Evet | Evet (varsayılan olarak Zebra) | Hayır (hafif istemci) | Düğümün kendisidir | Evet |
| zcashd RPC uyumluluğu | Uyumlu yol olarak tasarlanmıştır | Yalnızca seçilmiş küçük bir alt küme | Uygulanamaz | Kısmi / Zakura uyumluluk kipi | Farklı API |
| Saklama modeli | Operatör, anahtarları `wallet.db` içinde tutar | Seed ile kurtarılabilen sunucu | Kullanıcı cihazındaki anahtarlar | Cüzdan yok | Anahtar yok |

Zallet ve **zecd**, Zebra'ün önünde birlikte çalışabilir. `wallet.dat`'den geçiş yolu ve `z_*` cüzdan arayüzü gerektiğinde Zallet'i seçin. Korumalı kullanımı önceleyen ve özellikle bir `zcashd` klonu olmayan bir sunucu istediğinizde zecd'i seçin.

---

## İlgili sayfalar

- [Tam Düğümler](/zcash-tech/full-nodes) — Zebra, Zakura ve kullanımdan kaldırılmış `zcashd` düğümü
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — düğümün Zallet varsayılan arka ucunun okuduğu sistem
- [Zakura Düğümü](/zcash-tech/zakura-node) — alternatif doğrulayıcı düğüm
- [Zaino](/zcash-tech/zaino) — indeksleyici ve hafif istemci sunucusu (beta.4'ten itibaren Zallet arka ucu değildir)
- [Z3 Yığını](Z3_Stack.md) — Zebra + Zallet compose yığını
- [zecd](/zcash-tech/zecd) — librustzcash üzerinde tasarlanmış başka bir cüzdan sunucusu
- [Zcash Cüzdan Eşitleme](/zcash-tech/zcash-wallet-syncing) — korumalı cüzdanların Zincir'i nasıl taradığı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys)

## Kaynaklar

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet, GitHub](https://github.com/zcash/zallet) üzerinde
- [Sürümler](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 değişiklik günlüğü](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC anlamsal değişiklikleri](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub geçiş kılavuzu](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi kılavuzu (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose yığını)](https://github.com/ZcashFoundation/z3)
- [Zcash Ar-Ge Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
