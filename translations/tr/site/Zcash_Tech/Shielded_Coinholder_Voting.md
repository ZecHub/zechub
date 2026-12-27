<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Korumalı Coin Sahiplerinin Oylaması

> Ağustos 2026’da Zcash, oyların şifreli kaldığı ve yalnızca nihai toplamların açıklandığı bir coin sahibi anketi düzenledi. Ankette, Valar Group tarafından geliştirilen korumalı (shielded) bir oylama protokolü kullanıldı.

Bu sayfadan öğrenecekleriniz: Oyların, sahip olduğunuz ZEC miktarına göre nasıl ağırlıklandırılabileceğini, gizli tutulurken doğru biçimde sayılabileceğini ve hiç kimsenin nasıl oy kullandığınızı ya da ne kadar varlığınız olduğunu öğrenemeyeceğini.

Korumalı coin sahibi oylaması, Zcash sahiplerinin korumalı ZEC varlıklarını kullanarak ekosistemle ilgili sorularda oy kullanmasını sağlar. Hiç kimse herhangi bir kişinin nasıl oy kullandığını veya ne kadar ZEC sahibi olduğunu öğrenemez; buna karşın herkes toplamların doğruluğunu denetleyebilir. Oylama, Valar Group tarafından geliştirilen ve Zcash ana ağından ayrı, özel bir oylama Zinciri üzerinde yürütülür; bu nedenle gerçek fonlarınız hiçbir zaman hareket etmez. Zcash kararlarını genel olarak nasıl aldığını öğrenmek için [Zcash Finansman ve Yönetişim genel bakışına](/zcash-community/zcash-governance) göz atın. Bu sayfa yalnızca kriptografik oylama protokolünü ele alır.

Zcash’te yeni misiniz? Önce [ZEC nedir ve Zcash](/start-here/what-is-zec-and-zcash), [Korumalı Havuzlar](/using-zcash/shielded-pools) ve [zk-SNARKs](/zcash-tech/zk-snarks) sayfalarını okuyun, ardından buraya dönün.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## Özet

<FaqGlance items='[{"label":"What it is","text":"A private, stake-weighted poll of shielded ZEC holders"},{"label":"Weight","text":"One Ironwood ZEC at the snapshot block equals one vote"},{"label":"Built by","text":"Valar Group, on a separate voting chain"},{"label":"NU7 poll","text":"NU7 scope poll, results published in September 2026"}]' />

## NU7 anketinin sonuçları

NU7 anketi 14 Eylül 2026’da sona erdi. [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings) verilerine göre, yaklaşık 2,4 milyon ZEC oy kullandı; bu, anlık görüntüde uygun olan 3,6 milyon ZEC tutarının yaklaşık üçte ikisine karşılık geliyor. Bu sayı, 1.000.000 ZEC yeter sayısının oldukça üzerinde.

| Soru | Sonuç |
|---|---|
| Blok süresi | %99,9’u sürenin 75 saniyeden 25 saniyeye düşürülmesini destekledi |
| Yarılanmalar | %98,9’u daha yumuşak bir ihracat eğrisi yerine Bitcoin tarzı yarılanmaların korunması yönünde oy kullandı |
| Ücretlerin yeniden ihracı (Ağ Sürdürülebilirlik Mekanizması) | %96,6’sı toplanan ücretlerin yeniden ihracının Şubat 2031’e kadar ertelenmesi yönünde oy kullandı |
| NU7 zamanlaması | Yaklaşık %99,3’ü NU7’in mümkün olan en kısa sürede yayımlanması, 30 Eylül tarihine kadar hazır olmayan tüm özelliklerin çıkarılması yönünde oy kullandı |
| Sprout | Seçmenler Sprout işlemlerinin devre dışı bırakılmasını destekledi (yüzde bildirilmedi) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) aynı sonuçları aktarıyor ve danışma panellerinin ücretlerin yeniden ihracına daha erken başlanmasını tercih ettiğini belirtiyor. NU7, 25 saniyelik hedef blok süreleri ve yaklaşık Şubat 2031’den itibaren bir rezervi besleyen işlem ücreti paylaşımıyla 6 Kasım 2026’da etkinleştirildi ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Yükseltmenin kendisi için [NU7](/start-here/network-upgrades) sayfasına bakın.

