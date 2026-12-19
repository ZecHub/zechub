# Turnike

## Kısaca

- Turnike, her korumalı havuza giren ve çıkan değer miktarını izleyen, herkese açık bir muhasebe kuralıdır
- İçindeki işlemler gizli olsa da herkesin bir havuzun yatırılan miktardan fazlasını ödemediğini doğrulamasını sağlar
- Bu, ZEC arzını gizli bir hataya karşı korur; çünkü sahte paralar sayımı bozmadan bir havuzdan çıkamaz
- Bir havuz içindeki ödemeler gizli kalır. ZEC değerini havuzlar arasında taşıyan bir işlem, taşınan miktarı gösterir
- Orchard’dan Ironwood’a geçiş turnikeden geçer; bu nedenle herkese açık havuz bakiyeleri ne kadar değerin taşındığını gösterir

## Sorun

Korumalı Zcash, miktarları, gönderenleri ve alıcıları gizler. Gizliliğin amacı budur. Ancak bu, zor bir soruyu gündeme getirir: Korumalı havuzun içini kimse göremiyorsa, ZEC toplam miktarının doğru olduğunu nasıl bilebiliriz? Göremediğiniz parayı nasıl denetleyebilirsiniz?

Bir hata, birinin korumalı havuz içinde para üretmesine olanak tanırsa, bu sahtecilik dürüst kullanıcıları koruyan aynı gizlilikle gizlenir. Bir güvence olmadan bu belirsizlik, arzın tamamına duyulan güveni sarsar. Turnike, bu sorunu çözen güvencedir.

## Turnike nedir?

Her korumalı havuzu, sayılan tek bir kapısı olan bir oda gibi düşünün. Değer her dışarıdan havuza girdiğinde veya başka bir yere gitmek üzere havuzdan çıktığında bu kapıdan geçer ve miktarı herkese açık biçimde kaydedilir. Odanın içindeki işlemler gizli kalırken kapıdaki toplam herkes tarafından görülebilir.

Kural basittir: Bir havuz, içine giren miktardan fazlasının çıkmasına asla izin veremez. Düğümler, havuz bakiyesini sıfırın altına düşürecek tüm blokları reddeder. Bir havuzun içinde olduğuna inanılan miktar her zaman bilinir; çünkü bu, havuza giren toplam miktardan çıkan toplam miktarın çıkarılmasıyla bulunur. Bu herkese açık sayım, turnikedir.

## Nasıl çalışır?

Zcash, geçmişi boyunca Sprout, Sapling ve Orchard gibi çeşitli korumalı havuzlara sahip olmuştur. Değer, şeffaf Zincir ile bu havuzlar arasında, bazen de havuzların kendi aralarında hareket eder. Turnike bu hareketleri izler:

1. ZEC korumalı bir havuza girdiğinde, miktar o havuzun herkese açık bakiyesine eklenir
2. ZEC bir havuzdan çıktığında, miktar bakiyeden düşülür
3. Ağ, bir havuzun bakiyesini negatife düşürecek her bloğu, yani havuzdan bugüne kadar girenden daha fazla değer çıkmasına yol açacak bloğu reddeder
4. Her işlem, bir havuza giren veya havuzdan çıkan net akışı, yani değer bakiyesini gösterir. Tek bir havuz içindeki bir ödeme için bu, yalnızca ücrettir

Ağ, Sprout, Sapling, Orchard, yeni Ironwood havuzu ve şeffaf bakiye ile kilitli kutu bakiyeleri dâhil olmak üzere her değer havuzunun bakiyesini bu şekilde izler. Bu sayede, bir havuzun içeriği tam olarak gizli olsa bile havuzdan çıkabilecek en yüksek miktar, içine giren miktarla sınırlıdır. Gizli enflasyon dolaşıma kaçamaz.

## Değer bakiyesi nasıl doğrulanır?

Kapıdaki sayım yalnızca her işlem, miktarın kendisi gizli kalmasına rağmen, doğru miktarda değer taşıdığını kanıtlamak zorunda olduğu için güvenilirdir. Her korumalı işlem, bir havuza giren veya havuzdan çıkan net değeri, yani değer bakiyesini (value balance) gösteren tek bir dürüst sayı yayımlar. Pozitif değer bakiyesi, fonların havuzdan şeffaf tarafa çıktığı; negatif değer bakiyesi ise havuza girdiği anlamına gelir. Özel ayrıntılar mühürlü kalır, ancak bu tek net rakam herkese açıktır ve turnikenin topladığı değer de budur.

