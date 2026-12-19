# Zcash Foundation

**Zcash Foundation (ZF)**, açık, gizliliği koruyan yazılımlar ve topluluk altyapısı geliştiren ve destekleyen, ABD’de 501(c)(3) statüsünde bir kâr amacı gütmeyen kuruluştur. Bağımsız bir Zcash konsensüs düğümü (consensus node) olan **Zebra** ile eşik imza (threshold signature) kütüphanesi **FROST** üzerinde çalışır; ayrıca Zcash Topluluk Danışma Paneli’ni (ZCAP) ve Zcon gibi topluluk etkinliklerini düzenler. Zcash ötesinde de çalışır; örneğin insani yardıma yönelik gizlilik araçları geliştirir.

<OrgLinks items='[{"label": "Website", "href": "https://zfnd.org/"}, {"label": "Zebra", "href": "https://zebra.zfnd.org/"}, {"label": "FROST", "href": "https://frost.zfnd.org/"}, {"label": "Transparency reports", "href": "https://zfnd.org/category/transparency-reports/"}, {"label": "Donate", "href": "https://zfnd.org/#donate"}]' />

## Genel bakış

| | |
|---|---|
| **Tür** | Yönetim kurulu olan, ABD’de 501(c)(3) statüsünde kâr amacı gütmeyen kuruluş |
| **Liderlik** | 20 Ekim 2026’da İcra Direktörü olarak atanan David Campbell. Vakfa Mart 2025’ten itibaren liderlik eden Alex Bornstein, Ocak 2027’nin sonuna kadar geçiş sürecindeki görevini sürdürecek |
| **Yazılım** | Zebra (düğüm), FROST (eşik imzalar), Z3 yığınındaki Zaino ve Zallet |
| **Topluluk** | ZCAP oylamaları, Zcon, Zcomm, Zcash Dev Summit, topluluk görüşmeleri |
| **Diğer çalışmalar** | İnsani yardıma gizlilik araçları sunan Shielded Aid Initiative |
| **Finansman** | Bağışlar. Kasım 2024’ten bu yana Development Fund’dan fon almamıştır |

## Liderlik

Yönetim Kurulu, 20 Ekim 2026’da **David Campbell**’ı İcra Direktörü olarak atadı. Sistemler geliştirme ve güvenliğini sağlama alanında yaklaşık 30 yıllık deneyimi vardır: güvenlik şirketi Electric Alchemy’yi kurmuş, JumpCloud’un kurucu CEO’su olmuş ve SendGrid’in halka arzına kadar Bilgi Güvenliği Direktörü olarak görev yapmıştır. Zcash ekosisteminde 2018’den beri yer almaktadır; önce sonradan ECC olan şirkete danışmanlık yapmış, ardından 4 yıl şirketin Operasyon Direktörü olarak çalışmış ve son 2 yıldır Vakfa teknik danışmanlık vermiştir. Belirttiği ilk öncelikleri, daha fazla ekip Zcash sorumluluğunu paylaşırken Zebra ve Vakfın altyapısının hızlı, güvenli ve güvenilir kalmasını sağlamak ve gizliliği sıradan insanlar için kullanılabilir hâle getirmektir.

Görevi, 2021’de Operasyon Direktörü olarak Vakfa katılan ve Mart 2025’te İcra Direktörü olan **Alex Bornstein**’dan devralmıştır. Bornstein, görevinden ayrılacağını duyurmuş ve devir sürecine yardımcı olmak için Ocak 2027’nin sonuna kadar görevde kalacaktır.

