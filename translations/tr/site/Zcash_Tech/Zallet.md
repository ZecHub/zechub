<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Zallet

Zallet, Rust ile yazılmış tam düğüm Zcash cüzdanıdır. Eskiden `zcashd` içine gömülü olan cüzdanın yerini alır. `zcashd`, 18 Temmuz 2026'da 3417100 blok yüksekliğinde Destek Sonu durdurmasına ulaştıktan sonra konsensüs ve cüzdan görevleri ayrıldı: **Zebra** veya **Zakura** Zincir'i doğrular, **Zallet** ise anahtarları tutar, note'ları tarar ve cüzdan JSON-RPC'sini sunar.

Zallet şu anda **beta** aşamasındadır. Tam olarak incelenmemiştir. Geriye dönük uyumsuz değişiklikler, cüzdanı silip yeniden oluşturmanızı gerektirebilir. [The Zallet Book](https://zcash.github.io/zallet/) içindeki güvenlik uyarılarını okumadan, yüksek miktarda ZEC için üretim ortamında saklama çözümü olarak kullanmayın.

---

## Kısaca

- Zallet bir **tam düğüm RPC cüzdanıdır**; mobil hafif cüzdan ya da konsensüs düğümü değildir.
- `zcashd`'nin cüzdan kısmının yerini alır. Düğüm kısmı [Zebra](/zcash-tech/zebra-full-node) veya [Zakura](/zcash-tech/zakura-node)'tır.
- **Rust** ile yazılmıştır, MIT / Apache-2.0 çift lisanslıdır ve [zcash/zallet](https://github.com/zcash/zallet) deposunda sürdürülür.
- Yayımlanan en son sürüm: **v0.1.0-beta.4** (2 Kasım 2026). [NU7](NU7.md) sürümünü temel alır ve `zebrad` **7.0.0 veya üzerini** gerektirir.
- Zincir verilerini tek bir arka uçtan, **zebra**'dan okur: Aynı makinedeki bir `zebrad`'ün durum dizinine karşı `ReadStateService` kullanır; ayrıca Zebra'in JSON-RPC'sinden yararlanır. Zaino arka ucu v0.1.0-beta.4 sürümünde kaldırılmıştır.
- **zcashd ile uyumlu JSON-RPC** yöntemlerinin bir alt kümesini sunar. Bazı yöntemler değişti; bazıları bilerek eklenmedi.
- Anahtar malzemesi her zaman **age** ile şifrelenir. İşlem geçmişi, adresler ve görüntüleme anahtarları `wallet.db` içinde açık metin olarak saklanır.
- Tek bir imzalı arşivde iki ikili dosya sunar: `zallet` (başlatıcı) ve `zallet-zebra`. Cüzdan eşitlemesi için yalnızca **Linux** kullanılabilir: macOS veya Windows üzerinde henüz hiçbir Zincir arka ucu çalışmaz.
- `zallet backup` (beta.4'te eklendi), çalışan ya da durdurulmuş bir cüzdanın tutarlı bir anlık görüntüsünü alır.
- Resmî belgeler: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Zallet neden var?

`zcashd`, Bitcoin Core'dan türetilmiş bir konsensüs düğümüyle bir cüzdanı tek süreçte bir araya getiriyordu. Bu tasarım artık yok.

| Rol | Eski yığın | Güncel yığın |
|------|-----------|---------------|
| Konsensüs / P2P | `zcashd` | Zebra (`zebrad`) veya Zakura |
| Cüzdan / anahtarlar / bakiyeler | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Hafif istemci dizinleyicisi | `lightwalletd` | Zaino veya `lightwalletd` |

Cüzdanı düğümden ayırmak şu anlama gelir:

- Anahtarları taşımadan düğüm yazılımını değiştirebilirsiniz (Zebra veya Zakura).
- Cüzdan taraması ve harcama yetkisi, ayrı olarak güvenliği sıkılaştırılabilen bir süreçte bulunur.
- RPC anlambilimi, `zcashd`'ün özelliklerine bağlı kalmak yerine ZIP 32 hesaplarına, Birleşik Adreslere ve PCZT'lere doğru gelişebilir.

Zallet, daha önce `zcashd`'ü sıcak cüzdan, borsa arka ucu, faucet veya madencilik ödemeleri cüzdanı olarak çalıştıran operatörlere yönelik cüzdandır.

---

## Durum

Zallet **beta** aşamasındadır. Zallet v0.1.0-beta.2 (28 Temmuz 2026), [Zcash Community Forum cüzdan izleyicisinde Ironwood uyumlu olarak listelenmiştir](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ne bu izleyicide ne de Zallet Book'ta NU7'ten söz edilir.

Uygulamada bunun anlamı şudur:

- Herhangi bir beta sürümünde geriye dönük uyumsuz değişiklikler gelebilir. Veri dizinini silip baştan başlamanız gerekebilir.
- `zcashd` cüzdan RPC'lerinin tümü taşınmış değildir.
- Taşınan bazı yöntemlerin anlambilimi `zcashd`'den farklıdır. Entegrasyonların [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html) sayfasını okuması gerekir.
- Crate'ler geliştirme aşamasındadır ve tam olarak incelenmemiştir.
- Zallet bir **Rust kitaplığı değildir**. Bir kitaplık olarak bağımlılık kurmanız hâlinde hiçbir güvence verilmez.

Geri bildirimlerinizi [GitHub issues](https://github.com/zcash/zallet/issues/new) üzerinden veya [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) üzerindeki `#wallet-dev` kanalından iletebilirsiniz.

İstenen RPC arayüzü tamamlandığında daha sonra kararlı bir aşamaya geçilmesi planlanıyor. Bu aşamada çağıranların, belgelenmiş anlambilim farklılıkları da dâhil olmak üzere Zallet'ın yöntemlerine geçmeleri beklenecek.

---

## Mimari

Zallet, her Zincir arka ucunun kendi bağımlılık grafiğini izleyebilmesi için Cargo çalışma alanlarına ayrılmıştır. v0.1.0-beta.4 sürümünden itibaren yalnızca zebra arka ucu sunulur.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Her iki ikili dosya da aynı `wallet.db` dosyasını açar. v0.1.0-beta.3'e kadar bir `zallet-zaino` arka ucu da vardı. `zallet.toml` dosyanızda `backend = "zaino"` yazıyorsa bunu `backend = "zebra"` olarak değiştirin. Cüzdan veritabanı için geçiş gerekmez; veri dizinindeki eski `zaino` klasörünü silebilirsiniz.

zebra arka ucu, `zebrad`'ın durum veritabanını doğrudan okur. Bu nedenle `indexer` özelliğiyle derlenmiş bir `zebrad` ve **aynı makinede** bulunan durum dizini gerekir. Bir kapsayıcıdaki Zallet'ün ağ üzerinden başka bir kapsayıcıdaki `zebrad` ile iletişim kurması için desteklenen bir kurulum yoktur; yalnızca ağ üzerinden çalışan arka uç hazır olduğunda bu mümkün olacak ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zcash Foundation'ün [Z3](https://github.com/ZcashFoundation/z3) compose yığını, Zebra ile Zallet'i birlikte çalıştırır; harici hafif istemciler için isteğe bağlı bağımsız Zaino de içerir. Sabitlenmiş imajları NU7 ve Zallet beta.4 sürümünden öncedir: kullanmadan önce [Z3 Stack](Z3_Stack.md) sayfasına bakın.

---

## Hesaplar, adresler ve anahtarlar

Zallet, `zcashd`'ün tek örtük hesabı yerine ZIP 32 hesapları temel alınarak oluşturulmuştur.

- Bir cüzdanda **birden fazla BIP 39 anımsatıcısı** bulunabilir. Her anımsatıcı, **tohum parmak izi** ile tanımlanan bağımsız bir harcama köküdür (`zip32seedfp1…`).
- **Hesaplar**, tohumdan ZIP 32 hesap diziniyle türetilir. Tek bir Zallet örneği içinde ayrıca yerel bir **UUID**'ye sahip olurlar. Bir hesabın taşınabilir kimliği `(seedfp, account index)`'dır.
- Adresler, `z_getaddressforaccount` kullanılarak oluşturulan **ZIP 316 Birleşik Adreslerdir**. Bir hesapta çok sayıda çeşitlendirilmiş adres olabilir; korumalı alıcılar Zincir üstünde birbirleriyle ilişkilendirilemez.
- İçe aktarılan harcama anahtarları (`z_importkey`) ve yalnızca izleme amaçlı adresler (`z_importaddress`), hiçbir anımsatıcının kapsamadığı UUID hesaplarına dönüşür.
- Görüntüleme anahtarları dışa ve içe aktarılabilir (`z_exportviewingkey`, `z_importviewingkey`); birleşik tam görüntüleme anahtarları ve gelen görüntüleme anahtarları da buna dâhildir.

`getnewaddress` uygulanmamıştır. `z_getnewaccount` ve `z_getaddressforaccount` kullanın.

`keystore.require_backup` açıksa (`zcashd`'ün `walletrequirebackup` özelliğinin taşınmış biçimi), Zallet yedeği onaylanmamış bir anımsatıcıdan yeni harcama yetkisi türetmeyi reddeder.

---

## Şifreleme ve yedekler

Anahtar malzemesi **her zaman** şifrelenir. Şifrelenmemiş bir kip yoktur ve `zcashd` yöntemi hiçbir zaman tam olarak desteklenmediği için `encryptwallet` RPC'si de bulunmaz.

- Kurulum, varsayılan yolu `{datadir}/encryption-identity.txt` olan bir **age** kimliği oluşturur.
- Anımsatıcılar ve içe aktarılan harcama anahtarları, `wallet.db` içinde age şifreli metinleri olarak saklanır.
- Veritabanının geri kalanı **şifrelenmez**. Birisi dosyayı ele geçirirse geçmiş, adresler ve görüntüleme anahtarları okunabilir.
- Kimlik, parola ifadesiyle sarılabilir (`generate-encryption-identity -p`). Kilidi açmak için `walletpassphrase` RPC'sini, kilitlemek için `walletlock`'ı kullanın.
- Kimlik dosyasını veya parola ifadesini kaybederseniz harcama anahtarlarını kurtaramazsınız. Kimliği ve her anımsatıcıyı yedekleyin. Ayrıca sakladığınız tüm `wallet.db` kopyalarını şifrelenmiş olarak yedekleyin.

Zallet çalışırken `wallet.db` dosyasını elle kopyalamak güvenli bir yedekleme yöntemi değildir: SQLite dosyası bozulabilir. v0.1.0-beta.4 sürümünden itibaren [`backup` komutunu](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) kullanın:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Bu komut, çalışan ya da durdurulmuş bir cüzdanın işlem tutarlılığı olan ve bütünlüğü denetlenmiş bir anlık görüntüsünü yazar. Bir dizin belirtirseniz dosyayı `zallet-wallet-backup-<UTC time>.db` adıyla kaydeder ve var olan bir dosyanın üzerine hiçbir zaman yazmaz. Sürekli cüzdan yazma işlemleri (örneğin ilk eşitleme sırasında) kopyalama işlemini yeniden başlatmaya devam ederse on dakika sonra açık bir hata vererek durur: daha sonra yeniden deneyin veya önce cüzdanı durdurun. Yedek, age kimlik dosyasını **içermez**. Bu dosyayı bir kez yedekleyin ve veritabanı yedeklerinden ayrı saklayın; çünkü her iki dosyaya da sahip olan biri anahtarların şifresini çözebilir.

---

## JSON-RPC

Zallet, `zcashd` cüzdan RPC'lerinin bir alt kümesini Basic kimlik doğrulamalı HTTP üzerinden uygular. Yerel döngü arabirimine bağlayın. Uzaktan kullanacaksanız şifrelenmiş bir tünel üzerinden erişin. `rpc.allow_insecure_remote_bind` vardır ve güvenli değildir.

`zcashd`'den dikkate değer farklılıklar:

- `getwalletinfo` üzerindeki bakiye alanları boştur. `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance` kullanın.
- Ücretler **ZIP 317**'yi izler. `settxfee` yoktur.
- Harcama oluşturma işlemi **PCZT**'lere (Kısmen Oluşturulmuş Zcash İşlemler, ZIP 374) geçmektedir. PCZT RPC'leri beta serisinde kullanıma sunulmuştur.
- Cüzdan eşitleme yaparken veya bir zincir yeniden düzenlemesinden kurtulurken, küresel bir **eşitleme kilidi** bakiye ve harcama RPC'lerini engeller (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Bilerek eklenmeyen yöntemlerden bazıları şunlardır: `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` ve `encryptwallet`. Bunların yerine geçen yöntemler [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) içinde listelenmiştir.

---

## Gereksinimler ve bilinen sorunlar

[Zebra kitabının Zallet](https://zebra.zfnd.org/user/zallet.html) konulu sayfasına göre:

- **Sürümleri eşleştirin.** Zallet 0.1.0-beta.3, Zebra 6.x'in yazdığı 28 numaralı veritabanı biçimini okur. Zebra 7.0.0 ise 29 numaralı biçimi yazar; bu nedenle beta.3'ün `zebra` arka ucu, bu sürümün durum verisini okuyamaz (Zebra yükseltme kılavuzunda, `zaino` arka ucunun etkilenmediği belirtilir). NU7, Zebra 7.0.0 veya üzerini gerektirir. Bu nedenle ikisinden birini yükseltmeden önce Zallet sürüm notlarında desteklenen Zebra sürümünü kontrol edin.
- **Aynı makinede çalıştırın.** Zallet, zebrad'ın önbellek dizinini doğrudan okur; bu nedenle zebrad ile aynı makinede çalışmalıdır. Uzaktan çalışan arka uç yalnızca bir öneridir ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Dizinleyiciyi derleyin.** zebrad, `indexer` özelliğiyle derlenmelidir. Sürüm ikili dosyaları ve yayımlanan Docker imajları bu özelliği içermez. Bu özellik olmadan Zallet başlar, ancak boş bir harcama işlemi dizinini okur.
- **Dizinleyiciyi gizli tutun.** Dizinleyicinin gRPC hizmetinde kimlik doğrulaması yoktur. Yerel döngü arabirimine bağlayın (kitapta JSON-RPC için 127.0.0.1:8232, dizinleyici için 127.0.0.1:8230 kullanılır).
- **Arka uçlar.** Kitapta, beta.3'ten sonraki sürümden itibaren Zebra'ın Zallet için tek Zincir arka ucu olacağı belirtilir. Aşağıda açıklanan Zaino arka ucu, beta.3 ve daha eski sürümler için geçerlidir.

---

## Başlarken

Resmî kurulum yöntemleri (Debian paketleri, Docker, sürüm ikili dosyaları) [installation guide](https://zcash.github.io/zallet/guide/installation/index.html) içinde yer alır. Sürüm arşivlerinin adları `zallet-v<version>-linux-<amd64|arm64>.tar.gz` biçimindedir ve `zallet` ile `zallet-zebra` dosyalarını içerir. Docker imajları `zodlinc/zallet` olarak yayımlanır.

Yeni cüzdan oluşturmak için temel akış:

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

`[indexer]`'ı yerel `zebrad` JSON-RPC uç noktasına `validator_address` ile yönlendirin. Bu seçenek gereklidir ve varsayılan olarak localhost değerini kullanmaz. zebra arka ucu ayrıca `[indexer.read_state_service]` ile aynı makinede bulunan ve `indexer` özelliğiyle derlenmiş bir `zebrad` 7.0.0 veya üzerini gerektirir. Böylece Zallet Zincir durumunu doğrudan okuyabilir. `indexer.db_path` yalnızca kaldırılmış olan Zaino arka ucunu yapılandırıyordu; artık bu seçenek yok sayılır ve bir uyarı verilir.

Tekrarlanabilir imajlar [StageX](https://codeberg.org/stagex/stagex/) ile oluşturulabilir (Docker 25+, containerd imaj deposu, GNU Make).

---

## zcashd'dan geçiş

Bakiyeleri doğrulayıp geri yüklemeyi denediğinizi onaylayana kadar eski `zcashd` veri dizinini saklayın.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` yalnızca `zcashd-import` özelliği etkinleştirilmiş derlemelerde bulunur. `wallet.dat`'ü okumak için `zcashd`'ın kullandığı sürüm olan **Berkeley DB 6.2** içindeki `db_dump` gerekir.

Operatörler için adım adım notlar: [Migration Guide: zcashd ile Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Zallet'ın diğer yazılımlarla ilişkisi

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ne olduğu | Tam düğüm RPC cüzdanı | Korumalı işlemleri önceleyen cüzdan sunucusu | Son kullanıcı cüzdanları | Konsensüs düğümü | Dizinleyici / lightwalletd alternatifi |
| Yerini aldığı | `zcashd` cüzdanı | Tak-çalıştır `zcashd` klonu değildir | Mobil/masaüstü uygulamalar | `zcashd` düğümü | `lightwalletd` |
| Yerel düğüm gerektirir mi? | Evet | Evet (varsayılan olarak Zebra) | Hayır (hafif istemci) | Düğümün kendisidir | Evet |
| zcashd RPC uyumluluğu | Uyumluluk yolu olarak tasarlanmıştır | Yalnızca seçilmiş küçük bir alt küme | Uygulanamaz | Kısmi / Zakura uyumluluk kipi | Farklı API |
| Saklama modeli | Operatör anahtarları `wallet.db` içinde tutar | Tohumla kurtarılabilen sunucu | Kullanıcının cihazındaki anahtarlar | Cüzdanı yoktur | Anahtarı yoktur |

Zallet ve **zecd**, Zebra'ün önünde birlikte çalışabilir. Zallet'ı, `wallet.dat`'dan geçiş yolu ve `z_*` cüzdan arayüzü gerektiğinde seçin. Korumalı işlemleri önceleyen ve açıkça `zcashd` klonu olmayan bir sunucu istiyorsanız zecd'ı seçin.

[zallet.io](https://www.zallet.io/) adresinde aynı adı kullanan ayrı bir tüketici ürünü vardır. O uygulama bu proje değildir.

---

## İlgili sayfalar

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura ve kullanımdan kaldırılan `zcashd` düğümü
- [Zebra Full Node](/zcash-tech/zebra-full-node) — düğümün Zallet varsayılan arka ucunun okuduğu yazılım
- [Zakura Node](/zcash-tech/zakura-node) — alternatif doğrulayıcı düğüm
- [Zaino](/zcash-tech/zaino) — dizinleyici ve hafif istemci sunucusu (beta.4'ten itibaren Zallet arka ucu değildir)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet compose yığını
- [zecd](/zcash-tech/zecd) — librustzcash üzerinde başka bir cüzdan sunucusu tasarımı
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — korumalı cüzdanların Zincir'i nasıl taradığı
- [Viewing Keys](/zcash-tech/viewing-keys)

## Kaynaklar

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
