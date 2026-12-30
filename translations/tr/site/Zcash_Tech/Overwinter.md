<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Overwinter

> Overwinter, Zcash ana ağında 347.500. blokta (26 Haziran 2018 UTC) etkinleşti.

## Kısaca

* Overwinter, 26 Haziran 2018'de (UTC) 347.500 numaralı blokta etkinleştirilen ilk Zcash ağ yükseltmesiydi.
* Korumalı (shielded) hiçbir özellik eklemedi. Görevi, sonraki her yükseltmenin güvenle yayımlanabilmesini sağlamaktı.
* Ağ Yükseltme Mekanizması (Network Upgrade Mechanism) (ZIP 200), her yükseltmeye bir konsensüs (consensus) dal kimliği ve etkinleştirme yüksekliği verir.
* Çift yönlü yeniden oynatma koruması (ZIP 143), her imzayı (signature) tek bir dala bağlar; böylece bir işlem (transaction) başka bir dalda yeniden kullanılamaz.
* İşlem sona ermesi (ZIP 203), belirlenen yüksekliğe kadar madenciliği yapılmazsa bir işlemi mempool'dan çıkarır.

## Temel Açıklama

Edineceğiniz çıkarım: Zcash'in kendi kurallarını güvenli bir şekilde nasıl değiştirmeyi öğrendiği ve bu temel altyapının, Sapling ile başlayan sonraki tüm yükseltmeleri neden mümkün kıldığı.

