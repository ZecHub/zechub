<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>
# Zcash Korumalı Varlıklar

## Özet

Zcash Korumalı Varlıklar (Shielded Assets, ZSA), ZEC dışındaki varlıkların — stablecoin’lerin, yönetişim token’larının veya özel olarak oluşturulan herhangi bir varlığın — göndericisi, alıcısı ve tutarı gizli kalacak şekilde Zcash’ın korumalı havuzunda yer almasını sağlayacak, önerilen bir protokol uzantısıdır.

- **Nedir:** Varsayılan olarak korumalı ERC-20 tarzı özel varlıklar.
- **Kim geliştiriyor:** [QEDIT](https://qed-it.com/), Zcash Foundation’tan alınan bir hibe kapsamında, Electric Coin Company ile iş birliği içinde.
- **Nasıl tanımlanıyor:** [ZIP 226](https://zips.z.cash/zip-0226) (transfer ve yakma) ile birlikte [ZIP 227](https://zips.z.cash/zip-0227) (ihrac).
- **Durum:** Ana ağda henüz kullanıma açılmadı. NU7, ZSA’lar olmadan 6 Kasım 2026’da etkinleştirildi: [ZIP 259](https://zips.z.cash/zip-0259), NU7’ın kullanıma sunduğu her şeyi listeler ve ZIP 226’yı veya ZIP 227’yi içermez. ZSA’lar için herhangi bir etkinleştirme tarihi belirlenmedi.
- **Ücretler:** Taşınan varlık ne olursa olsun, ücretler her zaman ZEC ile ödenir.

---

## Temel Açıklama

Zcash Korumalı Varlıklar (Shielded Assets) (ZSA), Zcash protokolüne önerilen bir iyileştirmedir ve Zcash Zinciri üzerinde özel varlıkların oluşturulmasını, aktarılmasını ve yakılmasını mümkün kılar.

Ethereum blokzincirindeki [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) token standardını biliyorsanız, ZSA’ların Zcash ile ilişkisi, ERC-20 token’larının Ethereum ile ilişkisine benzer.

Zcash Korumalı Varlıklar, Zcash blokzincirinde özel token’ların oluşturulmasını sağlayarak [ZEC](/guides/using-zec-privately) dışındaki token’ların da Zcash blokzincirindeki korumalı işlemlerin anonimlik ve gizlilik özelliklerinden yararlanmasına olanak tanır.

ZSA’ların önemli bir potansiyel kullanım alanı, Zcash protokolünde stablecoin ihraç etmek olacaktır. Stablecoin’ler, değerlerini ABD doları veya avro gibi itibari bir para birimine sabitleyen kripto para birimleridir. Günümüzde en yaygın dolaşımdaki stablecoin’lerden bazıları, [USDC](https://www.circle.com/en/usdc) ve [Dai](https://docs.makerdao.com/) gibi ERC-20 token’larıdır.

ZSA’ların bir başka potansiyel kullanım alanı da yönetişim token’ları ihraç etmektir. Örneğin, ZecHub (bu wiki’yi yayımlayan kuruluş) Merkeziyetsiz Otonom Bir Kuruluştur (DAO) ve üyelerinin öneriler ile yönetişim kararlarında oy kullanması için bir ZSA oluşturup onlara ihraç edebilir.

ZSA’lar, [Zcash Foundation](/zcash-organizations/zcash-foundation)’tan alınan büyük bir hibe kapsamında, [Electric Coin Company](/zcash-organizations/electric-coin-company) ile iş birliği içinde [QEDIT](https://qed-it.com/) tarafından geliştiriliyor. Proje hâlâ geliştirme aşamasında. Güncellemeler Zcash forumunda, [önceki aylık başlıkta](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153) ve daha yeni olan [OrchardZSA Sonlandırma](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) başlığında yayımlanıyor. QEDIT tarafından sunulan [ZSA hibe başvurusuna](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/) Zcash Foundation hibe web sitesinden ulaşabilirsiniz.

---

## Görsel Anlatım / Benzetme

### Mühürlü zarf

Zcash korumalı bir işlemi, halka açık bir posta kutusuna atılan sade, mühürlü bir zarf gibi düşünün. Herkes bir zarfın postaya verildiğini görebilir. Ancak kimse zarfı kimin gönderdiğini, kimin aldığını veya içinde ne olduğunu göremez — üstelik tüm zarflar birbirinin aynısı görünür.

Bugün Zcash ağındaki bir zarf yalnızca tek bir şey taşıyabilir: ZEC.

ZSA zarfı değiştirmez. **Zarfın içine nelerin konabileceğini** değiştirir. ZSA’dan sonra aynı mühürlü zarf bir stablecoin, bir DAO yönetişim token’ı veya bir şirketin sadakat puanını taşıyabilir; dışarıdan bakıldığında ise ağdaki diğer tüm zarflarla tıpatıp aynı görünür.

Aklınızda tutmanız gereken bir ayrıntı var: Zarfın içinde ne olursa olsun **posta ücreti her zaman ZEC ile ödenir**.

### Dışarıdan bakan biri neleri görebilir?

| Bir gözlemci şunları görebilir... | Ethereum’da ERC-20 | Zcash üzerinde ZSA |
| --- | --- | --- |
| Kimin gönderdiği | Herkese açık | Korumalı |
| Kimin aldığı | Herkese açık | Korumalı |
| Ne kadar taşındığı | Herkese açık | Korumalı |
| Bireysel bakiyeler | Herkese açık | Korumalı |
| Varlığın toplam arzı | Herkese açık | **Herkese açık — bilerek** |
| Ücretin ödendiği para birimi | ETH | ZEC |

### Arz satırı neden bir hata değil?

Tablonun son iki satırı, ZSA’yı ilginç kılan noktadır.

ZIP 227, her varlığın dolaşımdaki arzının zincir üstünde izlenebilmesi için **ihracın şeffaf olmasını** bilerek sağlar. Bireysel varlıklar ve bireysel ödemeler gizli kalır; ancak mevcut token’ların toplam sayısı gizli değildir.

Stablecoin ihraççıları için bu birleşim bir taviz değil, tam da istenen şeydir. Rezervler, herkesin doğrulayabileceği bir arzla karşılaştırılarak denetlenebilirken token’ı kullanan kişiler bakiyelerini ve ödemelerini gizli tutabilir.

### Her varlığa tek bir kimlik

Her varlığa, ihraççının ihraç anahtarı ile varlığın metin açıklamasından türetilen benzersiz bir **Varlık Tanımlayıcısı** verilir. Farklı iki ihraççı aynı tanımlayıcıyı üretemez ve bir varlığın basılması veya değiştirilmesi için ihraççısının kriptografik yetkilendirmesi gerekir. Zarf benzetmesiyle: Herkes bir zarf gönderebilir, ancak belirli bir varlığa sahip olan darphane yalnızca kendisi o varlıktan daha fazla basabilir.

---

## Ayrıntılı İnceleme

### Zebra Üzerinde ZSA Demosu

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="Zebra üzerinde ZSA demosu" className="w-full aspect-video"></iframe>
</div>

**Demoyu kendiniz çalıştırın!**

zcash-tx-tool deposunu klonlayın: [https://github.com/QED-it/zcash_tx_tool](https://github.com/QED-it/zcash_tx_tool)

### Zcash İyileştirme Önerileri (ZIP’ler)

- [ZIP 226](https://zips.z.cash/zip-0226): Zcash Korumalı Varlıkların Transferi ve Yakılması
- [ZIP 227](https://zips.z.cash/zip-0227): Zcash Korumalı Varlıkların İhracı
- [ZIP 230](https://zips.z.cash/zip-0230): 6. Sürüm İşlem Biçimi

> **ZIP 230 hakkında not:** ZIP 230 daha sonra geri çekildi ve kullanıma sunulmayacak. 6. sürüm işlem biçimi artık [ZIP 229](https://zips.z.cash/zip-0229) ile tanımlanıyor. [ZIP 230](https://zips.z.cash/zip-0230) sayfasının üst kısmındaki duyuruya bakın.

ZIP 226, özel varlıkların transferini ve yakılmasını sağlayan OrchardZSA protokolünü — Orchard protokolünün bir uzantısını — tanımlar. ZIP 227, bu varlıkların nasıl oluşturulacağını tanımlar ve yalnızca ZIP 226 ile birlikte uygulanmalıdır.

### Projenin durumu

[OrchardZSA Sonlandırma](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) hibe başlığından:

| Tarih | Güncelleme |
|---|---|
| 22 Aralık 2025 | Zcash Community Grants öneriyi onayladı ve aylık güncelleme istedi |
| 2 Şubat 2026 | Ekip, tek düğümlü test ağının özellik bakımından tamamlandığını; ihraç, transfer, yakma ve sonlandırma işlevlerini kapsadığını belirtti |
| Mart-Nisan 2026 | Orchard değişikliklerinin kod incelemesi devam etti ve ECC incelemecisinin yorumları yanıtlandı |

Bu başlıktaki en son güncelleme 1 Nisan 2026 tarihli. Güncellemede herhangi bir etkinleştirme tarihi belirtilmiyor ve OrchardZSA’ın Ironwood ile nasıl bir ilişkisi olduğu açıklanmıyor. Orchard, 28 Temmuz 2026’dan beri yalnızca harcamaya açık; bu nedenle herhangi bir plana güvenmeden önce başlıkta daha yeni güncellemeler olup olmadığını kontrol edin.

### ZSA Hibe Önerisi

Korumalı Varlıklar (ZSA/UDA) için ZSA önerisi, [QEDIT](https://qed-it.com/) ekibi tarafından Zcash blokzincirinde genel amaçlı korumalı varlıklar oluşturmak üzere sunuldu. Bunlar genellikle Kullanıcı Tanımlı Varlıklar (UDA) veya Zcash Korumalı Varlıklar (ZSA) olarak adlandırılır.

Bu öneriyle [QEDIT](https://qed-it.com/) ekibi, Zcash ekosistemine DeFi’yi getirmeyi ve aynı zamanda mevcut DeFi ekosistemi içinde en iyi gizlilik teknolojisinin kullanılmasını sağlamayı planlıyor. Ekip bir anket düzenleyerek topluluğa sordu; topluluk da [genel amaçlı korumalı varlıkların (ZSA/UDA) şu anda en çok talep edilen özellik olduğunu](https://twitter.com/BenarrochDaniel/status/1428327864034791429) belirtti.

Bu öneriler, teknik açıdan [Zcash İyileştirme Önerisi (ZIP)](https://zips.z.cash/zip-0000) spesifikasyonuna uygundur ve ZIP 226 ile ZIP 227’de tanımlanmıştır.

1. [ZIP 226](https://zips.z.cash/zip-0226): Zcash Korumalı Varlıkların Transferi ve Yakılması
2. [ZIP 227](https://zips.z.cash/zip-0227): Zcash Korumalı Varlıkların İhracı

---

## Pratik Etkiler

**ZEC tutuyorsanız veya kullanıyorsanız**

- ZSA’lar Orchard’ın bir uzantısı (“OrchardZSA”) olarak tanımlanır; dolayısıyla ZEC’ın hâlihazırda kullandığı korumalı altyapıyı paylaşırlar. Cüzdanınızın ZSA’ları tutabilmesi veya gönderebilmesi için açıkça ZSA desteği sunması gerekir.
- Elinizde her zaman bir miktar ZEC bulundurmanız gerekir. ZSA ihraç etme ve transfer etme ücretleri, varlığın kendisiyle değil, ZEC ile ödenir.
- Mevcut ZEC işlemlerinizde herhangi bir değişiklik olmaz.

**Potansiyel bir ihraççıysanız — stablecoin, DAO veya şirket**

- Bir varlığın ihracı, ihraç anahtarına bağlı kriptografik yetkilendirme gerektirir; bu nedenle kendi varlığınızı basabilecek veya özelliklerini değiştirebilecek tek taraf siz olursunuz.
- Kullanıcılarınızın bakiyeleri ve transferleri gizli kalırken varlığınızın dolaşımdaki arzı herkes tarafından denetlenebilir. Düzenlemelere tabi bir ihraççı için gereken birleşim genellikle tam olarak budur.
- Tek bir ihraç işlemiyle aynı anda birden fazla varlık oluşturulabilir.

**Ekosistem açısından**

- Her ZSA ücreti ZEC cinsinden belirlendiğinden Zcash üzerinde gelecekte ihraç edilecek herhangi bir varlığa yönelik etkinlik, doğrudan ZEC talebi yaratır.

---

## Sık Yapılan Hatalar

| Yaygın kanı | Gerçekte olan |
| --- | --- |
| “ZSAs bugün Zcash üzerinde kullanıma açık.” | Değil. NU7, ZSA’lar olmadan 6 Kasım 2026’da etkinleştirildi: [ZIP 259](https://zips.z.cash/zip-0259), ZIP 226 veya ZIP 227 olmadan NU7’ı tanımlar. Çalışmalar hâlâ inceleme ve test aşamasındadır. |
| “ZSA, Zcash’a akıllı sözleşmeler getiriyor.” | ZSA, varlıkların ihracını, transferini ve yakılmasını tanımlar. Genel amaçlı, programlanabilir bir sözleşme katmanı değildir. |
| “ZSA ücretlerini ZSA token’ının kendisiyle ödeyebilirsiniz.” | Ücretler ZEC ile ödenir. |
| “Bir token korumalıysa arzı da gizli olmalı.” | ZIP 227, her varlığın arzının herkes tarafından izlenebilmesi için ihracı bilerek şeffaf tutar. Bakiyeler ve transferler gizli kalır; arz ise kalmaz. |
| “ZIP 230, güncel 6. sürüm işlem biçimidir.” | ZIP 230 geri çekildi. 6. sürüm artık ZIP 229 ile tanımlanıyor. |

---

## İlgili Sayfalar

- [Halo](/zcash-tech/halo) — ZSA’nın genişlettiği protokol olan Orchard’ın arkasındaki kanıtlama sistemi
- [Ironwood](/zcash-tech/ironwood) — 2026’da yeni fonlar için Orchard’ın yerini alan korumalı havuz
- [zk-SNARKs](/zcash-tech/zk-snarks) — korumalı bir transferin ifşa edilmeden doğrulanmasını sağlayan sıfır bilgi kanıtları
- [Korumalı Havuzlar](/using-zcash/shielded-pools) — ZSA’ların ZEC ile birlikte yer alacağı havuzlar
- [İşlemler](/using-zcash/transactions) — Bir Zcash işleminin nasıl oluşturulduğu
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — Yukarıdaki ZSA demosunda kullanılan düğüm uygulaması
