# Shielded Labs

**Shielded Labs** İsviçre merkezli, bağışlarla finanse edilen bağımsız bir kuruluştur ve Zcash için mühendislik ve araştırma kapasitesi sağlar. Belirtilen misyonu, ağın sürdürülebilirliğine, güvenliğine ve ölçeklenebilirliğine odaklanarak insan özgürlüğünü ve kendi egemenliğini güçlendiren, durdurulamaz özel para oluşturmaktır.

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## Genel bakış

| | |
|---|---|
| **Merkezi** | İsviçre; İsviçre derneği olarak kurulmuştur |
| **Finansman** | Zcash sahipleri ve destekçilerinden gelen bağışlar |
| **Geliştirme Fonu** | Geliştirme Fonu’ndan ve blok ödüllerinden bağımsız olarak faaliyet gösterir |
| **Diğerleriyle ilişkisi** | Electric Coin Company’ın, Zcash Foundation’ın veya Zcash Community Grants’nin parçası değildir |
| **Odak noktası** | Tüketici ürünlerinden ziyade protokol araştırması ve mühendisliği |

## Projeler

| Proje | Açıklama |
|---|---|
| [Network Sustainability Mechanism](https://shieldedlabs.net/nsm/) | Zcash’in 21 milyon ZEC arz üst sınırının uzun vadeli sürdürülebilirliğini desteklemek üzere önerilen değişiklikler. Bunlar arasında gönüllü yakımlar, daha yumuşak bir ihraç eğrisi ve ZIP 233, 234 ve 235’te açıklanan ücret yakımı yer alır |
| [Crosslink](https://shieldedlabs.net/crosslink-faq/) | Zcash’in iş kanıtı (proof-of-work) blok üretimine hisse kanıtı (proof-of-stake) kesinliği ekleyen, önerilen hibrit bir konsensüs (consensus) yükseltmesi. Bkz. [Crosslink Protocol](/zcash-tech/crosslink-protocol) |
| [Dynamic Fees](https://shieldedlabs.net/fees/) | Karşılaştırılabilir işlemlere dayalı, piyasa tarafından belirlenen işlem ücretleri üzerine çalışmalar |
| [Zero](https://shieldedlabs.net/zero/) | Borsalar, madencilik havuzları, cüzdan sağlayıcıları ve diğer kuruluşlar için açık kaynaklı Zcash altyapı yazılımı paketi |
| [Ironwood](https://shieldedlabs.net/ironwood/) | Orchard güvenlik açığının ardından dolaşımdaki arzın doğrulanabilir sağlamlığını yeniden tesis eden ağ yükseltmesi ve yeni korumalı (shielded) havuz |
| [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | Zcash için yüksek güvence sunan kuantum sonrası kriptografiye yönelik araştırma ve mühendislik |

Shielded Labs, uzun süredir çalışan altyapı ve kurumsal düzeyde destekle düğüm operatörlerine de destek verir.

## Epoch

Epoch, 1 Ekim 2026’da duyuruldu. Amacı; kuantum bilgisayarlar, yapay zekâ destekli saldırılar ve devlet düzeyindeki hasımlar dâhil olmak üzere saldırganların yetenekleri değiştikçe güvenli kalacak, üretime hazır ve yüksek güvence sunan kriptografi geliştirmektir. Uygulamaların kriptografik tasarımla eşleştiğini göstermek için biçimsel doğrulamadan yararlanır.

Çalışmaya üç kriptograf liderlik ediyor:

- **Ulrich Haböck**, Baş Kriptograf. Daha önce StarkWare bünyesinde kriptograf, Polygon Labs’ta (Polygon Zero) uygulamalı kriptograf olarak çalıştı.
- **Luke Edwards**, Kriptografi Mühendisi. Daha önce 2022’den itibaren Aztec’in kriptografi mühendisliği ekibinde görev yaptı ve son olarak teknik liderlik üstlendi.
- **Suyash Bagad**, Kriptografi Mühendisi. Daha önce Aztec bünyesinde çalıştı; burada Barretenberg kriptografi kütüphanesi ve PLONK kanıt sistemleri ailesi üzerinde çalıştı.

1. Aşama araştırma ve tasarımdan oluşur: mevcut araştırmaların taranması, aday yapıların Zcash’in güvenlik ve performans gereksinimlerine göre değerlendirilmesi ve [Project Tachyon](/zcash-tech/project-tachyon) ile diğer çalışmaların koordinasyonunda somut bir kuantum sonrası tasarım önerisi hazırlanması. Hedef, gelecekteki bir ağ yükseltmesinin temelini oluşturabilecek, 2027 sonuna kadar üretime hazır bir uygulama geliştirmektir. Shielded Labs, tasarımın en az 128 bit güvenlik sağlaması, asgari ve iyi anlaşılmış varsayımlara dayanması ve biçimsel olarak doğrulanması gerektiğini belirtiyor.

## Ironwood

2026’da, Orchard korumalı havuzunda kritik bir sahtecilik güvenlik açığı, Shielded Labs güvenlik araştırmacısı Taylor Hornby tarafından keşfedildi. Açık, ZODL liderliğinde gerçekleştirilen acil bir ağ yükseltmesiyle giderildi.

Ardından [Ironwood](/zcash-tech/ironwood), dolaşımdaki arz için bağımsız güveni yeniden tesis etti. Düzeltilmiş Orchard devresini kullanan yeni bir korumalı havuz oluşturur ve özgün Orchard havuzunu mühürler; böylece fonlar bu havuzdan yalnızca Zcash’in mevcut turnikesi (turnstile) aracılığıyla çıkabilir. Project Tachyon, Valar Group ve ZODL mimarinin tanımlanmasına yardımcı oldu, konsensüs kurallarını yazdı ve biçimsel doğrulamayı gerçekleştirdi. Zcash Foundation, Ironwood’i Zebra’te uyguladı. Shielded Labs, güvenlik açığının bulunup giderilmesine, çözümün tasarlanıp incelenmesine ve ekosistemin etkinleştirmeye hazırlanmasına katkıda bulundu.

## Yönetişim bilgileri

Shielded Labs; protokol oylamalarını, ZCAP katılımını, coinholder yönlendirmeli finansmanı ve oylamayı destekleyen cüzdanları izleyen bir [yönetişim sayfası](https://shieldedlabs.net/governance/) yayımlar.

Zcash, protokol değişiklikleri için otomatik zincir üstü yönetişim kullanmaz. Oylamalar ve topluluk görüşleri, kabaca uzlaşıya dayalı sürece katkı sağlayan tavsiye niteliğinde sinyallerdir. Shielded Labs’in sayfası, bu sinyallerin izlenmesini ve doğrulanmasını kolaylaştırmayı amaçlar. Bkz. [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting) ve [Funding & Governance Overview](/zcash-community/zcash-governance).

## Finansman

Shielded Labs, bağışlarla finanse edilir. İki bağış kamuoyuna duyurulmuştur:

- 20 Ocak 2026’da Tyler ve Cameron Winklevoss, Network Sustainability Mechanism’i, Crosslink’i ve Dynamic Fees’i desteklemek üzere 3.221 ZEC bağışladı; bu miktar o sırada yaklaşık 1,2 milyon ABD doları değerindeydi. Bu, ikinci bağışlarıydı. 2023’te yaptıkları ilk bağış, Crosslink ekibinin kurulmasına katkıda bulundu ([The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)).
- 6 Şubat 2026’da Vitalik Buterin, prototip aşamasından sürekli ve teşvikli bir test ağına, oradan da üretime hazır olma aşamasına geçişine yardımcı olmak için Crosslink’ye ikinci bir bağış yaptı.

## Diğerleriyle çalışma biçimi

Shielded Labs kendi önceliklerini belirler, ZIP sürecini izler ve ZODL ile Zcash Foundation’le yakın çalıştığını belirtir.

## İlgili sayfalar

- [Crosslink Protocol](/zcash-tech/crosslink-protocol): Shielded Labs’in üzerinde çalıştığı hisse kanıtı kesinliği tasarımı
- [Ironwood](/zcash-tech/ironwood): dolaşımdaki arzı yeniden tesis eden yükseltme
- [Project Tachyon](/zcash-tech/project-tachyon): Epoch’in koordinasyonunu yürüttüğü ölçeklendirme çalışması
- [ZODL](/zcash-organizations/zodl) ve [Zcash Foundation](/zcash-organizations/zcash-foundation): Shielded Labs’in birlikte çalıştığı kuruluşlar
- [Obscura Labs](/zcash-organizations/obscura-labs): duyurusunda desteği için Shielded Labs’e teşekkür eden, Nijerya merkezli bağımsız kuruluş

## Kaynaklar

- [Shielded Labs: projeler](https://shieldedlabs.net/projects/), [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) ve [Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs: Bağımsız, ABD merkezli olmayan kuruluş](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855), Zcash Topluluk Forumu
- [Winklevoss ikizleri, bağımsız Zcash geliştirmesini desteklemek için ZEC 1,2 milyon dolar bağışladı](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492), The Block
