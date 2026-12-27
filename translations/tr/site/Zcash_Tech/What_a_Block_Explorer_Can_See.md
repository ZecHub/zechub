<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Bir blok gezgininin Zcash üzerinde görebilecekleri

> Bir blok gezgini, Zincir'in (chain) herkese açık bölümünü gösterir. Zcash üzerinde bu, şeffaf (transparent) etkinlik ve korumalı (shielded) havuzların (pool) sınırlarıdır; havuzların içinde neler olduğunu göstermez.

## Kısaca

- Bitcoin'de bir blok gezgini her şeyi gösterir: Göndereni, alıcıyı ve tutarı.
- Zcash üzerinde bu yalnızca şeffaf etkinlik için geçerlidir.
- Bir gezgin, değerin korumalı bir havuza girdiğini ve havuzdan çıktığını görebilir, ancak havuzun içinde neler olduğunu göremez.
- Tamamen korumalı işlemler (transaction) göndereni, alıcıyı ve tutarı açığa çıkarmaz.
- Herkese açık “korumalı pay” oranı, alt sınırı gösterir; çünkü tamamen gizli etkinlik dışarıdan görünmez.

## Adres türleri

Zcash, şeffaf ve korumalı adreslere sahiptir ve artık çoğu cüzdan her iki türü de kapsayan tek bir adres verir.

- **Şeffaf adresler** `t` ile başlar ve Bitcoin adresleri gibi çalışır. Bakiyeler ve ödemeler (payment) herkese açıktır.
- **Birleşik adresler (unified addresses)** `u1` ([ZIP 316](https://zips.z.cash/zip-0316)) ile başlar. Tek bir birleşik adres, korumalı olanlar da dâhil olmak üzere birden fazla alıcı içerebilir ve cüzdan bunların arasından en uygun olanı seçer. ZIP 316 için taslak bir revizyon, önekleri değiştirebilir; bu nedenle öneklere güveniyorsanız ZIP'yi kontrol edin.
- **Eski korumalı adresler** `zs` (Sapling) veya `zc` (Sprout) ile başlar. Ağ, göndereni, alıcıyı veya tutarı açığa çıkarmadan korumalı bir ödemenin geçerli olduğunu doğrulayabilir.

## İşlem türlerine göre bir gezginin görebildikleri

| İşlem | Gönderen | Alıcı | Tutar |
|---|---|---|---|
| Şeffaftan şeffafa | Görünür | Görünür | Görünür |
| Şeffaftan korumalıya (korumalı hâle getirme) | Görünür | Gizli | Görünür |
| Korumalıdan şeffafa (korumayı kaldırma) | Gizli | Görünür | Görünür |
| Korumalıdan korumalıya | Gizli | Gizli | Gizli |
| İki korumalı havuz arasında | Gizli | Gizli | Görünür |

Her satırda başka ayrıntılar da herkese açık kalır: İşlemin hangi blokta yer aldığı, boyutu, ücreti (fee) ve kaç girdisi, çıktısı veya korumalı eylemi olduğu.

Her korumalı havuzda tutulan toplam ZEC miktarı da herkese açıktır; böylece ağ, yoktan coin yaratılmadığını kanıtlayabilir.

## Birden fazla havuz, tek sınır

Zcash'te dört korumalı havuz vardır: Sprout, Sapling, Orchard ve Ironwood. Ironwood, 28 Temmuz 2026'da etkinleşti ve o tarihten beri Orchard yalnızca harcama için kullanılabiliyor; bu nedenle yeni korumalı fonlar Ironwood havuzuna gider. Orchard artık ödeme almaz ve mevcut fonlar için herhangi bir son tarih olmaksızın, siz onları taşıyana kadar orada kalır. [Ironwood](/zcash-tech/ironwood) sayfasına bakın.

Değerin bir havuzdan diğerine taşınması turnikeden (turnstile) geçer ve geçen miktar herkese açıktır. Gönderen, alıcı ve adresler gizli kalır. Bu nedenle bir gezgin, taşıma sırasında Orchard havuzundan Ironwood havuzuna fon çıktığını gösterebilir. [Turnike](/zcash-tech/the-turnstile) sayfasına bakın.

## Bir gezginin göremedikleri

- Tamamen korumalı bir işlemin göndereni, alıcısı ve tutarı.
- Tek bir korumalı adresin bakiyesi.
- Fonlar bir havuzun içine girdikten sonra onlara ne olduğu.

Ham verileri sorgularsanız korumalı gönderen ve alıcı alanları boş döner. Gezgin bunları kendi tercihiyle gizlemiyor: Bu bilgiler Zincir'de hiçbir zaman okunabilir biçimde yer almadı. Veriler Şifrelenir ve yalnızca doğru [görüntüleme anahtarına](/zcash-tech/viewing-keys) sahip olan biri bunları okuyabilir.

Bilinmesinde fayda olan bir istisna vardır. Madenciler (miner), blok ödüllerini korumalı bir adreste alabilir, ancak bu coinbase çıktıları herkese açıktır ([ZIP 213](https://zips.z.cash/zip-0213)): Adresi ve tutarı açığa çıkaran sabit bir anahtar kullanırlar. Korumalı bir adres, madencilik (mining) ödülünü gizli hâle getirmez.

## Bunun önemi

**Gizliliğiniz, bir şirkete güvenmekten değil, kriptografiden gelir.** Bir veri sağlayıcısı, istese bile korumalı bir işlemin içine bakamaz.

**Herkese açık korumalı payı verileri gizliliği olduğundan az gösterir.** Araştırmacılar yalnızca herkese açık sınırı geçenleri ölçebilir; bu nedenle tamamen korumalı etkinliği dışarıdan sayamazlar.

**Daha büyük bir korumalı havuz herkesi korur.** Korumalı adresleri ne kadar çok kişi kullanırsa tek bir özel ödemenin gizlendiği kalabalık da o kadar büyür.

## Uygulamaya koyun

- Varsayılan olarak korumalı adresleri kullanan bir cüzdan tercih edin; örneğin [ZODL](https://zodl.com) veya [Zingo!](https://www.zingolabs.org/). Güncel destek bilgileri için [Cüzdanlar](/using-zcash/wallets) sayfasına bakın.
- ZEC'i şeffaf bir adreste aldığınızda, harcamadan önce korumalı bir adrese taşıyın.
- Mümkün olduğunda korumalı adreslere ödeme yapın. Her şeffaf ödeme tamamen herkese açıktır, korumalı bir ödeme ise değildir.
- Korumalı hâle getirme ve korumayı kaldırma işlemlerinin tutarı açığa çıkardığını unutmayın.

## Sık sorulan sorular

<FaqItem q="Can a block explorer see my balance?">

Yalnızca şeffaf adresler için. Korumalı fonlarda bir gezgin, herhangi bir adresin bakiyesini değil, havuz toplamlarını görür.

</FaqItem>

<FaqItem q="If I shield ZEC, can anyone tell I did?">

Evet. Korumalı hâle getirme işleminin şeffaf tarafı ve tutarı herkese açıktır. Sonrasında havuzun içinde ne olduğu ise görünmez.

</FaqItem>

<FaqItem q="Can someone read my shielded transactions with my address?">

Hayır. Bir adres yalnızca başkalarının size ödeme göndermesini sağlar. Geçmişinizi okumak için bir görüntüleme anahtarı gerekir; bu anahtarı paylaşıp paylaşmayacağınıza siz karar verirsiniz.

</FaqItem>

<FaqItem q="Why do shielded stats look small?">

Gezginler yalnızca herkese açık sınırı geçenleri sayabildiğinden tamamen korumalı etkinliği olduğundan az gösterir.

</FaqItem>

## Kaynaklar

- [Zcash: Gizlilik ve güvenlik önerileri](https://z.cash/support/security/privacy-security-recommendations/)
- [Korumalı bir ekosistem (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Zcash teknolojisi nasıl çalışır](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## İlgili sayfalar

- [Zcash temelleri](/start-here/what-is-zec-and-zcash)
- [Korumalı havuzlar](/using-zcash/shielded-pools)
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys)
- [Turnike](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)
