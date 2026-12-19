<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Sync, Zingo Labs tarafından geliştirilen ve pepper-sync Rust paketi olarak yayımlanan Zingo cüzdanının eşzamanlama motorudur (synchronization engine). Korumalı bakiyelerinizi ve işlemlerinizi blokları tarayarak bulur, ancak Zincir’i baştan sona okumaz. Öncelik sırasına göre tarama yapar; böylece harcama açısından önemli olanlar önce işlenir.

<FaqGlance items='[{"label":"Tarama","text":"Doğrusal olmayan: Blok aralıklarına öncelik atanır ve en yüksek öncelikli aralık önce işlenir"},{"label":"Eşzamanlama tamamlanmadan harcama","text":"Evet, daha önce taranmış note'lar için"},{"label":"Duraklatma ve sürdürme","text":"Evet. Eşzamanlama duraklatılabilir, sürdürülebilir veya durdurulabilir"},{"label":"Paket","text":"docs.rs üzerinde pepper-sync, MIT lisansı","href":"https://docs.rs/pepper-sync"}]' />

> **Kısaca:** Pepper Sync önce önemli blokları tarar, daha önce bulduğu note'ları harcamanıza olanak tanır ve duraklatılıp sürdürülebilir. Paket belgelerinde hız değerleri verilmediği gibi bu sayfada da verilmemiştir. Son doğrulama: Kasım 2026.

## Nasıl çalışır?

Bir cüzdanın, adreslerine yapılan ödemeleri bulmak için her bloğu kontrol etmesi gerekir. Pepper Sync bunu paket belgelerinde açıklanan 6 adımda yapar:

1. **Aralıkları belirleyin.** Cüzdan, blok aralıklarını takip eder. Son yüksekliğinin bir fazlasından Zincir yüksekliğine kadar uzanan tek bir aralıkla başlar ve ilerledikçe aralıkları böler ve birleştirir.
2. **Yeniden düzenlemeleri kontrol edin.** Motor, son taranan yükseklikten sonraki ilk 10 bloğu yeniden doğrular. Süreklilik bozulursa önceki blokları kontrol eder ve artık Zincir’de bulunmayan cüzdan verilerini kaldırır.
3. **Önceliğe göre seçim yapın.** Aralıklar şu sırayla önceliklendirilir: Zincir ucu, doğrulama, bulunan note, geçmiş ve taranmış. En yüksek öncelikli aralık her zaman ilk olarak taranır.
4. **Verileri alın ve şifrelerini çözün.** Bir yükleyici, bellek kullanımını sabit tutan bir çıktı bütçesiyle sınırlandırılmış gruplar hâlinde kompakt blokları akış olarak aktarır. İşçi iş parçacıkları note'ların şifrelerini deneme yoluyla çözer ve işlemleri paralel olarak oluşturur.
5. **Parçalara göre tarayın.** Sunucudan alınan alt ağaç verileri cüzdanın note ağaçlarını başlatır. Tarama, parça (shard) temelinde düzenlenir; böylece şifresi çözülen çıktılar daha erken harcanabilir hâle gelebilir.
6. **Harcamaları tespit edin.** Nullifier ve outpoint (çıktı referansı) eşlemeleri, note'larınızın ne zaman harcandığını gösterir. Bir harcama bulunduğunda, çevresindeki bloklar bulunan note önceliğine yükseltilir.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Simplified flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Ayrıntılı akışı göster</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Detailed flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Daha eski, doğrusal eşzamanlama; hakkında herhangi bir şey söyleyebilmeniz için önce uzun bir kitabı ilk sayfasından itibaren okumaya benzer. Pepper Sync hangi sayfaların okunduğunu takip eder, harcayabileceklerinizi belirleyen bölümleri önce okur ve son sayfaya gelmeden bunlara göre hareket etmenizi sağlar.

## Ayarlar

- **Performans seviyesi.** Düşük, Medium, Yüksek veya En Yüksek. Bu ayar, aynı anda kaç çıktının yükleneceğini ve nullifier eşlemesinin ne kadar büyüyebileceğini belirler. Düşük ve Medium seviyelerinde eşleme yalnızca Zincir ucunu tutar.
- **Şeffaf adres keşfi.** Boşluk sınırı ve adres kapsamları (harici, dahili ve geri ödeme veya geçici), motorun şeffaf adresleri ne kadar ileriye kadar arayacağını belirler.

## Gizlilik

Deneme yoluyla şifre çözme cihazınızda gerçekleşir; böylece anahtarlarınız sizde kalır. Eşzamanlama yine de bir hafif cüzdan sunucusuyla iletişim kurar. Sunucu, korumalı tutarları veya memo'ları okuyamasa da IP adresinizi ve etkinliğinizin zamanlamasını görebilir. [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) bu konuyu ve etkisini nasıl azaltabileceğinizi açıklar.

## Sık sorulan sorular

<FaqItem q="Eşzamanlama tamamlanmadan harcama yapabilir miyim?">

Evet, daha önce taranmış note'lar için. Henüz taranmayı bekleyen aralıklardaki bakiyeler şimdilik kullanılamaz.

</FaqItem>

<FaqItem q="Uygulamayı kapatırsam veya bağlantım kesilirse ne olur?">

Eşzamanlama en baştan başlamaz. Motor duraklatılıp sürdürülebilir ve cüzdan taradığı blok aralıklarını takip eder.

</FaqItem>

<FaqItem q="İlk eşzamanlama ne kadar sürer?">

Bu süre cihazınıza, bağlantınıza, sunucuya ve cüzdanın ne kadar eski olduğuna bağlıdır. Paket belgelerinde aktarım hızı değerleri verilmemiştir ve bu sayfada kıyaslama testi yoktur; dolayısıyla belirtilebilecek bir süre bulunmamaktadır.

</FaqItem>

<FaqItem q="Pepper Sync bir cüzdan mı?">

Hayır. Zingo içindeki motordur. Zingo uygulamasını kurarsınız ve Pepper Sync arka planda çalışır.

</FaqItem>

<FaqItem q="Daha hızlı tarama, sunucunun görebildiklerini değiştirir mi?">

Hayır. Pepper Sync blokların hangi sırayla tarandığını değiştirir; sunucunun bağlantınız hakkında öğrendiklerini değiştirmez.

</FaqItem>

## Başlarken

1. Resmî [Zingo Labs](https://github.com/zingolabs) kanallarından Zingo edinin.
2. Bir cüzdan oluşturun veya kurtarma ifadenizle mevcut cüzdanınızı geri yükleyin. Zingo Labs tarafından hazırlanan [Zingo 2.0 videosunu](https://www.youtube.com/watch?v=FREwMzf_LlM) izleyebilirsiniz.
3. İlk eşzamanlamanın tamamlanmasını bekleyin. Bu [Zingo Labs gönderisinde](https://x.com/ZingoLabs/status/1961871338441724191) olduğu gibi, ilerlemeyi uygulamada takip edebilirsiniz.
4. Note'larınız tarandıktan sonra korumalı ZEC gönderip alabilirsiniz.

## İlgili sayfalar

- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing): cüzdan eşzamanlamasının Zcash ekosisteminde nasıl çalıştığı
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): Zingo gibi hafif cüzdanların eşzamanlandığı sunucular
- [Zaino](/zcash-tech/zaino): Zingo ekibi tarafından geliştirilen dizinleyici
- [Wallets](/using-zcash/wallets): Zcash cüzdanlarının dizini

## Daha fazla bilgi

- [pepper-sync paket belgeleri](https://docs.rs/pepper-sync)
- [Zingo Labs kod depoları](https://github.com/zingolabs)
- X'te [Zingo Labs](https://twitter.com/ZingoLabs)
- [Zcash Community Forum](https://forum.zcashcommunity.com/)
