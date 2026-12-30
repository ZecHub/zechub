# Zcash Finansman ve Yönetişim Genel Bakışı

Zcash’ın zincir üstü finansman modeli, blok ödülü mekanikleri ve başlıca kuruluşların rolleri

## 1. Zcash Blok Ödülleri Nasıl Çalışır

Zcash bir İş Kanıtı (Proof-of-Work) kripto para birimidir. Madenciliği yapılan her blok, ağ yükseltmeleriyle belirlenen sabit bir protokol kuralına göre **blok sübvansiyonunu** (yeni oluşturulan ZEC) ve işlem ücretlerini dağıtır.

### Mevcut model (NU8 tarihinden bu yana, 17 Aralık 2026, 3.685.000 numaralı blok)

Her blokta oluşturulan yeni ZEC şu şekilde bölünür:

| Alıcı | Pay | Finanse ettiği alan |
|--|--|--|
| Madenciler | 80% | Madencilere doğrudan blok ödülü |
| Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasası | 8% | Gelecekteki geliştirme ve hukuki savunma için birikir. Henüz bir ödeme mekanizması tanımlanmamıştır ([ZIP 1018](https://zips.z.cash/zip-1018)). |
| Coinholder Kontrollü Fon | 12% | ZIP 1016 kuralları kapsamında ekosistem hibeleri. Üçüncü yarılanmaya kadar devam eder. |

**NU6 öncesinde (2020–Kasım 2024):** Her blok sübvansiyonunun 20%’si geliştirme kuruluşlarına gidiyordu.

- 7% → Electric Coin Company (ECC) / Bootstrap Projesi
- 5% → Zcash Foundation (ZF)
- 8% → Büyük Hibeler (şimdi Zcash Community Grants)

### Finansman modeli nasıl gelişti

- **NU6 (Kasım 2024, [ZIP 1015](https://zips.z.cash/zip-1015)):** İlk fonu sona erdirdi ve 8%’lik ZCG akışını ve ertelenmiş kilitli kasaya yönlendirilen 12%’lik akışı oluşturdu.
- **NU6.1 (Kasım 2025, [ZIP 1016](https://zips.z.cash/zip-1016)):** 12%’lik akışı, kilitli kasa varlıklarıyla başlangıç fonlaması yapılan Coinholder Kontrollü Fona dönüştürdü.
- **NU7 (Kasım 2026, [ZIP 214](https://zips.z.cash/zip-0214) rev 3):** 25 saniyelik blokları hesaba katmak için her iki bitiş yüksekliğini de 6.132.390 numaralı bloğa taşıdı ve ZCG adres listesini güncelledi ([ZIP 2008](https://zips.z.cash/zip-2008)).
- **NU8 (17 Aralık 2026, 3.685.000 numaralı blok, [ZIP 1018](https://zips.z.cash/zip-1018)):** ZCG’ın 8%’lik akışını sona erdirdi. Bu yükseklikten üçüncü yarılanmaya kadar aynı 8%, Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasasında birikir. Ayrıca ZCG’tan ZEC tutarında tek seferlik bir aktarımı Ağ Sürdürülebilirlik Mekanizmasına yönlendirir.

12%’lik Coinholder Kontrollü Fon, 6.132.390 numaralı bloğa kadar ZIP 1016 kapsamında devam eder. Yeni kilitli kasadan nasıl ödeme yapılacağı henüz belirtilmemiştir; ZIP 1018’in güncel durumu için [zips.z.cash](https://zips.z.cash) adresine bakın.

## 2. Temel Kuruluşlar ve Finansman Kaynakları

**Electric Coin Company (ECC) / Bootstrap Projesi**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Zcash’ın ilk geliştiricileri (2016).  
- Kasım 2024’e kadar tarihsel olarak geliştirme fonunun yaklaşık 7%’sini aldı.  
- Ocak 2026’da çekirdek ekip istifa ederek ZODL’ı kurdu. ECC/Bootstrap artık protokol finansmanı almıyor ve başlıca geliştirme ekibini bünyesinde barındırmıyor.  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Zcash Açık Geliştirme Laboratuvarı (ZODL)**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- Ocak 2026’da eski ECC mühendislik ve ürün ekibi tarafından kuruldu.  
- a16z Crypto ve Coinbase Ventures dahil yatırımcılardan 25 milyon doların üzerinde yatırım aldı.  
- Temel protokol geliştirmeyi sürdürüyor ve Zodl cüzdanının bakımını yapıyor (eski adıyla Zashi). Zincir üstü protokolden doğrudan finansman almıyor.  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation (ZF)**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- Bağımsız 501(c)(3) kâr amacı gütmeyen kuruluş. Zebra’ın bakımını yapar ve ZCAP’ı yürütür.  
- Tarihsel olarak geliştirme fonunun 5%’ini aldı. NU6 sonrasında artık protokolden doğrudan finansman almıyor.  
- ZIP 1016 kapsamında Anahtar Sahibi Kuruluşu olarak görev yapar.  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants (ZCG)**  
- Bağımsız ekip ve projelere fon sağlayan, topluluk tarafından seçilmiş bir komite.  
- NU8’e (17 Aralık 2026) kadar blok sübvansiyonunun 8%’ini aldı. NU8 sonrasında bu akış sona erer; aynı 8%, ZIP 1018 kapsamında Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasasında birikir.  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

**Finansal Gizlilik Vakfı (FPF)**  
- ZCG’ın 8%’lik akışını yöneten Cayman Adaları merkezli kâr amacı gütmeyen kuruluş.  
- NU8 sonrasında artık bu protokol tahsisatını almıyor.  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- İsviçre’de bağışlarla finanse edilen bağımsız kuruluş. Hiçbir zaman Geliştirme Fonu’ndan veya blok ödüllerinden finansman almadı.  
- ZIP 1016 kapsamında Anahtar Sahibi Kuruluşu olarak görev yapar.  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Dev Ojha’nın liderliğindeki bağımsız mühendislik grubu.  
- Odak alanları: özel coinholder yönetişimi (Shielded Vote), tam düğüm yazılımı (Proje Tachyon ile birlikte liderlik ettiği Zakura), PIR ve protokol ölçeklendirmesi.  
- Ironwood mimarisine ve biçimsel doğrulamaya önemli katkı sağlar. Geliştirme Fonu’ndan doğrudan finansman almaz.  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

**Proje Tachyon**  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Sean Bowe liderliğindeki ölçeklendirme ve kriptografi çalışması.  
- Yüksek aktarım kapasitesi ve kuantum sonrası gizliliğe geçiş olanağı sunmak üzere gizli senkronizasyon ve yeniden tasarlanmış korumalı protokol önerir. Valar Group ile birlikte Zakura’a eş liderlik eder.  
- Henüz kullanıma sunulmuş bir özellik değildir; NU7’ın parçası değildir. Geliştirme Fonu’ndan doğrudan finansman almaz.  
-> [Proje Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. Yönetişim - Kararlar Nasıl Alınır

Zcash yönetişimi, “”zincir üstü protokol kuralları”” ile “”zincir dışı toplumsal konsensüs””ün bir bileşimidir:

1. **ZIP Süreci (Zcash İyileştirme Önerileri)**  
   - Herkes bir ZIP sunabilir.  
   - Forumlarda, Discord ve GitHub’te açık tartışmalar yapılır.  
   - Mevcut ZIP editörleri Jack Grigg, Daira-Emma Hopwood ve Kris Nuttycombe’dur (bireysel olarak); Arya ve Marek (Zcash Foundation); Mark Henderson ve Sam H. Smith (Shielded Labs); Sean Bowe ve Tal Derei (Proje Tachyon); Dev Ojha (Valar Group).  
   - ZIP onayı, önerinin bir sonraki ağ yükseltmesine otomatik olarak dahil edileceği anlamına gelmez. Konsensüs ZIP’leri için dağıtım planı ve uygulama gerekir; kuralları belirtilen ağ yükseltme yüksekliğinde etkinleşir.

2. **Ticari Marka Anlaşması (2019–2024)**  
   - ECC, Zcash ticari markasını 2019’da ZF’ye bağışladı.  
   - Anlaşma başlangıçta, yeni bir konsensüs protokolü oluşturan herhangi bir ağ yükseltmesi için hem ECC’ın hem de ZF’nin karşılıklı onayını gerektiriyordu.  
   - Nisan 2024’te ECC anlaşmayı feshetme niyetini duyurdu; resmî fesih bildirimi Ağustos 2024’te yayımlandı.  
   - 2025 itibarıyla Zcash ticari markasının tek sorumlusu ZF’dir ve ekosistemin merkeziyetsizliğini yansıtan, izin gerektirmeyen yeni bir ticari marka politikası benimsemiştir. Ticari marka artık yönetişimde veto mekanizması işlevi görmez.

3. **Zcash Topluluk Danışma Paneli (ZCAP)**  
   - Ekosistem uzmanlarından oluşan gönüllü bir grup.  
   - Önemli kararlarda bağlayıcı olmayan topluluk oylamaları için kullanılır.

4. **Zincir Üstü Onaylama**  
   - Ağ yükseltmeleri önceden belirlenmiş blok yüksekliğinde etkinleşir. Uyumlu yazılım çalıştıran düğümler yeni konsensüs kurallarını o yükseklikten itibaren uygular. Yükseltme yapmayan düğümler, yükseltme öncesi bir konsensüs dalını izlemeye devam edebilir ve bu da olası bir Zincir bölünmesiyle sonuçlanabilir.

### Coinholder Kontrollü Fon ve yeni kilitli kasa

- Her bloktaki yeni ZEC’ın 12%’si, [ZIP 1016](https://zips.z.cash/zip-1016) kapsamında Coinholder Kontrollü Fona gitmeye devam eder. Fon, önceki ertelenmiş kilitli kasa varlıklarıyla başlangıç fonlaması almıştır ve üçüncü yarılanmaya (6.132.390 numaralı blok) kadar sürer.
- NU8 tarihinden (3.685.000 numaralı blok) itibaren önceki 8%’lik ZCG akışı, Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasasında birikir ([ZIP 1018](https://zips.z.cash/zip-1018)). Bu kilitli kasa için henüz bir ödeme mekanizması tanımlanmamıştır.
- Güncel kurallar için yetkili kaynak, zips.z.cash adresindeki ZIP metnidir.

### Hızlı Başvuru Tablosu - Finansman Modelinin Gelişimi

| Dönem | Madenciler | ECC/Bootstrap | ZF | ZCG / Kilitli Kasa | Coinholder fonu | Notlar |
|--|--|--|--|--|--|--|
| 2020 – Kasım 2024 | 80% | 7% | 5% | 8% (Büyük Hibeler) | - | İlk geliştirme fonu (ZIP 1014) |
| Kasım 2024 – Kasım 2025 | 80% | 0% | 0% | 8% (ZCG) | 12% (ertelenmiş kilitli kasa) | NU6, ZIP 1015 |
| Kasım 2025 – 17 Aralık 2026 | 80% | 0% | 0% | 8% (ZCG) | 12% (Coinholder Kontrollü Fon) | NU6.1, ZIP 1016. Bitiş yüksekliği NU7 ile 6.132.390’a taşındı. |
| 17 Aralık 2026 – üçüncü yarılanma | 80% | 0% | 0% | 8% (Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasası) | 12% (Coinholder Kontrollü Fon) | NU8, ZIP 1018. ZCG akışı sona erer; 8% yeni kilitli kasaya gider. |

## 5. İlgili Kaynaklar

- Resmî finansman açıklaması -> [Zcash NU6.1 finansman modeli](https://z.cash/upgrade/nu6-1/)
- ZIP 1015 (NU6 finansman değişikliği) -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016 (coinholder modeli, NU6.1 tarihinden beri yürürlükte) -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018 (NU8 finansman değişikliği) -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Zcash İyileştirme Önerileri -> [zips.z.cash](https://zips.z.cash)
- Zcash Community Grants portalı -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. Kilitli Kasa Gösterge Paneli

Kilitli Kasadaki ve Coinholder fonundaki mevcut ZEC miktarı için ZecHub Gösterge Paneline [buradan](https://zechub.wiki/dashboard?tab=lockbox) bakabilirsiniz.