## Gizli oylama neden zordur?

İyi bir coin sahibi oylamasında aynı anda dört özellik istenir ve bu özellikleri sağlamanın bariz yolları birbiriyle çelişir.

1. Oylama, varlık miktarına göre ağırlıklandırılmalıdır; böylece daha fazla ZEC sahibi olmak daha fazla ağırlık taşır.
2. Seçim gizli kalmalıdır; hiç kimse nasıl oy kullandığınızı öğrenmemelidir.
3. Bakiye gizli kalmalıdır; hiç kimse ne kadar ZEC sahibi olduğunuzu öğrenmemelidir.
4. Herkesin denetleyebileceği, doğru ve denetlenebilir bir sayım yapılmalıdır.

Oyları varlık miktarına göre ağırlıklandırmak için herkesin bakiyesini bilmek gerekiyormuş gibi görünür. Oyları saymak için de oy pusulalarını açmak gerekiyormuş gibi görünür. Bu işlemlerin ikisini de en basit yöntemle yapmak, tam da [korumalı havuzun](/using-zcash/shielded-pools) korumak için tasarlandığı özel bilgileri açığa çıkarır. Daha önceki coin oylamalarında bu nedenle bakiye bilgileri sızdırılmıştı. Korumalı oylama, korumalı ödemeleri mümkün kılan araçlarla bu çelişkiyi çözer: [sıfır bilgi kanıtları](/zcash-tech/zk-snarks), nullifier’lar ve şifreleme.

## Sezgi: kendi kendine sayım yapan bir oy sandığı

> Turnike, bir kasa odasının içini görmeden içeri girenleri saymanızı sağlar. Korumalı oy sandığı bir adım daha ileri gider: Mühürlü oyları hiç açmadan toplar.

Üç sıra dışı özelliği olan bir oy sandığı hayal edin. Mühürlü bir zarfı açmadan devam eden toplama ekleyebilir. Anahtarı tek bir kişide olmayan bir yetkili grubu, daha sonra yalnızca nihai toplamları açıklar. Bir zarfa oy pusulanızı bırakmadan önce de hangi coinlerin size ait olduğunu göstermeden, belirli bir geçmiş anda ZEC sahibi olduğunuzu ve daha önce oy kullanmadığınızı sessizce kanıtlarsınız. Aşağıda anlatılanların tümü, bu sandığın gerçekte nasıl oluşturulduğunu açıklar.

## Uygunluk ve anlık görüntü

Bir oylama turu, tek bir Zcash ana ağ bloğu olan anlık görüntü yüksekliğini belirler. Oy ağırlığınız, o bloktaki [Ironwood](/zcash-tech/ironwood) havuzunda harcanabilir durumda olan korumalı bakiyenizdir. Kural basittir: Anlık görüntüdeki her Ironwood ZEC bir oya eşittir. NU7 kapsamındaki anket için anlık görüntü, 24 Ağustos 2026’da saat 19.00 UTC civarında alınan 3.459.350 numaralı ana ağ bloğuydu. Oylama 14 Eylül 2026’da saat 19.00 UTC’ye kadar açıktı. Yalnızca harcanabilir korumalı fonlar sayılır; bu nedenle şeffaf ZEC oylamaya katılmaz.

1. Fonlarınız hiçbir zaman hareket etmez veya kilitlenmez. Uygunluk anlık görüntü anında belirlenir; bu nedenle oyunuzu etkilemeden hemen sonrasında ZEC harcayabilir veya taşıyabilirsiniz.
2. Kayıt yaptırmanız gerekmez. Yalnızca anlık görüntü yüksekliği gereklidir; bu da süreci basit tutar ve kimin oy kullanmayı planladığının açığa çıkmasını önler.

## Bakiyenizi açığa çıkarmadan kanıtlamak