İşin incelikli yanı, bir işlemin arkasındaki özel miktarları açığa çıkarmadan herkese açık bu sayının doğru olduğunu nasıl kanıtladığıdır. Mekanizma havuzdan havuza değişir ve turnikenin asıl işleyişi de budur.

Orijinal Sprout havuzunda her işlem bir JoinSplit kullanır. Bir JoinSplit iki gizli note harcar ve iki yeni note oluşturur; ayrıca iki herkese açık alan içerir: vpub_old, şeffaf taraftan korumalı havuza giren değer; ve vpub_new, havuzdan şeffaf tarafa geri çıkan değer. Her JoinSplit kendi içinde dengelenmelidir ve sıfır bilgi kanıtı (zero-knowledge proof), gizli girdiler ile gizli çıktıların doğru toplamı verdiğini garanti eder. Sprout havuzunun bakiyesi, Zincir genelindeki tüm vpub_old değerlerinin toplamından tüm vpub_new değerlerinin toplamının çıkarılmasıyla elde edilen toplamdır. Bu nedenle Sprout ileride kullanışlı bir örnektir: Değerin havuza girebilmesinin tek yolu vpub_old olduğundan, bunu devre dışı bırakan tek bir kural havuzu kalıcı olarak kapatabilir.

Sapling, Orchard ve Ironwood’te bakiye, bağlayıcı imza (binding signature) kullanılarak daha akıllı bir şekilde kanıtlanır. Her aktarımın kendi başına dengelenmesi yerine, işlemin tamamı her gizli miktara bir değer kriptografik taahhüdüyle (value commitment) bağlanır. Değer kriptografik taahhüdü, homomorfik bir Pedersen taahhüdüyle oluşturulmuş, içindeki sayı mühürlü bir zarftır. Bu taahhüdün özel bir özelliği vardır: Zarflar açılmadan toplanıp çıkarılabilir. Ağ, tüm girdi taahhütlerini toplar, tüm çıktı taahhütlerini çıkarır ve sonucu işlemin beyan ettiği tek net rakamla, yani valueBalance alanıyla karşılaştırır. Yalnızca gizli miktarları beyan edilen valueBalance ile gerçekten eşleşen bir işlem, birleştirilmiş taahhütler üzerinde geçerli bir bağlayıcı imza üretebilir. Biri beyan ettiğinden fazla değer taşımaya çalışırsa taahhütlerin toplamı tutmaz, bağlayıcı imza doğrulanmaz ve işlem reddedilir. Ironwood aynı Orchard protokolünü kullanır, dolayısıyla aynı şekilde çalışır.

Bu mekanizma, havuzlar arası bir aktarımın güvenli biçimde doğrulanmasını da sağlar. Fonlar bir korumalı havuzdan diğerine, örneğin Orchard’dan Ironwood’a taşındığında, işlem muhasebeden miktarları gizleyemez. Her havuzun, kendi kanıtlarıyla karşılanması gereken ayrı bir değer bakiyesi vardır: Orchard tarafı, bağlayıcı imzasıyla eşleşen bir çıkış akışı göstermeli; Ironwood tarafı ise kendi imzasıyla buna karşılık gelen bir giriş akışı göstermelidir. Bir havuzdan çıkan değer ile diğerine giren değer ayrı ayrı kanıtlanır. Bu nedenle havuzlar arası bir aktarım, tek bir işlemde gerçekleşen iki turnike geçişidir: Biri çıkış, diğeri giriş yönündedir. Altta yatan miktarlar gizli kalsa da her ikisi de herkese açık biçimde kaydedilir.

Dolayısıyla turnike, güvene dayanmaz. Her işlem kendi net etkisini matematiksel olarak kanıtlar, ağ havuz başına kanıtlanmış net etkileri toplar ve bir konsensüs kuralı (ZIP 209), bir havuzun bakiyesini negatife düşürecek her bloğu reddeder. Kanıt işlem düzeyinde, uygulama ise Zincir düzeyindedir.

