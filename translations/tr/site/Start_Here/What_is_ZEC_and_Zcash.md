<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Temel Bilgiler

## ZEC nedir?

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZEC, Zcash blokzincirinin dijital para birimidir. Bitcoin gibi, bir banka ya da başka bir aracı olmadan tutulur ve gönderilir. Bitcoin'den farklı olarak, ödemenin herkese açık olması gerekmez: Ağ, kimin kime ne kadar ödediğini öğrenmeden işlemi doğrulayabilir.

#### Gizli bir para birimi neden önemlidir?

Bitcoin gibi herkese açık bir blokzincirde her ödeme herkes tarafından görülebilir ve adresler çoğu zaman gerçek kişilerle ilişkilendirilebilir. Adresinizi öğrenen herkes bakiyenizi ve işlem geçmişinizi okuyabilir. Blokzincirleri analiz eden şirketler bunu büyük ölçekte yapar.

Nakit böyle işlemez. Zcash, finansal bilgileri ne zaman ve kiminle paylaşacağınızı seçmenize olanak tanır.

#### Kaynaklar

- [Zcash ve Gizlilik Savunusu](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [Korumalı Ekosistem](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Zcash Gizlilik Önerileri](https://z.cash/support/security/privacy-security-recommendations/)

## Zcash nedir?

Zcash, sıfır bilgi (zero-knowledge) kanıtlarını (zk-SNARKs) kullanarak [işlem üstverilerini](https://nym.com/blog/what-is-metadata) koruyan Zerocash protokolünü uygulayan açık kaynaklı bir blokzincirdir. İlk düğüm yazılımı Bitcoin'in kod tabanından türetilmiştir ve ağ hâlâ iş kanıtı (proof of work) kullanır; arz üst sınırı 21 milyon coin'dir. Temel fark gizliliktir.

#### Kaynaklar

- [Temel Bilgiler](https://z.cash/the-basics/)
- [Nasıl Çalışır](https://z.cash/technology/)

## Korumalı (shielded) ve şeffaf (transparent)

Zcash iki tür adrese sahiptir ve aralarındaki fark, bir ödemenin ne kadar bilgi açığa çıkardığını belirler.

| | Şeffaf | Korumalı |
|--|--|--|
| Gönderen | Herkese açık | Gizli |
| Alıcı | Herkese açık | Gizli |
| Tutar | Herkese açık | Gizli |
| memo | Yok | 512 bayta kadar şifrelenmiş note |
| Şöyle çalışır | Bitcoin | Nakit |

Para ayrı havuzlarda (pool) tutulur: şeffaf havuzda ve korumalı havuzlarda (Sprout, Sapling, Orchard ve Ironwood). Şeffaf havuz ile korumalı havuz arasında para taşımak herkese açıktır; taşınan miktar da herkese açıktır. Yalnızca korumalı havuzların içinde kalan aktarımlar tamamen gizlidir. [Korumalı Havuzlar](/using-zcash/shielded-pools) sayfasında her biri açıklanır; [Birleşik Adresler](/zcash-tech/unified-addresses) ise tek bir adresin birden fazla havuzu nasıl kapsayabileceğini gösterir.

## Kendi belirlediğiniz koşullarda açıklama

Zcash'te gizlilik, sır saklamakla aynı şey değildir. Bir muhasebecinin, denetçinin veya karşı tarafın faaliyetlerinizi görmesi gerekiyorsa bir [görüntüleme anahtarını (viewing key)](/zcash-tech/viewing-keys) paylaşabilirsiniz. Bu anahtar tek bir hesaba salt okunur erişim sağlar ve harcama yapamaz. Bir kez verdiğinizde geri alamazsınız; bu nedenle yalnızca soruyu yanıtlamak için gereken en kısıtlı anahtarı paylaşın.

## Zcash ne yapmaz?

- Varsayılan olarak sizi anonim yapmaz. Şeffaf bir adres kullanmak veya parayı korumalı havuzlara tanınabilir miktarlarda ve tanınabilir zamanlarda aktarmak iz bırakabilir.
- Bir işlemin gerçekleştiği gerçeğini değil, yalnızca işlemin içeriğini gizler.
- Güvenliği ihlal edilmiş bir cihazı korumaz. Kurtarma ifadenizi çevrimdışı ve gizli tutun.

---

## İlgili sayfalar

- [Yeni Kullanıcı Rehberi](/start-here/new-user-guide) - yeni ZEC sahipleri için adım adım başlangıç rehberi
- [Cüzdanlar](/using-zcash/wallets) - ZEC varlıklarınızı tutmak için korumalı bir cüzdan seçin
- [ZEC Satın Alma](/using-zcash/buying-zec) - ZEC nereden ve nasıl edinilir
- [Korumalı Havuzlar](/using-zcash/shielded-pools) - Zcash havuzları işlemleri nasıl gizli tutar
- [Birleşik Adresler](/zcash-tech/unified-addresses) - birden fazla havuz için tek adres
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - harcama denetiminden vazgeçmeden seçici açıklama
- [zk-SNARKs](/zcash-tech/zk-snarks) - Zcash gizliliğinin ardındaki kriptografi