Oy kullandığınızda cüzdanınız, anlık görüntü anında harcanmamış korumalı ZEC varlıkları kontrol ettiğinizi kanıtlayan bir sıfır bilgi kanıtı oluşturur. Bu kanıt, geçerli bir bakiyeniz olduğunu ve miktarını özel sayım sistemine gösterir; ancak hiçbir note’u açığa çıkarmaz ve Zcash ana ağında herhangi bir işlem oluşturmaz.

Bu kanıt, oylama Zinciri üzerinde, anlık görüntüdeki bakiyenize eşit bir oylama kredisi oluşturur. Bu kredinin sahibi, cüzdanınızın yalnızca bu tur için oluşturduğu yeni bir oylama anahtarıdır. Anahtar yeni olduğu ve Zcash adreslerinizle bağlantılı olmadığı için oylama Zinciri üzerindeki hiçbir şey gerçek note’larınıza kadar izlenemez. Zincir üstündeki kimliğiniz ile oy pusulanız, tasarım gereği ilişkilendirilemez.

## Çifte oylamayı gizlilik içinde önleme

Aynı coinlerle birden fazla kez oy kullanılmasını önlemek için sistem, bakiyenizin dayandığı note’ların anlık görüntü anında harcanmamış olduğunu doğrulamalıdır. Ana ağda bu, bir note’un benzersiz harcanma işareti olan nullifier’ını açığa çıkararak yapılır; tam düğümler bu işaretin yeniden kullanılıp kullanılmadığını denetler. Ancak nullifier’ınızı burada açığa çıkarmak, oy pusulanızı doğrudan note’larınıza bağlar.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Bu nedenle protokol, aksi yöndeki durumu gizlilik içinde kanıtlar. Anlık görüntü itibarıyla kullanılmış tüm nullifier’ların listesini oluşturur ve cüzdanınız, note’unuzun nullifier’ının bu listede bulunmadığını sıfır bilgiyle kanıtlar. Böylece hangi note olduğunu açığa çıkarmadan note’un harcanmamış olduğunu gösterir.

Bir sorun daha vardır. Listenin gereken bölümünü bir sunucudan almak, nullifier’ınızı sunucuya açığa çıkarır ve listenin tamamı çok büyüktür. [Özel Bilgi Getirimi](/zcash-tech/private-information-retrieval) (PIR) her iki sorunu da çözer: Cüzdanınız, hangi veriyi istediğini kriptografik olarak gizlerken yalnızca ihtiyaç duyduğu veriyi alır. Sonuç, yayımlanmış nullifier listesi özetiyle karşılaştırılarak denetlenir; böylece dürüst davranmayan bir sunucu sahte bir sonuç oluşturamaz.

## Şifreli oy pusulası kullanma

Her soru için cüzdanınız üç işlem yapar.

1. Homomorfik şifreleme kullanarak oy ağırlığınızı sayım komitesine şifreler. Homomorfik şifreleme, şifreli metinlerin şifreleri çözülmeden birbirine eklenebilmesini sağlayan bir şifreleme türüdür. Sandığın okuyamadığı oyları toplamasını sağlayan özellik budur.
2. Oy pusulanızı 16 ayrı paya böler; böylece tümüyle iş birliği yapan bir komitenin bile herhangi bir kişinin kaç oy kullandığını yeniden bir araya getirmesi zorlaşır.
3. Bu payları rastgele zamanlarda ve birden fazla sunucu üzerinden gönderir; böylece bir gözlemci, gönderilme zamanlarına bakarak payların aynı seçmene ait olduğunu anlayamaz.

Her pay, geçerli bir oy pusulasının meşru bir parçası olduğunu kanıtlayan kendi sıfır bilgi kanıtını taşır; böylece hiç kimse karşılığı olmayan oylar ekleyemez. Doğrulanmış paylar, seçtiğiniz yanıtın şifreli devam eden toplamına homomorfik olarak eklenir.

## Hiçbir oy pusulasını açmadan sayım