## Neden önemli?

Turnike, Zcash için aynı anda üç şey sağlar.

İlk olarak riski bölmelere ayırır. Bir havuzdaki kriptografik hata o havuzla sınırlı kalır; çünkü turnike, sahte değerin daha geniş arza geçmesini engeller.

İkinci olarak topluluğun arzı geçmişe dönük olarak doğrulamasını sağlar. Bir hata sonradan keşfedilirse turnike kaydı, bir havuzdan girenden daha fazla değerin çıkıp çıkmadığını gösterir. Temiz bir kayıt, sahteciliğin kullanılmadığına dair güçlü bir kanıttır.

Üçüncü olarak tüm bunları yaparken havuz içindeki ödemeleri gizli tutar. Her işlem, bir havuza giren veya havuzdan çıkan net akışı yayımlar; tek bir havuz içindeki ödemelerde bu yalnızca ücrettir. Orchard’tan Ironwood’a yapılan gibi havuzlar arasındaki bir aktarım, geçiş yapan miktarı gösterir. Denetlenebilirlik ile gizlilik bir arada bulunur. Bu alışılmadık bir durumdur ve Zcash’in sessiz güçlü yanlarından biridir.

## Turnike uygulamada

Turnike yeni bir şey değildir ve Zcash tarihinde önemli anlarda kullanılmıştır.

Zcash, orijinal Sprout havuzundan daha yeni Sapling havuzuna taşınırken turnike bu geçişi korudu. Sprout havuzu daha sonra yeni girişleri kabul etmeyecek şekilde kısıtlandı. Turnike muhasebenin doğruluğunu korurken bu kısıtlama kullanıcıları geçiş yapmaya teşvik etti. 6 Kasım 2026’da etkinleşen NU7 daha da ileri gitti: Sprout içinde kalan ZEC artık harcanamıyor. Bkz. [Sprout](/zcash-tech/sprout).

Aynı tasarım artık Orchard’dan Ironwood’a geçişi koruyor. 2026’da Orchard kanıtlama sisteminde bir doğruluk hatası bulundu ve düzeltildi. Bu hatanın hiç kullanıldığına dair kanıt yok, ancak korumalı etkinlik gizli olduğundan kesinlik mümkün değildi. Buna karşılık, eski Orchard havuzuna yeni yatırımlar kapatılıyor ve herkesin fonlarını turnikeden geçirerek düzeltilmiş protokolü kullanan yeni bir havuz olan Ironwood’ya taşımasına izin veriliyor. Orchard içinde kalan fonlar hâlâ harcanabilir ve bunları taşımak için son tarih yoktur. Turnikeden geçen her şey kaydedilir; bu nedenle geride kalan varsayımsal sahte paralar sayımı bozmadan dürüst fonları izleyemez.

## Havuzun tek yönlü kullanımdan kaldırılması

Turnike, arz güvencesini hiçbir zaman bozmadan eski bir havuzun güvenli bir şekilde, yalnızca tek yönde kullanımdan kaldırılmasını mümkün kılar. Püf noktası, çıkışı açık bırakırken girişi kapatmaktır.

Sprout bunun en açık örneğidir. Onu kullanımdan kaldırmak için ZIP 211, tek bir konsensüs kuralı ekledi: Etkinleşme yüksekliğinden itibaren her JoinSplit işleminin vpub_old alanı sıfır olmalıdır. Değerin Sprout’ya girebilmesinin tek yolu vpub_old olduğundan, bu alanı sıfıra zorlamak artık yeni değerin giremeyeceği anlamına gelir. Buna karşılık, değer şeffaf tarafa veya Sapling’a doğru akmaya devam edebilir. Böylece havuz tek yönlü hâle geldi. Yalnızca boşalabilir, dolamaz. Turnike tüm süreç boyunca sayımı sürdürür; bu yüzden fonlar çıktıkça bakiye azalabilir, ancak artamaz ve asla negatife düşemez.

