<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5, Zcash ana ağında 1.687.104. blokta (31 Mayıs 2022 UTC) devreye girdi.

> **Tarihsel kayıt.** Bu sayfa, NU5'i 31 Mayıs 2022'de etkinleştiği zamanki hâliyle açıklar. Sonraki ağ yükseltmeleri (network upgrades) bu kuralları değiştirmiş olabilir. Güncel durum için [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfasına bakın.

NU5 (Ağ Yükseltmesi 5), Zcash'ın altıncı [ağ yükseltmesidir](../start-here/network-upgrades) ve [ZIP 252](https://zips.z.cash/zip-0252) tarafından devreye alınmıştır. Büyük bir kriptografik yükseltmedir. Orchard korumalı ödeme protokolünü (shielded payment protocol) ve bu protokolün temelini oluşturan Halo 2 kanıtlama sistemini, ayrıca Birleşik Adresleri ve yeni sürüm 5 işlem biçimini kullanıma sundu. NU5, Electric Coin Company'ın zcashd v5.0.0 sürümüyle yayımlandı. zcashd kullanımdan kaldırıldı; bkz. [Tam Düğümler](/zcash-tech/full-nodes).

## Genel Bakış

| | |
|---|---|
| **Etkinleşme** | Ana ağın 1.687.104. bloğu, 31 Mayıs 2022 (UTC) |
| **Diğer adı** | Ağ Yükseltmesi 5, Zcash'ın altıncı ağ yükseltmesi |
| **Devreye alan** | [ZIP 252](https://zips.z.cash/zip-0252), zcashd 5.0.0 sürümüyle yayımlandı |
| **Konsensüs dalı kimliği** | c2d6d0b4 |
| **Başlıca değişiklikler** | Orchard havuzu, Halo 2 üzerinde ([ZIP 224](https://zips.z.cash/zip-0224)), Birleşik Adresler ([ZIP 316](https://zips.z.cash/zip-0316)), sürüm 5 işlemleri ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Güvene dayalı kurulum** | Orchard için yok |
| **Ironwood'den bu yana** | Orchard yalnızca harcama için kullanılabilir (NU6.3, 28 Temmuz 2026) |

## Neden önemli?

Korumalı bir havuz, ancak onu oluşturan kurulum kadar güvenilirdir. Zcash'ın ilk iki korumalı havuzu olan Sprout ve Sapling, gizli parametrelerini oluşturmak için birer defalık güvene dayalı kurulum törenine ihtiyaç duyuyordu. Bu parametreler imha edilmek yerine saklandıysa biri, kimse fark etmeden sahte ZEC üretebilirdi. NU5'ın Orchard havuzu, böyle bir törene ihtiyaç duymayan Halo 2 kanıtlama sistemini kullanarak bu endişeyi ortadan kaldırır.

## Güvene dayalı kurulum

[Orchard](../zcash-tech/orchard), NU5 ile kullanıma sunulan ve [ZIP 224](https://zips.z.cash/zip-0224)'te tanımlanan korumalı protokoldür. Pallas ve Vesta eğri döngüsü üzerinde PLONKish aritmetikleştirme adı verilen bir teknik kullanan Halo 2 kanıtlama sistemini temel alır. Pratikte bunun getirisi basittir: Halo 2, güvene dayalı kurulum ya da yapılandırılmış başvuru dizgesi gerektirmez; dolayısıyla kötüye kullanılabilecek gizli bir parametre yoktur.

Sprout ve Sapling, güvene dayalı kuruluma ihtiyaç duyuyordu. Her havuzun parametrelerini oluşturmak için bir grup kişi tören düzenledi ve herkes, en az bir kişinin gizli parçayı imha ettiğine güvenmek zorundaydı. Orchard bu varsayımı ortadan kaldırır. Eski havuzlar NU5'den sonra da varlığını sürdürür; bu nedenle kurulum gerektirmeme güvencesi, Orchard havuzunda tuttuğunuz fonlar için geçerlidir.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## NU5 neleri değiştirdi?

NU5, 1.687.104. blokta aynı anda etkinleşen birkaç konsensüs değişikliğini bir araya getirir.

1. Yukarıda açıklanan Halo 2 tabanlı protokol olan Orchard korumalı havuzunu (ZIP 224) ekledi.
2. Şeffaf, Sapling ve yeni Orchard verileri için ayrı bölümler içeren, yeniden yapılandırılmış bir düzen olan sürüm 5 işlem biçimini (ZIP 225) ekledi. Sprout alanları kaldırıldı; eski sürüm 4 biçimi ise etkinleşmeden sonra da geçerliliğini korudu.
3. Birleşik Adresleri ve birleşik görüntüleme anahtarlarını kullanıma sundu (ZIP 316); bunlar bir sonraki bölümde ele alınmaktadır.
4. İşlem tanımlayıcısının değiştirilemezliğini (ZIP 244) benimsedi. Bu, bir işlemin yaptığı şeyi, o işlemi yetkilendiren kanıt ve imzalardan ayırarak işlem kimliğini hesaplamanın yeni bir yoludur.
5. Standart dışı kodlamaları ortadan kaldırmak ve geçerli bir işlem sayılma koşullarını sıkılaştırmak için kanonik Jubjub nokta kodlamalarını (ZIP 216) benimsedi.
6. Sürüm 5 işlemlerinin eşler arası ağ üzerinden aktarılmasını etkinleştirdi (ZIP 239).

NU5, yeni Orchard havuzunu hesaba katmaları için mevcut ZIP'lerin birçoğunu da (32, 203, 209, 212, 213, 221 ve 401) güncelledi.

## Birleşik Adresler

NU5 öncesinde her havuzun kendi adres türü vardı ve gönderenin hangi türü istediğinizi bilmesi gerekiyordu. [ZIP 316](https://zips.z.cash/zip-0316)'te tanımlanan Birleşik Adresler bunu değiştirir. Tek bir Birleşik Adres, birden fazla havuz için alıcıları bir araya getirebilir; böylece gönderenin cüzdanı, desteklediği en uygun adresi seçer.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

Birleşik görüntüleme anahtarları da görüntüleme açısından aynı şekilde çalışır. Bir adresin kapsadığı havuzlardaki fonlara salt okunur erişim sağlar. Daha fazla bilgi için [Görüntüleme Anahtarları](../zcash-tech/viewing-keys) sayfasına bakın.

## NU5'ın yeri

NU5, Zcash'ın önceki yükseltmeleri olan Overwinter, Sapling, Blossom, Heartwood ve Canopy'ü izledi. Ana ağda 31 Mayıs 2022'de etkinleşti. Orchard'ın eğri döngüsü, özyinelemeyi desteklediği için seçildi; bu, ileride yapılacak ölçeklendirme çalışmalarının temelini oluşturur. NU5, Orchard havuzunu temel alan ve daha sonra bu havuzda düzeltmeler yapan NU6 ve NU6.x yükseltme serisinin doğrudan öncülüdür.

## Temel Açıklama

Güvene dayalı kurulum sorunu: Sprout (2016) ve Sapling (2018), gizli parametreler oluşturmak için ayrı ayrı birer defalık tören gerektiriyordu ve güvenlik, en az bir katılımcının kendi parçasını imha etmesine bağlıydı. Tüm katılımcılar gizlice bir kopya saklamış olsaydı sahte ZEC üretmek mümkün olurdu. Orchard bu varsayımı tümüyle ortadan kaldırır: Halo 2, güvene dayalı kurulum ya da yapılandırılmış başvuru dizgesi kullanmaz; dolayısıyla kötüye kullanılabilecek bir sır yoktur.

NU5, aynı anda etkinleşen birkaç konsensüs değişikliğini bir araya getirdi: ZIP 224 kapsamında Orchard havuzu, ZIP 225 kapsamında sürüm 5 işlem biçimi, ZIP 316 kapsamında Birleşik Adresler, ZIP 244 kapsamında işlem kimliğinin değiştirilemezliği, ZIP 216 kapsamında kanonik Jubjub nokta kodlamaları ve ZIP 239 kapsamında v5 işlemlerinin eşler arası ağ üzerinden aktarılması. Ayrıca yeni havuzu hesaba katmaları için ZIP 32, 203, 209, 212, 213, 221 ve 401'i güncelledi.

## Görsel benzetme

Eski havuzlar, kombinasyonu bir defalık bir grup töreninde oluşturulmuş kasalara benzer; her katılımcının kendi kopyasını parçalayıp imha ettiğine güvenirsiniz. Orchard ise kilidi her kullanımda kendini yeniden doğrulayan bir kasa gibidir: Tören yoktur, ana sır yoktur, saklanabilecek hiçbir şey yoktur. Birleşik Adresler; şeffaf, Sapling ve Orchard olmak üzere her girişi listeleyen bir kartvizit gibidir; ziyaretçi de gerçekten açabileceği kapıyı seçer.

## Derinlemesine İnceleme

Halo 2, Pallas ve Vesta eğri döngüsü üzerinde PLONKish aritmetikleştirme kullanır. Bunlar birbirini tamamlayan ve özyinelemeyi, yani başka kanıtları doğrulayan kanıtları mümkün kılan, eşleştirme dostu iki eğridir. Bu özyineleme, Zcash'ın sonraki ölçeklendirme çalışmalarının temelini oluşturur. v5 işlem düzeni şeffaf, Sapling ve Orchard bölümlerini birbirinden ayırır ve Sprout alanlarını kaldırır; eski sürüm 4 biçimi etkinleşmeden sonra da geçerliliğini korudu. ZIP 244, işlem kimliğini işlemi yetkilendiren kanıt ve imzalardan değil, işlemin yaptığı şeyden yeniden hesaplayarak değiştirilebilirlik açıklarını kapatır.

## Sık Yapılan Hatalar

- **NU5'ın her havuz için güvene dayalı kurulumu ortadan kaldırdığını düşünmek.** Yalnızca Orchard tören gerektirmez; Sapling'ın parametreleri hâlâ varlığını sürdürür, bu nedenle kurulum gerektirmeme güvencesi Orchard içinde tutulan fonlar için geçerlidir.
- **Eski adreslerin ya da cüzdanların çalışmayı bıraktığını varsaymak.** NU5 yeni seçenekler ekledi; havuz başına adres türleri ve v4 işlem biçimi geçerliliğini korudu.
- **Orchard ile Halo 2'yi birbirine karıştırmak.** Orchard, korumalı protokol/havuzdur; Halo 2 ise bunun kullandığı kanıtlama sistemidir.
- **Birleşik Adresleri tek adres türü olarak görmek.** Bunlar, cüzdanınız desteklediğinde kullanabileceğiniz ek bir biçimdir.
- **NU5'ın ihracı ya da mevcut gizliliği değiştirdiğine inanmak.** Bir havuz ve yeni biçimler ekledi; mevcut ZEC ve gizliliği etkilenmedi.


## Orchard'e daha sonra ne oldu?

Orchard, bir açık ortaya çıkana kadar dört yıl boyunca çalıştı. Mayıs 2026'nın sonlarında araştırmacı Taylor Hornby, Orchard devresinde bir tutarlılık hatası buldu: NU5'den beri bulunan bir bileşendeki eksik kısıt (CVE-2026-54496). Bu açığın kullanıldığına dair herhangi bir kanıt yoktur.

1. **2 Haziran 2026:** Acil bir yumuşak çatallanma, Orchard işlemlerini duraklattı.
2. **3 Haziran 2026:** [NU6.2](/zcash-tech/nu6-2) devreyi düzeltti ve Orchard'i yeniden etkinleştirdi.
3. **28 Temmuz 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) yeni bir korumalı havuz ekledi. Orchard yalnızca harcama için kullanılabilir hâle geldi: Değer havuzdan çıkabilir, ancak havuza yeni değer giremez.

Birleşik Adresler çalışmaya devam eder; çünkü Ironwood, Orchard ile aynı alıcı yapısını kullanır. [Halo](/zcash-tech/halo) sayfasında hata daha ayrıntılı olarak ele alınır.

## Sözlükçe

| Terim | Sade dille anlamı |
|---|---|
| Ağ yükseltmesi (NU) | Zcash'ın belirli bir blok yüksekliğinde etkinleşen, eşgüdümlü konsensüs kuralı değişikliği |
| Orchard | NU5'ın kullanıma sunduğu ve Halo 2 kanıtlama sistemini temel alan korumalı havuz |
| Halo 2 | Güvene dayalı kurulum gerektirmeyen ve Orchard'ın temelini oluşturan kanıtlama sistemi |
| Güvene dayalı kurulum | Bir havuzun gizli parametrelerini oluşturan ve bunların imha edildiğine güvenilmesi gereken, bir defalık tören |
| Birleşik Adres | Birden fazla havuz için alıcıları bir araya getirebilen tek bir adres (ZIP 316) |
| Konsensüs dalı kimliği | Bir işlemin hangi kural kümesine ait olduğunu gösteren tanımlayıcı |

## Sık sorulan sorular

<FaqItem q="Does NU5 change my ZEC or my privacy?">

Hayır. NU5 yeni bir korumalı havuz ve yeni bir adres biçimi ekledi. Mevcut ZEC'ınız etkilenmez ve gizliliğiniz azalmaz. O dönemde fonları Orchard'e taşımak, güvene dayalı kurulum gerektirmeyen bir havuz kullanmanızı sağlıyordu. Orchard, Ironwood'den bu yana (NU6.3) yeni değer kabul etmiyor; bu nedenle yeni korumalı fonlar Ironwood havuzuna gider.

</FaqItem>

<FaqItem q="What is Orchard?">

Orchard, NU5'ın kullanıma sunduğu Zcash korumalı protokolüdür. Halo 2 kanıtlama sistemi üzerinde çalışır; dolayısıyla güvene dayalı kurulum töreni gerektirmez.

</FaqItem>

<FaqItem q="Do I have to do anything?">

Hayır. Desteklenen bir cüzdan, NU5 işlemini sizin için yönetir. Eski adresleri kullanmaya devam edebilir, cüzdanınız sunduğunda birleşik Adresleri kullanmaya başlayabilirsiniz.

</FaqItem>

<FaqItem q="What is a Unified Address?">

Birden fazla havuz için alıcıları içerebilen tek bir adrestir. Gönderenin cüzdanı desteklediği havuzu seçer; böylece her tür için ayrı bir adres vermeniz gerekmez.

</FaqItem>

<FaqItem q="Does NU5 remove the trusted setup from my older funds?">

Geçmişe dönük olarak hayır. Orchard güvene dayalı kurulum gerektirmez; ancak Sapling havuzunun önceki parametreleri NU5'den sonra da varlığını sürdürür. Kurulum gerektirmeme güvencesi, Orchard havuzunda tutulan fonlar için geçerlidir.

</FaqItem>

<FaqItem q="Did the old transaction format stop working?">

O dönemde hayır. NU5, sürüm 5 biçimini ekledi; eski sürüm 4 biçimi de etkinleşmeden sonra geçerliliğini korudu. NU7, 6 Kasım 2026'da etkinleştiğinde sürüm 4 işlemlerini geçersiz kıldı ([ZIP 259](https://zips.z.cash/zip-0259); ZIP 2003'ü devreye alır).

</FaqItem>

## Bilginizi sınayın

**Sprout ve Sapling için de güvene dayalı kurulum töreni gerekiyordu. NU5'ın Orchard havuzu bu konuda neyi değiştirdi ve bu neden önemli?**

Orchard, güvene dayalı kurulum ya da yapılandırılmış başvuru dizgesi gerektirmeyen Halo 2 kanıtlama sistemini temel alır. Böylece geride kalan gizli parametrelerin sahte ZEC üretmek için kullanılma riski ortadan kalkar. Bu güvence, Orchard havuzunda tutulan fonlar için geçerlidir. Eski Sapling parametreleri NU5'den sonra da varlığını sürdürür.

## Kaynaklar

- [ZIP 252: NU5 ağ yükseltmesinin devreye alınması](https://zips.z.cash/zip-0252)
- [ZIP 224: Orchard korumalı protokolü](https://zips.z.cash/zip-0224)
- [ZIP 225: Sürüm 5 işlem biçimi](https://zips.z.cash/zip-0225)
- [ZIP 316: Birleşik Adresler ve birleşik görüntüleme anahtarları](https://zips.z.cash/zip-0316)
- [Ağ Yükseltmesi 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: zcashd 5.0.0 sürümü](https://electriccoin.co/blog/new-release-5-0-0/)

## Ayrıca bkz.

- [Zcash Ağ Yükseltmeleri](../start-here/network-upgrades)
- [Korumalı Havuzlar](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Görüntüleme Anahtarları](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## İlgili Sayfalar

- [Orchard](./Orchard.md) — kullanıma sunulan korumalı protokolün NU5 nasıl çalıştığı
- [Halo](./Halo.md) — Orchard'ın temelindeki, güvene dayalı kurulum gerektirmeyen kanıtlama sistemi
- [Birleşik Adresler](./Unified_Addresses.md) — ZIP 316 adreslemesine derinlemesine bakış
- [Sapling](./Sapling.md) — önceki korumalı havuz; hâlâ kurulum törenine bağlı
- [NU6](./NU6.md) — Orchard havuzunu temel alan sonraki yükseltme
- [zk_SNARKS](./zk_SNARKS.md) — temelindeki sıfır bilgi teknolojisi

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [Canopy](../zcash-tech/canopy) · Sonraki: [NU6](../zcash-tech/nu6)