Sayımı, dağıtık bir seçim kurumu yürütür: En az 10 oylama Zinciri doğrulayıcısı bu görevi üstlenir ve hiçbiri tek başına hiçbir şeyin şifresini çözemez. Turun başında ortak bir anahtar oluşturma töreni düzenlerler. Bu tören, eşleşen şifre çözme anahtarı tüm doğrulayıcılar arasında paylaştırılan ve tek bir yerde hiçbir zaman bir araya getirilmeyen bir şifreleme anahtarı oluşturur.

> Anahtar tek bir yetkilinin elinde değildir. Sandık ancak doğrulayıcıların üçte ikisi anahtar parçalarını birlikte kullandığında açılır; o zaman bile yalnızca toplamlar ortaya çıkar.

Tur sona erdiğinde yukarıda açıklanan homomorfik toplama sayesinde şifreli toplamlar zaten hazırdır. Her doğrulayıcı, kısmi bir şifre çözme sonucu ve işlemi doğru yaptığını kanıtlayan bir kanıt yayımlar. Doğrulayıcıların en az üçte ikisi katkıda bulunduğunda bu parçalar birleştirilerek her soru için açık nihai sayım elde edilir; bunun dışında hiçbir şeyin şifresi çözülmez. Her tam düğüm, birleştirilmiş doğruluk kanıtını denetleyebilir. Böylece kamuoyu, doğrulayıcılara güvenmek zorunda kalmadan sayımın doğruluğunu doğrulayabilir.

## Kimler yürütüyor ve neleri yapamıyorlar?

Tasarım, hiçbir grubun aşırı güç sahibi olmaması için iki rolü birbirinden ayırır.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Koordinatör çoklu imza grubu 2/5 yapısındadır ve Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs) ve Valar Group temsilcilerinden oluşur. Hangi soruların Zincir’e ekleneceğine karar verir ve her turun şifreleme anahtarını onaylar; ancak bireysel oyları göremez, değiştiremez veya engelleyemez. Yazılım açık ve izin gerektirmeyen olduğundan, sorulardan memnun olmayan herkes kendi oylama Zinciri’ni çalıştırabilir.

Doğrulayıcılar, bölünmüş şifre çözme anahtarını elinde tutan ve eşik şifre çözme işlemini gerçekleştiren en az 10 düğümdür. Her şifre çözme işlemi, doğruluğu kanıtlayan herkese açık bir kanıtla yayımlandığından bireysel oy pusulalarının şifresini çözemez veya sahte bir sayım üretemezler.

## Yeter sayının amacı

Düzenleyiciler bir katılım eşiği belirler: Ankette en az bir soruda, çekimser oylar da dâhil olmak üzere, en az 1.000.000 ZEC yer alırsa sonuçlar coin sahiplerini temsil ediyor kabul edilir. Yeter sayı hiçbir soruyu karara bağlamaz ve soru başına uygulanmaz. Tüm anket için tek bir denetim ölçütüdür; böylece bir sonucun ciddiye alınması için önemli miktarda ZEC katılım göstermesi gerekir. Katılım bu düzeyin altında kalırsa sonuç anlamlı bir gösterge olarak değerlendirilmez.

## Bu protokol neleri korumaz?

Tasarımın sınırlarını açıkça anlamak da önemlidir.