Orchard’dan Ironwood’a geçiş de aynı fikri kullanır. NU6.3 yükseltmesinde (3.428.143 numaralı blok, 28 Temmuz 2026), Orchard havuzunun yeni girişleri kapatıldı ve cüzdanlar Orchard fonlarını turnikeden geçirerek yeni Ironwood havuzuna gönderebilir hâle geldi. Orchard, yalnızca boşalabilen tek yönlü bir havuza dönüşür. Her çıkış, kanıtlanması gereken bir turnike geçişi olduğundan, Orchard içinde geride kalan varsayımsal sahte değerler dürüst fonları sessizce izleyemez. Bu değerler yalnızca boşalan ve kapısında gözetlenen bir havuzda sıkışıp kalır. Zamanla bu süreç eski havuzu boşalmaya yaklaştırır ve herkesin çıkan değerin, dürüstçe giren değerden hiçbir zaman fazla olmadığını doğrulamasını sağlar.

Turnikenin basit muhasebenin ötesinde önemli olmasının temel nedeni budur. Zcash’ın, Sprout örneğinde olduğu gibi karmaşıklığı azaltmak veya Orchard örneğinde olduğu gibi keşfedilen bir hatayı gidermek için korumalı bir havuzu kullanımdan kaldırmasını sağlarken arz konusunda kesintisiz, herkese açık ve kanıtlanabilir bir güvenceyi koruyan mekanizma budur.

## Yaygın yanlış anlamalar

- Turnike, kimin kime ne gönderdiğini açıklamaz. Ancak ZEC değerini havuzlar arasında taşıyan her işlemin miktarını gösterir
- Sahte para üreten kişiyi adıyla tespit etmez. Bir havuzdan çıkabilecek miktarı sınırlar; arzı koruması da bu sayededir
- Ironwood için yeni bir icat değildir. Ironwood’dan önce de Sprout havuzunun kapatılmasını korumuştur
- Herkese açık havuz toplamı, havuz içindeki ödemelerin gizliliğini zayıflatmaz. ZEC’ı havuzlar arasında taşımak, taşınan miktarı gösterir. Bu nedenle bir taslak olan ZIP 318, cüzdanların zaman içinde standart miktarlarda geçiş yapmasını önerir

## Kaynaklar

1. [ZIP 209: Zincir Değer Havuzu Bakiyelerinin İzin Verilen Aralık Dışına Çıkmasının Önlenmesi](https://zips.z.cash/zip-0209) - turnikenin temelindeki konsensüs kuralı
2. [ZIP 211: Sprout Zincir Değer Havuzuna Yeni Değer Eklenmesinin Devre Dışı Bırakılması](https://zips.z.cash/zip-0211) - Sprout havuzunun yeni yatırımlara nasıl kapatıldığı
3. [ZIP 258: NU6.3](https://zips.z.cash/zip-0258) - Ironwood havuzunu kullanıma sunan ve değeri turnikeden geçiren yükseltme
3. [ZIP 318: Orchard’dan Ironwood’a Geçiş](https://zips.z.cash/zip-0318) - standart miktarlarda geçiş yapmaya yönelik cüzdan taslağı kılavuzu
4. [Sahteciliğe Karşı Turnike Uygulaması](https://electriccoin.co/blog/turnstile-enforcement-against-counterfeiting/) - Electric Coin Company tarafından sunulan ilk açıklama
5. [Zcash Protokol Belirtimi](https://zips.z.cash/protocol/protocol.pdf) - ayrıntılar için bakiye ve bağlayıcı imza bölümlerine bakın
6. [Değer Havuzları, Zebra Kitabı](https://zebra.zfnd.org/dev/rfcs/0012-value-pools.html) - bir düğümün her havuzun değer bakiyesini nasıl izlediği

## İlgili sayfalar

- [Korumalı Havuzlar](/using-zcash/shielded-pools) - Zcash korumalı işlemlerinin ayrıntıları nasıl gizli tuttuğu
- [Halo](/zcash-tech/halo) - Orchard havuzunun temelindeki kanıtlama sistemi
- [Ironwood](/zcash-tech/ironwood) - Orchard’ın yerini alan havuz
- [Blok gezgini Zcash](/zcash-tech/what-a-block-explorer-can-see) üzerinde neleri görebilir? - herkese açık sayımın dışarıdan nasıl göründüğü
- [Ağ Yükseltmeleri](/start-here/network-upgrades) - Zcash yeni korumalı havuzlar gibi değişiklikleri nasıl etkinleştirir
