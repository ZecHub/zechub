[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Zcash Adreslerini Görselleştirme

## Kısaca

- Önek, adres türünü belirtir: `t1` şeffaftır, `zs` Sapling, `u1` ise birleşiktir.
- Birleşik adres (UA), bir veya daha fazla alıcı içerir. Alıcı sayısı arttıkça adres uzar ve QR kodu daha yoğun hale gelir.
- Bu sayfadaki beş birleşik adres birbiriyle ilgisiz gibi görünür, ancak aynı üç alıcının farklı birleşimlerini kullanırlar.
- Bir `u1` adresin hangi alıcıları içerdiğini ona bakarak anlayamazsınız. Yazılımın adresi çözümlemesi gerekir.
- Ayrı bir Ironwood adresi yoktur. Cüzdanlar artık Orchard alıcısına yapılan ödemeleri Ironwood havuzuna gönderiyor ve mevcut birleşik adresler çalışmaya devam ediyor.
- Buradaki adresler örnektir. Bu adreslere ZEC göndermeyin.

## Temel Açıklama

Zcash şeffaf, korumalı ve karma [işlemleri](/using-zcash/transactions) destekler. Tek bir havuz içindeki tamamen korumalı bir işlem, göndericiyi, alıcıyı ve tutarı gizler. Şeffaf adresleri içeren işlemler bu bilgilerin bir kısmını veya tamamını açığa çıkarır; korumalı havuzlar arasında fon taşımak ise tutarı açığa çıkarır.

[ZIP 316](https://zips.z.cash/zip-0316)'da tanımlanan birleşik adres, hem şeffaf hem de korumalı alıcılar içerebilir. Alıcı, cüzdana belirli bir protokolle size nasıl ödeme yapacağını söyleyen adres parçasıdır.

### Üç ana adres türü

#### Şeffaf

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 karakter:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 karakter:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### Üç alıcının tamamını içeren birleşik adres

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 karakter:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

QR kodunun daha uzun bir adresi depolaması için daha fazla modüle (küçük karelere) ihtiyacı vardır. Baskı boyutu aynı kaldığında her kare küçülür.

Orchard ve Ironwood kendi adres biçimlerine sahip değildir. Orchard alıcısı her zaman bir birleşik adresin içinde yer alır ve bu alıcıya yapılan ödemeler artık Ironwood havuzuna ulaşır.

### Farklı birleşimlerde aynı alıcılar

Bir cüzdan hangi alıcıların ekleneceğini seçebilir. Aşağıdaki dört adres, yukarıdaki 213 karakterlik adresteki alıcıları yeniden kullanır.

#### Şeffaf ve Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 karakter:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### Şeffaf ve Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 karakter:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling ve Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 karakter:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Yalnızca Orchard

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 karakter:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### Yedisini karşılaştırın

| Adres türü | Şeffaf | Sapling | Orchard | Karakter sayısı |
|---|---|---|---|---|
| Şeffaf | Evet | Hayır | Hayır | 35 |
| Sapling | Hayır | Evet | Hayır | 78 |
| Birleşik | Evet | Evet | Evet | 213 |
| Birleşik | Evet | Evet | Hayır | 141 |
| Birleşik | Evet | Hayır | Evet | 141 |
| Birleşik | Hayır | Evet | Evet | 178 |
| Birleşik | Hayır | Hayır | Evet | 106 |

Birleşik adreslerden ikisi aynı uzunluktadır; çünkü Sapling ve Orchard alıcıları aynı boyuttadır: Her biri 43 bayt. Şeffaf bir alıcı 20 bayt yer kaplar.

Tek başına kullanılan adresler de eşleşir. 213 karakterlik adresi çözümlediğinizde `t1` ve `zs1` adreslerinin kodladığı şeffaf ve Sapling alıcıların aynısını bulursunuz.

### Ironwood tarihinden itibaren ödemenin ulaştığı yer

Göndericinin cüzdanı, desteklediği en uygun alıcıyı kullanır: Önce Orchard, sonra Sapling, ardından şeffaf alıcı. 2026'daki iki yükseltme, fonların ulaştığı havuzu değiştirdi:

| Alıcı | Yeni bir ödemenin ulaştığı yer |
|---|---|
| Orchard | NU6.3’ten bu yana Ironwood havuzu, 28 Temmuz 2026 tarihinde ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Yalnızca zaten içindeki fonlardan olmak üzere, NU8 tarihinden bu yana Sapling havuzu, 17 Aralık 2026 tarihinde ([ZIP 219](https://zips.z.cash/zip-0219)) |
| Şeffaf | Ödemenin herkese açık olduğu şeffaf havuz |

[Ironwood](/zcash-tech/ironwood) şu anda kullanılan ana korumalı havuzdur. Adres biçimleri değişmedi ([ZIP 229](https://zips.z.cash/zip-0229)), bu nedenle yükseltmeden önce oluşturulan bu sayfadaki örnekler hâlâ geçerlidir.

- **Birleşik adresinizde Orchard alıcısı varsa,** adresi kullanmaya devam edebilirsiniz. Ironwood havuzuna ulaşan ödemeleri bulabilmesi için cüzdanınızı güncel tutun.
- **Adresinizde yalnızca şeffaf ve Sapling alıcılar varsa,** Ironwood fonlarından gelen korumalı bir ödemeyi alamaz. Güncel bir cüzdandan Orchard alıcısı içeren yeni bir adres alın. ZIP 219 ayrıca cüzdanların yeni birleşik adreslere Sapling alıcılarını eklememesini öneriyor.

Eski Orchard havuzundan yalnızca harcama yapılabilir. Cüzdanınızda hâlâ bu havuzda fon görünüyorsa, bunları Ironwood havuzuna taşımak için cüzdanın geçiş seçeneğini kullanın. Taşıdığınız tutar herkese açık olur.

### Benzer adresler neden bu kadar farklı görünür?

Birleşik adres metin olarak yazılmadan önce içeriği F4Jumble adlı bir karıştırma adımından geçer. İçerikteki küçük bir değişiklik, dizenin tamamını değiştirir. Bu nedenle beş örnek `u1` sonrasında birbirine hiç benzemez; oysa ortak alıcıları vardır.

Karıştırma hiçbir şeyi gizlemez. Herkes bir birleşik adresi çözümleyip alıcılarını okuyabilir. İki kişiye ortak bir alıcı içeren adresler verirseniz, bu kişiler adresleri karşılaştırıp ikisinin de size ait olduğunu öğrenebilir. Cüzdanınızdan her kişi için yeni alıcılar içeren yeni bir adres oluşturmasını isteyin.

Çözümleme adımları için [Birleşik Adres (ZIP 316) Doğrulaması](/zcash-tech/unified-addresses) sayfasına bakın.

## Görsel / Benzetme

İçinde üç adede kadar anahtar bulunan ve opak bir kutuya kapatılmış bir anahtarlık hayal edin. Kutunun boyutuna bakarak içinde kaç anahtar olduğunu tahmin edebilirsiniz, ancak hangi anahtarların olduğunu göremezsiniz. İki kutu birbirinden çok farklı görünebilir ama aynı anahtarın birer kopyasını içerebilir.

Kutu birleşik adresi, anahtarlar ise adresin alıcılarını temsil eder.

## Sık Yapılan Hatalar

- **`u1` önekine bakarak gizlilik düzeyini değerlendirmek.** Adres şeffaf bir alıcı içerebilir ve bu alıcıya yapılan ödeme herkese açıktır.
- **Farklı dizelerin farklı cüzdanlar anlamına geldiğini sanmak.** Birbirinden farklı görünen birleşik adresler aynı alıcıları içerebilir.
- **Bir Ironwood adresi aramak.** Ironwood, birleşik adres içindeki Orchard alıcısını kullanır. `u1` adresi yükseltme öncesindekiyle aynı görünür.

## Kaynaklar

- [ZIP 316: Birleşik Adresler ve Birleşik Görüntüleme Anahtarları](https://zips.z.cash/zip-0316)
- [ZIP 229: Sürüm 6 İşlem Biçimi](https://zips.z.cash/zip-0229); Ironwood ve adres biçimleri hakkında
- [ZIP 326: NU6.3 Sürümünün Cüzdanlara Etkileri](https://zips.z.cash/zip-0326) (Taslak)
- [ZIP 219: Sapling Zincir Değer Havuzuna Yeni Değer Eklenmesinin Devre Dışı Bırakılması](https://zips.z.cash/zip-0219) (Taslak durumu; NU8 tarihinden beri Mainnet'te etkin)
- [Orchard tasarım notları: Anahtarlar ve adresler](https://zcash.github.io/orchard/design/keys.html)
- [İşlem Gizliliği](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e), Hanh Huynh Huu, 2022

## İlgili Sayfalar

- [Birleşik Adresler](/using-zcash/unified-addresses): Birleşik adresi günlük kullanımda nasıl kullanacağınız.
- [Birleşik Adresler (teknik)](/zcash-tech/unified-addresses): Biçimin nasıl kodlandığı ve doğrulandığı.
- [Zcash Adresleri](/zero-to-zero-knowledge/zcash-addresses): Adres türlerine yönelik başlangıç düzeyinde bir tanıtım.
- [Ironwood](/zcash-tech/ironwood): Şu anda kullanılan ana korumalı havuz ve oluşturulma nedeni.
- [Korumalı Havuzlar](/using-zcash/shielded-pools): Her havuzun ne işe yaradığı ve şu anki durumu.
- [Orchard](/zcash-tech/orchard): Orchard alıcısının arkasındaki protokol.
