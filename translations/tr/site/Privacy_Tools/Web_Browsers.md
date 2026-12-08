<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>


# Web Tarayıcıları

## Kısaca

* Brave, Mullvad Tarayıcısı ve Tor Tarayıcısı, bu sayfada ele alınan gizlilik odaklı tarayıcılardır.
* Bir tarayıcı seçerken parmak izi oluşturmaya karşı korumayı, HTTPS’yi, izleme çerezlerine karşı korumayı ve bağlantı izlemeyi kontrol edin.
* Chrome, Firefox, Edge ve Brave varsayılan olarak HTTPS bağlantılarını hibrit kuantum sonrası anahtar değişimiyle (ML-KEM) korur.
* Brave Wallet, 1.77 sürümünden (Nisan 2025) bu yana masaüstünde korumalı ZEC işlemlerini destekliyor.

## Temel Açıklama

### Gizlilik odaklı tarayıcılar

1. **Brave:** Günümüzde piyasadaki en tanınmış ve en güvenli tarayıcılardan biridir. Gizliliği ihlal eden reklamları ve izleyicileri engeller. Üçüncü tarafların veri depolamasını engeller.

2. **Mullvad:** Mullvad VPN ve Tor Projesi iş birliğiyle geliştirilen gizlilik odaklı bir web tarayıcısıdır. İzlemeyi ve parmak izi oluşturmayı en aza indirmek için üretilmiştir.

3. **Tor:** Bu tarayıcı, Flash, RealPlayer, QuickTime gibi eklentileri engeller; bu eklentiler IP adresinizi açığa çıkaracak şekilde manipüle edilebilir. Tor Tarayıcısına ek uzantılar veya eklentiler yüklemenizi önermiyoruz.


### Web Tarayıcısı Seçerken Güvenlikle İlgili Nelere Dikkat Etmeli?

