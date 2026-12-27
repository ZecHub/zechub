<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash, 28 Ekim 2016'da Sprout korumalı havuzuyla (shielded pool) kullanıma sunuldu.

> **Uyarı:** NU7, 6 Kasım 2026'da (UTC; bkz. [ZIP 259](https://zips.z.cash/zip-0259)) 3.543.405 yüksekliğinde ana ağda etkinleştirildi. O tarihten beri Sprout havuzunda kalan ZEC harcanamıyor; çünkü 4. sürüm işlemler artık geçerli değil (ZIP 2003). Fonları kurtarma seçenekleri hakkında bilgi edinmek için [Fonları kurtarma](/using-zcash/recovering-funds) sayfasını okuyun.

## Kısaca

* Sprout, 28 Ekim 2016'daki oluşum bloğundan itibaren etkin olan Zcash'i kullanıma sundu.
* İlk pratik zk-SNARK korumalı işlemleri kullanıma sundu: Gönderen, alıcı ve tutar gizli kalırken ağ işlemi doğrulayabiliyordu.
* Açık parametreleri, 6 kişinin katıldığı ve katılımcılardan herhangi biri gizli parçasını yok ederse güvenli kalan bir Tören'de oluşturuldu.
* Sprout, sonraki tüm yükseltmelerin temelini oluşturur. ZIP 200, kurallarını konsensüs dal kimliği 0 (consensus branch ID) olarak tanımlar.
* NU7'den beri, Sprout havuzunda kalan ZEC harcanamıyor. Bu coin'ler yakılmadı. Bkz. [Fonları kurtarma](/using-zcash/recovering-funds).

## Temel Açıklama

Öğrenecekleriniz: Sprout, Zcash'in başladığı yerdir; özel ve doğrulanabilir paranın canlı bir blokzincirde ilk kez çalıştığı andır.

Sprout, Zcash ağının ilk kullanıma sunuluşudur; daha sonraki bir [ağ yükseltmesi](/start-here/network-upgrades) değildir. 28 Ekim 2016'da oluşum bloğuyla birlikte kullanıma girdi. Hiçbir numaralı ZIP, Sprout'i tanımlamaz: ZIP süreci daha sonra Overwinter ile başladı; bu nedenle Sprout, özgün Zcash Protokol Şartnamesi ve üzerine kurulduğu Zerocash yapısıyla tanımlanır. [Electric Coin Company](/zcash-organizations/electric-coin-company) (o dönemde Zerocoin Electric Coin Company olarak biliniyordu), Zooko Wilcox liderliğinde, onu geliştirip kullanıma sundu. Sprout, ilk pratik zk-SNARK korumalı işlemlerle özgün korumalı havuzu kullanıma sundu; böylece insanlar, ağ bakiyelerin toplamının doğru olduğunu denetleyebilirken gönderen, alıcı ve tutar gizli kalacak şekilde ZEC gönderebildi. İsim, ekibin büyümesini beklediği genç ve filizlenen bir Zincir'e işaret ediyordu.

Bunun önemi. Sprout'ten önceki tüm halka açık blokzincirler ödemelerinizi görünür kılıyordu: Herkesin kimin kime ne kadar ödediğini görmesi mümkündü. Sprout, bu ayrıntıları gizlerken kimsenin hile yapmadığını kanıtlayan ilk canlı, izin gerektirmeyen ağdı. Bu, nakitten ya da başkalarının okuyamadığı bir banka ekstresinden beklediğiniz türden olağan finansal gizlilik açısından önemlidir. Ayrıca güçlü zincir üstü gizliliğin yalnızca kâğıt üzerinde tasarlanmakla kalmayıp pratikte de işe yarayabileceğini kanıtladı. Bunu mümkün kılan güvene dayalı kurulum Töreni, sonraki kriptografi çalışmaları için bir referans noktası hâline geldi. Sprout ile birlikte kullanıma sunulan yavaş ve yoğun bellek kullanan kanıtlama sistemi ise ekibi tam olarak 2 yıl sonra Sapling'i geliştirmeye yöneltti.

### İlk korumalı havuz

