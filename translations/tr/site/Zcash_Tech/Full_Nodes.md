<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Tam Düğümler

Tam düğüm, Zcash blokzincirinin eksiksiz bir kopyasını tutar ve her yeni blok ile işlemi konsensüs kurallarına göre doğrular. Kendi düğümünüzü çalıştırdığınızda, başka birinin sunucusuna güvenmek yerine Zincir’i kendiniz doğrularsınız.

## Genel bakış

<FaqGlance items='[{"label":"Zebra · Önerilen","text":"Zcash Foundation, Rust ile yazılmıştır. Bağımsız uygulama. Cüzdan ayrıdır (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternatif","text":"Valar Group ve Project Tachyon tarafından. Zebra'in konsensüs uyumlu çatallaması; cüzdan ayrıdır.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Kullanımdan kaldırıldı","text":"Electric Coin Company. Cüzdanı yerleşik olan özgün uygulama. 18 Temmuz 2026'da durduruldu.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Hangisini kullanmalı:** Bugün Zebra (`zebrad`) yükleyin. zcashd artık yok: Destek Sonu durdurması 18 Temmuz 2026'da 3417100 blok yüksekliğinde gerçekleşti ve bu düğümler artık başlatılamıyor. Düğüm ile cüzdan artık ayrı programlardır; Zallet bir düğüme bağlanır ve anahtarları tutar.

## Eşitleme ve gereksinimler

| | Zebra | Zakura |
|---|---|---|
| **En son sürüm** | 7.0.0 (30 Oct 2026) | 1.8.3 (5 Nov 2026) |
| **İlk eşitleme** | Başlangıçtan itibaren, Zakura'in kendi karşılaştırmasına göre yaklaşık 20 saat | Zakura'e göre yaklaşık 5 kat daha hızlı |
| **Hızlı başlangıç** | Yok | Zincir anlık görüntüleri: arşiv yaklaşık 37 dakikada, budanmış sürüm 2 dakikadan kısa sürede |
| **Disk (mainnet)** | Yaklaşık 300 GB ve artıyor | Budanmış bir anlık görüntüyle yaklaşık 11 GB |
| **Donanım** | 4 çekirdek, 16 GB RAM önerilir (en az 2 çekirdek, 4 GB) | [indirme kılavuzuna](https://zakura.com/download/) bakın |
| **Portlar** | 8233 mainnet, 18233 testnet | Aynı protokol portları |
| **Daha fazla bilgi** | [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) | [Zakura Düğümü](/zcash-tech/zakura-node) |

Zakura için eşitleme hızları ve anlık görüntü süreleri, bağımsız test sonuçları değil, projenin kendi verileridir.

> **NU7 yükseltmesi:** NU7 mainnet'te 6 Kasım 2026'da 3,543,405 blok yüksekliğinde etkinleştirildi ve Zebra 7.0.0 bunu destekliyor. Mainnet düğümlerinin konsensüs Zinciri’ni izleyebilmesi için NU7'i destekleyen bir sürümü çalıştırması gerekir. Zebra 7 ayrıca ilk başlatmada veritabanını yeniden eşitleme yapmadan v28 biçiminden v29'a taşır; ancak Zebra 6.x v29'u okuyamaz, bu nedenle önceki sürüme dönmek tam eşitleme gerektirir. Yükseltmeden önce `state/v28` dizininin yedeğini alın. Güncel sürüm için [Zebra sürümlerine](https://github.com/ZcashFoundation/zebra/releases) bakın.

## Tam düğüm ne yapar?

Tam düğüm, bir blokzincirin eksiksiz kopyasını çalıştırır ve protokolün özelliklerine erişmenizi sağlar. Başlangıçtan beri gerçekleşen her işlemin eksiksiz kaydını tutar; böylece eklenen yeni işlemlerin ve blokların geçerliliğini doğrulayabilir.

## Uygulamalar

### Zebra

Zebra, Zcash Foundation tarafından oluşturulmuş, bağımsız ve üretime hazır bir tam düğümdür; Rust ile yazılmıştır. Blokları ve işlemleri doğrular, eşler arası ağa katılır ve uygulamalar için RPC arayüzü sunar.

Cüzdan ayrı bir bileşendir: [Zallet](https://github.com/zcash/zallet), bir Zebra düğümüne bağlanarak anahtarları ve bakiyeleri yönetir. Bu, düğüm ile cüzdanı tek bir süreçte bir araya getiren zcashd'in yerini alır.

Korumalı hafif cüzdanlara hizmet vermek için düğüm, bir indeksleyiciyle birlikte çalışır: yerleşik [lightwalletd](https://github.com/zcash/lightwalletd) veya daha yeni olan [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- Kurulum talimatları için [Zebra Kitabı](https://zebra.zfnd.org)
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): yükleme adımları, yapılandırma ve donanım gereksinimleri

### Zakura

Zakura, Zebra'den çatallanmış ve Project Tachyon ile birlikte Valar Group tarafından geliştirilen, konsensüs uyumlu ikinci bir tam düğümdür. Aynı protokol kurallarını izler; daha hızlı eşitleme, blok budama ve zcashd RPC uyumluluk katmanı sunar. [Zakura Düğümü](/zcash-tech/zakura-node) sayfasına bakın.

### zcashd (kullanımdan kaldırıldı)

> **zcashd kullanımdan kaldırıldı.** Electric Coin Company [kullanımdan kaldırılacağını duyurdu](https://z.cash/support/zcashd-deprecation/). Otomatik Destek Sonu durdurması 18 Temmuz 2026'da 3417100 blok yüksekliğinde gerçekleşti: değiştirilmemiş her zcashd 6.20.0 düğümü bu yükseklikte kapandı ve yeniden başlatmayı reddediyor; yazılım NU6.3'ü desteklemiyor. Zebra kullanın. Elinizde bir zcashd `wallet.dat` varsa [Taşıma Kılavuzu'nu izleyin: zcashd'dan zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)'a.

zcashd, Zcash için geliştirilen ve Electric Coin Company tarafından sürdürülen özgün tam düğümdü; işlevlerini uygulamalara RPC arayüzü aracılığıyla sunuyordu. [lightwalletd](https://github.com/zcash/lightwalletd), geliştiricilerin düğümle doğrudan iletişim kurmadan mobil cihazlara uygun korumalı hafif cüzdanlar sunabilmesi için tam düğüm üzerine kurulan bir uygulama örneğidir. Başvuru kaynağı: [zcashd kitabı](https://zcash.github.io/zcash/).

## Kendi düğümünüzü neden çalıştırmalısınız?

- **Ağ sağlığı.** Her düğüm merkeziyetsizliği destekler, düşmanca denetimin önlenmesine yardımcı olur ve ağı bazı kesinti türlerine karşı dirençli tutar. DNS yönlendiricileri, işlemlerin yayılabilmesi için güvenilir düğümlerin listesini sunar.
- **Bağımsız doğrulama.** Her işlemi ve bloğu kendiniz doğrular, böylece üçüncü taraf bir hizmetin sizin yerinize doğrulama yapmasını kullanmanın doğurabileceği bazı gizlilik risklerinden kaçınırsınız.
- **Özel bağlantılar.** Kendi düğümünüz ağa [Tor](https://zcash.github.io/zcash/user/tor.html) üzerinden bağlanabilir; diğer kullanıcılar da .onion adresi üzerinden düğümünüze özel olarak erişebilir.
- **Madencilik.** Madencilerin `getblocktemplate` ve `getmininginfo` gibi madencilik RPC'leri için tam düğüme ihtiyacı vardır. [Madencilik Kılavuzu'na](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) veya Community Forum'daki [Zcash Madencileri](https://forum.zcashcommunity.com/c/mining/13) sayfasına bakın.
- **Ağ verileri.** Örnek platformlar: [Zcash Blok Gezgini](https://mainnet.zcashexplorer.app) ve [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Testler çalıştırarak, iyileştirmeler önererek ve ölçümler sağlayarak da yardımcı olabilirsiniz.

## Sık yapılan hatalar

- zcashd'i derlemek veya yüklemek ve çalışır durumda bir düğüm beklemek. zcashd kullanımdan kaldırıldığı blok yüksekliğinde durduruldu ve yeniden başlatılamaz.
- Bir düğüm çalıştırıp mobil cüzdanınızın artık onu kullandığını varsaymak. Kendi düğümünüze yönlendirene kadar hafif cüzdan, yapılandırıldığı sunucuyla iletişim kurmayı sürdürür. [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) sayfasına bakın.
- Yalnızca `zebrad` çalıştırıp hafif cüzdanların bağlanmasını beklemek. Düğümün yanında lightwalletd veya [Zaino](/zcash-tech/zaino) biçiminde bir indeksleyici çalışmalıdır.
- Düğümde cüzdan RPC'lerini aramak. Anahtarlar ve bakiyeler Zallet'e taşındı.

## İlgili sayfalar

- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) - önerilen düğümü yükleme, yapılandırma ve çalıştırma
- [Zakura Düğümü](/zcash-tech/zakura-node) - Zebra'den çatallanmış ikinci düğüm uygulaması
- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) - hafif cüzdanların sorguladığı sunucular
- [Zaino](/zcash-tech/zaino) - hafif cüzdanlara hizmet veren Rust indeksleyicisi
- [Zinder](/zcash-tech/zinder) - Zcash Foundation'in Zebra ve Zakura için alfa indeksleyicisi
- [NixOS'ta Zcash Hizmetlerini Çalıştırma](/guides/zcash-nixos) - Zebra, Zakura ve indeksleyicileri zcash.nix ile yalıtılmış NixOS hizmetleri olarak çalıştırma
- [Zcash Cüzdan Eşitlemesi](/zcash-tech/zcash-wallet-syncing) - eşitlemenin neden bu şekilde çalıştığı

## Daha fazla bilgi

- [Destek belgeleri](https://zcash.readthedocs.io/en/latest/)
- [Discord sunucusu](https://discord.gg/zcash) veya [X](https://X.com/ZecHub) üzerinden bize ulaşın
