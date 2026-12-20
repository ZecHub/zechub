[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol, Secret Network üzerinde kurulmuş, gizlilik (privacy) sağlayan bir DeFi ekosistemiydi. Bir yönetişim ve hazine tokenı, gizlilik odaklı bir stablecoin, borç verme ve takas hizmetleri sunuyordu; bakiyeler ve işlemler şifrelenmiş halde tutuluyordu.

> **Durum: faaliyetler sonlandırılıyor.** Haziran 2026'da Shade ekibi, protokolün bakım moduna geçtiğini duyurdu: ShadeX, SILK basımı, bond'lar, analizler ve SHD staking faaliyetleri sonlandırılıyor; ekip, ayrı bir borç verme ürünü olan Feather'a odaklanıyor ([The Road to Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). SHD sahipleri, garanti edilmiş bir miktar olmaksızın gelecekteki Feather tahsisatı için kayıt yaptırmak üzere tokenlarını yakabilirdi; bu süre daha sonra öne çekildi ve sona erdi ([CryptoSlate, 21 August 2026](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). Ayrıca SCRT Labs, Secret L1'in geliştirilmesini kendi bünyesinde 1 Eylül 2026'da sonlandıracağını söyledi. Bu sayfa, Shade'in ne olduğuna dair bir kayıt olarak tutulmaktadır. Bu sayfayı etkin bir gizlilik aracının kılavuzu olarak kullanmayın.

## Shade neydi?

Shade, şifrelenmiş akıllı sözleşmelere (smart contracts) sahip, Cosmos tabanlı bir 1. katman olan Secret Network üzerinde çalışıyordu. Sözleşme girdileri, çıktıları ve durumu şifrelenir; böylece veriler herkese açık defterin dışında kalır. Geliştiriciler, Secret üzerinde şifrelenmiş veriler kullanan uygulamalar ve zincirler arası mesajlaşma aracılığıyla diğer blokzincirlerde de uygulamalar geliştirebilirdi.

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

Ayrıca iki standart Cosmos bileşenini kullanıyordu:

- **Cosmos SDK**, birlikte çalışabilir blokzincirler oluşturmak için modüler bir çerçeve.
- **Tendermint Core**, hızlı kesinleşme sağlayan Bizans Hata Toleranslı (BFT) konsensüs (consensus) mekanizması sunar.

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

Bunlar bir araya gelerek Shade'in şifrelenmiş işlemler, gizli varlık yönetimi ve seçici açıklama (selective disclosure) sunmasını ve daha geniş Cosmos ekosisteminin bir parçası olmayı sürdürmesini sağlıyordu.

## İki token

| Token | Rolü |
| --- | --- |
| **Shade (SHD)** | Hazine, yönetişim ve gelir paylaşımı tokenı. Staking, yönetişim teklifleri, likidite sağlama ve bond'lar için kullanılır. |
| **Silk (SILK)** | Gizlilik odaklı bir stablecoin. Tek bir para birimini takip etmek yerine, tek bir sabit değere bağımlı olmamak için ağırlıklı bir sepete (USD, CAD, EUR, JPY'nin yanı sıra altın ve Bitcoin) sabitlenmişti. |

Her ikisinde de **görüntüleme anahtarları (viewing keys)** kullanılıyordu; bu nedenle sahipleri paylaşmayı seçmediği sürece bakiyeler gizli kalıyordu.

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## Sunduğu özellikler

- **Gizlilik.** Şifrelenmiş girdiler, çıktılar ve durum; bakiyelerin ve işlem geçmişinin herkese açık defterin dışında kalmasını sağlıyordu.
- **Değer istikrarı.** Silk, ABD dolarına bağlı kalmadan değerini korumayı, Silk Currency Basket'i kullanarak hedefliyordu. Ekip, altın ve Bitcoin'in değerini geleneksel para birimlerinden daha iyi koruduğunu savunuyordu.
- **Merkeziyetsiz yönetişim.** Token sahipleri değişiklik önerilerinde bulunabilir ve protokolün yönü hakkında oy kullanabilirdi.
- **Birlikte çalışabilirlik.** Cosmos ekosisteminde yer alması, Shade'in bu transferleri gizli tutarken diğer Zincirlerle etkileşim kurmasını sağlıyordu.

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## Burada yer almasının nedeni

Shade, Zcash'ten ayrı bir projedir. Benzer fikirleri, şifrelenmiş durumu ve seçici açıklamayı DeFi'ye uyguladığı için diğer gizlilik araçlarıyla birlikte listelenmiştir. Bugün takas yapmak veya değer saklamak için gizli yöntemler arıyorsanız, kullanmadan önce her projenin güncel durumunu kontrol edin ve doğrulayabileceğiniz araçları tercih edin.

## Bağlantılar

- [Shade Protocol web sitesi](https://shadeprotocol.io/)
- [The Road to Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [Shade Protocol nedir? (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messari profili](https://messari.io/project/shade/profile)