Sprout iki tür adres oluşturdu. Şeffaf adresler (t-adresleri), ayrıntıların halka açık defterde görülebildiği Bitcoin adresleri gibi çalışır. Korumalı adresler (z-adresleri) fonları, gönderenin, alıcının ve tutarın gizli kaldığı Sprout [korumalı havuzuna](/using-zcash/shielded-pools) aktarır. Bunun yolu, ayrıntıların hiçbirini açığa çıkarmadan bir işlemin geçerli olduğunu, çift harcama olmadığını ve bakiyelerin toplamının doğru olduğunu gösteren sıfır bilgi kanıtlarıdır (zero-knowledge proofs): [zk-SNARKs](/zcash-tech/zk-snarks). Sprout, bunun canlı bir kripto parada üretim ortamında ilk kez çalıştığı örnekti.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Tören

Sprout'deki zk-SNARKs için bir dizi açık parametre gerekiyordu. Bu parametreleri güvenli şekilde oluşturmak, Tören adı verilen tek seferlik bir kurulum gerektiriyordu. Ayrı ve uzak konumlardaki 6 katılımcının her biri, “zehirli atık” adı verilen gizli bir parça oluşturdu. Birisi tüm parçaları yeniden bir araya getirebilseydi, yoktan ZEC oluşturabilirdi. Tasarım, bu riski basit bir kurala dönüştürdü: En az 1 katılımcı kendi parçasını yok ettiği sürece, gizli anahtarın tamamı asla yeniden oluşturulamaz ve sahtecilik imkânsız kalırdı. Adı kamuoyuna açıklanan katılımcılar arasında Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh ve NCC Group'tan Derek Hinch bulunuyordu. Katılımcılardan biri anonim kalmayı tercih etti.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Köken

Sprout, sonraki her değişikliğin üzerine kurulduğu temeldir. Ağ yükseltme mekanizması Overwinter ile geldiğinde, özgün kuralları konsensüs dal kimliği 0 olarak etiketledi; bu, henüz hiçbir yükseltmenin uygulanmadığı anlamına gelir. O zamandan beri gelen her şey (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 ve devamı), Sprout'in başlattığı Zincir'in üzerinde yer alır. Kullanıma sunulacağı Ağustos 2016'da duyuruldu ve oluşum tarihi 28 Ekim olarak belirlendi. Tören, önceki haftalarda gerçekleştirildi. Oluşum bloğuna sabit kodlanmış zaman damgası, 28 Ekim 2016 saat 07.56 UTC'yi gösterir.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Görsel / Benzetme

Sprout, cam duvarlı ilk postane gibi çalışır. Herkes mektupların girişini ve çıkışını izleyebilir, ayrıca her pul için ödeme yapıldığını denetleyebilir. Ancak kimse zarfların üzerindeki isimleri okuyamaz veya içlerinde ne olduğunu göremez.

Tören, 6 parçaya bölünüp farklı şehirlerdeki 6 kişiye verilen bir ana pul kalıbı gibidir. İş tamamlandığında her kişi kendi parçasını eritip yok eder. Tek bir parça bile kayıpsa hiç kimse kalıbı yeniden oluşturup sahte pul basamaz.

## Sık Yapılan Hatalar

- **Sprout'i bir ağ yükseltmesi sanmak.** Sprout, ağın ilk kullanıma sunuluşudur. Blok 0'dan beri etkindir; bu yüzden bir etkinleştirme yüksekliği yoktur.
- **Bir Sprout ZIP aramak.** ZIP süreci daha sonra Overwinter ile başladı. Sprout, Zcash Protokol Şartnamesi ve Zerocash yapısıyla tanımlanır.
- **Tören'e katılan 6 kişinin tümüne güvenmeniz gerektiğini düşünmek.** Sahte ZEC oluşturulmasını engellemek için parçasını yok eden tek bir dürüst katılımcı yeterlidir.
- **Cüzdanınızın bugün Sprout havuzunu kullandığını varsaymak.** Çoğu cüzdan, Sapling ve sonrasında gelen daha yeni korumalı havuzları kullanır.
- **NU7 sonrasında Sprout içindeki ZEC'i taşıyabileceğinizi ummak.** 4. sürüm işlemler artık geçerli olmadığından Sprout fonları mevcut ağda harcanamaz.

