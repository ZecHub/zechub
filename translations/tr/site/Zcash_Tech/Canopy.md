<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Canopy

Canopy, 18 Kasım 2020 UTC tarihinde 1.046.400 numaralı blokta Zcash ana ağında (mainnet) yayına girdi.

> **Tarihsel kayıt.** Bu sayfa, Canopy'i 18 Kasım 2020'de etkinleştirildiği zamanki hâliyle açıklar. Daha sonraki ağ yükseltmeleri (network upgrades) bu kuralları değiştirmiş olabilir. Güncel durum için bkz. [Ağ Yükseltmeleri](/start-here/network-upgrades).

Canopy, Zcash'in beşinci ağ yükseltmesidir ve Ağ Yükseltmesi 4 (NU4) olarak da adlandırılır. [ZIP 251](https://zips.z.cash/zip-0251) ile devreye alınan yükseltme, Zcash'in ilk blok ödülü yarılanmasıyla (halving) aynı anda, 18 Kasım 2020'de (UTC) ana ağın 1.046.400 numaralı bloğunda etkinleştirildi. Canopy, esas olarak bir yönetişim ve parasal politika yükseltmesiydi. İlk kurucular ödülünü sona erdirdi ve Zcash Geliştirme Fonu'nu başlattı. Bu fon, Electric Coin Company'e, Zcash Foundation'e ve bağımsız hibe alıcılarına ödeme yapar. Fonun ardındaki politika, 2019'da toplulukta yürütülen kapsamlı bir yönetişim sürecinin sonucuydu.

## Genel bakış

| | |
|---|---|
| **Etkinleştirilme** | Ana ağın 1.046.400 numaralı bloğu, 18 Kasım 2020 (UTC) |
| **Diğer adı** | Ağ Yükseltmesi 4 (NU4), Zcash'in beşinci ağ yükseltmesi |
| **Devreye alan** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **Ana değişiklik** | Kurucular ödülünün yerini Geliştirme Fonu aldı |
| **Fon payı** | Her blok ödülünün %20'si; madenciler %80'ini alır |
| **Fonun dağılımı** | %35 Bootstrap (ECC), %25 Zcash Foundation, %40 Büyük Hibeler |
| **Sprout havuzu** | Bu bloktan itibaren havuza yeni değer eklenemez. NU7 (6 Kasım 2026) itibarıyla, havuzda kalan ZEC harcanamaz durumdadır |

## Neden önemli?

Zcash, arkasında bir şirket olmadığı için kendi gelişimini blok ödülleriyle finanse eder. İlk yıllarında ödemeleri karşılayan kurucular ödülünün, ilk yarılanmada sona ermesi planlanmıştı. Bunun yerini Canopy aldı: Her blok ödülünün sabit bir payını Geliştirme Fonu'na yönlendirdi ve fonun kimlere ödeme yapacağını belirledi. Bu model, sonraki ağ yükseltmeleriyle geliştirilerek [NU6.1](/zcash-tech/nu6-1)'ye kadar ilerledi.

![Before Canopy the founders reward funded development and was set to end at the first halving. After Canopy the Development Fund takes 20 percent of each block reward and runs to the second halving in 2024](/content-images/canopy-founders-to-devfund-010676e799.webp)

## Geliştirme Fonu

Canopy, ilk kurucular ödülünü sona erdirdi ve yerine Zcash Geliştirme Fonu'nu getirdi. Bu değişiklik, Zcash'in ilk yarılanmasıyla aynı blokta gerçekleşti ve blok ödülü 6,25 ZEC'ten 3,125 ZEC'e düştü. Böylece madencilerin ödülü yarıya inerken, aynı gün küçülen ödülün yeni bir kısmı geliştirmeye aktarılmaya başladı.

