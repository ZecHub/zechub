# Zero to Zero Knowledge: Lelantus Protokolü

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus, 2019'da tanıtılan bir gizlilik protokolüdür. Zerocoin üzerine kuruludur ve Firo (eski adıyla Zcoin) tarafından özel zincir üstü işlemler için kullanılmıştır. Firo, Lelantus V1.0'ı daha sonra kullanımdan kaldırarak halefi Spark'a geçmiştir. Bu sayfada Lelantus'un temelindeki fikirler, Firo'ın onu neden değiştirdiği ve her ikisinin Zcash ile karşılaştırması açıklanmaktadır.

## Durum

| Protokol | Firo'a göre durum |
|---|---|
| Lelantus V1.0 | Kullanımdan kaldırıldı. Artık yeni mint işlemleri yapılamıyor. 18 Ocak 2024'ten önce sahip olunan coin'ler için geri alma süresi, 20 Aralık 2025 civarında 1.223.500 numaralı blokta sona erdi. |
| Spark | 18 Ocak 2024'ten beri ana ağda etkin. Bugün Firo'ın özel işlem protokolüdür. |

Ayrıntılar ve tarihler Firo'ın duyurularında yer alıyor: [Spark etkin](https://firo.org/2024/01/18/spark-is-live.html) ve [Lelantus V1.0 geri alma süresi sona eriyor](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## Kökeni

Zcash ve Firo farklı temellerden yola çıktı. Zcash, **Zerocash** protokolü ve zk-SNARKs üzerine kuruludur. Firo ise **Zerocoin** üzerine kuruludur ve gizlilik protokolleri aşamalar hâlinde gelişmiştir:

1. **Zerocoin**: Özgün tasarım; sağlamlığı daha sonra kırıldı.
2. **Sigma**: Güvene dayalı kurulumu kaldırdı, ancak yalnızca sabit kupürlerde mint işlemi yapılmasına izin verdi.
3. **Lelantus**: Sabit kupürleri kaldırdı.
4. **Spark**: Lelantus'un halefidir; kendi adresleri ve modüler bir kanıt tasarımı vardır.

## Sigma'nın sorunu

Sigma kullanıcıları yalnızca sabit kupürlerde coin mint edebiliyordu. Bu, anonimlik kümesini kupürlere göre böldü ve her kümeyi küçülttü. Ayrıca mint işlemi ile daha sonraki geri alma işlemi arasındaki zamanlamanın analiz edilmesine ve harcama işleminden kalan bozuk paranın girdiye bağlanabildiği “bulaşmış para üstü” sorununa kapı araladı.

## Lelantus gizliliği nasıl iyileştirdi?

Lelantus, kullanıcıların istedikleri değerde coin'leri daha büyük tek bir kümeye mint etmesini sağlar. Bu da:

- kupür başına anonimlik kümelerini ortadan kaldırır,
- mint ve geri alma arasındaki zamanlama saldırılarını azaltır,
- kısmi geri almalarda kalan tutarı koruyup gizli tuttuğu için bulaşmış para üstü sorununu ortadan kaldırır.

## Temel fikirler

- **Coin kriptografik taahhütleri.** Coin kriptografik taahhüdü, coin'in seri numarasına ve değerine yönelik çift körlenmiş bir kriptografik taahhüttür. Zcash'daki note'a benzer bir işlev görür. Coin oluşturulduğunda deftere yayımlanır.
- **Basecoin'den zerocoin'e.** Kullanıcılar şeffaf bir “basecoin” ile özel coin'ler arasında geçiş yapar. Zcash'te olduğu gibi, şeffaf işlemler açıkça tercih edilir.
- **Çoklu seçenek arasından birini kanıtlama.** Bu kanıtlar, harcama yapan kişinin büyük bir kümedeki kriptografik taahhütlerden birinin kendisine ait olduğunu kanıtlamasını ve hangisi olduğunu açıklamadan bakiyeyi doğrulamak için gereken değerleri elde etmesini sağlar; ayrıca güvene dayalı kurulum gerektirmez. Bununla ilişkili bir teknik Monero'ın araştırmasında da yer alır (bkz. [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo, bir işlemi yayımlayan düğümün IP adresini gizler. Sap aşamasında işlem rastgele bir eşe gönderilir; yayılma aşamasında ise normal dedikodu protokolüne geçer, böylece işlemin kaynağının izini sürmek zorlaşır.

## Spark: halefi

Spark, göndereni, alıcıyı ve tutarı gizleyecek şekilde tasarlanmıştır. Firo'a göre Spark, tek bir karmaşık devre yerine her biri belirli bir özelliği kapsayan modüler bir sıfır bilgi kanıtları kümesi kullanır ve güvene dayalı kurulum gerektirmez. Spark'ın şeffaf Firo adreslerinden ayrı, kendine özgü bir adres biçimi vardır.

Ağustos 2026'da Firo, çok girdili Spark harcamalarını etkileyen bir güvenlik açığını açıkladı ve bir azaltma önlemi yayımladı. Ayrıntılar ve yayımlandığı sırada hâlâ çözülmekte olan durumun takibi için [Firo'ın raporunu](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) okuyun.

## Zcash ile karşılaştırması

| | Firo (Lelantus, artık Spark) | Zcash korumalı havuzları |
|---|---|---|
| Temel | Zerocoin kökenli | Zerocash kökenli |
| Kanıt sistemi | Çoklu seçenek arasından birini kanıtlama ve diğer sıfır bilgi kanıtları; güvene dayalı kurulum yok | zk-SNARKs (Orchard, güvene dayalı kurulum gerektirmeyen Halo 2'yi kullanır) |
| Gizleme kümesi | Büyük bir coin kümesi | Korumalı havuzdaki her note |
| Şeffaf işlemler | İsteğe bağlı; açıkça tercih edilir | İsteğe bağlı; açıkça tercih edilir |

## Daha fazla bilgi

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): Serinin tamamı
- [Korumalı havuzlar](/using-zcash/shielded-pools): Zcash'ın havuzlarının işleyişi
- [Firo teknolojisi](https://firo.org/about/tech/): Firo'ın protokollerine ilişkin kendi açıklaması
