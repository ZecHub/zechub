<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor ve I2P

Tor ve I2P, trafiğinizin nereden geldiğini gizleyen iki ağdır. Bu sayfada aralarındaki farkları, bir Zcash cüzdanını Tor üzerinden yönlendirmeyi ve Zcash düğümleri için bugün nelerin mümkün olmadığını açıklıyoruz.

> **Kısa yanıt.** Bir cüzdan bağlantısını veya gezinme etkinliğini anonimleştirmek için pratik seçenek Tor'dır. Mevcut hiçbir Zcash düğümü I2P'yi desteklemez. Bir düğümü Tor üzerinden çalıştırmak şu anda desteklenmiyor: zcashd 18 Temmuz 2026'da destek süresinin sonuna ulaştı ve Zebra'ın Tor özelliği hâlâ ana kod tabanında devre dışı. Tor *nerede olduğunuzu* gizler, *zincir üstünde ne yaptığınızı* değil; bu nedenle şeffaf işlemler herkese açık kalır.

## Tor ve I2P karşılaştırması

| | Tor | I2P |
| --- | --- | --- |
| Nedir? | Trafiğinizi üç aktarıcı üzerinden yönlendiren bir ağ | Tamamen şifrelenmiş eşler arası bir bindirme ağı |
| Normal web'e erişir mi? | Evet, ayrıca onion hizmetlerine de | Hayır, I2P içindeki hizmetler (e-posta, sohbet, torrentler) için tasarlanmıştır |
| Zcash desteği | Cüzdanlar bu ağ üzerinden bağlanabilir; aşağıya bakın | Mevcut hiçbir Zcash düğümü desteklemez |
| En uygun kullanım | Cüzdan bağlantılarını ve gezinme etkinliğini anonimleştirmek | Adresinizi açığa çıkarmadan sitelere ve hizmetlere erişmek |

