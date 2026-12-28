<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment’nizi Kimler Görebilir?

## Önce anlamanız gereken tek şey

Çoğu blokzincirde seçim yapma şansınız yoktur. Gönderdiğiniz her şey herkese açıktır ve sonsuza dek herkese görünür.

Zcash ise size bir seçim sunar. Bu seçimi iki kez yaparsınız: **Bir kez hangi adrese göndereceğinizi seçerken, bir kez de geçmişinizi okumak için kime anahtar vereceğinize karar verirken.**

Aşağıdaki görsel her iki seçimi de kapsıyor.

![Zcash key types and what a block explorer can see for each of the four transaction paths](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## Birinci seçim: Hangi adres?

Her Zcash payment iki adres arasında gerçekleşir ve bu adreslerin her biri şeffaf (transparent) veya korumalı (shielded) olabilir. Böylece dört farklı yol ortaya çıkar ve her biri farklı miktarda bilgi açığa çıkarır.

<div className="hidden md:block">

| Gönderen adres | Alıcı adres | Gönderen | Alıcı | Tutar |
| --- | --- | --- | --- | --- |
| Şeffaf | Şeffaf | Herkese açık | Herkese açık | Herkese açık |
| Şeffaf | Korumalı | Herkese açık | Gizli | Herkese açık |
| Korumalı | Şeffaf | Gizli | Herkese açık | Herkese açık |
| Korumalı | Korumalı | Gizli | Gizli | Gizli |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Şeffaftan şeffafa**

Gönderen: Herkese açık

Alıcı: Herkese açık

Tutar: Herkese açık

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Şeffaftan korumalıya**

Gönderen: Herkese açık

Alıcı: Gizli

Tutar: Herkese açık

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Korumalıdan şeffafa**

Gönderen: Gizli

Alıcı: Herkese açık

Tutar: Herkese açık

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Korumalıdan korumalıya**

Gönderen: Gizli

Alıcı: Gizli

Tutar: Gizli

</div>

</div>

Ücret (fee) her durumda herkese açıktır.

Düzen göründüğünden daha basittir: **Şeffaf bir adrese temas eden her şey herkese açık hâle gelir.** Baştan sona korumalı havuzda kalan bir ödeme, ücretten başka hiçbir şeyi açığa çıkarmaz.

Bu, özellikle bir borsadan para çekerken önemlidir. Birçok borsa yalnızca şeffaf adreslere gönderim yapar; bu nedenle çekim herkese açık olur. Fonlar elinize geçer geçmez, harcamadan önce kendiniz korumalı hâle getirin.

Bir blok gezgininin tam olarak neleri okuyabildiğine daha yakından bakmak için [Bir blok gezgini neleri görebilir](/zcash-tech/what-a-block-explorer-can-see) sayfasına göz atın.

---

## İkinci seçim: Anahtarı kim alacak?

Asla kaldıramayacağınız bir gizlilik kullanışlı değildir. Bazen bir muhasebeciye, denetçiye veya vergi dairesine bir şeyi kanıtlamanız gerekebilir. Zcash, kontrolü elinizden bırakmanızı istemeden bunu yapmanızı sağlar.

<div className="hidden md:block">

| Anahtar | Ne yapabilir? | Kim alır? |
| --- | --- | --- |
| **Harcama anahtarı** | Her şeyi görür ve fonları taşır. Bu, paranızdır. | Hiç kimse. Sizin yanınızda kalır ve hiçbir nedenle kimseyle paylaşılmaz. |
| **Full Viewing Key** | Yalnızca okuma. Gelen ve giden hareketleri ve bakiyeleri gösterir, ancak tek bir zatoshi bile harcayamaz. | Bir denetçi veya muhasebeci. |
| **Incoming Viewing Key** | Daha da sınırlıdır: Yalnızca gelen ödemeleri gösterir. | Harcama anahtarı internete hiç bağlanmayan bir donanımda kalırken yatırılan paranın hesaba geçtiğini doğrulaması gereken bir borsa veya satıcı. |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Harcama anahtarı**

Her şeyi görür ve fonları taşır. Bu, paranızdır.

*Kim alır:* Hiç kimse. Sizin yanınızda kalır ve hiçbir nedenle kimseyle paylaşılmaz.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

Yalnızca okuma. Gelen ve giden hareketleri ve bakiyeleri gösterir, ancak tek bir zatoshi bile harcayamaz.

*Kim alır:* Bir denetçi veya muhasebeci.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

Daha da sınırlıdır: Yalnızca gelen ödemeleri gösterir.

*Kim alır:* Harcama anahtarı internete hiç bağlanmayan bir donanımda kalırken yatırılan paranın hesaba geçtiğini doğrulaması gereken bir borsa veya satıcı.

</div>

</div>

Sıralama önemlidir. Elinizdeki en geniş anahtarı değil, işinizi görecek en sınırlı anahtarı verin.

---

## Yeni başlayanların gözden kaçırdığı nokta

**Bir görüntüleme anahtarı (viewing key) iptal edilemez.** “Paylaşımı geri al” düğmesi yoktur. Birisi bu anahtarı aldıktan sonra, söz konusu adres var olduğu sürece adresi okuyabilir. Erişimi kesmeniz gerekirse fonlarınızı yeni bir adrese taşımanız gerekir.

**Tamamen korumalı bir ödemede bile ücretler herkese açıktır.** Tutar gizlidir; ücret değildir.

**Herkese açık olan kalıcıdır.** Zincir bugün ne gösteriyorsa yirmi yıl sonra da onu gösterir. Bir ödemeyi gönderdikten *sonra* korumalı hâle getirmeye karar veremezsiniz.

---

## Uygulamaya geçirin

- Varsayılan olarak korumalı ödeme yapan bir cüzdan kullanın; örneğin [ZODL](https://zodl.com) veya [Zingo!](https://www.zingolabs.org/).
- Fonlarınızı bir borsadan gelir gelmez, harcamadan önce korumalı hâle getirin.
- Alıcı destekliyorsa ödemelerinizi korumalı adreslere gönderin.
- Bir görüntüleme anahtarını paylaşmadan önce, sorulan soruyu yanıtlamak için gereken en sınırlı anahtarın hangisi olduğunu sorun.

---

## Kaynaklar

- [Görüntüleme anahtarlarını açıklıyoruz (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [Seçici açıklama ve görüntüleme anahtarları (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: Görüntüleme anahtarları](https://zips.z.cash/zip-0310)
- [Zcash teknolojisi nasıl çalışır](https://z.cash/technology/)

## İlgili sayfalar

- [Zcash temelleri](/start-here/what-is-zec-and-zcash)
- [Zcash yeni kullanıcı kılavuzu](/start-here/new-user-guide)
- [Bir blok gezgini neleri görebilir](/zcash-tech/what-a-block-explorer-can-see)
- [Görüntüleme anahtarları](/zcash-tech/viewing-keys)
- [İşlemler](/using-zcash/transactions)

---

*Bu wiki sayfasına ekleme yapmak veya düzenleme önermek isterseniz, lütfen [ZecHub GitHub deposuna](https://github.com/ZecHub/zechub) gidip bir pull request gönderin.*