Yönetim Kuruluna Andrew Miller başkanlık eder ve kurul üyeleri ücretsiz çalışan gönüllülerdir. Personel listesi için Vakfın [ekip sayfasına](https://zfnd.org/#our-team) bakın.

## Çalışmaları

- **Zebra.** Vakıf, Rust ile yazılmış Zebra yazılımının bakımını yapar. zcashd, Temmuz 2026’da kullanım ömrünün sonuna ulaştı; Zebra ise Vakfın düğümüdür. Diğer ekiplerin geliştirdiği, Zebra tabanlı bir düğüm olan Zakura ayrı bir sayfada ele alınmıştır. Haziran 2026’da Orchard kanıt devresinin sağlamlığıyla ilgili bir hata bulunduğunda Vakıf, Orchard işlemlerini duraklatan ve ardından NU6.2’yi etkinleştiren acil Zebra sürümlerini yayımladı. Sonrasında gelen yükseltme olan [Ironwood](/zcash-tech/ironwood)’yi de Zebra içinde uyguladı. [Zakura Düğüm](/zcash-tech/zakura-node) sayfasına bakın. [Zebra](/zcash-tech/zebra-full-node) ve [Tam Düğümler](/zcash-tech/full-nodes) sayfalarına bakın.
- **Z3 yığını.** Zebra, Zaino (bir indeksleyici ve hafif istemci sunucusu) ve Zallet (bir komut satırı cüzdanı), eski zcashd yazılımının yerini almak üzere tasarlanmıştır. İndeksleyici için [Zaino](/zcash-tech/zaino) sayfasına bakın.
- **FROST.** Tek bir kişinin anahtarın tamamını elinde bulundurmasına gerek kalmadan bir grubun imza atmasını sağlayan bir eşik imza şemasıdır. FROST v3, 2026’da yayımlandı. Hedefler arasında [ZIP 312](https://zips.z.cash/zip-0312)’yi tamamlamak, FROST’yi zcash-devtool ile bütünleştirmek ve dağıtık bir anahtar oluşturma protokolü geliştirmek yer alır. [FROST](/zcash-tech/frost) sayfasına bakın.
- **Shielded Aid Initiative.** Yardım kuruluşlarının gizliliği tasarımın merkezine alan araçları kullanmasına yardımcı olmak için sahada test edilen pilot uygulamalar ve teknik destek sunar; ayrıca sıfır bilgi (zero-knowledge) kimlik çözümü üzerinde çalışır.
- **ZCAP.** Zcash Topluluk Danışma Paneli, Vakfın oylama mekanizmasıdır. [Zcash Community Grants](/zcash-organizations/zcash-community-grants) komitesini seçmek için kullanılır. 2025’te ZCAP oylaması Helios’tan Secure Internet Voting’e taşındı ve bu sistemle yapılan ilk seçimde katılım rekor düzeye ulaştı. Komitenin Haziran 2026’daki seçiminde 14 aday yarıştı ve seçilen 2 kişi 1 Temmuz’da görevlerine başladı.
- **Topluluk varlıkları.** Vakıf, 2026’da Zcash GitHub kuruluşunun, z.cash alan adının ve @Zcash X hesabının yönetimini devraldı. ZecHub, çok yıllı bir hibe kapsamında hesabı günlük olarak yönetiyor.
- **Ticari marka.** Vakıf, resmî kaynakları, uygulamaları ve hizmetleri sahtekârlardan ayırt etmeye yardımcı olmak için, ECC’in ticari markayı bağışlamasıyla devraldığı [Zcash ticari marka politikasını](https://zfnd.org/new-zcash-trademark-policy/) uygular.

## Etkinlikler

Vakıf Zcon düzenler ve topluluk etkinliklerini destekler. 2026 için duyurduğu etkinlikler şunlardır:

| Etkinlik | Tarih ve yer |
|---|---|
| Zcomm | 24 Mart 2026, çevrimiçi; topluluk oluşturuculara yönelik |
| Zcash Dev Summit | 8 Mayıs 2026, Roma |
| Zcon7 | 27-29 Ekim 2026, Cancún, Meksika; Zcash’in 10. yıl dönümünün kutlandığı hafta. Biletler ücretsizdi |

Zcash Dev Summit ilk kez 2025’te Sofya’da düzenlendi; ikinci etkinlik Mayıs 2026’da Roma’da yapıldı. 2025’teki Zcon VI çevrimiçi düzenlendi.

## Arborist Calls

Vakıf, Zcash **Arborist Calls** etkinliğine ev sahipliği yapar. Bunlar, ağ yükseltmesi planlaması, düğüm uygulamaları, cüzdan ve altyapı bağımlılıkları ile protokol araştırmaları üzerine düzenli protokol geliştirme toplantılarıdır. Herkes katılabilir. Farklı bölgelerdeki katkıda bulunanların katılabilmesi için görüşmeler dönüşümlü saatlerde yapılır.

- Vakfın [Arborist Calls sayfasında](https://zfnd.org/arborist-calls/) takvim ve değişebilen toplantı bağlantıları bulunur.
- Gündemler ve tutanaklar [arboretum-notes](https://github.com/ZcashCommunityGrants/arboretum-notes) deposunda, kayıtlar ise [Zcash Arborist Call oynatma listesinde](https://www.youtube.com/playlist?list=PL40dyJ0UYTLJqD_3PE9qiJTxse-iHnn1G) bulunur.
- Bu vikide aranabilir bir [Arborist Calls arşivi](/arborist-calls) ve [Arborist Calls sayfasında](/zcash-community/arborist-calls) açıklayıcı bir içerik bulunur.

## Finansman ve şeffaflık

Vakıf, Kasım 2024’e kadar Development Fund’dan [ZIP 1014](https://zips.z.cash/zip-1014) kapsamında pay aldı. Artık bağışlara dayanıyor ve fonları nasıl kullandığını üç ayda bir yayımlanan [Şeffaflık Raporlarında](https://zfnd.org/category/transparency-reports/) açıklıyor. 2025 değerlendirmesinde, 2024’ün 4. çeyreğinden 2025’in 3. çeyreğine kadar her çeyrek için rapor yayımladığı ve Charity Navigator’dan 4 yıldız aldığı belirtiliyor. Bakiyeler ve harcamalar her çeyrekte değiştiğinden bu bilgiler için raporlara bakın.

## Güvenlik çalışmaları

Vakıf, 2025’te Zebra NU6.1 değişiklikleri için Least Authority denetimi ve FROST’in istemci ve sunucu araçları için harici bir denetim yaptırdı. 2026’nın 1. çeyrek raporunda, Zebra 4.3.0’ın 2 kritik açığı giderdiği; bunların uzaktan hizmet engelleme hatası ve Zincir bölünmesine yol açabilecek bir konsensüs hatası olduğu belirtildi. 2. çeyrek raporuna göre, sorumlu bildirim yoluyla iletilen 13 soruna yönelik güvenlik düzeltmeleri de dâhil olmak üzere 7 Zebra sürümü yayımlandı; ayrıca sürüm ikilileri yeniden üretilebilir ve imzalıdır. Zebra kullanıyorsanız [sürüm notlarını](https://github.com/ZcashFoundation/zebra/releases) mutlaka okuyun.

## İlgili sayfalar

- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): Vakfın ZCAP’inin seçtiği komite
- [ZODL](/zcash-organizations/zodl) ve [Shielded Labs](/zcash-organizations/shielded-labs): Vakfın birlikte çalıştığı kuruluşlar
- [Arborist Calls](/zcash-community/arborist-calls): Vakfın düzenli protokol görüşmeleri
- [ZK AV Kulübü](/zcash-organizations/zkav): Vakfın A/V Club’ı olarak başlayan topluluk medya grubu
- [Ironwood](/zcash-tech/ironwood): Vakfın Zebra’te uyguladığı yükseltme

## Kaynaklar

- [Zcash Foundation: 2025 Yıl Değerlendirmesi](https://forum.zcashcommunity.com/t/zcash-foundation-2025-year-in-review/54401), Zcash Topluluk Forumu, Ocak 2026
- [Zcash Foundation 2026: Yönetim ve Yenilik](https://forum.zcashcommunity.com/t/zcash-foundation-2026-stewardship-and-innovation/54477), Zcash Topluluk Forumu, Ocak 2026
- [Zcash Foundation David Campbell’ı İcra Direktörü Olarak Atadı](https://zfnd.org/zcash-foundation-names-david-campbell-executive-director/), Zcash Foundation, 20 Ekim 2026
- [Zcash Foundation’dan Ayrılıyorum](https://forum.zcashcommunity.com/t/stepping-down-from-the-zcash-foundation/58381), Alex Bornstein, Zcash Topluluk Forumu
- [Zcash Foundation 2026 2. Çeyrek Raporu](https://zfnd.org/wp-content/uploads/2026/08/Zcash-Foundation-Q2-2026-Report.pdf)
- [Zcash Foundation Yeni Liderlik Atamalarını Duyurdu](https://zfnd.org/zcash-foundation-announces-new-leadership-appointments/), Kasım 2025
- [Zcash Foundation 2 kritik Zebra açığını giderdi, 1. çeyrekte 817 bin dolar harcama bildirdi](https://news.bitcoin.com/zcash-foundation-patches-2-critical-zebra-flaws-reports-817k-in-q1-spending/), Bitcoin.com
- [Zcash Foundation](https://zfnd.org/)
