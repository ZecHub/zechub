<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino İndeksleyici (indexer)

## Özet

* **Zebra**, Zcash Zincirini doğrular.
* **Zaino**, Zebra Zincir verilerini indeksler ve istemcilere yönelik API’ler sunar.
* **Zallet**, Z3 yığınındaki cüzdan bileşenidir. Varsayılan Z3 kurulumunda Zallet doğrudan Zebra ile iletişim kurar ve bağımsız Zaino hizmetini gerektirmez.
* Bağımsız Zaino hizmeti, operatörlerin lightwalletd ile uyumlu bir gRPC uç noktasına, JSON-RPC vekil sunucusuna veya hafif cüzdanlar, blok gezginleri, faucet’ler ve benzeri hizmetler için altyapıya ihtiyaç duyduğu durumlarda kullanışlıdır.
* Zaino, 0.6.0 sürümünde Ironwood (NU6.3) desteği ekledi. Sürüm notlarında NU7'ten söz edilmiyor; bu nedenle çalıştırmadan önce en son sürümü kontrol edin.

## Temel Açıklama

Zaino, Zcash blokzinciri için bir Rust indeksleyicisidir. Zincir verilerini bir Zebra tam düğümünden okur. Zebra'i istemcilere yönelik her indeksin sorumluluğunu üstlenmek zorunda bırakmadan, cüzdanların, blok gezginlerinin, faucet’lerin ve diğer hizmetlerin ihtiyaç duyduğu verileri sunar.

### Zaino Ne Yapar?

Zaino, Zebra ile istemci yazılımları arasında yer alır. Zebra, konsensüs düğümüdür: Zcash blokzincirini indirir, doğrular ve takip eder. Zaino, Zincir verilerinin kaynağı olarak Zebra'i kullanır ve ardından istemci uygulamalarının verimli bir şekilde sorgulayabileceği indekslenmiş görünümler hazırlar.

Bu ayrım, rollerin net olmasını sağlar:

| Bileşen | Rol |
|:--|:--|
| Zebra | Tam düğüm ve doğrulayıcı |
| Zaino | İndeksleyici ve istemcilere yönelik API hizmeti |
| Zallet | Cüzdan hizmeti |
| lightwalletd | Zaino'ün yerini almak veya onu tamamlamak üzere tasarlanmış eski hafif cüzdan sunucusu |

Zaino; hafif istemciler, tam istemciler veya cüzdanlar ve blok gezginleri için işlevler sağlar. Son kesinleşmiş Zincire, kesinleşmemiş en iyi Zincire ve Zebra'in tuttuğu bellek havuzu verilerine erişim sunar.

### Mevcut Zcash Stack İçindeki Yeri

Mevcut Z3 yığını, Zebra, Zallet ve isteğe bağlı Zaino etrafında oluşturulmuştur.

Varsayılan Z3 dağıtımında Zebra ve Zallet birlikte çalışır. Zallet, Zaino'ün indeksleyici kitaplıklarını içerir ve Zebra'ün JSON-RPC arayüzüne bağlanır. Bu nedenle yalnızca yerel bir cüzdan yığını çalıştıran operatörlerin bağımsız Zaino hizmetine ihtiyacı yoktur. Bkz. [Z3 Yığını](/zcash-tech/z3-stack) ve [Zallet](/zcash-tech/zallet).

Operatör harici istemcilere hizmet sunmak istediğinde Zaino eklenir. Z3'te `indexer` Compose profili arkasında çalışır ve şunları ekler:

* Hafif cüzdan istemcileri için lightwalletd ile uyumlu bir gRPC uç noktası
* Blok gezginleri, faucet’ler ve hizmet arka uçları için bir JSON-RPC vekil sunucusu
* Zebra'ün Zincir durumundan ayrı bir indeksleyici veritabanı

Bu nedenle Zaino; cüzdan arka uçları, herkese açık altyapı operatörleri, blok gezginleri, faucet’ler ve indekslenmiş Zcash Zincir verilerine ihtiyaç duyan hizmetleri test eden geliştiriciler için özellikle önemlidir.

### Sürüm durumu

Zaino ekibi, sürüm duyurularını [Zcash Topluluk Forumu](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845)'nda yayımlar. Ağ yükseltmeleriyle ilgili duyurular şunlardır:

| Sürüm | Tarih | İlgili değişiklik |
|---|---|---|
| 0.4.0 | 18 Haziran 2026 | NU6.2 desteği; lightwalletd ile tam eşdeğerlik sağlandığı duyuruldu |
| 0.6.0 | 13 Temmuz 2026 | Zebra 6.0.0 üzerine kurulu tam Ironwood (NU6.3) desteği. Operatörlerin 3.428.143 numaralı bloktan önce yükseltme yapması gerekiyordu |
| 0.8.0 | 14 Ağustos 2026 | Güvenlik açıklarına yönelik azaltımlarla bellek havuzu yükseltmesi |

Duyuruların hiçbirinde NU7'ten söz edilmiyor. Zaino'i bir ağ yükseltmesi boyunca çalıştırmadan önce GitHub'deki en son sürümü kontrol edin.

## Zaino ve lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes), ilk hafif cüzdan sunucusudur. Zaino, bu rol için Rust tabanlı yeni nesil seçenektir. Amacı, mümkün olduğunda uyumlu API’ler sunarak cüzdanların ve hizmetlerin tümü bir anda baştan yazılmadan geçiş yapabilmesini sağlamaktır.

