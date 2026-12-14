# Zinder Dizinleyicisi (indexer)

Zinder, Rust ile yazılmış ve Zcash Foundation tarafından yayımlanmış, kendi sunucunuzda barındırabileceğiniz bir Zcash dizinleyicisidir. Zinciri bir Zebra veya Zakura tam düğümünden bir kez okur, Zincirin tutarlı bir görünümünü saklar ve bu görünümü aynı anda birden çok cüzdana, uygulamaya ve blok gezginine sunar. Mevcut hafif cüzdanlar, lightwalletd ile uyumlu bir adaptör üzerinden ona erişebilir. Zcash Foundation, 1 Aralık 2026'da herkese açık Mainnet ve Testnet uç noktalarını kullanıma açtı; böylece cüzdanlar ve uygulamalar, kendi sunucularında barındırmadan Zinder adresine bağlanabilir.

> **Zinder alfa aşamasındadır.** Kendi README dosyasında yerel API'nin, lightwalletd uyumluluk arayüzünün, depolama düzenlerinin ve dağıtım mimarisinin değişeceği; sürüm etiketi taşıyan bir yayının kararlılık güvencesi olmadığı belirtilir. Tam sürümleri sabitleyin ve uyumluluğu bozan yükseltmelere hazırlıklı olun.

## Kısaca

* **Zebra** veya **Zakura** Zinciri doğrular. **Zinder**, düğümün elindeki verileri dizinler ve istemcilere sunar.
* İki bağlantı yolu vardır: Zinder ürününün kendi `WalletQuery` gRPC API'si ve lightwalletd ürününün `CompactTxStreamer` protokolünü kullanan ayrı bir adaptör. Böylece lightwalletd için geliştirilmiş cüzdanlar, kod değişikliği olmadan ona bağlanabilir.
* Her okuma, tek bir Zincir durumuna (“epoch”) sabitlenir; böylece bir eşitleme grubu, birbiriyle yarışan iki Zincir ucundan gelen verileri karıştırmaz. Anahtarlar ve korumalı tarama cüzdanda kalır.
* Tek bir düğüm çalıştırıp çok sayıda kullanıcıya hizmet veren bir operatör için tasarlanmıştır. Herkese açık uç noktaları kendi TLS, kimlik doğrulama ve hız sınırlarınızın arkasına yerleştirin. Foundation ayrıca hem lightwalletd protokolü hem de yerel API için herkese açık TLS uç noktaları işletir.
* Sürümler hızla yayımlanır (10–14 Kasım 2026 arasında 0.7.0'dan 0.12.0'a) ve bunların birçoğu uyumluluğu bozmuştur. Her yükseltmeden önce değişiklik günlüğünü okuyun.
* Foundation'ın Mainnet karşılaştırmalı ölçümlerinde Zinder, Go lightwalletd ürününe göre eşzamanlı geri yüklemede yaklaşık 8 kat iş hacmine ulaştı ve dizinini 42 dakikada oluşturdu (Go lightwalletd ürününden yaklaşık 6 kat hızlı).

## Zinder sistemde nereye oturur?

Hafif cüzdanlar tam düğümle doğrudan iletişim kurmaz. Kompakt blokları, ağaç durumlarını ve işlem verilerini bir dizinleyiciden isterler (bkz. [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes)). Zcash ekosisteminde artık bunu yapabilen birkaç dizinleyici vardır:

| Dizinleyici | Dil | Sorumlu | Bağlandığı düğüm | Notlar |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / Zcash topluluğu | Zebra veya zcashd | İlk hafif cüzdan sunucusu |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra veya zcashd | Z3 yığınında isteğe bağlı dizinleyici profili |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Gömülü Zakura düğümü | Bkz. [Zaino ve Ztreamer karşılaştırmalı ölçümü](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 veya Zakura 1.9.0 (arşiv düğümü) | Alfa aşamasında. Yerel API, bir lightwalletd adaptörü ve isteğe bağlı blok gezgini sorguları. Herkese açık uç noktaları çalışır durumda. |

Zinder belgeleri, hangi durumlarda uygun bir seçim olduğunu açıkça anlatır: Zincir erişiminin tek bir cüzdan sürecinden bağımsız kalması, birden çok bağımsız kullanıcıya hizmet vermesi veya herhangi bir cüzdanın kodundan ayrı tutulması gerektiğinde en güçlü seçenektir. Tek bir cüzdana sıkı biçimde bağlı bir sistemde gömülü dizinleyici daha basit olabilir. Yalnızca düğümün zaten sahip olduğu verilere ihtiyaç duyan bir kullanıcı ise doğrudan Zebra RPC'sini kullanabilir.

## Nasıl oluşturulmuştur?

Zinder, bir çekirdek ve eklentilerden oluşur. Çekirdek, Zinciri bir düğümden bir kez okur, esas dizini oluşturur ve yeniden düzenlemeler (reorg) dahil yeni bloklar geldikçe dizini doğru tutar. Cüzdan, blok gezgini veya başka bir uygulamayla iletişim kuran her bileşen aynı dizinden okuyan bir eklentidir: lightwalletd eklentisi `CompactTxStreamer` protokolünü kullanır, yerel `WalletQuery` API'si daha zengin özellikler sunar, isteğe bağlı blok gezgini / CipherScan eklentileri ise ek arayüzler sağlar. İstenen sayıda eklenti tek bir dizini paylaşabilir.

Zinder, işleri her biri tek bir görev üstlenen ayrı süreçlere böler:

| Çalışan bileşen | Görev |
|:--|:--|
| `zinder-ingest` | Esas Zincir deposuna (RocksDB) yazan tek bileşen. Düğümü izler, yeniden düzenlemeleri işler ve canlı mempool durumunu güncel tutar |
| `zinder-projector` | Cüzdan deposuna yazan tek bileşen. Zincirin cüzdana yönelik görünümünü oluşturur ve güncel tutar |
| `zinder-query` | Yerel `WalletQuery` gRPC API'sini sunar |
| `zinder-compat-lightwalletd` | Aynı veriler üzerinden lightwalletd ürününün `CompactTxStreamer` API'sini sunar |

İsteğe bağlı blok gezgini katmanı (`zinder-explorer` ve `ExplorerQuery`), blok özetlerini, işlem ayrıntılarını, mempool görünümlerini ve aramayı sunar. İsteğe bağlı bir adaptör de CipherScan blok gezgininin REST ve WebSocket API'sini sunar. İkisi de sürüm imajlarına dahil değildir.

Her çalışan bileşen `/healthz`, `/readyz` ve `/metrics` uç noktalarını sunar. Okuyucular, yalnızca Zincir deposu ve cüzdan deposu kopyaları tam olarak aynı Zincir durumunu gösterdiğinde hazır olduklarını bildirir.

Tarayıcı cüzdanları doğrudan bağlanabilir: Her gRPC API'si varsayılan olarak gRPC-Web kabul eder ve `cors_origins` ayarlandığında tarayıcılara hizmet verir. Düğüm erişilemez durumdayken dizinleyici depolanmış verilere yönelik sorguları yanıtlamayı sürdürür ve sertifikalandırılmış düğümler arasında veri alma ve yayınlama için yedek düğüme geçişi destekler. Arşiv düğümüyle yapılan ilk oluşturmadan sonra budanmış bir düğümü izleyebilir; tüm blokları saklayacak şekilde oluşturulmuş bir depo, geçmişin tamamını sunmaya devam eder.

## Bağlanma yolları

### Foundation'ın herkese açık uç noktaları

Zcash Foundation, herhangi bir dağıtım yapmadan kullanabileceğiniz herkese açık TLS uç noktaları işletir:

| Geliştirdiğiniz ürün | Mainnet | Testnet |
|:--|:--|:--|
| lightwalletd protokolünü kullanan bir cüzdan | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Zinder ürününün yerel API'sini kullanan bir uygulama | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Cüzdanınız sunucu seçmenize izin veriyorsa lightwalletd URL'sini girin ve cüzdanı her zamanki gibi kullanın.

* **Mevcut hafif cüzdanlar**, lightwalletd entegrasyonlarını koruyup `zinder-compat-lightwalletd` adresine bağlanabilir. Zinder belgeleri, protokol uyumluluğu ile cüzdan desteğini birbirinden ayırır: Adı belirtilen bir cüzdan, yalnızca güncel sürümü uçtan uca sertifikasyondan geçtikten sonra destekleniyor sayılır. 0.10.0 sürümü, Zingo ürününün eşitleme yapabilmesi için `GetLightdInfo` protokol sürümü alanını düzeltti.
* **Yerel istemciler**, tek bir duruma sabitlenmiş okumalar, kompakt bloklar, Zincir ve mempool olay akışları ile türü belirtilmiş ret nedenlerini içeren yayınlama sonuçları için `zinder-query` API'sini çağırır.
* **Rust uygulamaları**, depolama yığınını bağlamadan `zinder-query` ürününe bağlanan ve öncelikle uzak bağlantı için tasarlanmış bir SDK olan `zinder-client` crate'ini kullanır.
* **Blok gezginleri ve arka uçlar**, cüzdan sorgularını isteğe bağlı `ExplorerQuery` katmanıyla birleştirir.

## Çalıştırma

Kaynak projenin hızlı başlangıç kılavuzu, önce [Z3 yığını](/zcash-tech/z3-stack) ile bir düğüm, ardından Zinder deposundan Docker Compose ile Zinder başlatır:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Mainnet ve bir Zakura düğümü için ortam dosyaları (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) aynı yerde bulunur. Compose dosyası, 0.11.0 sürümünden beri Z3 kullanıldığını varsaymaz: Ortam dosyasında düğümün ağı, cookie birimi ve RPC adresi belirtilmelidir.

Varsayılan ana makine portları (Testnet için 10000 eklenir):

| Hizmet | Mainnet | Testnet |
|:--|:--|:--|
| Yerel `WalletQuery` gRPC | 9102 | 19102 |
| lightwalletd ile uyumlu gRPC | 9067 | 19067 |
| Hazır olma durumu: veri alma / yansıtma / sorgu / uyumluluk | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Her iki cüzdan portu da yalnızca yerel geri döngü arayüzünü dinler. Şunlarla kontrol edin:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Diğer dağıtım yolları:

* **`ghcr.io/zcashfoundation/` üzerindeki sürüm imajları**: Dört çalışan bileşenin yanı sıra `zinder-wallet-serving` (tek birimi tek bir konteynere bağlayabilen ana makineler için veri alma, yansıtma ve yerel sorguyu tek konteynerde birleştirir; lightwalletd adaptörü yoktur) ve `zinder-canonical-runtime` (yalnızca veri alma).
* **x86-64 için Linux çalıştırılabilir dosyaları** (x86-64-v3 CPU gerektirir) ve AArch64 çalıştırılabilir dosyaları; glibc 2.34 veya daha yeni bir sürüm gerekir. Debian 12, sertifikalandırılmış temel sistemdir. Her sürümde bir SBOM ve imzalı SLSA kaynak doğrulama kaydı bulunur.

### Düğümün sağlaması gerekenler

* Bir **arşiv düğümü**. `zinder-ingest`, 0.11.0 sürümünden beri budanmış bir düğüme bağlandığında başlamayı reddeder. İlk oluşturmadan sonra Zinder budanmış bir düğümü izleyebilir; düğümün sonradan budadığı işlemlerin gövdelerini yalnızca tüm blokları saklayacak şekilde oluşturulmuş bir depo sunabilir.
* Zebra **7.1.0** veya Zakura **1.9.0**. Sürüm dağıtım hatları bu iki düğüm sürümünü sertifikalandırır.
* `zinder-wallet-serving` imajı için düğümün **dizinleyici gRPC uç noktası** (`ZINDER_NODE__INDEXER_GRPC_ADDR`, Zebra ürününün `indexer_listen_addr` uç noktası; Mainnet'te port 8155). Yerel geri döngü dışındaki bir adreste çalışan Zakura dizinleyicisi karşılıklı TLS gerektirir; Zinder bunu 0.11.0 sürümünden beri destekler.
* Yedek düğüme geçiş desteklenir: Dizinleyici, düğüm erişilemez durumdayken depolanmış verilere yönelik sorguları yanıtlamayı sürdürür ve veri alma ile yayınlama işlemlerini sertifikalandırılmış düğümler arasında başka bir düğüme aktarabilir.

### Mainnet için kapasite planlaması

Cüzdan sunma operasyon kılavuzuna göre:

* En az **8 GB bellek**. Ölçülen en yüksek kullanımlar: veri alma yaklaşık 2,6 GiB, oluşturma sırasında yansıtma yaklaşık 2,7 GiB, sorgu en fazla yaklaşık 1,4 GiB.
* Mainnet cüzdan deposu oluşturulurken birimde yaklaşık **130 GB boş alan** bulundurun.
* Başlangıç bloğundan itibaren yapılan ölçümlü bir Mainnet oluşturması, Zincir deposu için yaklaşık **dört saat** (geçici kullanım yaklaşık 310 GB), cüzdan deposu için **iki saatten fazla** sürdü. Dağıtımla gelen oluşturma süre sınırları yalnızca Testnet için uygundur: Mainnet için bunları en az 24 ve 12 saate çıkarın; aksi halde oluşturma yeniden başlar ve hiç bitmez. Foundation'ın daha sonraki karşılaştırmalı ölçümlerinde, hizmet vermeye hazır tam bir dizinin 42 dakikada oluşturulduğu görüldü.

## Bilinmesi gereken sürüm notları

| Sürüm | Tarih | Operatörler için değişiklik |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | Varsayılan yeniden düzenleme penceresi, Zebra 7 ve Zakura ürünlerinin blokları kesinleştirdiği derinlik olan 1000 bloğa çıkarıldı. Geri alınamaz: Eski sürümler bu genişletilmiş depoları açamaz |
| 0.9.0 | 2026-11-12 | Yeni `zinder-wallet-serving` ve `zinder-canonical-runtime` imajları |
| 0.10.0 | 2026-11-13 | **NU7 bloklarını çözümleyen ilk sürüm.** 0.9.0 ve önceki sürümler ilk NU7 bloğunda durur. Yerel protokol revizyonu 8: Veri alma ve sorgu bileşenlerini birlikte, yerel istemcileri de onlarla birlikte yükseltin |
| 0.11.1 | 2026-11-14 | Zakura 1.8.6, Zebra 7.0.0 ile birlikte sertifikalandırıldı; düğümün dizinleyicisine karşılıklı TLS eklendi; budanmış düğümler reddedildi. 0.11.0 yalnızca crate'ler olarak yayımlandığı için 0.11.1'i dağıtın |
| 0.12.0 | 2026-11-14 | Hazır olma durumu ve kapanış düzeltmeleri; blok gezgini için geçmiş olayların yeniden işlenmesi hızlandırıldı ve disk alanı azaldığında duraklatılıyor |

Daha sonraki sürümler (1 Aralık 2026'daki Mainnet açılışı civarında) herkese açık uç noktalar için hazır olma durumu denetimini, yedek düğüme geçişi, tarayıcı/gRPC-Web desteğini ve ölçülen performans özelliklerini ekledi. Yükseltmeden önce her zaman değişiklik günlüğünü okuyun.

## Sık yapılan hatalar

**Üretim ortamına hazır yazılım olarak görmek.** Proje kendisini alfa aşamasında olarak tanımlar. Kendi ifadesiyle, yerel bir Compose dağıtımının başarılı görünmesi “tek başına üretim sertifikası değildir”.

**Budanmış bir düğüme bağlamak.** Veri alma bileşeni başlangıçta kapanır. İlk oluşturma için bir arşiv Zebra veya Zakura düğümü kullanın.

**gRPC portlarını doğrudan erişime açmak.** Her iki cüzdan portunun da yalnızca yerel geri döngü arayüzünü dinlemesinin bir nedeni vardır. Bunları internete açmadan önce denetiminizdeki bir proxy üzerinde TLS, kimlik doğrulama, hız sınırları ve kotalar uygulayın. İhtiyaçlarınızı karşılıyorsa Foundation'ın herkese açık uç noktalarını tercih edin.

**Çalışan bileşenleri tek tek yükseltmek.** Birkaç sürüm, yerel protokol revizyonunu veya depo biçimini değiştirir. Zinder hizmetlerini birlikte yükseltin ve aynı geçiş sırasında yerel istemcileri güncelleyin.

**Protokol desteklendiği için cüzdanın da desteklendiğini varsaymak.** lightwalletd adaptörü protokolü kullanır, ancak Zinder, adı belirtilen bir cüzdan için yalnızca o cüzdanın güncel sürümü uçtan uca sertifikalandırıldıktan sonra destek sunduğunu belirtir.

## İlgili sayfalar

* [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) — hafif cüzdan sunucusunun ne yaptığı ve neleri görebildiği
* [Zaino](/zcash-tech/zaino) — Zingo Labs ürününün Rust dizinleyicisi
* [Dizinleyici Karşılaştırmalı Ölçümü: Zaino ve Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Z3 Yığını](/zcash-tech/z3-stack) — Zinder hızlı başlangıç kılavuzunda kullanılan Zebra + Zallet düğüm kurulumu
* [Zebra Tam Düğümü](/zcash-tech/zebra-full-node) ve [Zakura Düğümü](/zcash-tech/zakura-node) — Zinder tarafından sertifikalandırılan iki düğüm

## Daha fazla bilgiyi nereden edinebilirim?

* [Zinder GitHub kod deposu](https://github.com/ZcashFoundation/zinder)
* [Zinder sürümleri](https://github.com/ZcashFoundation/zinder/releases) ve [değişiklik günlüğü](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Zinder nasıl çalışır?](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Zinder dağıtımı](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) ve [sanal makinede dağıtım](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Foundation duyurusu (1 Aralık 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Herkese açık performans sonuçları](https://perf.zinder.zfnd.org/)

**Son güncelleme:** Aralık 2026