Fonun, Kasım 2020'deki bu ilk yarılanmadan 2024'teki ikinci yarılanmaya kadar dört yıl boyunca devam etmesi planlanmıştı. Üzerinde uzlaşılan politika, [ZIP 1014](https://zips.z.cash/zip-1014) olarak belgelendi. Parayı gerçekten aktaran konsensüs (consensus) mekanizması finansman akışı (funding stream) mekanizmasıdır: [ZIP 207](https://zips.z.cash/zip-0207), blok sübvansiyonunun bir bölümünü tanımlı alıcılara yönlendirmek için genel yöntemi getirdi; [ZIP 214](https://zips.z.cash/zip-0214) ise Geliştirme Fonu için özel kuralları ve alıcı adreslerini belirledi.

## Paranın dağılımı

Geliştirme Fonu, her blok ödülünün %20'sini alır. Madenciler kalan %80'i alır. Ardından bu %20, ZIP 1014 uyarınca üçe bölünür.

1. %35, Electric Coin Company'nin ana kuruluşu olan Bootstrap Projesi'ne.
2. %25, Zcash Foundation'e.
3. %40, bağımsız çalışmaları finanse eden ve Zcash Foundation tarafından yönetilen Büyük Hibelere. Büyük Hibeler daha sonra Zcash Community Grants (ZCG) adını aldı.

Yalnızca fona göre değil, tüm blok ödülüne göre hesaplandığında bu paylar Electric Coin Company için %7, Zcash Foundation için %5 ve Büyük Hibeler için %8 eder. Her iki ifade de aynı sayıları gösterir.

![The Development Fund is 20 percent of each block reward, split 35 percent to Bootstrap and the Electric Coin Company, 25 percent to the Zcash Foundation, and 40 percent to Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## Sprout havuzundaki değişiklik

Canopy, en eski korumalı havuzun kullanımını da sona erdirmeye başladı. Sprout, Zcash'in ilk korumalı havuzuydu ve Canopy, [ZIP 211](https://zips.z.cash/zip-0211) aracılığıyla bu havuzu aşamalı olarak kullanımdan kaldırmaya başladı.

Canopy etkinleştirildiği andan itibaren Sprout havuzuna yeni değer eklenemez. Teknik olarak, her JoinSplit işleminin vpub_old alanı sıfır olmalıdır. Sprout'deki mevcut fonlar hâlâ çekilebilir; dolayısıyla kimse fonlarına erişimini kaybetmez, ancak havuz bundan böyle yalnızca küçülebilir. Bu, eski Sprout havuzunu yeni korumalı havuzlar lehine kullanımdan kaldırmanın ilk adımıydı. NU7 daha sonra Sprout'de kalan ZEC'yi harcanamaz hâle getirdi; bkz. [Sprout](/zcash-tech/sprout).

![Before Canopy, value could both enter and leave the Sprout pool. After Canopy, no new value can enter but withdrawals are still allowed](/content-images/canopy-sprout-pool-f5166aa049.webp)

## Ek teknik değişiklikler

Finansman değişikliklerinin yanı sıra Canopy, daha küçük iki teknik ZIP'i de içeriyordu. [ZIP 212](https://zips.z.cash/zip-0212), alıcının Sapling geçici gizli anahtarını elde etme yöntemini değiştirerek bu anahtarın note düz metninden türetilmesini sağladı. [ZIP 215](https://zips.z.cash/zip-0215) ise Ed25519 imzalarını doğrulamak için açık kuralları belgeledi; böylece tüm düğümler hangi imzaların geçerli sayılacağı konusunda uzlaşır.

## Temel açıklama

Zcash, arkasında bir şirket olmadığı için kendi gelişimini blok ödülleriyle finanse eder. Kurucular ödülü ilk yılların masraflarını karşıladı ve ilk yarılanmada sona erecek şekilde planlandı; bu nedenle son tarihten önce yerine başka bir kaynak konması gerekiyordu. Canopy, bu ihtiyacı karşıladı: ZIP 207, blok sübvansiyonunun bir kısmını tanımlı alıcı adreslerine yönlendiren genel finansman akışı mekanizmasını getirdi; ZIP 214 ise Geliştirme Fonu'na özgü kuralları ve adresleri belirledi. Yalnızca fona göre değil, tüm ödüle göre hesaplandığında paylar ECC için %7, Zcash Foundation için %5 ve Büyük Hibeler için %8'dir — aynı sayılar, iki farklı biçimde ifade edilmiştir.

Canopy, Zcash'in en eski korumalı havuzu olan Sprout'i kullanımdan kaldırmaya da başladı: Etkinleştirme anından itibaren her JoinSplit işleminin vpub_old alanı sıfır olmalıdır; böylece değer Sprout'dan çıkabilir ama bir daha havuza giremez.

## Görsel benzetme

Canopy, bir girişimin kurucu maaşı döneminin sona erip bir anayasayla yönetilmeye başladığı ana benzer: O bloktan itibaren ağın bastığı her 1 doların 20 senti bakım için ayrılır ve üç birim arasında 35/25/40 oranında bölüştürülür. Aynı zamanda eski depo (Sprout) yeni depolamaya kapatılır — herkes mallarını hâlâ alabilir ama depoya yeni bir şey konamaz.

## Derinlemesine inceleme

Finansman akışı güvene değil, konsensüse dayanır: Düğümler, coinbase işlemi tanımlı alıcılara belirlenmiş payları ödemeyen blokları reddeder. Canopy özellikle yarılanma bloğunda etkinleştirildi; böylece madencilerin ödülü yarıya inerken, küçülen ödülün yeni bir kısmı aynı anda geliştirmeye aktarılmaya başladı. ZIP 212, Sapling geçici gizli anahtarının nasıl türetildiğini değiştirdi (note düz metninden türetilmesini sağladı); ZIP 215 ise Ed25519 imzalarının kabulüne ilişkin açık kuralları belgeleyerek tüm düğümlerin imzaları aynı şekilde doğrulamasını sağladı — konsensüsteki belirsizliklerin tüm sınıflarını ortadan kaldıran küçük değişiklikler.

## Sık yapılan hatalar

- **Canopy'in yarılanmanın kendisi olduğunu düşünmek.** İkisi aynı blokta etkinleştirildi, ancak birbirinden ayrı değişikliklerdi: ZIP 251 (Canopy) ile ihracın takvimi.
- **%20'lik payın madencilerin yeni payından kesildiğini düşünmek.** Madenciler %80'i aldı; fon ise blok ödülünün %20'sini alır.
- **Sprout fonlarının dondurulduğunu veya yok edildiğini varsaymak.** Fonlar hâlâ çekilebilir; yalnızca yeni yatırımlar durduruldu.
- **“Fonun %35/25/40'ı” ile “ödülün %7/5/8'i” ifadelerinin farklı dağılımlar olduğunu düşünmek.** Bunlar farklı tabanlara göre hesaplanmış aynı sayılardır.
- **Canopy'i bir kriptografi yükseltmesi olarak adlandırmak.** Yükseltme esas olarak yönetişim ve parasal politikayla ilgiliydi; teknik ZIP'ler küçük düzenlemelerden ibaretti.


## Sözlük

| Terim | Sade dille anlamı |
|---|---|
| Kurucular ödülü | İlk yarılanmada sona ermesi planlanan ve Zcash'in ilk dönemindeki gelişimini finanse eden ilk finansman modeli |
| Geliştirme Fonu | Canopy'in geliştirmeye yönlendirdiği ve ikinci yarılanmaya kadar devam eden, her blok ödülünün %20'lik payı |
| Blok ödülü (sübvansiyon) | Her blok kazıldığında oluşturulan ve ödenen yeni ZEC |
| Yarılanma | Blok ödülünün yarıya indirildiği planlı olay |
| Finansman akışı | Blok sübvansiyonunun bir kısmını tanımlı alıcı adreslerine yönlendiren konsensüs mekanizması (ZIP 207) |
| Sprout havuzu | Zcash'in ilk korumalı havuzu; Canopy bu havuza yeni değer kabul etmeyi durdurdu |

## Sık sorulan sorular

<FaqItem q="Canopy, ZEC'imi veya gizliliğimi değiştirir mi?">

Hayır. Canopy, geliştirme fonunun nasıl sağlandığı ve birkaç teknik kuralla ilgilidir. Bakiyeleriniz ve korumalı işlemleriniz etkilenmez.

</FaqItem>

<FaqItem q="Canopy blok ödülünü düşürdü mü?">

Canopy, Zcash'in ödülü 6,25 ZEC'ten 3,125 ZEC'e düşüren ilk yarılanmasıyla aynı blokta etkinleştirildi. Yarılanma, Zcash'in parasal politikasının bir parçasıdır. Canopy'in amacı, küçülen bu ödülün bir payının nasıl kullanılacağını belirlemekti.

</FaqItem>

<FaqItem q="Geliştirme Fonu ne için kullanılır?">

Zcash'i geliştiren kişileri finanse eder. Para, Electric Coin Company'e (Bootstrap Projesi aracılığıyla), Zcash Foundation'e ve bağımsız çalışmaları destekleyen Büyük Hibelere gider.

</FaqItem>

<FaqItem q="Sprout havuzundaki fonları hâlâ kullanabilir miyim?">

Artık hayır. Canopy'den sonra Sprout'deki fonları çekmeye devam edebiliyordunuz, ancak havuza yeni değer ekleyemiyordunuz. NU7, 6 Kasım 2026'da etkinleştirildi ve Sprout'i harcayabilen tek biçim olan 4. sürüm işlemlerini reddediyor; bu nedenle havuzda kalan ZEC artık harcanamaz durumda. Bkz. [Sprout](/zcash-tech/sprout).

</FaqItem>

<FaqItem q="Geliştirme Fonu kalıcı mı?">

Hayır. Fonun, Kasım 2020'deki ilk yarılanmadan 2024'teki ikinci yarılanmaya kadar dört yıl boyunca devam etmesi planlanmıştı. Böylece topluluk, yeniden değerlendirme yapmadan önce fonun nasıl işlediğini gözlemleyebilecekti.

</FaqItem>

<FaqItem q="Canopy, NU6 ve NU6.1 ile nasıl ilişkilidir?">

Canopy, üçlü finansman dağılımını ve finansman akışı mekanizmasını oluşturdu. NU6 ve NU6.1 dahil olmak üzere sonraki ağ yükseltmeleri, bu temel üzerine kurulan Geliştirme Fonu'nu yeniden ele alıp biçimlendirdi.

</FaqItem>

## Bilginizi sınayın

**Canopy, Zcash'in ilk yarılanmasıyla tam olarak aynı blokta etkinleştirildi. Bu zamanlama neden seçildi ve Canopy olmasaydı geliştirme finansmanına ne olurdu?**

İlk kurucular ödülünün ilk yarılanmada sona ermesi planlanmıştı. Canopy olmasaydı, yarılanma sonrası daha düşük blok ödülünün tamamı madencilere gidecek ve geliştirme için protokol düzeyinde herhangi bir finansman kalmayacaktı. Canopy, kurucular ödülünün yerine tam da o blokta Geliştirme Fonu'nu koydu; böylece finansman kesintisiz devam etti.

## Kaynaklar

- [ZIP 251: Canopy Ağ Yükseltmesi'nin devreye alınması](https://zips.z.cash/zip-0251)
- [ZIP 1014: ECC, ZF ve Büyük Hibeler için Geliştirme Fonu oluşturulması](https://zips.z.cash/zip-1014)
- [ZIP 207: Finansman Akışları](https://zips.z.cash/zip-0207)
- [ZIP 214: Zcash Geliştirme Fonu için konsensüs kuralları](https://zips.z.cash/zip-0214)
- [ZIP 211: Sprout Zincir Değer Havuzuna Yeni Değer Eklenmesinin Devre Dışı Bırakılması](https://zips.z.cash/zip-0211)
- [Canopy Ağ Yükseltmesi](https://z.cash/upgrade/canopy/)

## Ayrıca bkz.

- [Zcash Ağ Yükseltmeleri](/start-here/network-upgrades)
- [Geliştirme Fonu](/start-here/development-fund)
- [Zcash Parasal Politika](/start-here/zcash-monetary-policy)
- [Korumalı Havuzlar](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Zcash Yönetişim](/zcash-community/zcash-governance)

## İlgili sayfalar

- [Sprout](./Sprout.md) — yeni yatırımlara kapatılan havuz Canopy
- [Heartwood](./Heartwood.md) — serideki önceki yükseltme
- [NU5](./NU5.md) — Orchard'i başlatan sonraki yükseltme
- [NU6.1](./NU6_1.md) — geliştirme finansmanının en güncel iyileştirmesi

---

Seri: [Ağ Yükseltmeleri dizini](/start-here/network-upgrades) · Önceki: [Heartwood](/zcash-tech/heartwood) · Sonraki: [NU5](/zcash-tech/nu5)
