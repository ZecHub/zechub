<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Heartwood

Heartwood, 16 Temmuz 2020 UTC tarihinde 903.000 numaralı blokta Zcash ana ağında etkinleştirildi.

> **Tarihsel kayıt.** Bu sayfa, Heartwood'ı 16 Temmuz 2020'de etkinleştirildiği hâliyle açıklar. Daha sonraki ağ yükseltmeleri bu kuralları değiştirmiş olabilir. Güncel durum için [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfasına bakın.

Heartwood, bir Zcash [ağ yükseltmesidir](../start-here/network-upgrades); dağıtımı [ZIP 250](https://zips.z.cash/zip-0250) ile tanımlanan, konsensüs kurallarında yapılan bir hard fork'tur. İki özellik değişikliğini bir araya getirdi: [ZIP 213](https://zips.z.cash/zip-0213) (Korumalı Coinbase) ve [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood, Zcash'ın dördüncü büyük ağ yükseltmesiydi ve hem [Electric Coin Company](../zcash-organizations/electric-coin-company) hem de [Zcash Foundation](../zcash-organizations/zcash-foundation) tarafından desteklendi. Her Zcash yükseltmesi gibi, yeni bir konsensüs dalı kimliği belirledi. Bu kimlik, iki yönlü tekrar oynatma koruması sağlayan bir etikettir; böylece yeni kurallar altında oluşturulan bir işlem eski Zincir'de, eski kurallar altında oluşturulan bir işlem de yeni Zincir'de tekrar oynatılamaz.

Heartwood, sabit bir saat zamanında değil, belirli bir blok yüksekliğinde (903.000) etkinleştirildi.

## Özet

| | |
|---|---|
| **Etkinleştirilme** | Ana ağda 903.000 numaralı blok, 16 Temmuz 2020 (UTC) |
| **Dağıtım belgesi** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **Konsensüs dalı kimliği** | f5b9230b |
| **Korumalı coinbase** | [ZIP 213](https://zips.z.cash/zip-0213): Madencilere Sapling çıktılarıyla ödeme yapılabilir. Adres ve tutar herkese açıktır. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): Blok başlıkları, hafif istemci kanıtlarını küçültmek için bir Merkle Dağ Silsilesi'ne kriptografik taahhütte bulunur |
| **Destekleyenler** | Electric Coin Company ve Zcash Foundation |
| **Şeffaf coinbase** | Hâlâ kullanılabilir; dolayısıyla korumalı ödeme isteğe bağlıdır |

## Neden önemli?

Madenciler, bir bloğu her kazdıklarında yeni basılmış ZEC kazanır. Heartwood öncesinde bu gelir, herkese açık olan şeffaf bir adrese gönderilmek zorundaydı. Herkes bir madencinin ne kadar kazandığını ve paraların daha sonra nereye gittiğini izleyebilirdi. Heartwood, bu ödülün bunun yerine korumalı bir Sapling adresine gönderilmesini sağladı. Ödülün kendisi gizli değildir: ZIP 213, adresin ve tutarın herkese açık olmasını gerektirir. Korumayla değişen şey, ödül daha sonra harcandığında ne zaman hareket ettiğinin açığa çıkmamasıdır. Heartwood ayrıca blok başlıklarını, hafif istemcilere çok daha küçük kanıtlarla iş kanıtını doğrulama olanağı veren FlyClient'ı destekleyecek şekilde değiştirdi.

## Korumalı coinbase

Coinbase işlemi, blok ödülünü ödeyen özel işlemdir. Heartwood öncesinde bu işlemin çıktılarının şeffaf olması gerekiyordu; dolayısıyla madencinin yeni basılmış ZEC'i her zaman herkese açık bir adreste başlıyordu. Heartwood, konsensüs kurallarını değiştirerek ZIP 213'ün ifadesiyle coinbase işlemlerinin Sapling çıktıları içermesine izin verdi. Daha açık bir ifadeyle, madenciler artık ödüllerini doğrudan korumalı Sapling adreslerine alabilir. Şeffaf coinbase çıktıları hâlâ desteklenmektedir; bu nedenle bu, zorunlu bir değişiklik değil, yeni bir seçenektir. Ancak yeni çıktılar gizli değildir: ZIP 213, bunların sabit bir giden görüntüleme anahtarıyla geri alınabilmesini gerektirir. Bu nedenle hedef adresleri ve tutarları herkese açıktır ve madenciler memo alanına kimlik belirten metinler ekleyebilir. Yalnızca ödülün daha sonra harcanması bağlantısız kalır. NU5 sonrasında Orchard adresleri coinbase işlemlerinde de kullanılabilir hâle geldi.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## Neden önce Sapling

Korumalı coinbase özellikle Sapling çıktılarını hedefler ve bunun bir nedeni vardır. ZIP 213, Sapling yükseltmesinin mimari değişiklikler ve performans iyileştirmeleri getirerek fonların doğrudan coinbase işleminde korunmasını mümkün kıldığını açıklar. Uygulamaları basit tutmak ve korumalı işlemler yoğun kaynak gerektirdiği için coinbase'i korumak daha önce mümkün değildi. Sapling'ın performans iyileştirmeleri bunu uygulanabilir kıldı. Sapling, korumalı coinbase çıktılarını yasaklayan eski kuralı Sapling çıktılarını da kapsayacak şekilde genişletmişti; Heartwood ise bu kuralı gevşeterek söz konusu çıktılara izin veriyor. Bu, Zcash yükseltmelerinin birbirinin üzerine nasıl inşa edildiğine iyi bir örnektir: Bir yükseltmenin altyapısı, bir sonrakinin temelini oluşturur.

## FlyClient

Heartwood, blok başlığının neye kriptografik taahhütte bulunduğunu da değiştirdi. Daha önce hashFinalSaplingRoot olarak adlandırılan başlık alanı yeniden amaçlandırıldı ve hashLightClientRoot olarak yeniden adlandırıldı. Bu alan artık önceki ağ yükseltmesinin etkinleştirilmesinden bu yana oluşturulan blokların başlık verileri ve meta verileri (zaman damgaları, zorluk hedefleri, Sapling kökleri, birikmiş iş ve işlem sayıları gibi) üzerine kurulu, devamlı güncellenen bir yapı olan Merkle Dağ Silsilesi'nin köküne kriptografik taahhütte bulunuyor. ZIP 221, bunun hafif bir istemcinin ihtiyaç duyduğu başlık sayısını Zincir'in uzunluğuna göre doğrusal bir düzeyden logaritmik bir düzeye indirdiğini ve doğrulamanın yüksek olasılıkla doğru olduğunu belirtir. Ayrıca daha küçük kanıtların diğer Zincir'lerde Zcash SPV kanıtlarını mümkün kılabileceğini de not eder. NU5 daha sonra bu alanı hashBlockCommitments olarak yeniden adlandırdı (ZIP 244).

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Heartwood nerede yer alıyor?

Heartwood, her biri bir sonrakinin dayandığı bir parçayı ekleyen Zcash yükseltmeleri dizisinin bir adımıdır. Overwinter ve Sapling 2018'de, Blossom 2019'da, Heartwood ise 2020'de 903.000 numaralı blokta geldi. Canopy, 2020'nin ilerleyen dönemlerinde 1.046.400 numaralı blokta etkinleştirildi. Sapling, Heartwood açısından bu Zincir'deki kilit halkadır: Performans iyileştirmeleri, ZIP 213'ün korumalı coinbase'i mümkün kıldığını belirtmesinin nedenidir.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Temel Açıklama

Heartwood öncesinde madencinin yeni basılmış ZEC'i şeffaf bir adreste başlamak zorundaydı; böylece herkes madencinin gelirini izleyebilir ve bu gelirin nereye gittiğini takip edebilirdi. ZIP 213, konsensüs kuralını gevşeterek coinbase işleminin Sapling çıktılarına ödeme yapmasına izin verdi. Böylece madencinin kazancı, var olduğu ilk andan itibaren gizli kalabiliyor. Özellikle Sapling'ı hedefliyor; çünkü Sapling'ın verimli kanıtlama yöntemi, coinbase işlemi içinde korumayı uygulanabilir kıldı. Sprout'ın ağır kanıtları ise bu noktada uygulanabilir değildi.

ZIP 221, hashFinalSaplingRoot başlık alanını hashLightClientRoot olarak yeniden amaçlandırdı. Bu alan artık önceki blokların başlık verileri (zaman damgaları, zorluk hedefleri, Sapling kökleri, birikmiş iş ve işlem sayıları) üzerine kurulu bir Merkle Dağ Silsilesi'ne kriptografik taahhütte bulunuyor. Böylece hafif bir istemci veya başka bir Zincir, her bloğu indirmek yerine küçük bir kanıtla Zcash'ın iş kanıtını doğrulayabilir.

## Görsel benzetme

Önce: Her madencinin maaş günü herkese açık bir ilan panosuna asılıyordu; tutarı ve izlediği yol herkes tarafından okunabiliyordu. Sonra: Maaş, mühürlü bir zarfın içinde gelebilir. Ayrıca her yeni blok artık kendisinden önceki tüm blokları özetleyen kompakt bir mum mühür taşıyor; böylece bir yabancı her sayfayı okumak yerine tüm iş Zinciri'ni bir bakışta doğrulayabiliyor.

## Derinlemesine İnceleme

Kural değişikliğinin bir geçmişi vardı: Sapling, korumalı coinbase'e yönelik ilk yasağı Sapling çıktılarını da kapsayacak şekilde genişletmişti; Heartwood ise bu kısıtlamayı kaldırarak söz konusu çıktılara izin verdi. Bu, bir yükseltmenin altyapısının bir sonraki yükseltmenin temeline dönüşmesine iyi bir örnektir. MMR taahhüdü, hafif cüzdanlar ve Zincirler arası entegrasyon açısından fayda sağlar; buralarda Zcash'ın işini doğrulamak daha önce tüm Zincir'in indirilmesini gerektiriyordu. Etkinleştirme sırasında eklenen konsensüs dalı kimliği, iki yönlü tekrar oynatma koruması sağlar: Yeni kurallar altında oluşturulan bir işlem eski Zincir'de, eski kurallar altında oluşturulan bir işlem de yeni Zincir'de tekrar oynatılamaz.

## Sık Yapılan Hatalar

- **Korumalı coinbase'in zorunlu hâle geldiğini düşünmek.** Şeffaf coinbase çıktıları hâlâ geçerlidir; seçim madencilere aittir.
- **Sprout'ın korumalı coinbase alabileceğini varsaymak.** Yalnızca Sapling çıktılarına izin verilir; Sprout'ın kanıtlama yöntemi çok fazla kaynak gerektiriyordu.
- **FlyClient'ın tam düğümlere olan ihtiyacı ortadan kaldırdığını sanmak.** Hafif istemcilere ve Zincirler arası doğrulayıcılara hizmet eder; tam düğümler hâlâ ağı sabitler.
- **Sabit bir etkinleştirme saati aramak.** Etkinleştirme 903.000 numaralı blokta tanımlanmıştı; bu nedenle saat ve dakika değişebilir.
- **hashLightClientRoot ile eski hashFinalSaplingRoot'u karıştırmak.** Aynı alan yeniden amaçlandırılıp yeniden adlandırıldı.


## Sözlük

| Terim | Basit açıklama |
|---|---|
| Ağ yükseltmesi (NU) | Zcash konsensüs kurallarında yapılan ve belirli bir blok yüksekliğinde etkinleştirilen eşgüdümlü bir değişiklik |
| Coinbase işlemi | Her blokta blok ödülünü ödeyen özel işlem |
| Korumalı Sapling adresi | Sapling yükseltmesiyle sunulan özel bir Zcash adres türü |
| Korumalı coinbase | Blok ödüllerinin korumalı Sapling adreslerine ödenmesini sağlayan Heartwood değişikliği |
| FlyClient | Hafif istemcilerin iş kanıtını küçük kanıtlarla doğrulamasını sağlayan yöntem |
| Merkle Dağ Silsilesi (MMR) | Blok başlığının kriptografik taahhütte bulunduğu, geçmiş blokların devamlı güncellenen özeti |
| Konsensüs dalı kimliği | Bir işlemin hangi yükseltmenin kurallarını izlediğini belirten ve tekrar oynatma koruması için kullanılan etiket |

## Sık sorulan sorular

<FaqItem q="Heartwood, ZEC cüzdanımı veya gizliliğimi değiştirir mi?">

Hayır. Heartwood, mevcut fonlarınıza dokunmadı. Madencilerin ödülleri korumalı adreslere alabilmesi için bir seçenek ekledi ve hafif istemcilere yönelik desteği iyileştirdi. Kendi bakiyeleriniz ve korumalı işlemleriniz etkilenmez.

</FaqItem>

<FaqItem q="Korumalı coinbase nedir?">

Coinbase, blok ödülünü ödeyen işlemdir. Heartwood, bu ödülün şeffaf bir adres yerine korumalı bir Sapling adresine gönderilmesini sağlar. Çıktının adresi ve tutarı herkese açıktır.

</FaqItem>

<FaqItem q="Madenciler artık ödüllerini korumalı olarak mı almak zorunda?">

Hayır. Korumalı coinbase isteğe bağlıdır. Şeffaf coinbase çıktıları desteklenmeye devam eder; dolayısıyla madenciler ikisinden birini seçebilir.

</FaqItem>

<FaqItem q="Korumalı coinbase neden Sapling kullanıyor da eski Sprout havuzunu kullanmıyor?">

Çünkü Sapling'ın performans iyileştirmeleri bunu uygulanabilir kıldı. Önceki yükseltmeyi basit tutmak için korumalı coinbase'e yönelik önceki yasak Sapling çıktılarını da kapsayacak şekilde genişletilmişti; Heartwood ise bu yasağı kaldırdı.

</FaqItem>

<FaqItem q="Hafif istemciler için ne değişti?">

Blok başlığı artık hashLightClientRoot alanı üzerinden geçmiş blokların oluşturduğu bir Merkle Dağ Silsilesi'ne kriptografik taahhütte bulunuyor. Böylece hafif istemciler ve diğer Zincir'ler, her başlığı indirmek yerine logaritmik boyutlu kanıtlarla Zcash'ın iş kanıtını doğrulayabilir.

</FaqItem>

## Anladıklarınızı kontrol edin

**Heartwood öncesinde bir madenciye ödenen blok ödülü neden herkese açık görünüyordu ve Heartwood neyi değiştirdi?**

Coinbase çıktılarının şeffaf olması gerekiyordu; dolayısıyla madencinin yeni basılmış ödülü, herkesin inceleyebileceği herkese açık şeffaf bir adrese gönderiliyordu. Heartwood, konsensüs kurallarını (ZIP 213) değiştirerek coinbase işlemlerinin Sapling çıktıları içermesine izin verdi ve madencilerin ödüllerini doğrudan korumalı adreslere alabilmesini sağladı.

## Kaynaklar

- [ZIP 250: Heartwood Ağ Yükseltmesinin](https://zips.z.cash/zip-0250) dağıtımı
- [ZIP 213: Korumalı Coinbase](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - Konsensüs Katmanı Değişiklikleri](https://zips.z.cash/zip-0221)
- [Heartwood ağ yükseltmesi](https://z.cash/upgrade/heartwood/)

## Ayrıca bakınız

- [Zcash Ağ Yükseltmeleri](../start-here/network-upgrades)
- [Korumalı Havuzlar](../using-zcash/shielded-pools)
- [Cüzdanlar](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Zcash Foundation](../zcash-organizations/zcash-foundation)

## İlgili Sayfalar

- [Sapling](./Sapling.md) — korumalı coinbase'i mümkün kılan verimli mekanizma
- [Canopy](./Canopy.md) — serideki sonraki yükseltme
- [Tam Düğümler](./Full_Nodes.md) — tam doğrulamanın hâlâ sağladıkları
- [Bir Blok Gezgini Neleri Görebilir](./What_a_Block_Explorer_Can_See.md) — şeffaf ve korumalı coinbase'in ortaya çıkardıkları

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [Blossom](../zcash-tech/blossom) · Sonraki: [Canopy](../zcash-tech/canopy)