Bu, her lightwalletd dağıtımının çoktan Zaino'e geçtiği anlamına gelmez. Operatörler, Zaino'i mevcut Zebra tabanlı yığının bir parçası olarak değerlendirmeli; neyi çalıştıracaklarına karar vermeden önce en güncel proje belgelerini, sürümleri ve hizmet gösterge panellerini kontrol etmelidir.

## Görsel / Benzetme

Zcash blokzincirini, kayıt defteri sayfalarıyla dolu devasa bir arşiv olarak düşünün.

Zebra arşiv görevlisidir. Her yeni sayfayı alır, kurallara uyup uymadığını kontrol eder ve doğru yere yerleştirir.

Zaino ise arşivin önündeki danışma masasıdır. Zebra'ün yerleştirdiği sayfaları okur, hızlı aramalar için kataloglar oluşturur ve ziyaretçilere hızlıca yanıt verir. Hafif cüzdanlar, blok gezginleri ve faucet’ler, “Bu blokta ne var?” veya “Bellek havuzunda hangi işlemler bekliyor?” gibi sorularla bu masaya gelir. Danışma masası, hangi sayfaların gerçek olduğuna asla karar vermez. Bu görev arşiv görevlisine aittir.

Varsayılan Z3 kurulumunda Zallet aynı binada çalışır ve doğrudan arşiv görevlisine gider. Danışma masasına ihtiyacı yoktur.

### Zaino'ün nasıl çalıştığını gösteren bazı diyagramlar

#### Zaino İç Mimari

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Zaino Canlı Hizmet Mimarisi

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Zaino Sistem Mimarisi

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Ayrıntılı İnceleme

### Operatör Notları

Yetkili dağıtım için en kolay yol Z3 deposudur. Z3, isteğe bağlı bir hizmet olarak Zaino'i içerir:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Önce standart Z3 kurulumunu çalıştırın ve ana ağda veya test ağında bağımlı hizmetleri başlatmadan önce Zebra'in eşitlenmesini bekleyin.

Zaino iki tür ağ hizmeti sunar. gRPC hizmeti, hafif cüzdanlara yönelik API’dir. JSON-RPC hizmeti, harici bir katman koruma sağlamadığı sürece döngüsel bağlantılar veya güvenilir özel ağlar için tasarlanmıştır. Kimlik doğrulaması veya şifrelemesi olmayan bir JSON-RPC uç noktasını herkese açık internete açmayın.

## Yaygın Hatalar

**Zaino'i tam düğüm olarak değerlendirmek.** Zaino doğrulayıcı değildir. Zinciri Zebra doğrular; Zaino ise Zebra'den gelen verileri indeksler.

**Her Z3 dağıtımında bağımsız Zaino gerektiğini varsaymak.** Varsayılan Z3 yığınında Zallet, doğrudan Zebra'e erişebilir. Harici istemciler için bağımsız indeksleyici hizmetine ihtiyaç duyduğunuzda Zaino'i başlatın.

**Planlanan özellikleri kullanıma sunulmuş gibi tanıtmak.** Zaino README dosyası, gRPC ve JSON-RPC desteğini kapsamı olarak tanımlar. Bir özelliği kullanılabilir olarak tanımlamadan önce mevcut sürüm notlarını ve belgeleri kontrol edin.

**JSON-RPC’yi dikkatsizce dışarı açmak.** Zaino'in JSON-RPC arayüzü, başka bir katman tarafından korunmadığı sürece döngüsel bağlantılar veya güvenilir özel ağlar için tasarlanmıştır.

## İlgili Sayfalar

- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes): Hafif cüzdanların bağlandığı sunucular olan lightwalletd ve Zaino ile bunlar arasında nasıl geçiş yapılacağı.
- [Zinder](/zcash-tech/zinder): Zcash Foundation'ten (alfa) bir başka Rust indeksleyicisi
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): Zaino'ün Zincir verilerini okuduğu düğüm.
- [Zallet](/zcash-tech/zallet): Z3 yığınındaki tam düğüm cüzdanı.
- [Z3 Yığını](/zcash-tech/z3-stack): Zebra, Zallet ve isteğe bağlı Zaino indeksleyicisinin bir arada sunulduğu paket.
- [İndeksleyici Karşılaştırması: Zaino ve Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): İki hafif cüzdan indeksleyicisinin yeniden üretilebilir karşılaştırması.
- [Tam Düğümler](/zcash-tech/full-nodes): Zcash tam düğüm yazılımlarına genel bakış.
- [Zcash Cüzdan Eşitleme](/zcash-tech/zcash-wallet-syncing): Korumalı cüzdanların neden bir eşitleme sürecine ihtiyaç duyduğu.

### Kaynaklar

* [Zaino GitHub deposu](https://github.com/zingolabs/zaino)
* [Zaino sürümleri](https://github.com/zingolabs/zaino/releases)
* [Zaino oluşturulmuş belgeler](https://zingolabs.github.io/zaino/)
* [Z3 dağıtım deposu](https://github.com/ZcashFoundation/z3)
* [Zebra belgeleri](https://zebra.zfnd.org/)
* [Zaino hibe ve proje tartışması](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Son güncelleme:** Kasım 2026
