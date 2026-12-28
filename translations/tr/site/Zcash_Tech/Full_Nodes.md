<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Düzenleme Sayfası"/>
</a>

# Tam Düğümler

## Kısaca

- Tam düğüm, Zcash blokzincirinin eksiksiz bir kopyasını tutar ve her yeni blok ile işlemi konsensüs kurallarına göre denetler.
- Zebra (`zebrad`), bugün kurmanız gereken düğümdür. Zakura, Zebra tabanından çatallanmış ikinci bir uygulamadır.
- zcashd kullanımdan kaldırılmıştır. Destek Sonu durdurması 18 Temmuz 2026'da 3417100 blok yüksekliğinde gerçekleşti ve bu düğümler artık başlatılamıyor.
- Düğüm ve cüzdan artık ayrı programlardır. [Zallet](https://github.com/zcash/zallet) bir düğüme bağlanarak çalışır ve anahtarları tutar.
- Kendi düğümünüzü çalıştırmak bağımsız doğrulama yapmanızı sağlar ve başkasının sunucusuna güvenme gereğini ortadan kaldırır.


## Sürümler ve ağ yükseltmeleri

Her zaman projenin GitHub sürümler sayfasındaki **en yeni sürümü** kurun. Zebra ve Zakura sürümleri, yerleşik bir destek sonu blok yüksekliğinde Mainnet'te çalışmayı durdurur (çoğu zaman sürümden yalnızca birkaç hafta sonra); bu nedenle bir kılavuzdan alınan sürüm numarası güncelliğini yitirir.

- [Zebra sürümleri](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura sürümleri](https://github.com/zakura-core/zakura/releases)

> **NU8 yükseltmesi**  
> NU8, Mainnet'te 17 Aralık 2026'da yaklaşık 03:22 UTC'de **3.685.000** blok yüksekliğinde etkinleşir.  
> - Zebra 8.0.0 ve sonraki sürümler bunu destekler. Mainnet düğümlerinin bu yüksekliğin ardından konsensüs Zincirini izleyebilmesi için NU8 desteği olan bir sürümü çalıştırması gerekir.  
> - Zakura 1.10.0 ve sonraki sürümler bunu destekler.  
>  
> NU8, V7 işlemlerini ve kuantum sonrası şeffaf ödemeleri (Bonsai imzaları) ekler. Sapling havuzunda bulunan fonlar hâlâ dışarı taşınabilir, ancak Sapling havuzuna yeni değer giremez.  
>  
> **Veritabanı (Zebra):** Zebra 8.0.0 ilk başlatmada durum veritabanını v29 biçiminden v30 biçimine taşır (yeniden eşitleme gerekmez). Bu taşıma tek yönlüdür; önceki sürümler v30'u okuyamaz. Yükseltmeden önce `state/v29` yedeğini (önbellek dizininin dışında) alın. Doğrudan Zebra 6.x sürümünden yükseltmek için tam yeniden eşitleme gerekir.  
>  
> Güncel sürümü ve sonraki destek sonu tarihlerini öğrenmek için yukarıdaki sürüm sayfalarına bakın.

## Temel Açıklama

Tam düğüm, bir kripto para biriminin blokzincirinin tam kopyasını çalıştıran ve protokolün özelliklerine erişmenizi sağlayan yazılımdır.

Başlangıç bloğundan bu yana gerçekleşen her işlemin eksiksiz kaydını tutar; bu sayede blokzincire eklenen yeni işlemlerin ve blokların geçerliliğini doğrulayabilir.

## Düğüm Uygulamaları

### Zebra

Zebra, Zcash Foundation tarafından oluşturulan ve Rust ile yazılmış, Zcash protokolünün bağımsız ve kullanıma hazır bir tam düğüm uygulamasıdır. zcashd kullanımdan kaldırıldığından, yeni kurulumlar için önerilen tam düğüm Zebra (`zebrad`) uygulamasıdır.

Zebra blokları ve işlemleri doğrular, eşler arası ağa katılır ve uygulamalara bir RPC arayüzü sunar. Cüzdan ayrı bir bileşendir: [Zallet](https://github.com/zcash/zallet), bir Zebra düğümüne bağlanarak çalışır ve anahtarları ve bakiyeleri yönetir. Bu, düğüm ile cüzdanı tek bir süreçte birleştiren zcashd uygulamasının yerini alır.

Korumalı hafif cüzdanlara hizmet vermek için düğüm, yerleşik [lightwalletd](https://github.com/zcash/lightwalletd) veya daha yeni [Zaino](/zcash-tech/zaino) dizinleyicilerinden biriyle birlikte çalışır.

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Zebra Kitabı](https://zebra.zfnd.org)  
[Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — kurulum adımları, yapılandırma ve donanım gereksinimleri

### Zakura

Zakura, Zebra tabanından çatallanmış ve Valar Group ile Project Tachyon tarafından birlikte geliştirilen, konsensüsle uyumlu ikinci bir tam düğümdür. Aynı protokol kurallarını izler; daha hızlı eşitleme, blok budama ve zcashd RPC uyumluluk katmanı sunar. [Zakura Düğüm](/zcash-tech/zakura-node) sayfasına bakın.

### zcashd (kullanımdan kaldırıldı)

> **Not:** zcashd kullanımdan kaldırılmıştır. Electric Coin Company [kullanımdan kaldırılacağını duyurdu](https://z.cash/support/zcashd-deprecation/) ve otomatik Destek Sonu durdurması 18 Temmuz 2026'da 3417100 blok yüksekliğinde gerçekleşti. Değiştirilmemiş tüm zcashd 6.20.0 düğümleri bu yükseklikte kapandı ve yeniden başlatmayı reddediyor. Yazılım NU6.3 sürümünü desteklemiyor. Zebra kullanın. zcashd `wallet.dat` kullanıyorsanız, [Geçiş Kılavuzu: zcashd → zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) yönergelerini izleyin.

zcashd, Zcash için geliştirilen ve bakımı Electric Coin Company tarafından yapılan ilk tam düğüm uygulamasıydı. Artık mainnet'te kullanılamaz.

[zcashd kitabı](https://zcash.github.io/zcash/) (tarihsel)  
[RPC belgeleri](https://zcash.github.io/rpc/) (tarihsel)

## Pratik Etkiler

### Ağ

Tam düğüm çalıştırarak merkeziyetsizliğini destekler ve Zcash ağının güçlenmesine yardımcı olursunuz. Bu, düşmanca denetimi önlemeye yardımcı olur ve ağı bazı kesinti türlerine karşı dayanıklı kılar.

DNS tohumlayıcıları, güvenilir diğer düğümlerin listesini sunar. Zcash Foundation tohumlayıcıları, Rust ile yazılmış ve CoreDNS tabanlı dnsseeder'ın yerini alan bir DNS tohumlayıcısı olan [Zeeder](https://github.com/ZcashFoundation/zeeder) çalıştırır. Görüntüleri `zfnd/zeeder` olarak yayımlanır; eski `zfnd/dnsseeder` adı kullanımdan kaldırılıyor.

### Ağ İstatistikleri

Zcash ağ verilerine erişim sağlayan platform örnekleri:

- [ZecHub Gösterge Paneli](https://zechub.wiki/dashboard)
- [ZecHub Zincir İstatistikleri](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics ağ verileri](https://docs.coinmetrics.io/network-data/network-data-overview)

Testleri çalıştırarak, iyileştirme önerileri sunarak veya ölçümler sağlayarak da katkıda bulunabilirsiniz.

### Madencilik

Madenciler, `getblocktemplate` ve `getmininginfo` gibi madencilikle ilgili RPC'lere erişmek için tam düğüme ihtiyaç duyar.

[Madencilik Kılavuzu](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html)'nu okuyun veya forumun [Zcash Madenciler](https://forum.zcashcommunity.com/c/mining/13) bölümüne katılın.

### Gizlilik

Tam düğüm çalıştırmak, Zcash ağındaki tüm işlemleri ve blokları bağımsız olarak doğrulamanızı sağlar ve üçüncü taraf hizmetlerle ilişkili bazı gizlilik risklerini önler.

Ağa [Tor](https://zcash.github.io/zcash/user/tor.html) üzerinden de bağlanabilirsiniz; bu, diğer kullanıcıların düğümünüze `.onion` adresinden ulaşmasını sağlar.

## Sık Yapılan Hatalar

- Eski talimatlarla zcashd derleyip çalışan bir düğüm beklemek. Bu ikili dosyalar, kullanımdan kaldırma yüksekliğinde durur.
- Bir düğüm çalıştırıp mobil cüzdanınızın artık bu düğümü kullandığını varsaymak. Hafif cüzdan, kendi düğümünüze yönlendirene kadar yapılandırıldığı sunucuyla iletişim kurmayı sürdürür. [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) sayfasına bakın.
- Yalnızca `zebrad` çalıştırıp hafif cüzdanların bağlanmasını beklemek. Düğümün yanında bir dizinleyici gerekir: lightwalletd veya [Zaino](/zcash-tech/zaino).
- Düğümde cüzdan RPC'lerini aramak. Anahtarlar ve bakiyeler Zallet uygulamasına taşındı.

## İlgili Kılavuzlar

**Kurulum ve seçenekler**
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — önerilen düğümü kurun, yapılandırın ve çalıştırın
- [Raspberry Pi 4'te Tam Düğüm Çalıştırma (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Güvenliği Sıkılaştırılmış Zebra Tam Düğüm](/guides/hardened-zebrad) — systemd korumalı alanı
- [Z3 Yığını](/zcash-tech/z3-stack) — paketlenmiş Zebra + Zallet (+ isteğe bağlı Zaino)
- [NixOS'ta Zcash Hizmetlerini Çalıştırma](/guides/zcash-nixos)
- [Zakura Düğümü](/zcash-tech/zakura-node)

**Geçiş ve işletim**
- [Geçiş Kılavuzu: zcashd → zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Pratik Kılavuz: Zcash Düğüm RPC'si ve Blokzincir Dizinleme](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — Kubernetes / Docker Compose kurulumları

**İlgili bileşenler**
- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash Cüzdan Eşitleme](/zcash-tech/zcash-wallet-syncing)
- [Zcash Madencilik Kılavuzu](/using-zcash/zcash-mining-guide)

## Daha Fazla Bilgi

- [Destek Belgeleri](https://zcash.readthedocs.io/en/latest/)
- [Discord Sunucusu](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
