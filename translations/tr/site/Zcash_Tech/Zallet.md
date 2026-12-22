<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zallet

Zallet, Rust ile yazılmış tam düğüm Zcash cüzdanıdır. Daha önce `zcashd` içine gömülü olan cüzdanın yerini alır. `zcashd`, 18 Temmuz 2026'da 3417100 blok yüksekliğinde Desteğin Sona Ermesi nedeniyle durduktan sonra konsensüs ve cüzdan görevleri ayrıldı: Zinciri **Zebra** veya **Zakura** doğrular; **Zallet** ise anahtarları tutar, note'ları tarar ve cüzdan JSON-RPC'sini sunar.

Zallet şu anda **beta** aşamasındadır. Tam olarak incelenmemiştir. Geriye dönük uyumluluğu bozan değişiklikler cüzdanı silip yeniden oluşturmanızı gerektirebilir. [The Zallet Book](https://zcash.github.io/zallet/) içindeki güvenlik uyarılarını okumadan, yüksek miktarda ZEC için bunu üretim ortamında saklama çözümü olarak kullanmayın.

---

## Kısaca

- Zallet, bir **tam düğüm RPC cüzdanıdır**; mobil hafif cüzdan veya konsensüs düğümü değildir.
- `zcashd` uygulamasının cüzdan kısmının yerini alır. Düğüm kısmı [Zebra](/zcash-tech/zebra-full-node) veya [Zakura](/zcash-tech/zakura-node)'dır.
- **Rust** ile yazılmıştır, MIT / Apache-2.0 çift lisansına sahiptir ve [zcash/zallet](https://github.com/zcash/zallet) içinde geliştirilmektedir.
- En son yayımlanan sürüm: **v0.1.0-beta.4** (2 Kasım 2026). [NU7](NU7.md) sürümünü izler ve `zebrad` **7.0.0 veya üzerini** gerektirir.
- Zincir verilerini tek bir arka uç olan **zebra** üzerinden okur: Aynı makinedeki bir `zebrad` durum dizinine karşı `ReadStateService` ve Zebra JSON-RPC'si. Zaino arka ucu v0.1.0-beta.4 sürümünde kaldırılmıştır.
- **zcashd uyumlu** JSON-RPC yöntemlerinin bir alt kümesini sunar. Bazı yöntemler değişmiş, bazıları ise özellikle kapsam dışında bırakılmıştır.
- Anahtar materyali her zaman **age** ile şifrelenir. İşlem geçmişi, adresler ve görüntüleme anahtarları `wallet.db` içinde açık metin olarak tutulur.
- Tek bir imzalı arşivde iki ikili dosya bulunur: `zallet` (başlatıcı) ve `zallet-zebra`. Cüzdanı eşitlemek için yalnızca **Linux** desteklenir: henüz macOS veya Windows üzerinde zincir arka ucu çalışmaz.
- `zallet backup` (beta.4'te eklendi), çalışan veya durdurulmuş bir cüzdanın tutarlı anlık görüntüsünü alır.
- Resmî belgeler: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Zallet neden var?

`zcashd`, Bitcoin Core'dan türetilmiş bir konsensüs düğümünü ve cüzdanı tek bir süreçte bir araya getiriyordu. Bu tasarım artık kullanılmıyor.

| Rol | Eski yığın | Güncel yığın |
|------|------|---------------|
| Konsensüs / P2P | `zcashd` | Zebra (`zebrad`) veya Zakura |
| Cüzdan / anahtarlar / bakiyeler | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Hafif istemci indeksleyicisi | `lightwalletd` | Zaino veya `lightwalletd` |

Cüzdanı düğümden ayırmak şu avantajları sağlar:

- Anahtarları taşımadan düğüm yazılımını değiştirebilirsiniz (Zebra veya Zakura).
- Cüzdan taraması ve harcama yetkisi, ayrı olarak kilitlenebilen bir süreçte bulunur.
- RPC anlamları, `zcashd` özelliklerinde sabit kalmak yerine ZIP 32 hesaplarına, Birleşik Adreslere ve PCZT'lere doğru gelişebilir.

Zallet, daha önce `zcashd`'ı sıcak cüzdan, borsa arka ucu, faucet veya madencilik ödeme cüzdanı olarak çalıştıran operatörler için tasarlanmış cüzdandır.

---

## Durum

Zallet **beta** aşamasındadır. Zallet v0.1.0-beta.2 (28 Temmuz 2026), [Zcash Community Forum cüzdan takipçisinde Ironwood uyumlu olarak listelenmiştir](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ne bu takipçi ne de Zallet Book, NU7 konusundan söz eder.

Uygulamada bunun anlamı şudur:

- Geriye dönük uyumluluğu bozan değişiklikler herhangi bir beta sürümünde yapılabilir. Veri dizinini silip baştan başlamanız gerekebilir.
- Her `zcashd` cüzdan RPC'si taşınmış değildir.
- Taşınan bazı yöntemlerin anlamları `zcashd`'tan farklıdır. Entegrasyonlar [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html) sayfasını incelemelidir.
- Crate'ler geliştirme aşamasındadır ve tam olarak incelenmemiştir.
- Zallet, bir **Rust kütüphanesi değildir**. Kütüphane olarak kullanmanız halinde hiçbir garanti verilmez.

Geri bildirimlerinizi [GitHub issues](https://github.com/zcash/zallet/issues/new) üzerinden veya [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) üzerindeki `#wallet-dev` kanalına iletebilirsiniz.

İstenen RPC arayüzü tamamlandığında daha sonra kararlı sürüme geçilmesi planlanmaktadır. Bu aşamada çağıranların, belgelenmiş anlam farklılıkları da dahil olmak üzere, Zallet yöntemlerine geçmesi beklenecektir.

---

## Mimari

Zallet, her zincir arka ucunun kendi bağımlılık grafiğini izleyebilmesi için Cargo çalışma alanlarına ayrılmıştır. v0.1.0-beta.4 sürümünden itibaren yalnızca zebra arka ucu dağıtılmaktadır.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Her iki ikili dosya da aynı `wallet.db` dosyasını açar. v0.1.0-beta.3 sürümüne kadar bir `zallet-zaino` arka ucu da vardı. `zallet.toml` dosyanızda `backend = "zaino"` yazıyorsa bunu `backend = "zebra"` olarak değiştirin. Cüzdan veritabanının taşınması gerekmez; veri dizinindeki eski `zaino` klasörünü silebilirsiniz.

zebra arka ucu, `zebrad`'ın durum veritabanını doğrudan okur. Bu nedenle, `indexer` özelliğiyle derlenmiş bir `zebrad` ve aynı makinede bulunan durum dizini gerekir. Bir kapsayıcıdaki Zallet ile ağ üzerinden başka bir kapsayıcıdaki `zebrad` arasında iletişim kurmak için desteklenen bir kurulum yoktur. Yalnızca ağ kullanan arka uç yayımlanana kadar bu desteklenmeyecektir ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Tipik kurulum:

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

Zcash Foundation’ın [Z3](https://github.com/ZcashFoundation/z3) compose yığını, Zebra ile Zallet'ı birlikte çalıştırır; harici hafif istemciler için isteğe bağlı olarak bağımsız Zaino kullanılabilir. Sabitlenmiş imajları NU7 ve Zallet beta.4 sürümlerinden eskidir: Kullanmadan önce [Z3 Stack](Z3_Stack.md) sayfasına bakın.

---

## Hesaplar, adresler ve anahtarlar

Zallet, `zcashd`'ın tek örtük hesabı yerine ZIP 32 hesapları temel alınarak tasarlanmıştır.

- Bir cüzdanda **birden fazla BIP 39 anımsatıcı ifadesi** bulunabilir. Her ifade, **tohum parmak izi** (`zip32seedfp1…`) ile tanımlanan bağımsız bir harcama köküdür.
- **Hesaplar**, bir tohumdan ZIP 32 hesap diziniyle türetilir. Tek bir Zallet örneği içindeki hesapların ayrıca yerel bir **UUID**'si vardır. Hesabın taşınabilir kimliği `(seedfp, account index)`'dır.
- Adresler, `z_getaddressforaccount` ile oluşturulan **ZIP 316 Birleşik Adreslerdir**. Bir hesapta çok sayıda çeşitlendirilmiş adres bulunabilir; korumalı alıcılar zincir üzerinde birbirine bağlanamaz.
- İçe aktarılan harcama anahtarları (`z_importkey`) ve salt izleme adresleri (`z_importaddress`), hiçbir anımsatıcı ifadenin kapsamadığı UUID hesaplarına dönüşür.
- Görüntüleme anahtarları dışa ve içe aktarılabilir (`z_exportviewingkey`, `z_importviewingkey`). Birleşik tam görüntüleme anahtarları ve gelen görüntüleme anahtarları da buna dahildir.

`getnewaddress` uygulanmamıştır. `z_getnewaccount` ve `z_getaddressforaccount` kullanın.

`keystore.require_backup` etkinse (`zcashd`'ın `walletrequirebackup` ayarının taşınmış biçimi), Zallet yedeği onaylanmamış bir anımsatıcı ifadeden yeni harcama yetkisi türetmeyi reddeder.

---

## Şifreleme ve yedekler

Anahtar materyali **her zaman** şifrelenir. Şifrelenmemiş kip veya `encryptwallet` RPC'si yoktur; bu `zcashd` yöntemi hiçbir zaman tam olarak desteklenmemiştir.

- Kurulum bir **age** kimliği oluşturur; varsayılan yol `{datadir}/encryption-identity.txt`'dır.
- Anımsatıcı ifadeler ve içe aktarılan harcama anahtarları, `wallet.db` içinde age şifreli metinleri olarak saklanır.
- Veritabanının geri kalanı **şifrelenmez**. Birisi dosyayı ele geçirirse geçmişi, adresleri ve görüntüleme anahtarlarını okuyabilir.
- Kimlik dosyası parola ifadesiyle korunabilir (`generate-encryption-identity -p`). `walletpassphrase` RPC'siyle kilidi açın; `walletlock` ile kilitleyin.
- Kimlik dosyasını veya parola ifadesini kaybederseniz harcama anahtarları kurtarılamaz. Kimliği ve tüm anımsatıcı ifadeleri yedekleyin. Ayrıca sakladığınız `wallet.db` kopyalarını da ayrı olarak şifreleyip yedekleyin.

Zallet çalışırken `wallet.db` dosyasını elle kopyalamak güvenli bir yedekleme yöntemi değildir: SQLite dosyası bozulabilir. v0.1.0-beta.4 sürümünden itibaren [`backup` command](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) komutunu kullanın:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Bu komut, çalışan veya durdurulmuş bir cüzdanın işlem tutarlılığı olan ve bütünlüğü denetlenmiş bir anlık görüntüsünü yazar. Bir dizin verirseniz dosyaya `zallet-wallet-backup-<UTC time>.db` adını verir ve mevcut bir dosyanın üzerine yazmaz. Sürekli cüzdan yazma işlemleri (örneğin ilk eşitleme sırasında) kopyalama işlemini tekrar tekrar başlatırsa 10 dakika sonra hata vererek durur. Daha sonra yeniden deneyin veya önce cüzdanı durdurun. Yedekleme age kimlik dosyasını **içermez**. Bu dosyanın yedeğini bir kez alın ve veritabanı yedeklerinden ayrı saklayın; her ikisine de sahip olan biri anahtarların şifresini çözebilir.

---

## JSON-RPC

Zallet, `zcashd` cüzdan RPC'lerinin bir alt kümesini HTTP üzerinden Basic kimlik doğrulamasıyla uygular. Bağlantıyı loopback adresine bağlayın. Uzaktan kullanım için şifrelenmiş bir tünel kullanın. `rpc.allow_insecure_remote_bind` vardır ve güvenli değildir.

`zcashd` ile arasındaki önemli farklar:

- `getwalletinfo` üzerindeki bakiye alanları boştur. `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance` kullanın.
- Ücretler **ZIP 317** uyarınca belirlenir. `settxfee` yoktur.
- Harcama oluşturma süreci **PCZT'lere** (Kısmen Oluşturulmuş Zcash İşlemler, ZIP 374) taşınmaktadır. PCZT RPC'leri beta serisinde eklendi.
- Cüzdan yeni bloklara yetişirken veya bir zincir yeniden düzenlenmesinden kurtulurken genel bir **eşitleme kilidi**, bakiye ve harcama RPC'lerini engeller (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Özellikle kapsam dışında bırakılan yöntemler arasında `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` ve `encryptwallet` bulunur. Yerlerine kullanılan yöntemler [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) içinde listelenmiştir.

---

## Gereksinimler ve bilinen sorunlar

[Zebra kitabının Zallet](https://zebra.zfnd.org/user/zallet.html) hakkındaki sayfasına göre:

- **Sürümlerin uyumlu olmasına dikkat edin.** Zallet 0.1.0-beta.3, Zebra 6.x'in yazdığı 28 numaralı veritabanı biçimini okur. Zebra 7.0.0, 29 numaralı biçimi yazar; bu nedenle beta.3'ün `zebra` arka ucu bu sürümün durum verisini okuyamaz (Zebra yükseltme kılavuzu, `zaino` arka ucunun etkilenmediğini söylüyor). NU7 için Zebra 7.0.0 veya üzeri gerekir. Bu nedenle ikisinden birini yükseltmeden önce desteklenen Zebra sürümünü öğrenmek için Zallet'ın sürüm notlarını inceleyin.
- **Aynı makinede çalıştırın.** Zallet, zebrad'ın önbellek dizinini doğrudan okur; bu nedenle zebrad ile aynı makinede çalışmalıdır. Uzak arka uç şimdilik yalnızca bir öneridir ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **İndeksleyiciyi doğru derleyin.** zebrad, `indexer` özelliğiyle derlenmelidir. Sürüm ikili dosyalarında ve yayımlanmış Docker imajlarında bu özellik yoktur. Bu özellik olmadan Zallet başlar, ancak boş bir harcama işlemi dizinini okur.
- **İndeksleyiciyi özel ağda tutun.** İndeksleyicinin gRPC hizmetinde kimlik doğrulaması yoktur. Loopback adresine bağlayın (kitapta JSON-RPC için 127.0.0.1:8232, gRPC için 127.0.0.1:8230 kullanılır).
- **Arka uçlar.** Kitap, beta.3'ten sonraki sürümden itibaren Zebra'ın Zallet için tek Zincir arka ucu olduğunu belirtir. Aşağıda açıklanan Zaino arka ucu beta.3 ve önceki sürümler için geçerlidir.

---

## Başlarken

Resmî kurulum seçenekleri (Debian paketleri, Docker, sürüm ikili dosyaları) [installation guide](https://zcash.github.io/zallet/guide/installation/index.html) içinde yer alır. Sürüm arşivlerinin adları `zallet-v<version>-linux-<amd64|arm64>.tar.gz` biçimindedir ve `zallet` ile `zallet-zebra` içerir. Docker imajları `zodlinc/zallet` olarak yayımlanır.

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

`[indexer]`'ı, `validator_address` ile yerel `zebrad` JSON-RPC uç noktasına yönlendirin. Bu seçenek gereklidir ve varsayılan olarak localhost'a ayarlanmaz. zebra arka ucu ayrıca `[indexer.read_state_service]` ve `indexer` özelliğiyle derlenmiş, en az 7.0.0 sürümünde bir `zebrad` gerektirir. Durum dizini aynı makinede olmalıdır; böylece Zallet zincir durumunu doğrudan okuyabilir. `indexer.db_path` yalnızca kaldırılmış olan Zaino arka ucunu yapılandırırdı; artık bir uyarıyla yok sayılır.

Yeniden üretilebilir imajlar [StageX](https://codeberg.org/stagex/stagex/) ile oluşturulabilir (Docker 25+, containerd imaj deposu, GNU Make).

---

## zcashd'dan geçiş

Bakiyeleri doğrulayıp geri yüklemeyi sınayana kadar eski `zcashd` veri dizinini saklayın.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` yalnızca `zcashd-import` özelliğiyle oluşturulan derlemelerde bulunur. `wallet.dat` dosyasını okumak için, `zcashd`'ın kullandığı **Berkeley DB 6.2** sürümünden `db_dump` gerekir.

Operatörler için adım adım notlar: [Migration Guide: zcashd'dan Zebrad/Zallet'a](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Zallet diğer yazılımlarla nasıl ilişkilidir?

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Nedir? | Tam düğüm RPC cüzdanı | Korumalı kullanım odaklı cüzdan sunucusu | Son kullanıcı cüzdanları | Konsensüs düğümü | İndeksleyici / lightwalletd yerine geçen |
| Yerini aldığı | `zcashd` cüzdanı | Doğrudan kullanılabilir bir `zcashd` klonu değildir | Mobil/masaüstü uygulamalar | `zcashd` düğümü | `lightwalletd` |
| Yerel düğüm gerekli mi? | Evet | Evet (varsayılan olarak Zebra) | Hayır (hafif istemci) | Kendisi düğümdür | Evet |
| zcashd RPC uyumluluğu | Uyumlu geçiş yolu olarak tasarlanmıştır | Yalnızca seçilmiş küçük bir alt küme | Uygulanamaz | Kısmi / Zakura uyumluluk kipi | Farklı API |
| Saklama modeli | Operatör, `wallet.db` içindeki anahtarları tutar | Tohumla kurtarılabilir sunucu | Kullanıcı cihazının anahtarları | Cüzdan yok | Anahtar yok |

Zallet ve **zecd**, Zebra önünde çalışabilir. `wallet.dat`'dan geçiş yolu ve `z_*` cüzdan arayüzü gerekiyorsa Zallet'ı seçin. Açıkça bir `zcashd` klonu olmayan, korumalı kullanım odaklı bir sunucu istiyorsanız zecd'i seçin.

[zallet.io](https://www.zallet.io/) adresinde aynı adı kullanan ayrı bir tüketici ürünü bulunur. Bu uygulama bu projeyle aynı değildir.

---

## İlgili sayfalar

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura ve artık kullanılmayan `zcashd` düğümü
- [Zebra Full Node](/zcash-tech/zebra-full-node) — düğüm Zallet’sinin varsayılan arka ucu buradan okur
- [Zakura Node](/zcash-tech/zakura-node) — alternatif doğrulayıcı düğüm
- [Zaino](/zcash-tech/zaino) — indeksleyici ve hafif istemci sunucusu (beta.4'ten itibaren Zallet arka ucu değildir)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet compose yığını
- [zecd](/zcash-tech/zecd) — librustzcash üzerinde başka bir cüzdan sunucusu tasarımı
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — korumalı cüzdanların Zinciri nasıl taradığı
- [Viewing Keys](/zcash-tech/viewing-keys)

## Kaynaklar

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet, GitHub](https://github.com/zcash/zallet) üzerinde
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
