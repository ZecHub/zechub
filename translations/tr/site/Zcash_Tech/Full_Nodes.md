<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Tam Düğümler (Full Nodes)

Tam düğüm, Zcash blokzincirin (blockchain) eksiksiz bir kopyasını tutar ve her yeni bloğu ve işlemi konsensüs (consensus) kurallarına göre denetler. Kendi düğümünüzü çalıştırdığınızda, başkasının sunucusuna güvenmek yerine Zincir’i kendiniz doğrularsınız.

## Genel bakış

<FaqGlance items='[{"label":"Zebra · Önerilen","text":"Zcash Foundation, Rust ile yazılmıştır. Bağımsız uygulama. Cüzdan ayrıdır (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternatif","text":"Project Tachyon ile Valar Group. Zebra’in konsensüs uyumlu bir çatallaması; cüzdan ayrıdır.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Kullanımdan kaldırıldı","text":"Electric Coin Company. Cüzdanı yerleşik olan özgün uygulama. 18 Temmuz 2026’da durduruldu.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Hangisini kullanmalı:** Bugün Zebra (`zebrad`) yükleyin. zcashd artık kullanılamıyor: Destek Sonu nedeniyle 18 Temmuz 2026’da 3417100 blok yüksekliğinde durduruldu ve bu düğümler artık başlatılamıyor. Düğüm ve cüzdan artık ayrı programlardır; Zallet bir düğüme bağlanır ve anahtarları tutar.

## Eşitleme ve gereksinimler