Ayrıntılı bir karşılaştırma için [I2P projesinin Tor](https://geti2p.net/en/comparison/tor) ile karşılaştırmasına ve [Privacy Guides'ın Tor](https://www.privacyguides.org/en/tor/) sayfasına bakın.

## Tor

[Tor](https://www.torproject.org/) bir vekil ağdır. Uygulamalar bu ağ üzerinden bağlanır ve trafik, kullanıcının IP adresini iletişim kurdukları site ve sunuculardan gizleyen Tor ağı üzerinden yönlendirilir.

### Orbot ile bir mobil cüzdanı Tor üzerinden yönlendirme

Orbot, cihazınızdaki tüm uygulamaların trafiğini Tor ağı üzerinden yönlendiren, akıllı telefonlar için tasarlanmış ücretsiz bir sanal özel ağdır (VPN).

Bir Zcash cüzdanını Tor üzerinden yönlendirmek için bu talimatları izleyin. Bu kılavuzun önceki sürümlerinde kullanılan YWallet artık bakımı yapılmadığını ve Ironwood sonrasında ağı takip etmeyeceğini unutmayın; bu nedenle [Wallets](/using-zcash/wallets) sayfasından bakımı yapılan bir cüzdan seçin.

<PointList>

<PointItem n="1" title="Install Orbot">

Uygulama mağazasından *Orbot* uygulamasını indirip yükleyin.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Yükleme tamamlandıktan sonra bir karşılama mesajı görünür. *Orbot* ana sayfasına ilerleyin ve *'Tor Enabled Apps'* seçeneğine tıklayın.

</PointItem>

<PointItem n="3" title="Select your wallet">

Ekranda Tor uyumlu uygulamaların listelendiği bir sayfa açılır. Listeden Zcash cüzdanınızı bulun ve seçili olduğundan emin olun.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

VPN kurmak için bir bağlantı isteği görünür. Bu istek, *Orbot* uygulamasının ağ trafiğini izlemesine olanak tanır. Bu izin verildikten sonra *Orbot* başlatılır.

</PointItem>

<PointItem n="5" title="Check the connection">

Tor uygulamasının çalıştığını doğrulamak için görev çubuğunu veya Orbot ana sayfasını kontrol edin. 'Tor ağına bağlandı' mesajını gördüğünüzde bağlantı kurulmuş demektir.

</PointItem>

</PointList>

*Not: Tor mobil ağınız tarafından engelleniyorsa, bağlanmak için alternatif olarak bir Köprü Sunucusu kullanabilirsiniz.*

### Tor uygulamasını bilgisayara yükleme

* Tor tarayıcısı resmî web sitesinden indirilebilir; bağlantıya [buradan](https://download.torproject.org/) erişebilirsiniz.

 Tor yüklemenin en kolay yolu Tor Browser Bundle kullanmaktır. Başsız kurulumları tercih ediyorsanız Tor arka plan hizmetini ayrıca yükleyebilirsiniz.

*Not: Varsayılan olarak Tor Browser Bundle, tcp/9150 bağlantı noktasında bir SOCKS dinleyicisi sunar; Tor arka plan hizmeti ise tcp/9050 bağlantı noktasında SOCKS dinleyicisi sunar.*

* İşletim sisteminize özel yükleme [talimatları](https://support.torproject.org/little-t-tor/getting-started/installing/) için Tor Project'in sağladığı bilgilere bakın.

## I2P

[Invisible Internet Project](https://geti2p.net/en/about/intro), mesajların içeriğini, kaynağını ve hedefini gözlemcilerden gizler.

### I2P'yi yükleme

İki uygulama vardır. Özgün [Java I2P](https://geti2p.net/en/download), Windows, macOS, Linux ve Android üzerinde çalışır. C++ ile yazılmış [i2pd](https://i2pd.website/) daha hafiftir ve sunucularda ya da düşük güçlü makinelerde genellikle tercih edilir.

Çalışmaya başladıktan sonra I2P, `127.0.0.1:7657` adresinde yerel bir konsol; `127.0.0.1:4444` (HTTP) ve `127.0.0.1:4447` (SOCKS) adreslerinde ise vekil sunucular sunar. İlk başlatmada birkaç dakika beklemeniz gerekebilir: I2P'nin herhangi bir şey çalışmadan önce ağ üzerinden tüneller kurması gerekir. Çevrimiçi kaldığı süre uzadıkça daha hızlı çalışır.

### I2P ve Zcash

Şunu unutmayın: **Mevcut hiçbir Zcash düğümü I2P'yi yerel olarak desteklemez.** Zebra I2P desteğine sahip değildir; zcashd da sahip değildi. Bir Zcash düğümünü I2P üzerinden çalıştırmayı öneren bir kılavuz görürseniz, yazılımın yapamadığı bir şeyi anlattığını bilin.

I2P'nin burada gerçekten işe yaradığı alan, cüzdanla ilgili diğer her şeydir: Adresinizi açığa çıkarmadan bir siteye, foruma veya hizmete erişmek. Cüzdan bağlantısının kendisini anonimleştirmek için bugün pratik seçenek Tor'dır; aşağıdaki bölümlerde bu seçenek ele alınmaktadır.

## Tor üzerinden düğüm çalıştırma

En çok değişen bölüm burası; dürüst yanıt şu ki, bunu yapmak artık eskisinden daha zor.

**zcashd artık yok.** Destek süresi sona erdi ve 18 Temmuz 2026'da 3.417.100 numaralı blokta durdu. Yeniden başlatılmayacak, indirme sayfası 404 hatası veriyor ve apt deposu artık sunulmuyor. `zcashd -proxy=127.0.0.1:9050` çalıştırmanızı söyleyen talimatlar artık hiçbir şeye uygulanmıyor.

**Zebra da bunu henüz yapamıyor.** Bakımı yapılan düğüm yazılımı Zebra'dır ve ağ paketi Tor için yalıtılmış bağlantı kodu içerse de bu özellik `zebra-network/Cargo.toml` içinde yorum satırı olarak devre dışı bırakılmıştır:

```
# tor = ["arti-client", "tor-rtcompat"]
```

Paket belgelerinde de aynı şey açıkça belirtiliyor: “Tor bağlantıları, `arti-client`'ın bağımlılığı olan `x25519-dalek v1.2.0` güncellenene kadar devre dışıdır.” `connect_isolated_tor` işlevi de aynı şekilde yorum satırı olarak devre dışı bırakılmıştır. Dolayısıyla bugün bir Zcash düğümünü Tor üzerinden çalıştırmanın desteklenen bir yolu yoktur.

Şu anda düğüm düzeyinde anonimlik gerekiyorsa, uygulanabilir yöntem düğümün kendisini yapılandırmak yerine tüm makineyi işletim sistemi düzeyinde Tor veya bir VPN arkasına almaktır. Bu yöntem, oluşturulmamış düğüm özelliklerine bel bağlamadan ağ konumunuzu korur.

## Bugün hâlâ yapabilecekleriniz

- **Yukarıda açıklandığı gibi, mobil cihazınızda Orbot ile cüzdanınızı Tor üzerinden yönlendirin.** Bu, çoğu kişi için pratik seçenektir ve IP adresinizi cüzdanınızın bağlandığı lightwalletd sunucusundan gizler
- **Tor Browser kullanın.** Blok gezginleri, forumlar ve adresinizle ilişkilendirilmesini istemediğiniz diğer her şey için
- **Tor'ın neleri gizlemediğini unutmayın.** Ağ konumunuzu anonimleştirir, zincir üstündeki etkinliğinizi değil. Şeffaf bir adresten gönderim yapmak herkese açık kalır; korumalı havuzlar arasında aktarılan değer de tutarı açığa çıkarır. Görünür kalanlar için [Shielded Pools](/using-zcash/shielded-pools) sayfasına bakın

## İlgili sayfalar

- [VPN ve DVPN](/privacy-tools/vpn-and-dvpn): VPN alternatifleri ve karşılaştırmaları
- [Web Tarayıcıları](/privacy-tools/web-browsers): günlük gizlilik için tarayıcıları güçlendirme
- [Arti](/privacy-tools/arti-tor): Tor Project'in Rust istemcisi
- [Güvenli Mesajlaşma Uygulamaları](/privacy-tools/secure-messengers): özel iletişim araçları
- [Bir Blok Gezgini Neleri Görebilir?](/zcash-tech/what-a-block-explorer-can-see): ağ düzeyindeki gizliliğin neleri koruduğu ve neleri korumadığı
- [Shielded Pools](/using-zcash/shielded-pools): ağ katmanında anonimlik olsa bile zincir üstünde görünür kalanlar
