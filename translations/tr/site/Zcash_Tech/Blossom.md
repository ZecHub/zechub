<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom, Zcash bloklarının yaklaşık iki kat daha hızlı gelmesini sağladı; ağın zaman içinde ürettiği ZEC miktarını değiştirmedi. Ana ağda 11 Aralık 2019'da (UTC), 653.600 numaralı blokta devreye alındı.

> **Tarihsel kayıt.** Bu sayfa, Blossom'yı 11 Aralık 2019'da etkinleştiği zamanki hâliyle açıklar. Daha sonraki ağ yükseltmeleri bu kuralları değiştirmiş olabilir. Güncel durum için [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfasına bakın.

## Kısaca

| | Blossom öncesi | Blossom sonrası |
|---|---|---|
| **Bloklar arasındaki hedef süre** | 150 saniye | 75 saniye |
| **Blok ödülü** | Tam ödül | Yarıya indirildi |
| **Yarılanma aralığı** | 840.000 blok | 1.680.000 blok |
| **Birim zamanda oluşturulan ZEC** | Değişmedi | Değişmedi |

Blossom, Zcash [ağ yükseltmesidir (network upgrade)](../start-here/network-upgrades) ve [ZIP 206](https://zips.z.cash/zip-0206) ile devreye alınmıştır. Başlıca konsensüs (consensus) değişikliği [ZIP 208](https://zips.z.cash/zip-0208)'de tanımlanmıştır. Electric Coin Company bu çalışmaya öncülük etmiş ve duyurusunu yapmıştır.

## Neden önemli?

ZEC gönderdiğinizde, işlemin onaylanması için bir blok beklersiniz. Blossom, ilk onay için beklenen süreyi yarıya indirdi ve Zincir'in aynı sürede daha fazla işlem taşımasını sağladı. Bunu daha fazla ZEC oluşturmadan ve gelecekteki yarılanmaların zamanlamasını değiştirmeden yaptı.

## Daha hızlı bloklar

Blok hedef aralığı, ağın bir blok ile sonraki blok arasında hedeflediği süredir. Blossom bu süreyi 150 saniyeden 75 saniyeye düşürdü ([ZIP 208](https://zips.z.cash/zip-0208)). Bloklar iş kanıtı (proof of work) ile bulunur, bu nedenle gerçek aralık değişkenlik gösterir; ancak artık hedef yaklaşık her 75 saniyede bir bloktur.

Bunun iki sonucu vardır:

1. **Daha fazla kapasite.** Bloklar yaklaşık iki kat daha sık gelir, bu nedenle Zincir birim zamanda yaklaşık iki kat fazla işlem taşıyabilir.
2. **İlk onay daha hızlı gelir.** Sonraki blok için o kadar uzun süre beklemezsiniz.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## İhracın sabit tutulması

Daha hızlı bloklar bir soruyu gündeme getirir: Zcash iki kat fazla blok üretse ve her blokta hâlâ aynı ödül ödenseydi, ağ ZEC iki kat daha hızlı oluştururdu. Blossom bunu iki adımda önler:

1. Her blok için ödenen ödülü **yarıya indirdi**.
2. Yarılanma aralığını 840.000 bloktan 1.680.000 bloğa **çıkardı** ([ZIP 208](https://zips.z.cash/zip-0208)).

İki kat fazla bloktan, her biri yarı miktarda ödül ödediğinde, birim zamanda aynı ZEC miktarı elde edilir. Arz takvimi ve gerçek zaman cinsinden gelecekteki yarılanmaların zamanlaması değişmedi.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Zorunlu bir yükseltme

Blossom, iki taraflı bir konsensüs değişikliğiydi; bu nedenle her düğümün Zincir'i izlemeye devam edebilmesi için yükseltme yapması gerekiyordu ([ZIP 206](https://zips.z.cash/zip-0206)). 653.600 numaralı blokta etkinleşti ve kendi konsensüs dal kimliğini taşır. Bu etiket, düğümlerin ve işlemlerin Blossom kurallarına uyduklarını doğrulamasını sağlar. Zcash'ın standart ağ yükseltme mekanizmasını kullandı ([ZIP 200](https://zips.z.cash/zip-0200)).

## Blossom'ın yeri

Blossom, Zcash'ın Overwinter ve Sapling'den sonra, Heartwood ve Canopy'ten önce gelen üçüncü ağ yükseltmesiydi. Sapling, korumalı kriptografiyi yeniden düzenledi. Blossom ölçek ve hızla ilgiliydi; yeni gizlilik özellikleri eklemedi.

## Sözlük

| Terim | Sade dille anlamı |
|---|---|
| Blok hedef aralığı | Ağın bir blok ile sonraki blok arasında hedeflediği süre |
| Blok ödülü | Her blok madencilik yoluyla çıkarıldığında oluşturulan ve ödenen yeni ZEC |
| Yarılanma aralığı | Blok ödülünün her yarılanması arasında geçen blok sayısı |
| Konsensüs dal kimliği | Bir düğümün veya işlemin hangi ağ kuralları kümesini izlediğini belirten etiket |
| İki taraflı konsensüs değişikliği | Ağda kalmak için her düğümün uygulaması gereken kural değişikliği |
| Ağ yükseltmesi (NU) | Belirli bir blok yüksekliğinde etkinleştirilen, Zcash'ın konsensüs kurallarında eşgüdümlü değişiklik |

## Sık sorulan sorular

<FaqItem q="Does Blossom change how much ZEC exists or when halvings happen?">

Hayır. Blok başına ödül yarıya indirilirken yarılanma aralığı aynı anda iki katına çıkarıldı; böylece birim zamanda oluşturulan ZEC miktarı ve gelecekteki yarılanmaların zamanlaması aynı kaldı.

</FaqItem>

<FaqItem q="Does Blossom change my ZEC or my privacy?">

Hayır. Blossom, blokların zamanlamasını ve ödül hesabını değiştirdi. Bakiyelerinize veya korumalı işlemlerinize dokunmadı.

</FaqItem>

<FaqItem q="What does 75 seconds actually mean?">

Bu bir hedeftir, garanti değildir. Bloklar iş kanıtı ile bulunur; bu nedenle bloklar arasındaki gerçek süre değişkenlik gösterir. Ağ, her 150 saniyede bir blok yerine yaklaşık her 75 saniyede bir blok hedefler.

</FaqItem>

<FaqItem q="Did I have to do anything when Blossom activated?">

Tam düğüm çalıştırıyorsanız, Blossom zorunlu olduğu için düğümünüzü yükseltmeniz gerekiyordu. Cüzdan kullanıyorsanız, yeni kuralları destekleyen bir sürüme ihtiyacınız vardı.

</FaqItem>

<FaqItem q="Why halve the block reward at all?">

Çünkü bloklar artık iki kat daha hızlı geliyor. Blok başına ödülü yarıya indirmek, ağın ZEC iki kat daha hızlı oluşturmasını önler.

</FaqItem>

## Bilginizi sınayın

**Blossom, Zcash blokların yaklaşık iki kat daha sık gelmesini sağladı. Bu, yeni ZEC oluşturulma hızını neden iki katına çıkarmadı?**

Çünkü Blossom, blok başına ödenen ödülü de yarıya indirirken yarılanma aralığını iki katına çıkardı. İki kat fazla bloktan, her biri yarı miktarda ödül ödediğinde, birim zamanda aynı miktarda ZEC elde edilir.

## Kaynaklar

- [ZIP 208: Daha Kısa Blok Hedef Aralığı](https://zips.z.cash/zip-0208)
- [ZIP 206: Blossom Ağ Yükseltmesinin Devreye Alınması](https://zips.z.cash/zip-0206)
- [Blossom Ağ Yükseltmesi](https://z.cash/upgrade/blossom/)
- [Blossom Yükseltme Hızı, Ölçeklenebilirliği ve Kapasiteyi Artırıyor (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## Ayrıca bakınız

- [Zcash Ağ Yükseltmeleri](../start-here/network-upgrades)
- [Zcash Para Politikası](../start-here/zcash-monetary-policy)
- [ZEC nedir ve Zcash](../start-here/what-is-zec-and-zcash)
- [Tam Düğümler](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [Sapling](../zcash-tech/sapling) · Sonraki: [Heartwood](../zcash-tech/heartwood)