1. Bu, bağlayıcı bir karar değil, bir göstergedir. Coin sahibi anketi, varlık miktarına göre ağırlıklandırılmış görüşleri ölçer ve Zcash’ın olağan [yönetişim sürecine](/zcash-community/zcash-governance) girdi sağlar; onun yerini almaz.
2. Oylama coin miktarına göre ağırlıklandırılır; dolayısıyla etki, varlık miktarını takip eder. Katılım eşiğinin düşmesi katılımı artırabilir, ancak ZEC yoğunlaşmasını değiştirmez.
3. Gündemi, hangi soruların yer alacağını seçen koordinatör çoklu imza grubu belirler. Grup oylara müdahale edemez ve herkes rakip bir Zincir çalıştırabilir; yine de gündemi belirlemek bir etki alanıdır.
4. Sayım için doğrulayıcıların çevrimiçi olması gerekir. Sayımın üretilmesi için doğrulayıcıların en az üçte ikisinin iş birliği yapması gerekir; bu nedenle büyük çaplı bir kesinti veya koordineli ret sonucu geciktirebilir.
5. Tam iş birliği durumunda bakiye gizliliği birden fazla savunma katmanına dayanır; matematiksel olarak kanıtlanmış bir güvence değildir. Komitenin tamamı anahtarı gizlice yeniden oluşturursa bakiyenizi koruyan şey, paylara bölme ve zamanlanmış gönderim olur. Tasarımcılar, bunların iş birliği durumunda daha zayıf kaldığını kabul eder. Gelişmiş trafik analizi de devam eden bir risktir.
6. Önceki tasarıma kıyasla daha fazla hareketli parça vardır. PIR sunucuları, gönderim sunucuları, yeni bir oylama anahtarı ve çok aşamalı kanıtlar; her biri hata veya yanlış yapılandırma olasılığı taşır. Sistem açık kaynaklıdır ve bazı bileşenleri bağımsız olarak denetlenmiştir. Bu önlemler riski ortadan kaldırmaz, ancak azaltır.

Protokolün güçlü biçimde ve doğrulanabilir olarak koruduğu en önemli iki şey şunlardır: Oy pusulanız kimliğinizle ilişkilendirilemez ve yalnızca nihai toplamlar açıklanır.

## Terimler sözlüğü

| Terim | Basitçe anlamı |
|---|---|
| Oylama Zinciri | Oylamayı yürüten, Valar Group tarafından geliştirilmiş ayrı bir blokzincir; Zcash note’larınız bu Zincir’e taşınmaz |
| Anlık görüntü yüksekliği | Oy ağırlığını belirleyen bakiyelerin kaydedildiği ana ağ bloğu (NU7 anketi için 3.459.350 numaralı blok) |
| Nullifier | Bir note’un benzersiz harcanma işareti; açığa çıkarılması oy pusulasını note’a bağlayacağından, oylamada bunun yerine listede bulunmadığı kanıtlanır |
| Özel Bilgi Getirimi (PIR) | İstediğiniz veriyi sunucuya göstermeden, sunucudan veri alma yöntemi |
| Homomorfik şifreleme | Şifreli metinlerin şifreleri çözülmeden birbirine eklenebilmesini sağlayan şifreleme |
| Koordinatör çoklu imza grubu | Soruları ve tur anahtarını yetkilendiren, ancak oyları göremeyen veya değiştiremeyen 2/5’lik grup |
| Seçim kurumu | Bölünmüş şifre çözme anahtarını ortaklaşa elinde tutan ve yalnızca nihai sayımı açıklayan 10 veya daha fazla doğrulayıcı |
| Eşik şifre çözme | Yalnızca yeterli sayıda anahtar payı sahibinin (burada üçte ikisinin) iş birliği yapmasıyla sonucun elde edilmesi |
| Yeter sayı | Anketin temsili sayılması için gereken en az 1.000.000 ZEC katılım |

## Sık sorulan sorular

<FaqItem q="Do my coins move or get locked when I vote?">

Hayır. Uygunluk, anlık görüntü bloğundaki duruma göre belirlenir; bu nedenle ZEC yerinde kalır ve harcanabilir durumda olur. Oylama, Zcash işlemi değil, ayrı bir Zincir üzerinde kanıtlar oluşturur.

</FaqItem>

<FaqItem q="Can anyone tell how I voted or how much I hold?">

Hayır. Oy pusulaları şifrelenir ve yalnızca toplam değerlerin şifresi çözülür. Oyunuz kimliğinizle ilişkilendirilemez. Bakiyenizi, iş birliği yapan bir komiteye karşı bile korumak için 16 zamanlanmış paya bölünür.

</FaqItem>

<FaqItem q="What stops someone voting twice, or voting with coins they do not have?">

