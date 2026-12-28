<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Korumalı Zcash, Basitçe Açıklanıyor

## Kısaca

- Şeffaf bir blokzincirde herkes bir adresi aratabilir, bakiyesini görebilir ve paranın akışını takip edebilir. Korumalı Zcash **göndereni, alıcıyı ve tutarı** gizler; ağ yine de her ödemenin geçerli olduğunu doğrulayabilir.
- Adresiniz hangi tarafta olduğunuzu gösterir: `t` herkese açıktır; `u1` ve `zs` korumalıdır.
- Korumalı ZEC, **havuzlarda** tutulur. Bugün ana havuz **Ironwood**’tır. Orchard yalnızca harcama içindir ve fonları Ironwood’e taşınıyor.
- Bir havuz seçmeniz gerekmez. Birleşik adresinizi (`u1...`) paylaşın; gerisini cüzdanınız halleder.
- Bir borsadan gelen ZEC genellikle şeffaf olarak ulaşır. **Harcamadan önce korumalı hâle getirin.**
- Ücretler düşüktür, işlem başına belirlenir ve tamamen korumalı bir ödemede bile herkes tarafından görülebilir.

---

## Kimler için

- Fonlarının gizli olup olmadığını öğrenmek isteyen yeni ZEC sahipleri
- Bir borsadan ZEC çekmiş ve gizliliklerine ne olduğunu bilmeyen herkes
- İnsanları daha ayrıntılı sayfalara yönlendirmeden önce bağlantı verebilecekleri tek bir sayfaya ihtiyaç duyan yazarlar ve moderatörler

<br/>

## “Korumalı” ne demektir?

Şeffaf bir blokzincirde her işlem herkese açık bir kayıt bırakır. Herkes bir adresi aratabilir, ne kadar tuttuğunu görebilir ve fonlarının nereden geldiğini, sonra nereye gittiğini izleyebilir. Ödeme tamamlandıktan çok sonra da bu kayıt herkese açık kalır.

Zcash size bir seçenek sunar. **Şeffaf** ZEC, Bitcoin gibi çalışır ve blok gezgini olan herkes onu takip edebilir. **Korumalı** ZEC ise göndereni, alıcıyı ve tutarı kamuya açık görünümden gizler.

Ağın yine de iki şeyi bilmesi gerekir: Gönderenin fonlara gerçekten sahip olduğunu ve bu fonların iki kez harcanmadığını. Zcash bunu [sıfır bilgi kanıtları](/zcash-tech/zk-snarks) ile doğrular. Her korumalı ödeme, kurallara uyduğunu gösteren bir kanıt taşır; ağ da ödemenin içeriğini görmeden bu kanıtı doğrular. Bu gizlilik bir karıştırıcıdan veya üçüncü taraf hizmetinden kaynaklanmaz. Protokolün içine yerleştirilmiştir.

<br/>

## Adresiniz hangi tarafta olduğunuzu gösterir

| Adres şu şekilde başlar | Ne olduğu | Gizli mi? |
|---|---|---|
| `u1` | Birleşik adres. Korumalı olanlar da dahil olmak üzere birden çok alıcı türünü barındırabilen tek adres | Evet, korumalı bakiyeden ödeme yapıldığında |
| `zs` | Sapling korumalı adres | Evet |
| `t` | Şeffaf adres | Hayır. Bitcoin gibi çalışır |
| `tex1` | Bazı borsaların para yatırma işlemleri için kullandığı şeffaf borsa (TEX) adresi | Hayır. Bu adrese yapılan ödemeler herkese açıktır |

Mümkün olduğunda birleşik adresinizi paylaşın. Bu adrese ödeme yapan bir cüzdan, desteklediği en uygun alıcı türünü seçer; böylece havuzları düşünmeniz gerekmez.

Daha fazla bilgi için [Birleşik Adresler](/using-zcash/unified-addresses), [TEX adresleri](/using-zcash/transparent-exchange-addresses) ve [Zcash payment’inizi kimler görebilir?](/start-here/who-can-see-your-zcash-payment) sayfalarına bakın.

<br/>

## Korumalı ZEC nerede tutulur: havuzlar

Zcash fonları ayrı **değer havuzlarında** tutar. Her havuzun kendi kriptografisi vardır ve ağ her birinde ne kadar değer bulunduğunu izler.

| Havuz | Durum | Sizin için anlamı |
|---|---|---|
| **Ironwood** | 28 Temmuz 2026’dan beri kullanımdaki mevcut ana korumalı havuz (NU6.3) | Yeni korumalı ZEC buraya gider. Güncel cüzdanlar bunu otomatik olarak kullanır |
| **Orchard** | Ironwood tarihinden beri yalnızca harcama için | Fonlar çıkabilir ancak yeni fon giremez. Cüzdanınızın taşıma akışını kullanarak bunları Ironwood’e taşıyın |
| **Sapling** | Hâlâ etkin | `zs` adresleri hâlâ çalışıyor ve birçok cüzdan bunları hâlâ destekliyor |
| **Sprout** | Kullanımdan kaldırıldı | 2016’daki ilk havuz. NU7 tarihinden beri Sprout fonları Mainnet’te taşınamıyor |
| **Şeffaf** | Etkin | Bitcoin gibi herkese açık |

Neden yeni bir havuz var? Mayıs 2026’da bir araştırmacı, Orchard’ın kanıt sisteminde bir kusur buldu. Bu kusurun kullanıldığına dair kanıt yok; yine de ağ, düzeltilmiş bir devreyle Ironwood’ı oluşturdu. Ironwood’e taşınan her coin, turnike adı verilen herkese açık bir kontrol noktasından geçer. Böylece herkes hiçbir ZEC’ın sahte olarak oluşturulmadığını doğrulayabilir.

