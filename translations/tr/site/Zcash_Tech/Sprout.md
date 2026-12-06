<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash, 28 Ekim 2016'da Sprout korumalı havuzuyla kullanıma sunuldu.

> **Uyarı:** NU7, 6 Kasım 2026'da (UTC; bkz. [ZIP 259](https://zips.z.cash/zip-0259)) 3.543.405 blok yüksekliğinde ana ağda etkinleştirildi. O tarihten bu yana, Sprout havuzunda kalan ZEC harcanamaz; çünkü 4. sürüm işlemler artık geçerli değildir (ZIP 2003). Kurtarma seçeneklerinin arka planı için [Fonları Kurtarma](../using-zcash/recovering-funds) sayfasını okuyun.

## Kısaca

* Sprout, 28 Ekim 2016'da başlangıç bloğundan bu yana canlı olan Zcash'i başlattı.
* İlk pratik zk-SNARK korumalı işlemleri (shielded transactions) sundu: Gönderen, alıcı ve tutar gizli kalır ve ağ işlemi doğrulayabilir.
* Açık parametreleri (public parameters), herhangi bir katılımcının gizli parçasını yok etmesi hâlinde güvenli kalan altı kişilik bir kurulum olan Ceremony'den geldi.
* Sprout, sonraki her ağ yükseltmesi (network upgrade) için temel oluşturur. ZIP 200, kurallarını konsensüs (consensus) dal kimliği 0 olarak etiketler.
* NU7'ten beri, Sprout havuzunda kalan ZEC harcanamaz. Paralar yakılmadı. Bkz. [Fonların geri alınması](/using-zcash/recovering-funds).

## Temel Açıklama

Öğrenecekleriniz: Zcash'ın başladığı yer Sprout'tır; özel ve doğrulanabilir paranın canlı bir blokzincirde çalıştığı ilk örnektir.

Sprout, Zcash ağının daha sonraki bir [ağ yükseltmesi](../start-here/network-upgrades) değil, ilk kez kullanıma sunulmasıdır. 28 Ekim 2016'da başlangıç bloğuyla birlikte yayına girdi. Numaralandırılmış hiçbir ZIP, Sprout'ı tanımlamaz: ZIP süreci daha sonra Overwinter ile başladı; bu nedenle Sprout, ilk Zcash Protokol Belirtimi ve üzerine inşa edildiği Zerocash yapısıyla tanımlanır. Zooko Wilcox liderliğindeki [Electric Coin Company](../zcash-organizations/electric-coin-company) (o zamanlar Zerocoin Electric Coin Company), sistemi geliştirip kullanıma sundu. Sprout, ilk pratik zk-SNARK korumalı işlemleri ve özgün korumalı havuzu tanıttı; böylece ağ bakiyelerin tutarlı olduğunu doğrulamaya devam ederken kişiler, gönderen, alıcı ve tutar gizli kalacak şekilde ZEC gönderebildi. İsim, ekibin büyümesini beklediği genç ve filizlenen bir Zincir'e işaret ediyordu.

Bunun önemi. Sprout'dan önceki her açık blokzincir ödemelerinizi herkesin görebileceği şekilde sergiliyordu: herkes kimin kime ne kadar ödediğini görebilirdi. Sprout, bu ayrıntıları gizleyip yine de kimsenin hile yapmadığını kanıtlayan ilk canlı, izin gerektirmeyen ağdı. Bu, nakitten ya da başkalarının okuyamadığı bir banka ekstresinden beklediğiniz türden olağan finansal gizlilik için önemlidir. Ayrıca güçlü zincir üstü gizliliğin, kâğıt üzerindeki bir tasarımın ötesinde, pratikte işe yarayabileceğini de kanıtladı. Bunu mümkün kılan güvene dayalı kurulum Seremonisi, sonraki kriptografi çalışmaları için bir referans noktası hâline geldi; Sprout ile birlikte sunulan yavaş ve bellek yoğun kanıtlama sistemi ise ekibi tam da iki yıl sonra Sapling'ı geliştirmeye itti.

### İlk korumalı havuz [First shielded pool]

Sprout iki tür adres oluşturdu. Şeffaf adresler (t-adresleri), ayrıntıların herkese açık defterde görülebildiği Bitcoin gibi çalışır. Korumalı adresler (z-adresleri), fonları gönderenin, alıcının ve tutarın gizli kaldığı Sprout [korumalı havuz](../using-zcash/shielded-pools) içine gönderir. Bunun yöntemi [zk-SNARKs](../zcash-tech/zk-snarks): Bir işlemin geçerli olduğunu, çift harcama olmadığını ve bakiyelerin tutarlı olduğunu, hiçbir ayrıntıyı açığa çıkarmadan gösteren sıfır bilgi kanıtlarıdır. Sprout, bunun canlı bir kripto para üzerinde üretim ortamında çalıştığı ilk örnekti.

