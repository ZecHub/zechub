# Zero to Zero Knowledge: Güvenilir Yürütme Ortamları (Trusted Execution Environments, TEEs)

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Güvenilir Yürütme Ortamı (TEE), işlemcinin kodun; sahibinin ve işletim sisteminin de dâhil olduğu makinenin geri kalanının okuyamadığı veriler üzerinde çalışabildiği korumalı bir alanıdır. Bazı blokzincirler gizlilik sağlamak için TEE'leri kullanır. Zcash ise kullanmaz: sıfır bilgi (zero-knowledge) kanıtlarına dayanır. Bu sayfada TEE'lerin nasıl çalıştığı, blokzincirlerin bunları nerelerde kullandığı ve aradaki ödünleşimler açıklanmaktadır.

## Blokzincirler ve TEE'ler neden bir arada kullanılır?

Bu iki teknolojinin güçlü yönleri birbirinin tersidir:

| | Blokzincir | TEE |
|---|---|---|
| Kullanılabilirlik ve durumun kalıcı olması | Evet | Hayır: Bir enklav (enclave) kendi durumunu saklamaz |
| Tüm durumun herkese açık olarak doğrulanması | Evet | Hayır |
| Özel ve yoğun hesaplama | Sınırlı | Evet |

İkisini birleştiren bir tasarımda, Zincir durumu ve herkese açık kaydı korurken özel hesaplama enklavların içinde yürütülebilir.

## TEE nasıl çalışır?

- **Enklav.** Enklavın içindeki kod ve veriler bellekte şifrelenir ve yalnızca işlemcinin içinde şifresi çözülür.
- **Uzaktan doğrulama.** Enklav, uzaktaki bir tarafa gerçek güvenli donanım olduğunu, beklenen uygulamanın çalıştığını ve kurcalanmadığını kanıtlayabilir. Uzaktan doğrulama, donanımın tuttuğu ve dışarıdan okunamayan özel anahtarlara dayanır.
- **Veri mühürleme.** Enklavın kalıcı depolama alanı olmadığından, verileri dışarıda saklamadan önce CPU'dan türetilen bir anahtarla şifreler. Verilerin mührünü yalnızca aynı sistem açabilir.

## Blokzincirlerdeki örnekler

**Secret Network**, doğrulayıcıları Intel SGX enklavlarını çalıştıran, Cosmos SDK tabanlı bir Zincirdir. İşlemler enklavların içinde işlenir ve verilerin şifresi yalnızca orada çözülür; böylece akıllı sözleşmeler şifrelenmiş girdiler, çıktılar ve durum üzerinde çalışabilir. Konsensüs Şifreleme tohumu her doğrulayıcının TEE'sinde tutulur ve akıllı sözleşmeler benzersiz Şifreleme anahtarları kullanır.

**Oasis Network**, Sapphire ParaTime aracılığıyla gizli akıllı sözleşmeler sunar. Şifrelenmiş veriler sözleşmeyle birlikte TEE'ye girer, orada şifresi çözülüp işlenir ve TEE'den çıkmadan önce yeniden şifrelenir.

## TEE'ler ve doğrulayıcı anahtarları

Proof-of-stake doğrulayıcıları imzalama anahtarlarını gizli tutmalı, çevrimiçi kalmalı ve çelişkili mesajları imzalamaktan kaçınmalıdır; aksi hâlde stake'leri kesilebilir. TEE, bu anahtarları açık metin olarak ifşa etmeden tutup kullanabilir; TEE'lerin proof-of-stake tasarımlarında yer almasının nedenlerinden biri budur.

## Sınırlamalar ve riskler

TEE'ye dayanan gizlilik, çip üreticisine ve donanıma güvenmeye bağlıdır. Bu güven sınanmıştır:

- **Yan kanal ve fiziksel saldırılar.** Araştırmacılar TEE'lerden defalarca gizli bilgileri çıkarmıştır. Ekim 2025'te *TEE.Fail* saldırısı, işlemci ile DDR5 bellek arasına özel bir cihaz yerleştirildiğinde fiziksel erişimi olan bir saldırganın Intel SGX ve TDX'den, ayrıca AMD SEV-SNP'den anahtarları çıkarabileceğini gösterdi. Çıkarılan uzaktan doğrulama anahtarları, saldırganların kendilerini gerçek güvenli donanım gibi tanıtmalarına olanak sağlayabilir. [The Hacker News haberi](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)ne bakın.
- **Üreticilerin tutumu.** Intel ve AMD, fiziksel saldırıların bu ürünlerin koruma kapsamı dışında olduğunu belirtti. Araştırmacılar, bu saldırıların gerçek dünyada kullanıldığına dair herhangi bir kanıta rastlamadıklarını bildirdi.
- **Bunun anlamı.** TEE'ler en çok uzaktaki saldırganlara karşı etkilidir. Makineye fiziksel erişimi olan bir düğüm işletmecisi, farklı bir tehdit modelidir.

## Zcash ile karşılaştırma

| | TEE tabanlı gizlilik | Zcash korumalı havuzları |
|---|---|---|
| Gizliliğin kaynağı | Donanım yalıtımı | Sıfır bilgi kanıtları |
| Güvenmeniz gerekenler | Çip üreticisi, uzaktan doğrulama ve düğümlerin fiziksel güvenliği | Kriptografi ve protokol uygulaması |
| Doğrulayıcıların görebildiği veriler | Enklavların içinde şifresi çözülür | Erişilemez: Doğrulayıcılar yalnızca kanıtları kontrol eder |
| Donanım bozulursa | Veriler açığa çıkabilir | Uygulanamaz |

Zcash'te korumalı işlemler yayımlanır ve herkese açık olarak kontrol edilir; kanıt, geçerlilik dışında hiçbir şeyi açığa çıkarmaz. Zcash Shielded Assets da aynı modeli izler.

## Zcash ve proof-of-stake

Zcash'in proof-of-stake araştırmaları, [Crosslink](/zcash-tech/crosslink-protocol) adlı, Zcash'in proof-of-work Zincirine proof-of-stake kesinlik katmanı ekleyen hibrit bir protokol önerisiyle sonuçlandı. Tasarım ve güncel durumu için bu sayfaya bakın.

## Daha fazla okuma

- [Crosslink Protokolü](/zcash-tech/crosslink-protocol)
- [The Hacker News: TEE.Fail yan kanal saldırısı](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): serinin tamamı