| | Zebra | Zakura |
|---|---|---|
| **En son sürüm** | 7.0.0 (30 Eki 2026) | 1.8.3 (5 Kas 2026) |
| **İlk eşitleme** | Genesis’ten itibaren, Zakura’in kendi karşılaştırmasına göre yaklaşık 20 saat | Zakura’e göre yaklaşık 5 kat daha hızlı |
| **Hızlı başlangıç** | Yok | Zincir anlık görüntüleri: arşiv yaklaşık 37 dakikada, budanmış sürüm 2 dakikadan kısa sürede |
| **Disk (mainnet)** | Yaklaşık 300 GB ve artıyor | Budanmış anlık görüntüyle yaklaşık 11 GB |
| **Donanım** | 4 çekirdek, 16 GB RAM önerilir (en az 2 çekirdek, 4 GB) | [indirme kılavuzuna](https://zakura.com/download/) bakın |
| **Bağlantı noktaları** | 8233 mainnet, 18233 testnet | Aynı protokol bağlantı noktaları |
| **Daha fazla bilgi** | [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) | [Zakura Düğümü](/zcash-tech/zakura-node) |

Zakura için eşitleme hızları ve anlık görüntü süreleri, bağımsız test sonuçları değil, projenin kendi verileridir.

> **NU7 yükseltmesi:** NU7, 6 Kasım 2026’da 3.543.405 blok yüksekliğinde mainnet’te etkinleştirildi ve Zebra 7.0.0 bu sürümü destekliyor. Mainnet düğümlerinin konsensüs Zinciri’ni takip edebilmesi için NU7’i destekleyen bir sürümü çalıştırması gerekir. Zebra 7, ilk başlatmada veritabanını v28 biçiminden v29’a da taşıyor; bunun için yeniden eşitleme gerekmiyor. Ancak Zebra 6.x, v29’u okuyamadığından önceki sürüme dönmek tam eşitleme gerektirir. Yükseltmeden önce `state/v28` dizininin yedeğini alın. Güncel sürüm için [Zebra sürümlerine](https://github.com/ZcashFoundation/zebra/releases) bakın.

## Tam düğüm ne yapar?

Tam düğüm, bir blokzincirin eksiksiz bir kopyasını çalıştırır ve protokolün özelliklerine erişmenizi sağlar. Genesis’ten bu yana gerçekleşen her işlemin eksiksiz kaydını tutar; böylece eklenen yeni işlemlerin ve blokların geçerliliğini doğrulayabilir.

## Uygulamalar

### Zebra

Zebra, Zcash Foundation tarafından oluşturulan ve Rust ile yazılmış, bağımsız ve üretime hazır bir tam düğümdür. Blokları ve işlemleri doğrular, eşler arası ağa katılır ve uygulamalar için bir RPC arayüzü sunar.

Cüzdan ayrı bir bileşendir: [Zallet](https://github.com/zcash/zallet), bir Zebra düğümüne bağlanır ve anahtarları ve bakiyeleri yönetir. Bu, düğüm ile cüzdanı tek bir süreçte bir araya getiren zcashd’in yerini alır.

Korumalı hafif cüzdanlara hizmet vermek için düğüm, bir indeksleyiciyle birlikte çalışır: yerleşik [lightwalletd](https://github.com/zcash/lightwalletd) veya daha yeni [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- Kurulum talimatları için [Zebra Kitabı](https://zebra.zfnd.org)
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): yükleme adımları, yapılandırma ve donanım gereksinimleri

### Zakura

Zakura, Zebra’den çatallanmış, konsensüs uyumlu ikinci bir tam düğümdür; Project Tachyon ile birlikte Valar Group tarafından geliştirilmektedir. Aynı protokol kurallarını izler ve daha hızlı eşitleme, blok budama ve zcashd RPC uyumluluk katmanı sunar. Bkz. [Zakura Düğümü](/zcash-tech/zakura-node).

### zcashd (kullanımdan kaldırıldı)

> **zcashd kullanımdan kaldırıldı.** Electric Coin Company [kullanımdan kaldırılacağını duyurdu](https://z.cash/support/zcashd-deprecation/). Destek Sonu nedeniyle otomatik durdurma, 18 Temmuz 2026’da 3417100 blok yüksekliğinde gerçekleşti: değiştirilmemiş tüm zcashd 6.20.0 düğümleri bu yükseklikte kapandı ve yeniden başlatılamıyor; yazılım NU6.3’ü desteklemiyor. Zebra kullanın. zcashd `wallet.dat` kullanıyorsanız [Taşıma Kılavuzu’nu izleyin: zcashd’dan zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)’a.

zcashd, Zcash için Electric Coin Company tarafından geliştirilip sürdürülen özgün tam düğümdü ve işlevlerini uygulamalara bir RPC arayüzü üzerinden sunuyordu. [lightwalletd](https://github.com/zcash/lightwalletd), geliştiricilerin düğümle doğrudan iletişim kurmadan mobil uyumlu korumalı hafif cüzdanlar sunabilmesi için tam düğüm üzerine kurulan bir uygulama örneğidir. Başvuru kaynağı: [zcashd kitabı](https://zcash.github.io/zcash/).

## Kendi düğümünüzü neden çalıştırmalısınız?

- **Ağ sağlığı.** Her düğüm merkeziyetsizliği destekler, düşmanca denetimin önlenmesine yardımcı olur ve ağın bazı kesinti türlerine karşı dayanıklılığını korur. DNS tohum sunucuları, işlemlerin yayılabilmesi için güvenilir düğümlerin listesini sunar.
- **Bağımsız doğrulama.** Her işlemi ve bloğu kendiniz denetlersiniz; böylece doğrulamayı sizin yerinize yapması için üçüncü taraf bir hizmet kullanmanın doğurabileceği bazı gizlilik risklerinden kaçınırsınız.
- **Gizli bağlantılar.** Kendi düğümünüz ağa [Tor](https://zcash.github.io/zcash/user/tor.html) üzerinden bağlanabilir ve diğer kullanıcılar da düğümünüze .onion adresi üzerinden gizlice erişebilir.
- **Madencilik (mining).** Madencilerin, `getblocktemplate` ve `getmininginfo` gibi madencilik RPC’leri için tam düğüme ihtiyacı vardır. Bkz. [Madencilik Kılavuzu](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) veya [Zcash Madencileri](https://forum.zcashcommunity.com/c/mining/13) için Topluluk Forumu sayfası.
- **Ağ verileri.** Örnek platformlar: [Zcash Blok Gezgini](https://mainnet.zcashexplorer.app) ve [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Testler çalıştırarak, iyileştirmeler önererek ve ölçümler sağlayarak da katkıda bulunabilirsiniz.

## Sık yapılan hatalar

- zcashd’i derlemek veya yüklemek ve çalışır durumda bir düğüm elde etmeyi beklemek. zcashd kullanımdan kaldırılma yüksekliğinde durduruldu ve yeniden başlatılamaz.
- Bir düğüm çalıştırıp mobil cüzdanınızın artık bu düğümü kullandığını varsaymak. Hafif cüzdan, kendi düğümünüze yönlendirene kadar yapılandırıldığı sunucuyla iletişim kurmaya devam eder. Bkz. [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes).
- Yalnızca `zebrad` çalıştırıp hafif cüzdanların bağlanmasını beklemek. Düğümün yanında bir indeksleyici de gerekir: lightwalletd veya [Zaino](/zcash-tech/zaino).
- Düğümde cüzdan RPC’lerini aramak. Anahtarlar ve bakiyeler Zallet’e taşındı.

## İlgili sayfalar

- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) - önerilen düğümü yükleme, yapılandırma ve çalıştırma
- [Zakura Düğümü](/zcash-tech/zakura-node) - Zebra’den çatallanmış ikinci düğüm uygulaması
- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) - hafif cüzdanların sorguladığı sunucular
- [Zaino](/zcash-tech/zaino) - hafif cüzdanlara hizmet veren Rust indeksleyicisi
- [Zinder](/zcash-tech/zinder) - Zebra ve Zakura için Zcash Foundation’in alfa indeksleyicisi
- [NixOS’ta Zcash Hizmetlerini Çalıştırma](/guides/zcash-nixos) - Zebra, Zakura ve indeksleyicileri zcash.nix ile korumalı NixOS hizmetleri olarak çalıştırma
- [Zcash Cüzdan Eşitlemesi](/zcash-tech/zcash-wallet-syncing) - eşitlemenin neden bu şekilde çalıştığı

## Daha fazla bilgi

- [Destek belgeleri](https://zcash.readthedocs.io/en/latest/)
- [Discord sunucusu](https://discord.gg/zcash) veya [X](https://X.com/ZecHub) üzerinden iletişime geçin
