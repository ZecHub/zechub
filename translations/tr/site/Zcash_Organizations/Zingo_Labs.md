# Zingo Labs

**Zingo Labs**, cüzdanlar ve altyapı için Zcash yazılımları geliştiren açık kaynaklı bir ekiptir. Mobil ve masaüstü için **Zingo** cüzdanını, **Zingolib** cüzdan kütüphanesini ve cüzdanlara ve blok gezginlerine bir Zebra düğümünden veri sunan bir indeksleyici olan **Zaino**’i geliştirir.

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## Genel bakış

| | |
|---|---|
| **Ürünler** | Zingo cüzdanı (mobil ve masaüstü), Zingolib, Zaino, zingo-cli |
| **Diğer projeler** | Z3 yığını çalışmaları, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **Finansman** | Zcash Community Grants ve ekosistemden sağlanan diğer finansmanlar |
| **Birlikte çalıştıkları** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Zingo cüzdanı

Zingo; Android, iOS ve masaüstü için geliştirilmiş bir Zcash cüzdandır. Zingolib temelinde geliştirilmiştir ve bir adres defteri, korumalı memolar ve çeşitli diller sunar. İndirmelere [zingolabs.org](https://zingolabs.org/) adresinden ulaşabilirsiniz.

- **Ironwood.** Zingo, ağ yükseltmesi (network upgrade) 28 Temmuz 2026'da etkinleştirildiğinde Ironwood desteğini sundu. Gönderdiğiniz fonlar Ironwood içine gider, para üstü ise Orchard içinde kalır. iOS sürümü, Apple'ın incelemesi nedeniyle gecikti. Zingo, bu sürümde henüz Nym mixnet gizliliğinin bulunmadığını belirtti.
- **Zingo 3.0 (31 Ekim).** Mobil uygulamaya NU7 desteği ve fiyat teklifleri, yatırma işlemleri, canlı takip ve geçmiş sunan; SwapKit Gezgini'ne bağlı bir Takas sekmesi eklendi. Ayrıca ana ekranlar yeniden tasarlandı.

Diğer cüzdanlarla karşılaştırması için [cüzdanlar listesine](/wallets) bakın. Uygulamayı her zaman resmî web sitesinden veya mağaza sayfalarından indirin ve güncellemeden önce sürüm notlarını okuyun.

## Zingolib ve zingo-cli

**Zingolib**, Zingo'ın arkasındaki Rust kütüphanesidir. Cüzdan işlevlerini diğer uygulamalara sunar; **zingo-cli** ise Zaino gibi bir indeksleyiciyle iletişim kuran, komut satırından kullanılan hafif bir cüzdandır. [Zingolib ve Zaino öğreticisine](/guides/zingolib-and-zaino-tutorial) bakın.

## Zaino

**Zaino**, Zcash blokzinciri için bir Rust indeksleyicidir. Zincir verilerini bir [Zebra](/zcash-tech/zebra-full-node) doğrulayıcısından (validator) okur ve kesinleşmiş Zincir ile işlem havuzu (mempool) da dâhil olmak üzere cüzdanlara, gezginlere ve diğer istemcilere sunar. [Z3 yığınının](/zcash-tech/z3-stack) bir parçasıdır ve zcashd, 18 Temmuz 2026'da destek süresinin sonuna ulaştığından, lightwalletd için onun yerini alacak çözümdür. [Zaino](/zcash-tech/zaino) sayfasına bakın.

Zaino, Zcash Community Grants aracılığıyla fonlandı. Mayıs 2026'da önerilen bir yıllık bakım hibesi, Zaino üretimde kullanıma hazır olana kadar Haziran 2026'da ertelendi. Projenin mevcut durumunu öğrenmek için sürüm notlarını inceleyin.

## Diğer projeler

| Proje | Nedir |
|---|---|
| Z3 | zcashd yerine Zebra, Zaino ve Zallet koyma çalışmasıdır. Zingo ekibi, Rust geliştirme süresinin büyük kısmını bu projeye ayırdığını söylüyor |
| ZeWIF | Blockchain Commons ile birlikte geliştirilen bir cüzdanlar arası değişim biçimi |
| ZExCavator | James Katz'ın Zcash Brasil topluluğuyla birlikte başlattığı, eski cüzdan dosyalarını kurtarmaya yönelik bir projedir. Çalışmalar sürmektedir. Kurtarma hakkında bilgi için [Fonları kurtarma](/using-zcash/recovering-funds) sayfasına bakın |
| Chasqui | Zcash istatistiklerini derleyen ve iyileştiren bir proje |
| zcash-local-net | Entegrasyon testleri için Zcash düğümlerini, indeksleyicileri ve hafif istemcileri başlatıp yöneten araçlar |

## Roma'daki Hackfest

Şubat 2026'da onaylanan bir Zcash Community Grants ödülü, Mayıs ayında Roma'da düzenlenen iki haftalık bir Zingo Labs hackfest etkinliğinin masraflarını karşıladı. Etkinlik sonrasındaki yazıya göre katılımcılar, Nym mixnet'ini Zingolib ile entegre ederek Zingolib tabanlı cüzdanların ağ üzerinden Nym aracılığıyla işlem göndermesini sağladı; ayrıca Zcash Dev Summit, ZKProof ve Eurocrypt etkinliklerine katıldı.

## İlgili sayfalar

- [Zaino](/zcash-tech/zaino): indeksleyiciye ayrıntılı bakış
- [Z3 yığını](/zcash-tech/z3-stack): Zebra, Zaino ve Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation): Zebra'ın bakımını yapar ve Zaino konusunda Zingo Labs ile birlikte çalışır
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): Zingo Labs projelerine fon sağlar
- [Fonları kurtarma](/using-zcash/recovering-funds): eski cüzdanlara yönelik araçlar

## Kaynaklar

- [Ironwood, Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833) içinde, Zcash Topluluk Forumu, 28 Temmuz 2026
- [Zingo 3.0.0 sürümü](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: Zcash herkes tarafından herkes için](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), Zcash Topluluk Forumu
- [Zingo Labs Hackfest, Hibe Önerisi](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) ve [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849), Zcash Topluluk Forumu