Overwinter, ağın kullanıma sunulmasından sonraki ilk Zcash [ağ yükseltmesidir](../start-here/network-upgrades). Çeşitli Zcash İyileştirme Önerisinde (Improvement Proposal) tanımlanmıştır: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203) ve [ZIP 143](https://zips.z.cash/zip-0143). Overwinter herhangi bir yeni korumalı özellik eklemedi. Bunun yerine, gelecekteki yükseltmelerin güvenli bir şekilde sunulabilmesi için protokolü sağlamlaştırdı. Yükseltme, resmi Zcash yükseltme sayfasında [Electric Coin Company](../zcash-organizations/electric-coin-company) tarafından belgelenmiştir.

Bu neden önemlidir. Canlı bir blokzincirin kurallarını değiştirmek tehlikelidir. Hata yapılırsa ağın iki sürümü anlaşmazlığa düşebilir veya bir Zincir için amaçlanan bir işlem başka bir Zincire kopyalanabilir. Overwinter öncesinde, Zcash bir kural değişikliğini koordine etmek için standart, yeniden oynatma korumalı [replay-safe] bir yönteme sahip değildi. Overwinter bunu çözdü. Zcash için yükseltmelere yönelik resmî bir süreç ve aynı derecede önemli olarak çift yönlü yeniden oynatma koruması sağladı; böylece bir kural kümesi altında geçerli olan bir işlem, başka bir kural kümesi altında yeniden oynatılamaz. Bu temel, Sapling ve ondan sonraki her yükseltmenin sorunsuzca etkinleştirilmesini mümkün kıldı.

![Overwinter öncesi ve sonrası: öncesinde standart bir yükseltme yolu ve replay koruması yoktu. Sonrasında çift yönlü replay korumasına sahip bir ağ yükseltme mekanizması ve güvenli gelecekteki yükseltmeler vardı](/content-images/overwinter-before-after-acf4f5d283.webp)

### Ağ yükseltmesi mekanizması

Overwinter, [ZIP 200](https://zips.z.cash/zip-0200) içinde tanımlanan Ağ Yükseltme Mekanizmasını (Network Upgrade Mechanism) tanıttı. Her yükseltme artık iki şeyi tanımlar: Mevcut kurallar kümesini adlandıran bir konsensüs dal kimliği (consensus branch ID) ve yeni kuralların yürürlüğe girdiği blok olan bir etkinleştirme yüksekliği (activation height). Bu, Zcash yazılımını çalıştıran herkese geçişten önce güncelleme yapmak için net bir süre tanır.

Overwinter'ın kendisi ana ağda 347.500. blokta etkinleşti.

[ZIP 201](https://zips.z.cash/zip-0201), bir yükseltme etrafında düğümlerin birbirlerine nasıl davrandığını ele alır. Etkinleştirmeden önce düğümler, aynı sürümü çalıştıran eşlere bağlanmayı tercih eder. Etkinleştirme anında bir düğüm, farklı bir consensus branch üzerinde olan eşlerle bağlantıyı keser; böylece ağ, kafa karışıklığı yaşamaktansa yeni kurallar doğrultusunda temiz biçimde ayrılır.

### Yeniden oynatma koruması (Replay protection)

Yeniden oynatma, bir kişinin bir Zincirde geçerli olan bir işlemi başka bir Zincirde yeniden yayınlamasıdır. Overwinter, [ZIP 143](https://zips.z.cash/zip-0143) içinde tanımlanan yeni bir imza şemasıyla bu ihtimali ortadan kaldırır. Bir cüzdan bir işlemi imzaladığında, imza artık mevcut Zincirin konsensüs dal kimliğini taahhüt eder. Bir dal için imzalanan işlem, her iki yönde de başka herhangi bir dalda geçerli değildir. İki yönlü yeniden oynatma koruması budur.

Bu, bazen Overwintered biçimi olarak adlandırılan [ZIP 202](https://zips.z.cash/zip-0202) kaynaklı yeni sürüm 3 işlem (transaction) biçimiyle el ele çalışır. Bir işlemin hangi konsensüs (consensus) kuralları kümesine ait olduğunu açıkça ortaya koyan bir fOverwintered bayrağı ve bir sürüm grup kimliği ekler. Ek bir fayda olarak, yeni imza (signature) şeması şeffaf (transparent) işlemlerin ne kadar hızlı doğrulandığını da iyileştirdi.

![Replay koruması nasıl çalışır: bir cüzdan, mevcut consensus branch id'sine bağlanan bir işlem imzalar; böylece işlem başka hiçbir branch üzerinde yeniden oynatılamaz](/content-images/overwinter-replay-flow-754ec8578a.webp)

### İşlem sona ermesi

[ZIP 203](https://zips.z.cash/zip-0203), işlem sona ermesini ekledi. Bir işlem artık bir sona erme blok yüksekliği belirleyebilir. Eğer o yüksekliğe kadar kazılmamışsa, düğümler onu mempool'dan, yani onaylanmamış işlemlerin bekleme odasından çıkarır. Bundan önce bir işlem uzun süre onaylanmadan bekleyebilirdi. Sona erme, takılı kalmış bir işlemin sonunda kendiliğinden temizlenmesi anlamına gelir; bu da sizin için belirsizliği azaltır ve mempool'un eski, kazılmamış işlemlerle dolmasını önler.

### Bağlamı

Overwinter, Ekim 2016'daki ana ağ lansmanından sonra gelen ilk Zcash ağ yükseltmesiydi ve bilinçli olarak Sapling'den önce yayımlandı. Görevi özellikler değil, altyapıydı. Önce yükseltme mekanizmasını ve replay koruma altyapısını kurarak, sonraki her yükseltmeye (Sapling, Blossom, Heartwood, Canopy, NU5 ve sonrakilere) güvenli bir etkinleşme yolu sağladı.

![Ekim 2016'daki Sprout lansmanından, 2016 ile 2018 arasındaki yükseltme çerçevesiz döneme ve Haziran 2018'deki Overwinter'a uzanan zaman çizelgesi](/content-images/overwinter-timeline-689d9bcf20.webp)

## Görsel / Benzetme

Overwinter, yeni bir tarifeye geçen bir demiryolu gibi çalışır. Herkes geçiş tarihini önceden öğrenir (etkinleştirme yüksekliği) ve yeni tarifenin adını bilir (konsensüs dalı kimliği).

Her bilet, satın alındığı zaman çizelgesiyle damgalanır. Eski zaman çizelgesine ait bir bilet yenisinde, yeni zaman çizelgesine ait bir bilet de eskisinde işe yaramaz (iki yönlü yeniden oynatma koruması [two-way replay protection]). Her bilet ayrıca son geçerlilik gününü taşır; böylece kullanılmayan bir bilet sonsuza dek ortalıkta kalmaz (işlem sona ermesi [transaction expiry]).

## Yaygın Hatalar

- **Overwinter'ın Sapling veya korumalı adresler eklediğini düşünmek.** Hiçbir korumalı özellik eklemedi. Sapling, bunun üzerine dört ay sonra geldi.
- **Yeniden oynatma korumasının yalnızca tek yönde çalıştığını düşünmek.** Bir imza, mevcut konsensüs dal kimliğine bağlanır; bu nedenle her iki yönde de başka herhangi bir dalda geçersizdir.
- **25 Haziran ve 26 Haziran’ı iki farklı olay olarak ele almak.** Etkinleştirme, 26 Haziran 2018’de 01:37 UTC’de gerçekleşti; bu, birçok Batı saat diliminde yerel saate göre 25 Haziran’dı.
- **Takılı kalmış bir işlemin mempool’da sonsuza kadar bekleyeceğini düşünmek.** Sona erme yüksekliğinden sonra düğümler onu çıkarır.
- **Bugün Overwinter hakkında bir şey yapmanız gerektiğini düşünmek.** Her güncel Zcash cüzdanı ve düğümü zaten onun kurallarını izler.

## Sözlük

| Terim | Sade anlamı |
|---|---|
| Network upgrade (NU) | Zcash'in consensus kurallarında, belirlenmiş bir blok yüksekliğinde etkinleşen koordineli bir değişiklik |
| Consensus branch id | Mevcut consensus kuralları kümesini adlandıran kısa bir tanımlayıcı |
| Activation height | Bir ağ yükseltmesinin yeni kurallarının yürürlüğe girdiği blok |
| Replay protection | Bir zincirde geçerli bir işlemin başka bir zincirde yeniden kullanılmasını engelleyen kural |
| Mempool | Yayınlanmış ancak henüz bir bloğa kazılmamış işlemler havuzu |
| Transaction expiry | Kazılmamış bir işlemin ardından çıkarıldığı sona erme blok yüksekliği |

## SSS

Overwinter benim ZEC'imi veya gizliliğimi değiştirdi mi? Hayır. Overwinter hiçbir yeni özellik eklemedi ve shielded işlemlere dokunmadı. Güvenli gelecekteki yükseltmeler için altyapıydı. Fonlarınız ve gizliliğiniz etkilenmedi.

Overwinter, Sapling'i veya shielded adresleri ekledi mi? Hayır. Overwinter hiçbir shielded özellik eklemedi. Sapling'in daha sonra güvenli biçimde etkinleşebilmesi için zemini hazırladı.

Konsensüs dalı kimliği (consensus branch ID) nedir? Geçerli kural kümesini adlandıran kısa bir etikettir. İşlemler imzalandıklarında buna bağlanır; Zcash için yeniden oynatma korumasını sağlayan da budur.

Neden bazı kaynaklar 25 Haziran, bazıları ise 26 Haziran diyor? Overwinter, 26 Haziran 2018'de 01:37 UTC'de etkinleşti. Bu, UTC'de gece yarısından hemen sonradır; dolayısıyla birçok Batı saat diliminde yerel saat hâlâ 25 Haziran'ı gösteriyordu. Aynı blok ve aynı andır.

İşlem sona ermesi ne işe yarar? Hiç kazılmayan bir işlemin sonsuza kadar ortalıkta kalmaması anlamına gelir. Sona erme yüksekliğinden sonra düğümler onu çıkarır; böylece takılı kalmış bir ödeme hakkında tahmin yürütmek zorunda kalmazsınız.

Bir şey yapmanız gerekiyor mu? Hayır. Overwinter 2018'de etkinleştirildi. Güncel herhangi bir Zcash cüzdanı veya düğümü bu kurallara zaten uyar.

## Bilginizi test edin

Overwinter hiçbir yeni shielded özellik eklemedi. O hâlde neden Zcash tarihindeki en önemli yükseltmelerden biri sayılıyor?

<details>
<summary>Cevap</summary>

Çünkü sonraki her yükseltmenin dayandığı altyapıyı kurdu. Overwinter, Ağ Yükseltme Mekanizmasını ve çift yönlü replay korumasını tanıttı; böylece Zcash'e consensus kurallarını değiştirmek için standart ve güvenli bir yol kazandırdı. Bu temel olmadan Sapling ve ondan sonraki yükseltmeler sorunsuz şekilde etkinleşemezdi.
</details>

### Kaynaklar

[ZIP 200: Ağ Yükseltme Mekanizması](https://zips.z.cash/zip-0200)

[ZIP 201: Overwinter için Ağ Eş Yönetimi](https://zips.z.cash/zip-0201)

[ZIP 202: Overwinter için Sürüm 3 İşlem Formatı](https://zips.z.cash/zip-0202)

[ZIP 203: İşlem Sona Ermesi](https://zips.z.cash/zip-0203)

[ZIP 143: Overwinter için İşlem İmza Doğrulaması](https://zips.z.cash/zip-0143)

[Overwinter Ağ Yükseltmesi](https://z.cash/upgrade/overwinter/)

### Ayrıca bakınız

[Zcash Ağ Yükseltmeleri](../start-here/network-upgrades)

[Shielded Havuzlar](../using-zcash/shielded-pools)

[Tam Düğümler](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[ZEC ve Zcash Nedir](../start-here/what-is-zec-and-zcash)

## İlgili Sayfalar

- [Sprout](/zcash-tech/sprout): Overwinter'ün üzerine inşa ettiği özgün lansman.
- [Sapling](/zcash-tech/sapling): Overwinter'in açtığı yolu kullanan ilk yükseltme.
- [ZcashAğ Yükseltmeleri](/start-here/network-upgrades): Yükseltmelerin sıralı tam listesi.
- [İşlemler](/using-zcash/transactions): Zcash işlemlerinin kullanıcılar için nasıl çalıştığı.
- [Tam Düğümler](/zcash-tech/full-nodes): Yükseltme kurallarını uygulayan yazılım.

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [Sprout](../zcash-tech/sprout) · Sonraki: [Sapling](../zcash-tech/sapling)
