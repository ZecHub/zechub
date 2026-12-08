# Valar Group

**Valar Group** ZEC sahipleri için Zcash ölçeklendirme ve özel yönetişim üzerinde çalışan bağımsız bir mühendislik grubudur. Başlıca projeleri, özel bir coin sahibi oylama sistemi olan Shielded Vote ve Project Tachyon ile birlikte eş liderliğini yürüttüğü bir Zcash tam düğüm (full node) olan [Zakura](/zcash-tech/zakura-node)'tir.

<OrgLinks items='[{"label": "Web sitesi", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## Genel bakış

| | |
|---|---|
| **Lideri** | Osmosis'un kurucu ortağı Dev Ojha |
| **Odak alanı** | Özel coin sahibi yönetişimi, tam düğüm yazılımı, cüzdan eşitlemesi ve ağ ölçeklendirmesi |
| **Başlıca projeleri** | Shielded Vote, Zakura, Özel Bilgi Getirme (Private Information Retrieval, PIR) |
| **Birlikte çalıştığı kuruluşlar** | Project Tachyon, ZODL, Zcash Foundation ve Shielded Labs |

Valar Group bağımsız bir katkı sağlayıcı olarak faaliyet gösterir ve protokolün sahibi değildir. Protokol değişiklikleri hâlâ ZIP'ler, uygulama, inceleme ve topluluk sinyalleri süreçlerinden geçer. Rolü, bu süreçleri uygulanabilir kılan sistemleri tasarlamak, geliştirmek ve yayımlamaktır.

## Shielded Vote

Zcash'te otomatik zincir üstü yönetişim yoktur. Coin sahibi anketleri, daha geniş bir kabaca konsensüs sürecine katkı sağlayan danışma niteliğindeki sinyallerdir. Valar Group, sahiplerin kimliklerini veya ne kadar varlık tuttuklarını açıklamadan korumalı bakiyelerinden oy kullanabilmesi için **Shielded Vote**'u geliştirdi.

Kısaca çalışma şekli:

- **Her ZEC için bir oy.** Anlık görüntü yüksekliğinde tutulan her Ironwood ZEC bir oy sayılır. Seçmenler, o yükseklikte harcanmamış bir bakiyeye sahip olduklarını kanıtlar ve ayrı bir yönetişim anahtarının kontrol ettiği bir oylama note'u oluşturur.
- **Şifrelenmiş tutarlar.** Her oy, şifrelenmiş 16 paya bölünür ve gönderim sunucularına rastgele zamanlarda iletilir; böylece bir oy, arkasındaki note'larla ilişkilendirilemez. Tutarlar homomorfik şifreleme altında toplanır.
- **Özel kanıtlar.** Bir note'un harcanmamış olduğunu, nullifier'ını açığa çıkarmadan kanıtlamak için Özel Bilgi Getirme kullanılır. Forum gönderisinde, PIR bileşeninin Zellic tarafından denetlendiği belirtiliyor.
- **Paylaşılan kontrol.** Önerilen tasarımda, Project Tachyon, Zcash Foundation, ZODL, Shielded Labs ve Valar Group temsilcilerinden oluşan 2/5'lik bir koordinatör çoklu imzası oylama turları oluşturur ve doğrulayıcıları kabul eder. En az 10 doğrulayıcı Zincir'i çalıştırır ve şifre çözme anahtarının paylarını tutar; nihai sayımı çözmek için doğrulayıcıların üçte ikisinin eşiğine ulaşılması gerekir. Böylece hiçbir taraf tek başına bireysel oyları okuyamaz.

### NU7 anketi

Valar Group'ın sistemi, 2026'da NU7 coin sahibi anketini yürüttü. Yalnızca 24 Ağustos'taki anlık görüntüde Ironwood içinde harcanabilir durumda olan ZEC oy kullanabildi; oylama 25 Ağustos'tan 14 Eylül'e kadar sürdü. Uygun durumdaki yaklaşık 3,6 milyon ZEC arasından yaklaşık 2,4 milyonu katıldı; bu sayı, 1 milyonluk ZEC katılım eşiğini aştı. Anketin kararları ve katılım yolları için [Korumalı Coin Sahibi Oylaması](/zcash-tech/shielded-coinholder-voting) sayfasına bakın.

## Zakura

**Zakura**, Zebra kod tabanı üzerine kurulmuş ve onun konsensüs kurallarıyla uyumlu bir Zcash tam düğümdür. Valar Group ve Project Tachyon projeye eş liderlik eder. 1.0.0 sürümü, zcashd'ın 18 Temmuz'daki kullanım ömrü sonundan önce, 15 Temmuz 2026'da yayımlandı. Ironwood desteği sunar, zcashd arayüzünü izleyen bir uyumluluk modu sağlar ve bir anlık görüntüden başlatılabilir. Özellikler ve kurulum için [Zakura Düğüm](/zcash-tech/zakura-node) sayfasına, Zebra ile karşılaştırması için [Tam Düğümler](/zcash-tech/full-nodes) sayfasına bakın.

## Özel Bilgi Getirme

Korumalı cüzdanların çok miktarda Zincir verisini taraması gerekir. Valar Group, bir cüzdanın ihtiyaç duyduğu kanıtları, nullifier kümelerinin tamamını indirmeden ve hangi note'larla ilgilendiğini açığa çıkarmadan alabilmesi için PIR hizmetleri ve kütüphaneleri geliştirir. PIR, Shielded Vote'un temel bir bileşenidir ve daha genel olarak cüzdanların özel eşitlemesini hızlandırmayı amaçlar.

## Ironwood

Orchard güvenlik açığının ardından Project Tachyon, Valar Group ve ZODL, [Ironwood](/zcash-tech/ironwood) mimarisinin tanımlanmasına yardımcı oldu, konsensüs kurallarını yazdı ve biçimsel doğrulama çalışmalarını yürüttü. Shielded Labs ve Zcash Foundation da çalışmalara katıldı; Foundation ise Ironwood'ı Zebra içinde uyguladı.

## İlgili sayfalar

- [Zakura Düğüm](/zcash-tech/zakura-node): Valar Group'ın eş liderliğini yürüttüğü tam düğüm
- [Korumalı Coin Sahibi Oylaması](/zcash-tech/shielded-coinholder-voting): anketlerin işleyişi ve nasıl oy kullanılacağı
- [Project Tachyon](/zcash-tech/project-tachyon): Valar Group'ın birlikte çalıştığı ölçeklendirme çalışması
- [Shielded Labs](/zcash-organizations/shielded-labs): Shielded Vote çoklu imzasındaki beş kuruluştan biri
- [ZODL](/zcash-organizations/zodl): Shielded Vote çoklu imzasındaki diğer bir kuruluş

## Kaynaklar

- [Coin Sahibi Oylama Zinciri](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Topluluk Forumu, Ağustos 2026
- [Zcash 3. Çeyrek Raporu: Zakura Lansmanı, Gizlilik Havuzu Arzı %29'a Döndü](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs
