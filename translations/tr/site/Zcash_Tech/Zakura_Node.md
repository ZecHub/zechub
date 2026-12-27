<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zakura Düğümü

Zakura, ölçeklenebilirlik için geliştirilmiş, Zcash için ücretsiz ve açık kaynaklı bir tam düğüm uygulamasıdır. [Zebra](/zcash-tech/zebra-full-node) temel alınarak çatallanan ve **Valar Group** ile **Project Tachyon** arasındaki iş birliğiyle geliştirilen Zakura, çok daha hızlı eşitleme, yerel blok budama ve eski `zcashd` araçları için bir uyumluluk katmanı sunar. 1.0.0 sürümü 15 Temmuz 2026'da yayımlandı; 1.7.0 sürümüne (22 Ekim 2026) ise NU7 desteği eklendi. Yeni sürümler sık yayımlandığından güncel sürüm için [Zakura sürümlerini](https://github.com/zakura-core/zakura/releases) kontrol edin. O tarihten bu yana sürümler hızlı bir şekilde yayımlandı: 1.7.0 (22 Ekim 2026), NU7 özelliğini Ana Ağ'da etkinleştirdi ve 1.8 serisi de kasım ayında yayımlandı.

---

## Kısaca

- Zakura, Zebra temel alınarak çatallanan, Rust ile yazılmış ve onunla konsensüs uyumluluğuna sahip bir Zcash tam düğümdür.
- NU7, 6 Kasım 2026'da etkinleştirildi. Ana Ağ düğümlerinde Zakura 1.7.0 veya üzeri ya da Zebra 7.0.0 veya üzeri sürümün yüklü olması gerekiyordu.
- Projenin kendi verilerine göre yerel blok budama ve yayımlanan anlık görüntüler, disk kullanımını ve eşitleme süresini azaltıyor.
- İsteğe bağlı bir uyumluluk kipi, eski zcashd RPC arayüzünü yeniden sunuyor.
- Deneysel P2P aktarımı varsayılan olarak kapalıdır ve henüz üretim kullanımı için yeterince sağlamlaştırılmamıştır.

---

## Zakura Nedir?

Zakura, ölçekli üretim kullanımı için en başından itibaren tasarlanmış bir Zcash tam düğümdür. Zebra ile konsensüs uyumluluğunu paylaşır; yani aynı Zcash protokol kurallarını doğrular ve izler. Ancak Zakura, Zcash tam düğüm çalıştırmanın önündeki engelleri azaltmayı amaçlayan önemli mühendislik iyileştirmeleri sunar.

Proje, **Project Tachyon** (Zcash'ın özgün kriptografi mühendislerinden biri olan Sean Bowe liderliğinde) ile **Valar Group** (Dev Ojha liderliğinde) arasındaki ortak bir çalışmadır. Ekipler birlikte yeni nesil Zcash protokol iyileştirmelerine odaklanıyor ve Zakura bu çalışmalar için referans düğüm görevi görüyor.

---

## Temel Özellikler

### 5 Kat Daha Hızlı Zincir Eşitlemesi

Zakura, Zebra'e kıyasla blokzincir eşitlemesini yaklaşık 5 kat daha hızlı gerçekleştirir. Bu sayede, bir düğümü hızla çalıştırması veya kesinti sonrasında yeniden devreye alması gereken operatörler için çok daha kullanışlıdır.

### Anlık Görüntülerle Başlatma

Zakura, ilk eşitleme süresini kısaltan önceden oluşturulmuş Zincir anlık görüntüleri yayımlar. Aşağıdaki süreler projenin kendi verileridir:

| Bootstrap Yöntemi | Süre |
|-----------------|------|
| Arşiv anlık görüntüsü | ~37 dakika |
| Budanmış anlık görüntü | **2 dakikadan kısa** |
| Zebra (tam eşitleme) | ~20 saat |

Budanmış anlık görüntüler yaklaşık **11 GB** boyutundadır ve düğümün başlangıçta yüklenmesini, ilk bloktan eşitlemeye kıyasla **680 kat hızlandırır**.

### Yerel Blok Budama

Zakura, yapılandırılabilir blok budamayı destekler ve düğüm operatörlerinin saklanacak Zincir geçmişi miktarını belirlemesine olanak tanır. Böylece, depolama alanı kısıtlı donanımlarda tam düğüm çalıştırmak mümkün olur. Bu özellik, Zincir geçmişinin tamamına ihtiyaç duymayan doğrulayıcılar, geliştiriciler ve altyapı sağlayıcıları için kullanışlıdır.

### zcashd RPC Uyumluluk Kipi

Zakura, eski `zcashd` JSON-RPC arayüzünü yeniden sunan bir uyumluluk kipi içerir. `zcashd` RPC'lerine bağlı mevcut cüzdanlar, borsalar ve entegrasyonlar, kod değişikliği gerektirmeden Zakura'e geçebilir.

### Deneysel P2P Aktarım Katmanı

Zakura, şu anda **varsayılan olarak kapalı** olan yeni nesil bir eşler arası aktarım katmanıyla birlikte gelir. Etkinleştirildiğinde şu hedeflere odaklanır:

- Ağ genelinde en kötü durumlarda bile 500 ms'nin altında blok yayılımı
- Daha verimli işlem aktarımı için mempool birleştirme

README, bu katmanda bilinen hizmet engelleme saldırısı riskleri olduğunu ve henüz üretim kullanımı için yeterince sağlamlaştırılmadığını belirtiyor. 1.7.0 sürümünde, Zakura tarafından yönetilen QUIC aktarımına (`zakura-quic`) geçildi. Önceki sürümler bu aktarıma yalnızca eski Zcash protokolü üzerinden bağlanır.

Bu katman, Project Tachyon kapsamında geliştirilmekte olan gelecekteki Zcash ağ düzeyi iyileştirmelerinin bir ön izlemesidir.

### NU7 ve Ironwood

Zakura, 28 Temmuz 2026'da ana ağda etkinleştirilen Ironwood (NU6.3) ile uyumludur. 22 Ekim 2026'da yayımlanan 1.7.0 sürümü, NU7 özelliğini 3.543.405. blokta ana ağda etkinleştirir. Sürüm notlarına göre eski sürümler, NU7 öncesinde özellikle durdurulur ve eski zcashd uyumlu yan servisler NU7 etkinleştirildiğinde Zincir'i izlemeyi bırakır. Önceki sürüm serisi için ana ağ desteğinin sona ereceği blok 3.640.098'dir; bu tarihin 4 Aralık 2026 (UTC) olması tahmin edilmektedir.

#### 1.7.0 Sürümüne Yükseltme

Sürüm notlarında, düğümün başlatılmasını engelleyebilecek değişiklikler listelenmiştir. Yükseltmeden önce bunları kontrol edin:

- `[network.zakura]` altındaki `nat_traversal = true` ve `qlog_dir` artık başlangıçta hataya neden oluyor. `nat_traversal` değerini false olarak ayarlayın veya bu ayarı kaldırın.
- `tracing.endpoint_addr` kaldırıldı. Bunun yerine, başlangıçtan önce `tracing.filter` ayarını yapın.
- Hafta, ay veya yıl cinsinden süreler kabul edilmez. Süreleri gün veya daha küçük birimlerle belirtin.
- Yapılandırma bölümleri olarak kullanılan `rpc = []` gibi TOML dizileri kabul edilmez.
- Günlük hedefleri `iroh` değerinden `zakura_quic` değerine değişiyor; bu nedenle izleme filtrelerinizi güncelleyin.
- Budanmış veritabanları artık şeffaf adres ve harcayan dizinlerini saklamaz. Bu durumda adres bakiyesi, UTXO ve geçmiş sorguları açık bir kullanılamıyor hatası döndürür. Veritabanı yükseltmesi yerinde yapılır ve eski ikili dosyalar yükseltilmiş durumu açamaz.

Kaynak: [Zakura 1.7.0 sürüm notları](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---

## Zakura Common: Daha Hızlı Cüzdan Kriptografisi

Ağustos 2026'da Zakura ekibi, Zcash cüzdanlarının ve düğümlerinin kullandığı kriptografi kitaplıklarının hızlandırılmış çatallarından oluşan Zakura Common'ı yayımladı. Zakura, 1.3.0 sürümünde yeni teknoloji yığınına geçti ve Vizor Wallet, bunu entegre eden ilk cüzdanlar arasında yer alıyor.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Zakura'ın kendi kıyaslama sonuçlarına göre:

| İşlem | Hızlanma |
|--|--|
| Mobil cihazda kanıt oluşturma | 14 kattan fazla (masaüstünde: 5 kattan fazla) |
| Sinsemilla karma işlemi | 21 kattan fazla |
| zk-SNARK doğrulaması | 4–8 kat |
| Deneme amaçlı şifre çözme | 1,5 kattan fazla |

Kullanıcıların en çok fark edeceği değişiklik bekleme süresidir. Eskiden özel bir işlem oluşturmak bir cüzdanda 3 saniyeden uzun sürüyordu. Zakura Common ile bu süre çoğu durumda 200 ms'nin altına inebilir. Bu, ağın işlemi onaylama süresi değil, cihazınızın işlemi hazırlamak için harcadığı süredir.


---

## Zakura Diğer Zcash Düğümleriyle Nasıl Karşılaştırılır?

Aşağıdaki karşılaştırma, Zakura projesinin düğümlere ilişkin kendi açıklamasını temel alır.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Dil | C++ (Bitcoin'dan çatallanmıştır) | Rust | Rust (Zebra temel alınarak çatallanmıştır) |
| Durum | Kullanımdan kaldırıldı | Aktif | Aktif (v1.0.0 Tem 2026; v1.8.8 Kas 2026) |
| Eşitleme hızı | Başlangıç düzeyi | Referans | Neredeyse 5 kat daha hızlı (proje verisi) |
| Blok budama | Hayır | Hayır | Evet |
| Anlık görüntüyle başlatma | Hayır | Hayır | Evet (2 dakikadan kısa) |
| Deneysel P2P | Hayır | Hayır | Evet (isteğe bağlı) |

---

## Başlarken

İndirme seçenekleri, anlık görüntüler ve yapılandırma belgelerine şuradan ulaşabilirsiniz:

- **İndirme ve kurulum kılavuzu:** [zakura.com/download](https://zakura.com/download/)
- **Zincir anlık görüntüleri:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Kaynak kodu:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Sürüm notları:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Hafif Cüzdanlara Hizmet Sunma

Zakura, hafif cüzdan sunucusu değildir. Hafif cüzdanların kullandığı gRPC protokolü olan `CompactTxStreamer`'i uygulamaz; dolayısıyla Zodl (eski adıyla Zashi) gibi bir cüzdan doğrudan `zakurad`'e bağlanamaz. Hafif cüzdanlara hizmet sunmak için önünde aşağıdakilerden birini çalıştırın:

- [Zaino](/zcash-tech/zaino) (tercih edilen)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), Zcash Labs'in dizinleyicisi ve hafif cüzdan sunucusu. Bu sunucu, Zincir verilerini kendi sürecine gömülü bir Zakura düğümünden veya JSON-RPC üzerinden uzaktaki bir düğümden okur.

Zakura'in kendi dizinleyici gRPC'si (`[rpc]` bölümündeki `indexer_listen_addr`, varsayılan olarak kapalı) ayrı bir arayüzdür: Kendi çalıştırdığınız güvenilir yazılımlar için blok, mempool ve Zincir ucu akışları sunar; hafif cüzdan protokolü değildir. Düz metin bağlantılara yalnızca döngüsel geri besleme adresinde izin verilir; diğer tüm adresler için karşılıklı TLS gerekir ([yapılandırma başvurusu](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Çalıştırmadan Önce

1.8 sürüm notlarında operatörlerin gözünden kaçabilen birkaç konu yer alıyor:

- **Sürümlerin kullanım süresi dolar.** Her Zakura sürümünün desteğinin sona ereceği bir blok yüksekliği vardır ve o sürümü çalıştıran Ana Ağ düğümü bu blokta durur. 1.8.x sürümleri için “3.643.309. blokta, yaklaşık 3 Aralık 2026'da Ana Ağ desteği sona erecek” deniyor; yükseltme uyarıları yaklaşık 3 gün öncesinde başlıyor ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Bu tarihten önce en yeni sürümü kontrol edin ve yükseltme planınız yoksa betiklerde veya dağıtım şablonlarında eski bir sürüme sabitlenmeyin.
- **1.8.0'dan itibaren x86-64 CPU gerekir.** Sürüm ikili dosyaları ve Docker imajları BMI2/ADX yönergelerini kullanır; bu da Intel Broadwell, AMD Zen veya daha yeni bir işlemci gerektiği anlamına gelir. Daha eski işlemcilerde `zakurad`, eksik uzantıları belirten bir hatayla başlangıçta kapanır. Bu makinelerde çalıştırmak için `--features portable` ile kaynak kodundan derleyin ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Eski oluşturulmuş yapılandırmalar ve yerel P2P.** `zakurad generate` daha önce `peer_memory_budget_bytes = 8589934592` (8 GiB) değerini yazıyordu. 1.8.3'ten bu yana bu değer, yerel P2P bağlantı sayısının yaklaşık yarıya düşmesine neden oluyor; 4 GiB veya daha az bellek ise yerel P2P çalıştıran bir düğümün başlatılmasına izin vermiyor. `[network.zakura] peer_memory_budget_bytes` değerini en az 15 GiB olarak artırın veya yeni 15 GiB varsayılanını kullanmak için satırı silin ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **Durum araçları `zakurad` içine taşındı.** 1.8.3'ten bu yana bağımsız `zakura-prune-state` ve `zakura-rollback-state` ikili dosyaları, Docker içindekiler de dahil olmak üzere artık dağıtılmıyor. Bunun yerine `zakurad prune-state` ve `zakurad rollback-state` kullanın. Aynı bağımsız değişkenleri alırlar ancak `zakura.toml` yüklerler; bu nedenle belirli bir durum dizinini belirtmek için `--cache-dir` kullanın.

---

## İlgili Sayfalar

- [Zebra Tam Düğüm](Zebra_Full_Node.md) — yukarı akıştaki Zcash tam düğüm Zakura bu projeden çatallanmıştır
- [Zaino Dizinleyici](Zaino.md) — Zebra doğrulayıcısından Zincir verilerini okuyan, Rust tabanlı bir dizinleyici
- [Tam Düğümler](/zcash-tech/full-nodes) — Zcash tam düğüm seçeneklerine genel bakış
- [Hafif Cüzdan Düğümleri](Lightwallet_Nodes.md) — hafif istemci alternatifleri

## Kaynaklar

- [Zakura Tanıtımı](https://zakura.com/announcements/introducing-zakura/) — duyuru
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura Web Sitesi](https://zakura.com/)
- [Zakura X/Twitter](https://x.com/ZakuraZcash) hesabında
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Common duyurusu](https://zakura.com/announcements/zakura-common/)