## 2026'da Sprout'e ne oldu?

[Canopy](/zcash-tech/canopy) 2020'de etkinleştiğinde Sprout yeni değer kabul etmeyi bıraktı. Ardından NU7, kalan fonları harcamanın son yolunu kapattı.

1. **Eylül 2026:** NU7 coin sahipleri anketinde katılımcılar, Sprout işlemlerinin devre dışı bırakılmasını destekledi. Bkz. [Korumalı Coin Sahiplerinin Oylaması](/zcash-tech/shielded-coinholder-voting).
2. **6 Kasım 2026:** NU7, 3.543.405 numaralı blokta etkinleşti. Sprout fonlarını harcayabilen tek işlem biçimi olan 4. sürüm işlemlerini reddediyor ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Sonrasında:** [](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze) tarafından kaynak gösterilen ZecStats'e göre havuzda yaklaşık 12.224 ZEC kaldı. [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool) verilerine göre, 1 hafta önce bu miktar yaklaşık 22.263 ZEC idi.

Bu coin'ler, doğru anahtarlara sahip biri için bile mevcut kurallar kapsamında harcanamaz. Yakılmadılar ve dolaşımdaki arzın içinde kalmaya devam ediyorlar. ZIP 2003, gelecekteki bir yükseltmeyle erişimin yeniden sağlanması olasılığını açık bırakıyor; ancak harcamanın hiçbir zaman yeniden etkinleştirilmeyebileceği konusunda uyarıyor. Sean Bowe, sahiplerin mülkiyetlerini kanıtlayıp fonlarını desteklenen bir havuza aktarabilecekleri bir kurtarma sistemi önerdi; ancak henüz hiçbir kurtarma mekanizması onaylanmadı. Sprout adresleri “zc” ile başlar; bu, eski cüzdan kayıtlarını incelerken yardımcı olur.

## Terimler Sözlüğü

| Terim | Sade dille anlamı |
|---|---|
| zk-SNARK | Göndereni, alıcıyı veya tutarı açığa çıkarmadan bir işlemin geçerli olduğunu gösteren sıfır bilgi kanıtı |
| Korumalı havuz | Tutarların ve tarafların gizli olduğu Zcash'in özel tarafı. Sprout havuzu ilk örnekti |
| z-adresi ve t-adresi | z-adresi korumalıdır ve ayrıntıları gizli tutar. t-adresi şeffaftır ve ayrıntıları halka açık defterde gösterir |
| Tören | Sprout'in açık parametrelerini oluşturup zehirli atığı yok eden, 2016'da gerçekleştirilen çok taraflı kurulum |
| Zehirli atık | ZEC'in sahtesinin oluşturulmasını önlemek için yok edilmesi gereken Tören gizli anahtar parçaları |
| Konsensüs dal kimliği 0 | Sprout'in kurallarını belirten etiket; herhangi bir ağ yükseltmesi uygulanmadan önceki temel durumu ifade eder |

## SSS

Sprout, ZEC'imi veya bugünkü gizliliğimi etkiler mi? Yalnızca Sprout havuzunda hâlâ ZEC tutuyorsanız. NU7, 6 Kasım 2026'da bu ZEC'i harcanamaz hâle getirdi. Daha yeni havuzlardaki ZEC bundan etkilenmez. Oradaki gizliliğiniz, şu anda kullandığınız cüzdana ve havuza bağlıdır.

Sprout'de kalan ZEC'i hâlâ kurtarabilir miyim? Bugün için hayır. Henüz hiçbir kurtarma mekanizması onaylanmadı. ZIP 2003, gelecekteki bir yükseltmeyle erişimin yeniden sağlanması olasılığını açık bırakıyor; ancak bunun hiçbir zaman gerçekleşmeyebileceği konusunda uyarıyor. Sean Bowe bir kurtarma sistemi önerdi. Coin'ler yakılmadı.

