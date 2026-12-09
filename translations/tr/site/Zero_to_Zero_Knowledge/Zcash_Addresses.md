# Zero to Zero Knowledge: Şeffaf ve Korumalı İşlemler ve Birleşik Adresler

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash, şeffaf ve korumalı olmak üzere iki tür işlem ve adresleri birleştiren Birleşik Adres (Unified Address) adı verilen bir yöntem sunar. Bu sayfada aralarındaki fark, Birleşik Adresin nasıl oluşturulduğu ve cüzdan seçerken nelere dikkat etmeniz gerektiği açıklanıyor.

## Şeffaf ve korumalı işlemler

| | Şeffaf | Korumalı |
|---|---|---|
| Adresler | t-adresleri (Base58Check) | Korumalı havuzlara ait adresler (Sapling, Orchard ve sonraki havuzlar) |
| Herkese açık olanlar | Bitcoin'de olduğu gibi gönderen, alıcı ve tutar | İşlemin geçerli olduğuna dair kanıt dışında hiçbir şey |
| Gizliliğin sağlanma biçimi | Yok | Sıfır bilgi kanıtları (zero-knowledge proofs) |

“Korumalı işlem”, adresleri korumalı bir havuza ait olan her türlü işlem anlamına gelir. Havuzlar arasında değer taşımak, tutarı dışarıdan gözlemleyen birine gösterebilir. Bu nedenle havuz bakiyeleri izlenir (bkz. [Turnike](/zcash-tech/the-turnstile)).

## Adres türleri

| Tür | Kodlama | Notlar |
|---|---|---|
| Şeffaf | Base58Check | Bitcoin'deki gibi herkese açık |
| Sapling | Bech32 | Korumalı |
| Birleşik Adres (UA) | Bech32m | Birden fazla alıcıyı tek bir adreste birleştirir |

Her tür bir öncekinden daha uzundur; bu nedenle QR kodları da büyür.

## Birleşik Adres nasıl çalışır?

Bir UA, sahibinin desteklediği her havuz için bir alıcı içeren tek bir adrestir. Gönderenin cüzdanı kullanabileceği en uygun alıcıyı seçer, böylece gönderenin havuz seçmesi gerekmez.

Teknik ayrıntılarda (ZIP 316):

- Her alıcı, **tür kodu (typecode)**, **uzunluk** ve **adres verisi** olarak kodlanır.
- Tür kodları şunlardır: `0x00` şeffaf (P2PKH), `0x01` şeffaf (P2SH), `0x02` Sapling, `0x03` Orchard.
- Alıcılar birleştirilir ve ardından Bech32m ile kodlanır.
- Bir UA en az bir korumalı alıcı içermelidir; böylece gizlilik her zaman kullanılabilir olur. Sprout adresler bir UA'nın parçası olamaz.

Tam belirtim: [ZIP 316: Birleşik Adresler](https://zips.z.cash/zip-0316). Ayrıca bkz. [Birleşik adresler](/zcash-tech/unified-addresses).

## Birleşik Adresler neden önemlidir?

- **Borsalar ve satıcılar için daha basittir.** Tek bir adres, her havuz için ayrı akışlar gerektirmeden korumalı yatırımları güvenli şekilde kabul edebilir.
- **Geleceğe hazırdır.** Mevcut cüzdanları bozmadan veya insanların hâlihazırda kullandığı adresleri geçersiz kılmadan yeni alıcılar olarak yeni havuzlar eklenebilir.
- **Varsayılan olarak korumalıdır.** Her UA korumalı bir alıcı içerdiğinden, UA kullanmak değeri korumalı havuzlara taşır.

## Orchard ve Eylemler

Orchard havuzu **Eylemler (Actions)** kavramını tanıttı. Bir Eylem, Sapling tarafından ayrı bir Harcama ve Çıktı olarak ele alınan öğeleri tek bir değer kriptografik taahhüdünde birleştirir. Bunun iki faydası vardır:

- Bir işlemdeki tüm Eylemler **tek bir çapayı** paylaşır; bu da meta veri sızıntısını azaltır.
- Birleştirilmiş yapı, Halo 2 kanıt sisteminin optimize edilmesini sağlar.

Daira-Emma Hopwood, [Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) Güvenliğini Açıklamak (Zcon3) başlıklı içerikte çapa konumlarını açıklıyor.

NU6.3 ağ yükseltmesinden bu yana Orchard havuzu yeni girişlere kapalıdır ve cüzdanlar fonları Ironwood havuzuna taşıyabilir. Her havuzun durumunu görmek için bkz. [Korumalı havuzlar](/using-zcash/shielded-pools).

## Değer dengesi ve gizlilik

Havuzlar arasındaki işlemler gibi bazı durumlarda tutar, dışarıdan gözlemleyen birine görünebilir. Her havuz, homomorfik kriptografik taahhütlerden oluşan ve havuzdaki toplam değeri kanıtlayıp sahteciliği önleyen bir değer dengesi taşır. Bkz. [ZIP 209: Aralık Dışındaki Zincir Değeri Havuz Bakiyelerini Yasaklama](https://zips.z.cash/zip-0209).

## Cüzdan seçimi

İşlemi göndermeden önce neleri açığa çıkaracağını gösteren ve bakımı sürdürülen bir cüzdanı tercih edin. [Cüzdanlar](/wallets) sayfasındaki cüzdan karşılaştırmasında hangi cüzdanların bakımının sürdürüldüğü ve en yeni havuzları hangilerinin desteklediği listelenir. Bakımı artık sürdürülen cüzdanlar ağ yükseltmelerini takip edemez ve yeni fonlar için kullanılmamalıdır.

## Ek okumalar

- [Birleşik adresler](/zcash-tech/unified-addresses)
- [Korumalı havuzlar](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): serinin tamamı
