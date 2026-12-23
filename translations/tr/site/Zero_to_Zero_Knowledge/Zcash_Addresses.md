# Zero to Zero Knowledge: Şeffaf ve Korumalı İşlemler ile Birleşik Adresler

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash iki tür işlem sunar: şeffaf ve korumalı işlemler. Ayrıca adresleri birleştiren Birleşik Adres adlı bir yöntem vardır. Bu sayfada aralarındaki fark, Birleşik Adresin nasıl oluşturulduğu ve cüzdanda nelere dikkat etmeniz gerektiği açıklanır.

## Şeffaf ve korumalı işlemler

| | Şeffaf | Korumalı |
|---|---|---|
| Adresler | t-adresleri (Base58Check) | Korumalı bir havuzun adresleri (Sapling, Orchard ve sonraki havuzlar) |
| Herkese açık olanlar | Bitcoin'de olduğu gibi gönderen, alıcı ve tutar | İşlemin geçerli olduğuna dair kanıt dışında hiçbir şey |
| Gizlilik nasıl sağlanır | Sağlanmaz | Sıfır bilgi kanıtları |

“Korumalı işlem”, adresleri korumalı bir havuza ait olan her türlü işlem anlamına gelir. Havuzlar arasında değer aktarımı, tutarı dışarıdan gözlemleyen birine gösterebilir. Bu nedenle havuz bakiyeleri takip edilir (bkz. [Turnike](/zcash-tech/the-turnstile)).

## Adres türleri

| Tür | Kodlama | Notlar |
|---|---|---|
| Şeffaf | Base58Check | Bitcoin'deki gibi herkese açık |
| Sapling | Bech32 | Korumalı |
| Birleşik Adres (UA) | Bech32m | Birden fazla alıcıyı tek adreste birleştirir |

Her tür bir öncekinden daha uzundur; bu nedenle QR kodları da büyür.

## Birleşik Adres nasıl çalışır?

UA, sahibinin desteklediği her havuz için bir alıcı içeren tek bir adrestir. Gönderenin cüzdanı kullanabileceği en uygun alıcıyı seçer; böylece gönderenin bir havuz seçmesi gerekmez.

Teknik ayrıntılarda (ZIP 316):

- Her alıcı **tür kodu**, **uzunluk** ve **adres verisi** olarak kodlanır.
- Tür kodları şunlardır: `0x00` şeffaf (P2PKH), `0x01` şeffaf (P2SH), `0x02` Sapling, `0x03` Orchard.
- Alıcılar birleştirilir ve ardından Bech32m ile kodlanır.
- Bir UA en az bir korumalı alıcı içermelidir; böylece gizlilik her zaman kullanılabilir. Sprout adresleri UA'nın parçası olamaz.

Tam belirtim: [ZIP 316: Birleşik Adresler](https://zips.z.cash/zip-0316). Ayrıca bkz. [Birleşik adresler](/zcash-tech/unified-addresses).

## Birleşik Adresler neden önemlidir?

- **Borsalar ve satıcılar için daha kolay.** Tek bir adres, her havuz için ayrı akışlar gerektirmeden korumalı yatırımları güvenle kabul edebilir.
- **Geleceğe hazır.** Mevcut cüzdanları bozmadan veya kullanıcıların hâlihazırda kullandığı adresleri geçersiz kılmadan yeni havuzlar yeni alıcılar olarak eklenebilir.
- **Varsayılan olarak korumalı.** Her UA korumalı bir alıcı içerdiğinden, UA kullanmak değeri korumalı havuzlara aktarır.

## Orchard ve Eylemler

Orchard havuzu **Eylemleri** kullanıma sundu. Bir Eylem, Sapling tarafından ayrı Harcama ve Çıktı olarak ele alınanları tek bir değer taahhüdünde birleştirir. Bunun iki faydası vardır:

- Bir işlemdeki tüm Eylemler **tek bir bağlantı noktasını** paylaşır; bu da üstveri sızıntısını azaltır.
- Birleştirilmiş yapı, Halo 2 kanıt sisteminin optimize edilmesini sağlar.

Daira-Emma Hopwood, [Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) Güvenliğini Açıklamak başlıklı yazıda bağlantı noktası konumlarını açıklar (Zcon3).

NU6.3 ağ yükseltmesinden bu yana Orchard havuzuna yeni girişler kapatılmıştır ve cüzdanlar fonları Ironwood havuzuna taşıyabilir. Her havuzun durumu için bkz. [Korumalı havuzlar](/using-zcash/shielded-pools).

## Değer dengesi ve gizlilik

Havuzlar arasındaki işlemler gibi bazı durumlarda tutar, dışarıdan gözlemleyen birine görünebilir. Her havuzda, homomorfik kriptografik taahhütlerden oluşturulan bir değer dengesi bulunur. Bu denge, havuzdaki toplam değeri kanıtlar ve sahteciliği önler. Bkz. [ZIP 209: Aralık Dışı Zincir Değer Havuzu Bakiyelerini Yasaklama](https://zips.z.cash/zip-0209).

## Cüzdan seçimi

İşlemi göndermeden önce nelerin açığa çıkacağını gösteren ve güncel tutulan bir cüzdanı tercih edin. [Cüzdanlar](/wallets) sayfasındaki cüzdan karşılaştırmasında hangi cüzdanların güncel tutulduğu ve en yeni havuzları desteklediği listelenir. Artık güncel tutulmayan cüzdanlar ağ yükseltmelerini izleyemez ve yeni fonlar için kullanılmamalıdır.

## Daha fazla okuma

- [Birleşik adresler](/zcash-tech/unified-addresses)
- [Korumalı havuzlar](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): serinin tamamı