Her oy pusulası, gerçek ve anlık görüntü anında harcanmamış bir bakiye tarafından desteklendiğini gösteren sıfır bilgi kanıtları taşır. PIR tabanlı bir listede bulunmama kanıtı, hangi note olduğunu açığa çıkarmadan dayanak oluşturan note’un daha önce harcanmadığını gösterir.

</FaqItem>

<FaqItem q="Who counts the votes?">

En az 10 doğrulayıcıdan oluşan dağıtık bir grup sayımı yapar; hiçbiri tek başına hiçbir şeyin şifresini çözemez. Toplamları açıklamak için üçte ikisinin iş birliği yapması gerekir ve her şifre çözme işlemi, doğruluğu kanıtlayan herkese açık bir kanıtla birlikte sunulur.

</FaqItem>

<FaqItem q="Is the result binding?">

Bu, coin sahiplerinin görüşlerini varlık miktarına göre ağırlıklandırılmış biçimde gösteren bir sinyaldir. Zcash’ın olağan yönetişim sürecine bilgi sağlar; değişikliği otomatik olarak yürürlüğe koymaz.

</FaqItem>

<FaqItem q="Can I run or audit this myself?">

Evet. Oylama Zinciri yazılımı, devreler, PIR sistemi ve sayım denetleyicisi Valar Group tarafından yayımlanmıştır; herkes inceleyip çalıştırabilir.

</FaqItem>

## Anlayıp anlamadığınızı kontrol edin

**Her oy pusulası şifreliyse ve her seçmen anonimse, yayımlanan toplamların doğru olduğundan ve hiç kimsenin iki kez oy kullanmadığından nasıl emin olunabilir?**

Bu işi üç kanıt sağlar. Her oy pusulası, gerçek bir anlık görüntü bakiyesi tarafından desteklendiğini gösteren bir sıfır bilgi kanıtı taşır; böylece karşılığı olmayan oylar sayılmaz. PIR tabanlı bir listede bulunmama kanıtı, oy pusulasının dayandığı note’un harcanmamış olduğunu gösterir ve note’u açığa çıkarmadan çifte oylamayı önler. Doğrulayıcılar toplamların şifresini çözdüğünde her biri doğruluğu kanıtlayan bir kanıt yayımlar; böylece herhangi bir tam düğüm, nihai sayıların şifreli oy pusulalarından dürüstçe elde edildiğini doğrulayabilir.

## Kaynaklar

- [NU7 Coin Sahibi Oylaması duyurusu (Valar Group ve Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - anketin kapsamını, anlık görüntü yüksekliğini ve takvimini belirleyen forum gönderisi
- [Coin Sahibi Oylama Zinciri: teknik tasarım](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - bu sayfanın dayandığı protokol açıklaması
- [Valar Group korumalı oylama belgeleri](https://valargroup.gitbook.io/shielded-vote-docs) - oylama Zinciri için güncel başvuru kaynağı
- [Valar Group oylama kodu ve denetimleri (GitHub)](https://github.com/valargroup/vote-sdk) - açık kaynaklı uygulama ve denetimleri

## İlgili sayfalar

- [Özel Bilgi Getirimi](/zcash-tech/private-information-retrieval) - gizlilik içinde çifte oylamayı önlemeye yarayan listede bulunmama kanıtı tekniği
- [Ironwood](/zcash-tech/ironwood) - bakiyeleri oy ağırlığını belirleyen korumalı havuz
- [zk-SNARKs](/zcash-tech/zk-snarks) - bakiye ve uygunluk kanıtlarının dayandığı kanıt sistemi
- [Korumalı Havuzlar](/using-zcash/shielded-pools) - korumalı bakiyenin ne olduğu ve neden gizli kaldığı
- [Zcash Finansman ve Yönetişim genel bakışı](/zcash-community/zcash-governance) - bu görüş sinyalinin Zcash’ın daha geniş karar alma sürecine nasıl katkı sağladığı
- [Shielded Labs](/zcash-organizations/shielded-labs) - koordinatör çoklu imza grubunun beş üyesinden biri