Tüm ayrıntılar için [Zcash Değer Havuzları](/using-zcash/shielded-pools) ve [Ironwood](/zcash-tech/ironwood) sayfalarına bakın.

<br/>

## ZEC fonlarınızı nasıl korumalı hâle getirirsiniz?

**Borsanız korumalı çekimleri destekliyorsa:** Doğrudan cüzdanınızdaki `u1` adresine çekin. ZEC korumalı olarak ulaşır.

**Borsanız yalnızca şeffaf adreslere gönderim yapıyorsa:** Cüzdanınızın şeffaf adresine çekin, ardından fonları korumalı hâle getirin. [ZODL](https://zodl.com) ve [Zingo!](https://www.zingolabs.org/) gibi cüzdanlar, gelen şeffaf fonları korumalı hâle getirebilir; bazıları bunu otomatik yapar. Herhangi bir harcama yapmadan önce bu işlemi gerçekleştirin.

**Hâlâ Orchard fonlarınız varsa:** Bunları Ironwood’e taşımak için cüzdanınızın yerleşik taşıma özelliğini kullanın.

Hangi borsaların hangi adres türlerini desteklediğini öğrenmek için [Gözetimli Borsalar](/using-zcash/custodial-exchanges) sayfasına bakın. Adım adım videolar için [ZEC’ı gizli kullanma](/guides/using-zec-privately) sayfasına bakın. Eski bir cüzdanı geri yüklüyorsanız [Fonları Kurtarma](/using-zcash/recovering-funds) sayfasına bakın.

<br/>

## Ücretler, basitçe

Zcash ücretleri gönderdiğiniz miktara bağlı değildir. Bir işlemin, **mantıksal işlem** adı verilen kaç parçadan oluştuğuna bağlıdır. Bu kural [ZIP 317](https://zips.z.cash/zip-0317)’dan gelir.

3.590.000. bloktan (19 Kasım 2026) bu yana ücret, [ZIP 2009](https://zips.z.cash/zip-2009) kapsamında işlem başına **1.000 zatoshi**’dir. Basit bir ödemenin maliyeti 2.000 zatoshi veya 0,00002 ZEC’tir. Daha çok parçadan oluşan bir işlem daha pahalıdır. Örneğin birçok küçük ödeme alan bir cüzdan, bunların her biri için ücret öder.

Ücreti cüzdanınıza belirlettirin ve cüzdanınızı güncel tutun. Elle belirlediğiniz bir ücret, hangi cüzdan yazılımını kullandığınıza dair ipucu verebilir. Ayrıntılar için [Zcash Ücretler](/using-zcash/transactions#zcash-fees) sayfasına bakın.

<br/>

## Gizliliği açığa çıkaran yaygın hatalar

- **Doğrudan şeffaf bakiyeden harcama yapmak.** Borsadan çekilen fonlar çoğu zaman `t` adresine gelir. Oradan harcadığınız her şey herkese açık olur. Önce fonları korumalı hâle getirin.
- **Birleşik adresinize yapılan her ödemenin gizli olacağını sanmak.** Gönderen yalnızca şeffaf ZEC gönderebiliyorsa ödeme şeffaf alıcınıza ulaşır ve herkese açık olur. Sonrasında fonları korumalı hâle getirin.
- **Aynı tutarı korumalı hâle getirip sonra korumadan çıkarmak.** ZEC korumalı bir havuza girerken veya havuzdan çıkarken tutar görünür. 3.17 ZEC girip bir saat sonra 3.17 ZEC çıkarsa, bir gözlemci bu ikisini ilişkilendirebilir.
- **Orchard fonlarını tek ve kolayca fark edilen bir seferde taşımak.** Orchard’ten yapılan her çıkışın tutarı görünür. Cüzdanınızın taşıma işlemini bölmesine ve zamana yaymasına izin verin.
- **Herkese aynı adresi vermek.** Size ödeme yapan iki kişi bilgileri karşılaştırabilir. Her gönderene cüzdanınızdan yeni bir birleşik adres verin.
- **Görüntüleme anahtarını gelişigüzel paylaşmak.** Görüntüleme anahtarı geri alınamaz. Bu anahtara sahip olan herkes, adres var olduğu sürece o adresi okuyabilir.
- **Ekran görüntüsü paylaşmak.** Ekran görüntüsündeki bakiyeler, tam adresler, memolar ve QR kodları, korumalı işlemin sağladığı korumayı boşa çıkarır.
- **Herkese açık olanların kalıcı olduğunu unutmak.** Bir ödemeyi gönderdikten sonra gizli hâle getiremezsiniz.

<br/>

## Uygulamaya geçirin

1. Ironwood’ü destekleyen ve varsayılan olarak fonları korumalı hâle getiren bir cüzdanı [cüzdan listesinden](/using-zcash/wallets) seçin.
2. ZEC’ı birleşik (`u1`) bir adreste alın.
3. ZEC şeffaf bir adrese gelirse harcamadan önce korumalı hâle getirin.
4. Başkalarına, varsa, korumalı veya birleşik adreslerine ödeme yapın.
5. Orchard bakiyenizi, cüzdanınızın taşıma akışını kullanarak Ironwood’e taşıyın.

<br/>

## İlgili sayfalar

- [Zcash payment’inizi kimler görebilir?](/start-here/who-can-see-your-zcash-payment)
- [Zcash Değer Havuzları](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [Birleşik Adresler](/using-zcash/unified-addresses)
- [İşlemler ve ücretler](/using-zcash/transactions)
- [ZEC’ı gizli kullanma](/guides/using-zec-privately)
- [Değiştirilebilirlik, Basitçe Açıklanıyor](/start-here/fungibility-explained-simply)
- [Cüzdanlar](/using-zcash/wallets)
