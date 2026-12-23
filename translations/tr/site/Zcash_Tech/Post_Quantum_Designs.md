<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Kuantum Sonrası Tasarımlar

## Kısaca

- [Kuantum Sonrası Zcash](https://zcash.github.io/pqzcash/) sitesi, Zcash korumalı protokollerini kuantum sonrası güvenli hâle getirecek aday tasarımlar için halka açık bir araştırma merkezidir.
- Kanıt sistemlerini ve kriptografik taahhüt şemalarını belgeler ve karşılaştırır (Ragu ve Project Tachyon ile ilgili çalışmalar dâhil).
- Öne çıkan adaylar arasında kafes tabanlı **Kishu** ile karma dayalı **Hinoki** ve **Tanuki** yer alır. Hinoki'nin bir prototipi vardır; diğerleri şu anda performans modelleridir.
- Henüz bir benimseme kararı alınmamıştır. Herhangi bir değişiklik için topluluk konsensüsü, bir ZIP ve bir ağ yükseltmesi gerekir.
- Bu çalışma, hâlihazırda devam eden adımları tamamlar: Ironwood'da kuantumla kurtarılabilir note'lar (ZIP 2005) ve Bonsai aracılığıyla şeffaf imzalar için kuantum sonrası güvenlik (NU8).

## Nedir

[Kuantum Sonrası Zcash](https://zcash.github.io/pqzcash/), Daira-Emma Hopwood'un bir önerisinin belgelenmesi olarak başladı ve kurumlar arası bir araştırma merkezine dönüştü. Temel belge, depodan yayımlanan kitaptır. Destekleyici modeller, veriler ve notlar da bu belgeyle birlikte yer alır.

Site, bunun araştırma ve analiz olduğunu açıkça belirtir. Her aday pratikte kullanıma hazır değildir ve ayrık logaritma açıklarına ilişkin bilgiler geliştikçe ödünleşimler değişebilir. Tasarımlara ilişkin iddiaların biçimsel doğrulamasının ileride eklenmesi planlanmaktadır.

Kaynak deposu: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Öne çıkan adaylar

Şu anda üç kanıt sistemi çeşidi öne çıkarılmaktadır:

- **Kishu** — kafes tabanlı
- **Hinoki** — karma tabanlı (prototip uygulaması mevcut)
- **Tanuki** — karma tabanlı (yalnızca performans modelleri)

Kitap ayrıca, Project Tachyon ile ilişkili kanıt taşıyan veri şeması olan Ragu gibi yapılar için uygun kriptografik taahhüt şemalarını inceler ve kafes tabanlı ve karma tabanlı seçenekleri mevcut kuantum öncesi temel çizgiyle karşılaştırır.

## Yol haritasındaki yeri

Zcash'ın kuantum sonrası geçişi aşamalı olarak ilerler:

1. **Hâlihazırda devrede** — Ironwood (NU6.3), kuantumla kurtarılabilir note'ları (ZIP 2005) kullanıma sundu. Bunlar, eliptik eğri varsayımlarının güvenli olmaktan çıkması durumunda Ironwood havuzundaki note sahiplerine bir kurtarma yolu sağlar. Bu, kurtarılabilirliktir; tam kuantum sonrası güvenlik değildir.
2. **Yakında** — Bonsai, şeffaf adresler için kuantum sonrası (karma tabanlı) imzalar sağlar; NU8 için hedeflenmiştir.
3. **Daha uzun vadede** — Tam kuantum sonrası korumalı yapılar (kuantum saldırganlarına dayanıklı kanıtlar, imzalar ve kriptografik taahhütler). Post-Quantum Zcash'da belgelenen tasarımlar bu aşamayı ele alır.

İlgili çalışmalar arasında Project Tachyon (yan etki olarak kuantum sonrası gizlilikle ölçeklendirme) ve Shielded Labs'da yürütülen yüksek güvence gerektiren kuantum sonrası kriptografi araştırmaları Epoch yer alır.

## İlgili sayfalar

- [Zcash](/zcash-tech/post-quantum-security)'ta Kuantum Sonrası Güvenlik
- [Zcash Kuantum Sonrası mı?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Dış bağlantılar

- [Post-Quantum Zcash kitabı](https://zcash.github.io/pqzcash/)
- [pqzcash deposu](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (kuantumla kurtarılabilirlik)
- [Bonsai](https://bonsai.zakura.com/)
- [Project Tachyon](https://tachyon.z.cash/)