Sprout için neden bir ZIP numarası yok? ZIP süreci daha sonra, Overwinter yükseltmesiyle başladı. Sprout, Zcash Protokol Şartnamesi ve temel aldığı Zerocash yapısıyla tanımlanan ilk kullanıma sunuluştur. ZIP 200, Sprout'ten yalnızca geriye dönük olarak, herhangi bir yükseltme öncesindeki temel durum olan konsensüs dal kimliği 0 şeklinde bahseder.

Tören'e katılan 6 kişiye güvenmem gerekiyor muydu? Sistem, içlerinden yalnızca 1 kişinin dürüst olmasının yeterli olacağı şekilde tasarlanmıştı. Her biri gizli bir parça taşıyordu. Tek bir katılımcının bile kendi parçasını yok etmesi, gizli anahtarın tamamının yeniden oluşturulmasını ve birilerinin ZEC sahtesini üretmesini imkânsız kılıyordu. Katılımcılardan 5'inin adı kamuoyuna açıklandı, 1'i ise anonim kaldı.

Sprout havuzu, cüzdanımın şu anda kullandığı havuz mu? Muhtemelen değil. Sprout ilk korumalı havuzdu; ancak Sapling gibi sonraki yükseltmeler daha hızlı bir korumalı tasarım sundu ve günümüzde çoğu cüzdan daha yeni havuzları kullanıyor. Sprout, özel ve doğrulanabilir işlemlerin canlı bir ağda çalışabileceğini kanıtlayan çalışma olması bakımından hâlâ önemlidir.

Sprout'i Bitcoin'den farklı kılan neydi? Bitcoin, her ödemenin tutarlarının ve adreslerinin görünür olduğu halka açık bir deftere kaydedilmesini gerektirir. Sprout, göndereni, alıcıyı ve tutarı gizleyen; buna rağmen ağın işlemin geçerli olduğunu doğrulamasına olanak tanıyan korumalı işlemler ekledi. Şeffaf adresleri de korudu; böylece her iki adres türü de aynı Zincir üzerinde kullanılabiliyor.

## Bilginizi sınayın

Sprout'den genellikle etkinleştirme yüksekliği olan bir ağ yükseltmesi olarak söz edilir. Bu neden tam olarak doğru değildir?

<details>
<summary>Yanıt</summary>

Sprout, Zcash'in daha sonraki bir yükseltmesi değil, ilk kullanıma sunuluşudur. 28 Ekim 2016'daki oluşum bloğundan (blok 0) beri etkindir; dolayısıyla belirtilecek bir etkinleştirme yüksekliği yoktur. Ağ yükseltme mekanizması daha sonra geldi ve Sprout'in kurallarını, herhangi bir yükseltme öncesindeki temel durum olan konsensüs dal kimliği 0 şeklinde etiketledi.
</details>

### Kaynaklar

[ZIP 200: Ağ Yükseltme Mekanizması](https://zips.z.cash/zip-0200)

[Zcash ağ yükseltmeleri](https://z.cash/upgrade/)

[Electric Coin Company: Zcash'in Sprout'i](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Tören'in Tasarımı](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash, en eski gizlilik havuzunda 16 milyon doları dondurmak üzere](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Ayrıca bkz.

[Korumalı Havuzlar](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcash Ağ Yükseltmeleri](/start-here/network-upgrades)

[ZEC nedir ve Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## İlgili Sayfalar

- [Overwinter](/zcash-tech/overwinter): Sprout'ten sonraki ilk ağ yükseltmesi.
- [Sapling](/zcash-tech/sapling): Sprout'i izleyen daha hızlı korumalı tasarım.
- [zk-SNARKs](/zcash-tech/zk-snarks): Sprout işlemlerini özel ve doğrulanabilir kılan kanıtlar.
- [Korumalı Havuzlar](/using-zcash/shielded-pools): Sprout havuzunun bugün kullanılan havuzlarla karşılaştırması.
- [NU7](/zcash-tech/nu7): Sprout havuzundan harcama yapmayı sona erdiren yükseltme.
- [Fonları Kurtarma](/using-zcash/recovering-funds): Eski bakiyeler için seçenekler hakkında bilgi.

---

Seri: [Ağ Yükseltmeleri dizini](/start-here/network-upgrades) · Sonraki: [Overwinter](/zcash-tech/overwinter)
