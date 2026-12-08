<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU6

NU6, Zcash ana ağında 2.726.400 numaralı blokta (23 Kasım 2024 UTC) devreye girdi.

> **Tarihsel kayıt.** Bu sayfa, NU6'i 23 Kasım 2024'te etkinleştirildiği hâliyle açıklar. Sonraki ağ yükseltmeleri bu kuralları değiştirmiş olabilir. Güncel durum için [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfasına bakın.

NU6, Zcash [ağ yükseltmesidir (network upgrade)](../start-here/network-upgrades) ve [ZIP 253](https://zips.z.cash/zip-0253) tarafından devreye alınmıştır. Kasım 2024'te ana ağda 2.726.400 numaralı blokta etkinleşmiştir. Bu, parasal ve [geliştirme finansmanı](../start-here/development-fund) yükseltmesidir: Kasım 2024 yarılanmasının ardından blok sübvansiyonunun bir kısmının geliştirme çalışmalarına gitmesini sürdürmüş, topluluğun ileride kullanımına karar vereceği fonlar için protokol içinde bir rezerv oluşturmuş ve yeni ZEC miktarının nasıl hesaplandığını kesinleştirmiştir. NU6, hem Electric Coin Company hem de Zcash Foundation tarafından onaylanmıştır.

## Genel bakış

| | |
|---|---|
| **Etkinleşme** | Ana ağda 2.726.400 numaralı blok, 23 Kasım 2024 (UTC) |
| **Devreye alan** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **Konsensüs dalı kimliği** | c8e71055 |
| **Geliştirme finansmanı** | Blok sübvansiyonunun %20'si: %8'i Zcash Community Grants'e, %12'si Ertelenmiş Geliştirici Fonu Kasasına ([ZIP 1015](https://zips.z.cash/zip-1015), [ZIP 2001](https://zips.z.cash/zip-2001)) |
| **Arz muhasebesi** | Coinbase tam olarak dengelenmelidir; böylece eksik talep nedeniyle hiçbir ZEC yakılamaz ([ZIP 236](https://zips.z.cash/zip-0236)) |
| **Onaylayanlar** | Electric Coin Company ve Zcash Foundation |
| **Yerini alan** | NU6.1 modeli (ZIP 1016), 24 Kasım 2025'te |

## Neden önemli?

Zcash'ın [Geliştirme Fonu](../zcash-tech/canopy)'nun Kasım 2024 yarılanması civarında sona ermesi planlanmıştı. Bu, tarihindeki ikinci yarılanmaydı. NU6, fonlamayı sürdürdü; ancak tüm coinleri sabit alıcılara vermek yerine, topluluğun daha sonra ne yapılacağına karar verebilmesi için bir kısmını protokol içinde rezerve etti. Ayrıca, şimdiye kadar var olacak toplam ZEC miktarının artık kesin olarak tahmin edilebilmesini sağlayarak muhasebedeki görünmez bir açığı da kapattı.

## Görsel benzetme

NU6'i, inşaatçılarına sabit bir ödenek ödeyen ve maaş günlerinin sona ereceğini bilen bir hane olarak düşünün. Ödemeyi durdurmak yerine NU6, ödeneği ikiye ayırır: Bir kısmı topluluk hibe komitesine gitmeye devam eder, diğer kısmı ise henüz hangi bileşimin açacağı açıklanmamış bir aile kasasına konur. Hane, kasadaki parayı açma kuralları üzerinde anlaşana kadar bu para kasada tutulur; bu anlaşma NU6.1'tir.


## NU6 neleri değiştirdi?

NU6, Kasım 2024 yarılanmasının ardından blok sübvansiyonunun %20'sini geliştirme finansmanına aktarmayı sürdürdü. Bu kural [ZIP 1015](https://zips.z.cash/zip-1015)'te tanımlanmıştır. Bu %20'lik payı ikiye böldü.

1. Blok sübvansiyonunun %8'i, topluluk tarafından ve topluluk için yapılan çalışmaları finanse eden Zcash Community Grants'e (ZCG) gider.
2. %12'lik kısım, ileride topluluğun kullanımına karar vereceği yeni bir protokol içi kasaya yatırılır.

Blok sübvansiyonunun geri kalanı ve işlem ücretleri, ağı güvence altına alan madencilere gider. NU6, bu yeni yapıya uyum sağlamak için mevcut finansman akışı ve geliştirme fonu kurallarını da güncelledi (ZIP 207 ve ZIP 214).

![NU6 development-fund split: 20 percent of the block subsidy goes to development, with 8 percent to Zcash Community Grants and 12 percent into the Deferred Dev Fund Lockbox](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## Ertelenmiş kasa

%12'lik pay, NU6'in getirdiği yeni fikirdir. Bu değer, alıcı bir adrese ödenmek yerine, [ZIP 2001](https://zips.z.cash/zip-2001)'te tanımlanan Ertelenmiş Geliştirici Fonu Kasası adlı protokol içi bir havuza doğrudan yatırılır.

1. Kasa, DEFERRED_POOL adlı yeni bir finansman akışı türüdür. Blok ödülü değeri, bir kişiye veya kuruluşa değil, protokolün kendisine gider.
2. Ağ, bu bakiyeyi kendi Zincir değer havuzu bakiyesi olarak izler; korumalı havuzların bakiyelerini de aynı şekilde izler.
3. NU6 kasayı bilerek oluşturdu, ancak zor soruyu yanıtsız bıraktı: Bu fonları kim kontrol ediyor ve fonlar nasıl serbest bırakılıyor?

Bu soruyu daha sonra [NU6.1](../zcash-tech/nu6-1) yanıtladı ve yönetişim kurallarını belirledi: Blok sübvansiyonunun %8'ini Zcash Community Grants'e aktarmayı sürdürdü ve %12'lik bir akışı, kasadaki fonlarla oluşturulan ve coin sahiplerinin kontrolündeki bir fona yönlendirdi.

## Hesapları denkleştirme

NU6, yeni ZEC'in nasıl oluşturulduğuna ilişkin muhasebe açığını da kapattı. Bu konu [ZIP 236](https://zips.z.cash/zip-0236)'te tanımlanmıştır. Coinbase işlemleri, her blokta oluşturulan yeni ZEC'i ve ücretleri ödeyen özel işlemlerdir.

1. NU6 öncesinde bir coinbase işleminin yalnızca hak ettiğinden fazlasını talep etmemesi gerekiyordu. Bir madenci, sübvansiyonun tamamından daha azını talep ederek bu ZEC'i sessizce yakabiliyordu.
2. NU6 sonrasında bir coinbase işlemi tam olarak dengelenmelidir: Toplam çıktı değeri, madenci sübvansiyonu ile ücretlerin toplamına eşit olmalı; ne daha fazla ne de daha az olmalıdır.
3. Madenciler artık eksik talepte bulunup yanlışlıkla ZEC yakamayacağından, şimdiye kadar var olacak toplam ZEC miktarı artık kesin olarak tahmin edilebilir.

![Coinbase balancing before and after NU6: before, coinbase could under-claim and burn ZEC so supply was not exactly predictable. After, coinbase must balance exactly so issuance is exactly predictable](/content-images/nu6-coinbase-balance-0fa2394799.webp)

## Finansmanın evrimi

NU6, Zcash'ın kendi finansmanını nasıl sağladığına ilişkin uzun hikâyenin bir bölümüdür.

1. Canopy (2020), kuruculara verilen ilk ödülü sona erdirdi ve [geliştirme fonunu](../start-here/development-fund) oluşturdu.
2. NU6 (Kasım 2024), ikinci yarılanmanın ardından bu finansmanı yeniden yapılandırdı ve Ertelenmiş Geliştirici Fonu Kasasını kurarak, arzın bir kısmını topluluğun ileride karar vereceği hibeler için ayırdı.
3. NU6.1 (2025), NU6'in yanıtsız bıraktığı, ayrılan fonları kimin kontrol edeceği sorusunu yanıtladı: Blok sübvansiyonunun %8'ini Zcash Community Grants'e aktarmayı sürdürdü ve %12'lik kısmı, kasadaki fonlarla oluşturulan ve coin sahiplerinin kontrolündeki bir fona yönlendirdi.

![How Zcash funding evolved: Canopy created the development fund, NU6 set up the lockbox, and NU6.1 set the rules for who controls it](/content-images/nu6-funding-timeline-2427db58c0.webp)

## Sık yapılan hatalar

- **NU6'in para politikasını değiştirdiğini düşünmek.** İhraç takvimi ve yarılanma zamanlaması değişmedi; NU6, ne kadar yeni ZEC çıkarıldığını değil, sübvansiyonun bir kısmını kimin aldığını değiştirdi.
- **Kasayı bir vakıf cüzdanıyla karıştırmak.** Ertelenmiş Geliştirici Fonu Kasası, konsensüs tarafından izlenen bir Zincir değer havuzudur; herhangi birinin harcama yapabileceği bir adres değildir.
- **NU6.1 ile NU6'in aynı yükseltme olduğunu varsaymak.** NU6 rezervi oluşturdu; NU6.1 ise onu kimin kontrol edeceğine karar verdi: %8 ZCG'e, %12 coin sahiplerinin kontrolündeki bir fona.
- **Tam denge kuralının (ZIP 236) kullanıcı coinlerini değiştirdiğine inanmak.** Bu kural, her blokta yapılan ihraç ödemesi olan coinbase işlemlerini sınırlar; mevcut bakiyeleri veya sıradan işlemleri etkilemez.
- **Geliştirme için ayrılan %20'lik payın yeni olduğunu düşünmek.** Geliştirme finansmanı için %20'lik pay Canopy'den beri vardı; NU6, bu payı yarılanmanın ardından sürdürdü ve %8 ZCG / %12 kasa olarak böldü.


## Günümüzde finansmanın durumu

NU6'in paylaştırma düzeninin yerini [NU6.1](/zcash-tech/nu6-1) modeli ([ZIP 1016](https://zips.z.cash/zip-1016)) aldı: Blok sübvansiyonunun %8'i Zcash Community Grants'e, %12'si ise kasadaki fonlarla oluşturulan ve coin sahiplerinin kontrolündeki bir fona gider. NU6.1 sayfasına göre bu kurallar üçüncü Zcash yarılanmasına kadar yürürlükte kalacak.

Model hâlâ tartışılıyor. Ekim 2026'da bir taslak ZIP, %8'lik Zcash Community Grants akışının Ağ Sürdürülebilirliği Mekanizması'na yönlendirilmesini önerdi (ZIP 237). 27 Ekim 2026 itibarıyla konu tartışma aşamasındaydı ve herhangi bir karar alınmamıştı ([Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)).

## Sözlük

| Terim | Sade dille anlamı |
|---|---|
| Blok sübvansiyonu | Madenciliği yapılan her blokla birlikte oluşturulan yeni ZEC |
| Coinbase işlemi | Bir bloğun sübvansiyonunu ve ücretlerini ödeyen özel işlem |
| Ertelenmiş Geliştirici Fonu Kasası | İleride topluluğun kullanımına karar vereceği ihraç payını tutan protokol içi rezerv |
| Zcash Community Grants (ZCG) | Zcash topluluğu tarafından ve bu topluluk için yapılan çalışmaları finanse eden bir komite |
| Konsensüs dalı kimliği | Düğümlerin, bir bloğun hangi yükseltmenin kurallarını izlediğini anlamak için kullandığı tanımlayıcı |
| Ağ yükseltmesi (NU) | Zcash'ın belirli bir blok yüksekliğinde etkinleştirilen, konsensüs kurallarında yapılan eşgüdümlü değişiklik |

## Sık sorulan sorular

<FaqItem q="Does NU6 change my ZEC or my privacy?">

Hayır. NU6, işlemlerinizle veya gizliliğinizle değil, geliştirme çalışmalarının nasıl finanse edildiği ve ihracın nasıl hesaplandığıyla ilgilidir. Fonlarınız ve korumalı işlemleriniz etkilenmez.

</FaqItem>

<FaqItem q="Where does the funding come from?">

Blok sübvansiyonundan, yani bloklar madencilikle çıkarıldıkça ihraç edilen yeni ZEC'ten gelir. %20'lik payın tamamı madencilere gitmek yerine geliştirme çalışmalarına yönlendirilir.

</FaqItem>

<FaqItem q="What is the lockbox for?">

Bu kasa, topluluğun daha sonra nasıl kullanacağına karar verebilmesi için ihraç payının bir kısmını protokol içinde rezerve eder. NU6 rezervi ayırdı, NU6.1 ise onu kimin kontrol edeceğine ilişkin kuralları belirledi.

</FaqItem>

<FaqItem q="Does the exact-balance rule change my coins?">

Hayır. Bu kural yalnızca her bloktaki coinbase işleminin hak ettiği miktarın tamamını ödemesini gerektirir. Mevcut bakiyeleri değil, yeni ihraç muhasebesini etkiler.

</FaqItem>

<FaqItem q="What technically defines NU6?">

NU6, ana ağda 2.726.400 numaralı blokta etkinleşmesini ve konsensüs dalı kimliğini belirleyen ZIP 253 ile devreye alınır. Konsensüs değişikliklerinin kendileri ZIP 236, ZIP 1015 ve ZIP 2001'den gelir; ZIP 207 ve ZIP 214 de bu değişikliklere uyacak şekilde güncellenmiştir.

</FaqItem>

<FaqItem q="How is NU6 different from NU6.1?">

NU6 finansmanı yeniden yapılandırdı ve kasayı oluşturdu. NU6.1 ise kasa fonlarını kimin kontrol edeceğine ve ayrılan payın nasıl dağıtılacağına karar verdi.

</FaqItem>

## Bilginizi sınayın

**NU6, Ertelenmiş Geliştirici Fonu Kasası'nı oluşturdu, ancak onu kimin kontrol edeceğini belirtmedi. Bir yükseltme neden rezerv oluşturup yönetişim kararını bilerek sonraya bırakır?**

Rezervin oluşturulması, ihraç payının sabit alıcılara ödenmek yerine protokol içinde ayrılmasını güvence altına aldı. Bu fonları kimin kontrol edeceğine ve nasıl serbest bırakılacağına karar vermek daha zor bir yönetişim sorusudur. NU6 bu soruyu bilerek yanıtsız bıraktı; NU6.1 ise yanıtladı: Blok sübvansiyonunun %8'i Zcash Community Grants'e gitmeye devam eder, %12'si ise kasadaki fonlarla oluşturulan ve coin sahiplerinin kontrolündeki bir fona gider.

## Kaynaklar

- [ZIP 253: NU6 Ağ Yükseltmesi](https://zips.z.cash/zip-0253)'nin devreye alınması
- [ZIP 236: Bloklar tam olarak dengelenmelidir](https://zips.z.cash/zip-0236)
- [ZIP 1015: Doğrudan Olmayan Geliştirme Finansmanı için Blok Sübvansiyonu Tahsisi](https://zips.z.cash/zip-1015)
- [ZIP 2001: Kasa Finansman Akışları](https://zips.z.cash/zip-2001)
- [Ağ Yükseltmesi 6 (NU6)](https://z.cash/upgrade/nu6/)

## Ayrıca bakınız

- [Zcash Ağ Yükseltmeleri](../start-here/network-upgrades)
- [Geliştirme Fonu](../start-here/development-fund)
- [Zcash Para Politikası](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [ZEC nedir ve Zcash](../start-here/what-is-zec-and-zcash)

## İlgili sayfalar

| Sayfa | İlgili olma nedeni |
|---|---|
| [Canopy](./Canopy.md) | NU6'in yeniden yapılandırdığı geliştirme fonunu oluşturdu |
| [NU6.1](./NU6_1.md) | Kasa fonlarını kimin kontrol edeceğine karar verdi |
| [NU6.2](./NU6_2.md) | Aynı serideki Orchard acil onarım yükseltmesi |
| [Geliştirme Fonu](../start-here/development-fund) | %20'lik payın ardındaki finansman geçmişi |

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [NU5](../zcash-tech/nu5) · Sonraki: [NU6.1](../zcash-tech/nu6-1)
