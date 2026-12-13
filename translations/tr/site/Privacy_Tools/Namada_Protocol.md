[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namada Protokol

Namada, zincirler arası kullanım ve varlık türünden bağımsız gizlilik için tasarlanmış, hisse kanıtı (proof-of-stake) kullanan bir Katman 1 blokzincirdir. Fungible olsun ya da olmasın, Namada'a ulaşan her varlık, Zcash'ın Sapling tasarımının geliştirilmiş bir sürümünü kullanan ortak bir korumalı havuzdan geçirilebilir.

> **Durum.** Namada'ın ana ağı Aralık 2024'te başlatıldı. Aşağıda açıklanan Zcash ile ittifak, 2023'te bir öneri olarak ortaya çıktı. ZEC–NAM korumalı airdrop'u, 2025 ve 2026'da Zcash Topluluk Forumu başlıklarında hâlâ tanımlanma aşamasındaydı ve Zcash–Namada köprüsünün kullanıma açıldığı doğrulanmadı. Herhangi birine güvenmeden önce [forumu](https://forum.zcashcommunity.com) ve [namada.net](https://namada.net/blog) adreslerini kontrol edin.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Gizlilik nasıl çalışır?

Namada, **Çok Varlıklı Korumalı Havuz (Multi-Asset Shielded Pool; MASP)** kullanır. Bu havuz, Zcash Sapling devresinin geliştirilmiş bir sürümüdür. ETH köprüsüyle gelen NFT'ler, ATOM ve NAM dâhil desteklenen tüm varlıklar aynı korumalı kümeyi paylaşır; bu nedenle korumalı bir aktarım, neyin aktarıldığından bağımsız olarak aynı görünür.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **Tek bir ortak küme.** Gizlilik varlıklar arasında bölünmez. İşlem hacmi düşük bir token, yoğun kullanılan bir token ile aynı korumadan yararlanır ve daha fazla kullanıcı kümeyi herkes için iyileştirir.
- **Tüm token'lar için zk-SNARKs.** Namada, yerel ve yerel olmayan, fungible ve non-fungible token'ları zk-SNARKs ile gizli biçimde aktarır; tıpkı Zcash'in ZEC için yaptığı gibi.
- **Korumalı küme ödülleri.** Güncellenmiş MASP devresi, korumalı varlıkları elinde tutanları ödüllendiren bir Dönüştürme Devresi (Convert Circuit) içerir. Namada, korumalı kümeyi dışlayıcı olmayan ve rekabetsiz bir kamusal mal olarak ele alır; ödüller de gizliliğin finansmanını sağlar.

Daha fazla bilgi için Namada'ın [protokole giriş](https://namada.net/blog/what-is-namada) yazısını okuyun.

## Diğer Zincirlere Bağlanma

- **IBC.** Namada, Blokzincirler Arası İletişim protokolünü destekleyen, hızlı kesinleşme sunan tüm Zincirlere bağlanır.
- **Ethereum köprüsü.** Güven gerektirmeyen çift yönlü bir köprü, ayrı bir sistem olarak değil, protokolün kendisinin bir parçası olarak sunulur. Namada doğrulayıcıları köprüyü temel yazılımla birlikte çalıştırır ve Namada'a yapılan aktarımlar için aktarıcı görevi görür. Ethereum'a yapılan aktarımlarda, köprüyü doğrulama veya güvence altına alma sorumluluğu taşımayan harici aktarıcılar kullanılır.
- **Güvenlik.** Köprü, her bağlantıda akış denetimleri uygular ve hatalı Ethereum aktarımlarını, stake kesintisine yol açabilecek bir ihlal olarak değerlendirir.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## Hız ve ücretler

Namada, hızlı kanıt üretimini modern Bizans Hata Toleranslı (BFT) konsensüsle bir araya getirir. Daha ucuz kanıtlar, korumalı aktarımların hızlıca doğrulanmasını sağlar; BFT konsensüsüyse kesinleşme sunar: Bir işlem onaylandıktan sonra geri alınamaz, böylece çifte harcama veya geri alma riski ortadan kalkar. Projeye göre bu sayede ücretler düşük, onaylar hızlı olur.

## Namada ve Zcash

[stratejik ittifak RFC'sinde](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash), Namada ekibi iki varlık, Zincirler ve topluluklar arasında üç öneride bulundu:

1. **Hibe havuzu:** Hem Zcash hem de Namada'a fayda sağlayan projeleri finanse etmek için.
2. **NAM airdrop'u:** ZEC sahiplerine.
3. **Güvene dayalı varsayımları en aza indiren bir köprü:** Zcash ile Namada arasında. Böylece ZEC sahipleri (Zolder'lar), ZEC'ı Namada üzerinde kullanabilir ve bu köprü aracılığıyla daha geniş Cosmos ve Ethereum ekosistemlerine ulaşabilirdi.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

Tartışmalar [Zcash Topluluk Forumu](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372)'nda sürüyor.

## Bağlantılar

- [Namada web sitesi](https://namada.net/)
- [Namada blogu](https://namada.net/blog)
- [Namada belgeleri](https://docs.namada.net/)
- [Resmî video: Namada–Zcash stratejik ittifakı](https://www.youtube.com/watch?v=Wg_WtPdBig0)