![Şeffaf işlemler göndereni, alıcıyı ve tutarı açığa çıkarırken Sprout korumalı işlemleri üçünü de gizler ancak doğrulanabilir kalır](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Tören

Sprout içindeki zk-SNARKs bir dizi açık parametreye ihtiyaç duyuyordu ve bunları güvenli biçimde oluşturmak, Seremoni adı verilen tek seferlik bir kurulum gerektiriyordu. Birbirinden uzakta ve ayrı konumlarda bulunan altı katılımcının her biri, zehirli atık adı verilen gizli bir parça oluşturdu. Herhangi biri tüm parçaları yeniden bir araya getirebilseydi, yoktan ZEC oluşturabilirdi. Tasarım, bu riski basit bir kurala dönüştürdü: Katılımcılardan en az biri kendi parçasını yok ettiği sürece, gizli anahtarın tamamı asla yeniden oluşturulamazdı; böylece sahtecilik imkânsız kalıyordu. Adları kamuya açıklanan katılımcılar arasında Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd ve NCC Group'tan Derek Hinch bulunuyor. Bir katılımcı anonim kalmayı tercih etti.

![Seremoni: altı katılımcı gizli parçalar oluşturur, ardından zehirli atığı yok eder; geriye yalnızca Sprout'ın açık parametreleri kalır](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Kökeni

Sprout, daha sonraki her değişikliğin üzerine inşa edildiği temeldir. Ağ yükseltmesi mekanizması Overwinter ile geldiğinde, özgün kuralları konsensüs dalı kimliği 0 olarak etiketledi; bu, henüz hiçbir yükseltmenin uygulanmadığı anlamına gelir. O zamandan beri her şey (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 ve sonrası) Sprout'ın başlattığı Zincir üzerinde yer alır. Lansman, 28 Ekim'deki genesis blok için Ağustos 2016'da duyuruldu; Seremoni önceki haftalarda gerçekleştirildi ve genesis bloğunun sabit kodlanmış zaman damgası 28 Ekim 2016, 07:56 UTC olarak belirtilmiştir.

![Ağustos 2016 duyurusundan parametre Seremonisi üzerinden 28 Ekim 2016 Sprout lansmanına kadar zaman çizelgesi](/content-images/sprout-timeline-348766352a.webp)

## Görsel / Analoji

Sprout cam duvarlı ilk postane gibi çalışır. Herkes mektupların girip çıktığını izleyebilir ve herkes her pulun ücretinin ödendiğini kontrol edebilir. Hiç kimse zarfların üzerindeki isimleri okuyamaz veya içindekileri göremez.

Seremoni, altı parçaya kesilip farklı şehirlerdeki altı kişiye verilen bir ana pul kalıbı gibi çalışır. İş bittiğinde her kişi kendi parçasını eritir. Tek bir parça bile kaybolursa, hiç kimse kalıbı yeniden oluşturup sahte pullar basamaz.

## Yaygın Hatalar

- **Sprout'ı bir ağ yükseltmesi (network upgrade) olarak adlandırmak.** Sprout, lansmanın kendisidir. 0. bloktan (block) bu yana aktiftir, dolayısıyla etkinleştirme yüksekliği yoktur.
- **Bir Sprout ZIP aramak.** ZIP süreci daha sonra Overwinter ile başladı. Sprout, Zcash Protokol Spesifikasyonu ve Zerocash yapısıyla açıklanır.
- **Altı Ceremony katılımcısının tümüne güvenmeniz gerektiğini düşünmek.** Kendi parçasını yok eden tek bir dürüst katılımcı, sahte ZEC oluşturulmasını engellemeye yeterlidir.
- **Cüzdanınızın bugün Sprout havuzunu kullandığını varsaymak.** Çoğu cüzdan, Sapling ile başlayan daha yeni korumalı havuzları kullanır.
- **NU7 sonrasında Sprout içinden ZEC çıkarmayı beklemek.** Sürüm 4 işlemler artık geçerli değildir; bu nedenle Sprout fonları mevcut ağda harcanamaz.

## Sözlükçe

| Terim | Sade dille anlamı |
|---|---|
| zk-SNARK | Göndereni, alıcıyı veya tutarı açığa çıkarmadan bir işlemin geçerli olduğunu gösteren sıfır bilgi kanıtı |
| Shielded pool | Tutarların ve tarafların gizli olduğu Zcash'ın özel bölümü. Sprout havuzu ilkti |
| z-address and t-address | z-adresi korumalıdır ve ayrıntıları gizli tutar. t-adresi şeffaftır ve ayrıntıları herkese açık defterde gösterir |
| The Ceremony | Sprout'ın açık parametrelerini oluşturup ardından zehirli atığı ortadan kaldıran 2016'daki çok taraflı kurulum |
| Toxic waste | ZEC'ın taklit edilememesi için yok edilmesi gereken Seremoni'deki gizli anahtar parçaları |
| Consensus branch id 0 | Sprout'ın kuralları için kullanılan etiket; herhangi bir ağ yükseltmesinden önceki temel sürümü ifade eder |

## SSS

Sprout benim ZEC’ımı ya da bugün gizliliğimi değiştirir mi? Hayır. Sprout tarihtir; ZEC’ınızın üzerinde bulunduğu Zincir’i başlatan lansmandır. Bugünkü coinleriniz ve gizliliğiniz, Sprout hakkında yapmanız gereken herhangi bir şeye değil, şu anda kullandığınız cüzdana ve korumalı havuza bağlıdır.

ZIP için neden Sprout numarası yok? ZIP süreci, Overwinter ağ yükseltmesiyle (network upgrade) daha sonra başladı. Sprout, Zcash Protokol Spesifikasyonu ve temel aldığı Zerocash yapısında açıklanan ilk lansmandır. ZIP 200, Sprout'dan yalnızca geriye dönük olarak, herhangi bir yükseltmeden önceki temel çizgi olan konsensüs dal kimliği 0 şeklinde bahseder.

Törendeki altı kişiye güvenmem gerekli miydi? Kurulum, yalnızca birinin dürüst olması yeterli olacak şekilde tasarlanmıştı. Her biri gizli bir parça tutuyordu ve tek bir katılımcı bile kendi parçasını yok ettiği sürece, tam sır asla yeniden oluşturulamaz ve hiç kimse ZEC sahteleyemezdi. Beş katılımcının adı kamuoyuna açıklandı ve biri anonim kaldı.

Sprout havuzu, cüzdanımın bugün kullandığı havuz mu? Muhtemelen değil. Sprout ilk korumalı havuzdu; ancak Sapling gibi sonraki yükseltmeler daha hızlı bir korumalı tasarım getirdi ve günümüzde çoğu cüzdan daha yeni havuzları kullanıyor. Sprout, özel ve doğrulanabilir işlemlerin canlı bir ağda çalışabileceğini kanıtlayan çalışma olarak önemini koruyor.

Sprout'ı Bitcoin'den farklı kılan neydi? Bitcoin her ödemeyi, tutarların ve adreslerin görülebildiği herkese açık bir deftere yazar. Sprout, göndereni, alıcıyı ve tutarı gizleyen, ancak yine de ağın işlemin geçerli olduğunu doğrulamasına olanak tanıyan korumalı işlemler ekledi. Şeffaf adresleri de korudu; böylece her iki yöntem de aynı Zincir'de yer alıyor.

## Bilginizi sınayın

Sprout genellikle etkinleştirme yüksekliği olan bir ağ yükseltmesi olarak anılır. Bu neden tam olarak doğru değildir?

<details>
<summary>Yanıt</summary>

Sprout, Zcash'in daha sonraki bir yükseltmesi değil, özgün lansmanıdır. 28 Ekim 2016'daki başlangıç bloğundan (genesis block) (blok 0) beri aktiftir; dolayısıyla işaret edilebilecek bir etkinleştirme yüksekliği yoktur. Ağ yükseltmesi (network upgrade) mekanizması daha sonra geldi ve Sprout'in kurallarını, herhangi bir yükseltmeden önceki temel çizgi olan konsensüs (consensus) dal kimliği 0 olarak etiketledi.
</details>

### Kaynaklar

[ZIP 200: Ağ Yükseltme Mekanizması](https://zips.z.cash/zip-0200)

[Zcash ağ yükseltmeleri](https://z.cash/upgrade/)

[Electric Coin Company: Zcash Sprout lansmanı](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Seremoni'nin Tasarımı](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Ayrıca bkz.

[Korumalı Havuzlar](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Zcash Ağ Yükseltmeleri](../start-here/network-upgrades)

[ZEC nedir ve Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## İlgili Sayfalar

- [Overwinter](/zcash-tech/overwinter): Sprout sonrasındaki ilk ağ yükseltmesi (network upgrade).
- [Sapling](/zcash-tech/sapling): Sprout sonrasında gelen daha hızlı korumalı (shielded) tasarım.
- [zk-SNARKs](/zcash-tech/zk-snarks): Sprout işlemlerini (transactions) gizli ve doğrulanabilir kılan kanıtlar (proofs).
- [Korumalı Havuzlar](/using-zcash/shielded-pools): Sprout havuzunun (pool) günümüzde kullanılan havuzlarla nasıl karşılaştırıldığı.
- [NU7](/zcash-tech/nu7): Sprout havuzundan harcamayı sonlandıran ağ yükseltmesi.
- [Fonların Kurtarılması](/using-zcash/recovering-funds): Eski bakiyelere yönelik seçenekler hakkında bilgi.

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Sonraki: [Overwinter](../zcash-tech/overwinter)