Bir web tarayıcısı seçerken aklınızda bulundurmanız gereken birkaç nokta vardır: Güvenlik açıkları ve istismar yöntemleri düzenli olarak ortaya çıkar. Bazı tarayıcılar bir şekilde izlenebilir, ancak kullanıcıların anonim olarak gezinmesine izin veren tarayıcılar da vardır; örneğin [Tor tarayıcısı](https://download.torproject.org/).

**Parmak izi oluşturma**: Makinenizde yüklü yazılımlar, donanım yapılandırması ve benzeri bilgileri gizli tutmak istiyorsanız, parmak izi oluşturmaya karşı koruma özelliğini destekleyen bir web tarayıcısı arayın.

**HTTPS Testi**: Web tarayıcısı seçerken dikkat etmeniz gereken bir diğer güvenlik konusu, web sitesi bağlantılarını şifrelemeye ve çerezleri, URL’leri ve diğer hassas üstveri türlerini gizlemeye yardımcı olan HTTPS Testi protokolüdür. HTTPS ile bağlantı şifrelenir ve ağdaki üçüncü taraflar sunucu ile tarayıcınız arasında aktarılan içeriği okuyamaz.

**İzleme Çerezlerine Karşı Koruma**: Ayrıca, World Wide Web’deki web sayfalarının büyük bir kısmında gizli üçüncü taraf izleyiciler bulunur; bu izleyiciler tarayıcınızda çerezleri okur ve yazar. Bu çerezler, web sitelerinde gezinmenizi izlemek için kullanılabildiğinden kötü amaçlı tehditler oluşturabilir; bu izlemeyi önlemek için bilinmeyen gezinme çerezlerini engelleyen bir web tarayıcısı seçin.

**Gezinme Testi**: Bir web sayfasından diğerine geçerken birçok bağlantıyla karşılaşırsınız (bazıları dahili bağlantılar, bazılarıysa başka bir web sitesine yönlendiren bağlantılardır). Bu bağlantılara tıkladığınızda bazı tarayıcı API’leri ilk sitenin ikinci siteyle iletişim kurmasına izin verir. Bunu önlemek için, bir bağlantıya tıkladığınızda web sitelerinin izleme verilerini paylaşmasını engelleyen bir web tarayıcısı seçin. İhtiyaçlarınıza uygun olduğunu düşündüğünüz tarayıcıyı seçerken, güçlü gizlilik özelliklerinin yanı sıra yerleşik reklam engelleyiciler gibi temel özellikler sunduğundan emin olun. Ayrıca, bu web tarayıcılarının çoğu uzantıları ve eklentileri destekler; bazen bu uzantılar güvenlik riski oluşturabilir. Bunları her zaman güvenli bir ekosistemden veya güvenilir kaynaklardan yüklediğinizden emin olun.

### Tarayıcılarda kuantum sonrası şifreleme

Her HTTPS bağlantısı bir anahtar değişimiyle başlar. Yeterince güçlü bir kuantum bilgisayar klasik anahtar değişimini kırabilir ve bugün kaydedilen trafik daha sonra çözülebilir.

Başlıca tarayıcılar artık bu aşamada ML-KEM adlı kuantum sonrası bir algoritma kullanıyor. Bunu klasik X25519 değişimiyle birleştiriyorlar; böylece bir saldırganın her ikisini de kırması gerekiyor. Chrome, 2024 ayında 131 sürümünde hibrit ML-KEM’i varsayılan olarak etkinleştirdi. Firefox, Edge ve Brave da güncel sürümlerinde bunu varsayılan olarak kullanıyor.

Kendi tarayıcınızı [Cloudflare Radar](https://radar.cloudflare.com/post-quantum) adresinde kontrol edebilirsiniz. Sayfa, bağlantınızda hangi anahtar değişiminin kullanıldığını gösterir.

Bu koruma, tarayıcınız ile web sitesi arasındaki bağlantıyı kapsar. Web sitesi sertifikaları bugün klasik imzalar kullanıyor. Kuantum sonrası sertifikalar test ediliyor; Chrome ve Cloudflare Merkle Ağaç Sertifikaları üzerinde çalışıyor.

### Brave Tarayıcısı Zcash Cüzdan Entegrasyonu

> **Güncelleme:** Brave Wallet, 2025 2 tarihinde yayımlanan 1.77 sürümünde masaüstünde korumalı ZEC işlemlerini ekledi ([Brave duyurusu](https://brave.com/blog/shielded-zcash/)). Güncel özellik listesi için [Cüzdanlar](/using-zcash/wallets) sayfasına bakın.

Brave tarayıcısı web3 ekosisteminin önünü açıyor. Nasıl mı? Merkeziyetsiz web sitelerini görüntülemek için artık 2 milyondan fazla durdurulamaz alan adından yararlanılabiliyor. Brave Tarayıcısının güçlü güvenlik özellikleri sayesinde insanlar izlenmeden internette gezinebiliyor. Brave ve Zcash, Web3 ekosistemine yeni gizlilik araçları kazandırmak için güçlerini birleştiriyor. Daha fazla fayda sağlamak amacıyla Brave, kripto işlemlerinde devrim yaratmak için Brave'in yerleşik kripto cüzdanı aracılığıyla Zcash protokolüyle hızla bütünleşebilir. Bu entegrasyon, kullanıcıların ZEC ve diğer kripto paraları da kolayca ve güvenle saklamasına, göndermesine ve almasına olanak tanır. Brave web tarayıcısı ile Zcash arasındaki iş birliği, kullanıcıların Web3 faaliyetleri üzerinde daha fazla denetim sahibi olmasını sağlayarak oyunun kurallarını gerçekten değiştirebilir.

Brave tarayıcısı ile Zcash entegrasyonunun bir diğer ilgi çekici yönü, özel ve merkeziyetsiz mesajlaşma özelliğidir; Brave, ECC ve Filecoin Foundation ekibi, Brave tarayıcısına gizlilik odaklı bir özellik kazandırmak için çalışıyor. Bu iş birliği, Zcash protokolü üzerinden özel mesajlar ve medya aktarımı sunmayı amaçlıyor. Burada InterPlanetary Dosya Sistemi (IPFS), şifrelenmiş içerik için güvenli depolama olanağı sunmada önemli bir rol oynayacak.

## Görsel / Benzetme

Web’de gezinmek bir alışveriş merkezinde dolaşmaya benzer. İzleyiciler, sizi mağazadan mağazaya takip edip baktığınız her şeyi not eden mağaza çalışanları gibidir. Gizlilik odaklı bir tarayıcı, kalabalığın içinde başınıza bir kukuleta geçirir. Çalışanlar birinin içeri girdiğini görür ama bu kişinin siz olduğunu anlayamaz.

HTTPS, sizinle her mağaza arasında uzanan mühürlü bir tüp gibidir. Kuantum sonrası HTTPS, yeni türden ikinci bir mühür ekler; böylece gelecekteki bir kuantum bilgisayarın her iki mührü de kırması gerekir.

## Sık Yapılan Hatalar

- **Özel veya gizli modu anonimlik sanmak.** Özel mod yerel geçmişi temizler. IP adresiniz web sitelerine ve ağınıza görünür kalır. Tor Tarayıcısı bunu gizler.
- **Tor Tarayıcısına uzantı eklemek.** Ek uzantılar ve eklentiler IP adresinizi açığa çıkarabilir ve tarayıcınızın parmak izinin çıkarılmasını kolaylaştırabilir.
- **Bilinmeyen kaynaklardan uzantı yüklemek.** Resmî mağazaları ve güvenilir geliştiricileri kullanın.
- **HTTPS’nin her şeyi gizlediğini sanmak.** HTTPS bir sayfanın içeriğini şifreler. Çerezler ve parmak izi oluşturma HTTPS üzerinden de çalışır.
- **Kuantum sonrası HTTPS’nin ZEC’ınızı korumasını beklemek.** Bu koruma tarayıcı bağlantısını kapsar. Zcash işlemleri, Zcash'ün kendi kriptografisine dayanır. Bkz. [Zcash Kuantum Sonrası mı?](/zcash-tech/is-zcash-post-quantum).
- **Brave ve Zcash bölümünü geleceğe yönelik bir plan olarak okumak.** Brave Wallet içindeki korumalı ZEC, 2025 tarihinde kullanıma sunuldu. Güncel özellikler için [Cüzdanlar](/using-zcash/wallets) sayfasına bakın.

## İlgili Sayfalar

- [Tor ve I2P](/privacy-tools/tor-and-i2p): IP adresinizi ve ağ üstverilerinizi gizler.
- [VPN ve dVPN](/privacy-tools/vpn-and-dvpn): Cihazınız ile ağ arasındaki trafiği şifreler.
- [Güvenli Mesajlaşma Uygulamaları](/privacy-tools/secure-messengers): Uçtan uca şifrelenmiş sohbet ve Zcash memoları.
- [Cüzdanlar](/using-zcash/wallets): Brave Wallet ve ZEC destekleyen diğer cüzdanlar.
- [Zcash Kuantum Sonrası mı?](/zcash-tech/is-zcash-post-quantum): Zcash bugün kuantum saldırılarına karşı neleri koruyor.
