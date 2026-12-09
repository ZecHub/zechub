# Valar Group

**Valar Group**, ZEC sahipleri için Zcash ölçeklendirme ve özel yönetişim üzerinde çalışan bağımsız bir mühendislik grubudur. Başlıca projeleri, özel bir coin sahibi oylama sistemi olan Shielded Vote ve Project Tachyon ile birlikte liderliğini üstlendiği bir Zcash tam düğüm olan [Zakura](/zcash-tech/zakura-node)’dır.

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## Genel bakış

| | |
|---|---|
| **Liderlik** | Osmosis kurucu ortağı Dev Ojha |
| **Odak alanı** | Özel coin sahibi yönetişimi, tam düğüm yazılımı, cüzdan eşitlemesi ve ağ ölçeklendirmesi |
| **Başlıca projeler** | Shielded Vote, Zakura, Özel Bilgi Getirimi (Private Information Retrieval, PIR) |
| **Birlikte çalıştıkları** | Project Tachyon, ZODL, Zcash Foundation ve Shielded Labs |

Valar Group bağımsız bir katkı sağlayıcı olarak çalışır ve protokolün sahibi değildir. Protokol değişiklikleri yine ZIP’ler, uygulama, inceleme ve topluluk sinyallemesi süreçlerinden geçer. Rolü, bu süreçleri uygulanabilir kılan sistemleri tasarlamak, geliştirmek ve yayımlamaktır.

## Shielded Vote

Zcash’in otomatik bir zincir üstü yönetişimi yoktur. Coin sahibi anketleri, daha geniş bir kabaca konsensüs sürecini besleyen tavsiye niteliğinde sinyallerdir. Valar Group, sahiplerin kimliklerini veya ne kadar varlık tuttuklarını açıklamadan korumalı bakiyelerinden oy kullanabilmeleri için **Shielded Vote**’u geliştirdi.

İşleyişi kısaca şöyledir:

- **Her ZEC için bir oy.** Anlık görüntü yüksekliğinde tutulan her Ironwood ZEC, 1 oy sayılır. Seçmenler, o yükseklikte harcanmamış bir bakiye tuttuklarını kanıtlar ve ayrı bir yönetişim anahtarı tarafından kontrol edilen bir oylama note’u oluşturur.
- **Şifrelenmiş tutarlar.** Her oy, 16 şifrelenmiş parçaya bölünür ve rastgele zamanlarda gönderim sunucularına iletilir; böylece bir oy, onu oluşturan note’larla ilişkilendirilemez. Tutarlar homomorfik şifreleme kullanılarak toplanır.
- **Özel kanıtlar.** Bir note’un nullifier’ını açıklamadan harcanmamış olduğunu kanıtlamak için Özel Bilgi Getirimi kullanılır. Forum gönderisinde, PIR bileşeninin Zellic tarafından denetlendiği belirtiliyor.
- **Paylaşılan kontrol.** Önerilen tasarımda Project Tachyon, Zcash Foundation, ZODL, Shielded Labs ve Valar Group temsilcilerinden oluşan 2/5 eşikli bir koordinatör multisig’i oylama turları oluşturur ve doğrulayıcıları kabul eder. En az 10 doğrulayıcı Zincir’i çalıştırır ve şifre çözme anahtarının parçalarını tutar; nihai sayımı çözmek için doğrulayıcıların üçte ikisinin eşiğine ulaşılması gerekir. Böylece hiçbir taraf tek başına bireysel oyları okuyamaz.

### NU7 anketi

Valar Group’in sistemi, 2026’da NU7 coin sahibi anketini yürüttü. Yalnızca 24 Ağustos’taki anlık görüntüde Ironwood içinde harcanabilir durumda olan ZEC oy kullanabildi; oylama 25 Ağustos’tan 14 Eylül’e kadar sürdü. Uygun durumdaki yaklaşık 3,6 milyon ZEC içinden yaklaşık 2,4 milyonu katıldı ve 1 milyonluk ZEC katılım eşiği aşıldı. Anketin kararlarını ve katılım yollarını öğrenmek için [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting) sayfasına bakın.

## Zakura

**Zakura**, Zebra kod tabanı üzerine kurulmuş ve onun konsensüs kurallarıyla uyumlu bir Zcash tam düğümdür. Valar Group ve Project Tachyon projeye birlikte liderlik ediyor. 1.0.0 sürümü, zcashd kullanım ömrünün sona ermesinden önce, 15 Temmuz 2026’da yayımlandı. Ironwood desteği sunar, zcashd arayüzünü izleyen bir uyumluluk modu sağlar ve bir anlık görüntüden başlatılabilir. Özellikler ve kurulum için [Zakura Node](/zcash-tech/zakura-node) sayfasına, Zebra ile karşılaştırması içinse [Full Nodes](/zcash-tech/full-nodes) sayfasına bakın.

## Özel Bilgi Getirimi

Korumalı cüzdanların çok miktarda Zincir verisini taraması gerekir. Valar Group, cüzdanların ihtiyaç duydukları kanıtları bütün nullifier kümelerini indirmeden ve hangi note’larla ilgilendiklerini açıklamadan alabilmeleri için PIR hizmetleri ve kütüphaneleri geliştirir. PIR, Shielded Vote’un temel bileşenlerinden biridir ve daha genel olarak özel cüzdan eşitlemesini hızlandırmayı amaçlar.

## Ironwood

Orchard güvenlik açığının ardından Project Tachyon, Valar Group ve ZODL, [Ironwood](/zcash-tech/ironwood) mimarisinin tanımlanmasına yardımcı oldu, konsensüs kurallarını yazdı ve biçimsel doğrulama çalışmalarını yürüttü. Shielded Labs ve Zcash Foundation de katkıda bulundu; Foundation ise Ironwood’i Zebra’de uyguladı.

## İlgili sayfalar

- [Zakura Node](/zcash-tech/zakura-node): Valar Group’in birlikte liderlik ettiği tam düğüm
- [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting): Anketlerin işleyişi ve nasıl oy kullanılacağı
- [Project Tachyon](/zcash-tech/project-tachyon): Valar Group’in birlikte çalıştığı ölçeklendirme çalışması
- [Shielded Labs](/zcash-organizations/shielded-labs): Shielded Vote multisig’indeki 5 kuruluştan biri
- [ZODL](/zcash-organizations/zodl): Shielded Vote multisig’indeki diğer bir kuruluş

## Kaynaklar

- [The Coinholder Voting Chain](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Community Forum, Ağustos 2026
- [Zcash Q3 Raporu: Zakura Launches, Privacy Pool Supply Returns to 29%](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs
