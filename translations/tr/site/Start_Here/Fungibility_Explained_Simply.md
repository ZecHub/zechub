<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Değiştirilebilirlik Basitçe Açıklanıyor

## Kısaca

- Para, her birimi diğer tüm birimlerle tam olarak aynı değerde olduğunda **değiştirilebilirdir**.
- 10 dolarlık bir banknot, cebinize ulaşmadan önce başına ne gelmiş olursa olsun 10 dolar değerindedir.
- Tamamen herkese açık bir blokzincirde her coin tüm geçmişini taşır ve kara liste bu izleri takip edebilir.
- **Korumalı ZEC** bu geçmişi şifreler. Kara listenin takip edebileceği bir iz kalmaz; bu nedenle bir korumalı ZEC diğer herhangi birine eşittir.
- Şeffaf ZEC, Bitcoin'deki gibi herkese açık bir iz bırakır. Değiştirilebilirlik, korumalı havuzdan gelir.

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Start_Here/assets/blacklist-needs-a-trail.png)

## Bu kimler için

- “Gizlilik coin'i” ifadesini duyup gizliliğin günlük para kullanımı için neden önemli olduğunu merak eden yeni başlayanlar
- “Kirlenmiş coin'ler” ifadesiyle karşılaşan herkes
- Bağlantı verebilecekleri kısa bir sayfaya ihtiyaç duyan yazarlar ve moderatörler

<br/>

## 1758'den bir fikir

1758'de Miller adlı İngiliz bir hancı, bir misafirinden ödeme olarak bir banknot aldı. Banknot postadan çalınmıştı. Miller banknotu İngiltere Bankası'na götürdüğünde Race adlı bir görevli ödeme yapmayı reddetti.

Dava King's Bench Mahkemesi'nde Lord Mansfield'ın önüne geldi ve Mansfield Miller lehine karar verdi. Parayı dürüstçe ve adil bir alışverişte alan kişi paranın sahibidir. İlk sahibi parayı ondan geri alamaz.

Mansfield'ın gerekçesi pratikti. Geçmişinde olan bir şey yüzünden herhangi bir banknot geri alınabilseydi hiç kimse onu güvenle kabul edemezdi ve ticaret zarar görürdü. Para, nerelerden geçtiğini araştırmanız gerekmediği için işler. Buna değiştirilebilirlik denir ve 260 yılı aşkın süredir hukukun bir parçasıdır.

<br/>

## Kara liste bir iz gerektirir

Bitcoin ve Ethereum, her transferi herkese açık bir deftere kaydeder. Herkes bir coin'in dokunduğu tüm cüzdanlardan geriye doğru izini sürebilir. Borsalar ve analiz şirketleri, geçmişlerine göre coin'leri puanlamak için bu izleri kullanır. Bir zamanlar işaretlenmiş bir adrese yakın geçmiş olan bir coin dondurulabilir veya reddedilebilir; mevcut sahibi de hiçbir yanlış yapmamış olabilir.

<br/>

## Yabancılar cüzdanınızı kirletebilir

Ağustos 2022'de ABD Hazine Bakanlığı, Tornado Cash adlı bir Ethereum karıştırma aracına yaptırım uyguladı. Ertesi gün kimliği bilinmeyen bir kullanıcı, Tornado Cash'ten 600'den fazla herkese açık cüzdana 0,1 ETH gönderdi; bu cüzdanlar arasında Jimmy Fallon'ın, Coinbase CEO'su Brian Armstrong'un ve TRON kurucusu Justin Sun'ın cüzdanları da vardı. Bu coin'leri kimse istememişti.

Kredi uygulaması Aave web sitesinde cüzdan taraması yapıyordu ve tarama, Tornado Cash'ten coin almış tüm cüzdanları işaretledi. Justin Sun, adresinin orada engellendiğini gördü. Aave birkaç gün içinde ayarları düzeltti.

ABD temyiz mahkemesi yaptırımların yetki sınırlarını aştığına karar verdikten sonra Hazine Bakanlığı, Tornado Cash'e yönelik yaptırımları Mart 2025'te kaldırdı. Çıkarılacak ders değişmedi: Herkese açık bir defterde bir yabancı, izniniz olmadan paranıza geçmiş ekleyebilir.

<br/>

## İşaretlenecek iz yok

Bir korumalı adresten diğerine ödeme yaptığınızda, gönderen, alıcı ve tutar blokzincirde şifrelenir. Ağ, her ödemeyi [sıfır bilgi kanıtları](/zcash-tech/zk-snarks) ile doğrular. Sayıların tutarlı olduğunu ve hiçbir coin'in yoktan var edilmediğini teyit eder. Dışarıdakiler geçerli bir ödemenin gerçekleştiğini öğrenir. Coin'lerin nereden geldiğini asla göremezler.

Kara liste, bir coin'in geçmişini izleyerek çalışır. Korumalı ZEC takip edilecek herkese açık bir geçmişe sahip değildir; bu nedenle kimse coin'i geçmişine bakarak “temiz” ya da “kirli” diye damgalayamaz. 2022'deki gibi bir tozlama numarası amacını yitirir, çünkü dışarıdakiler cüzdanınıza ne geldiğini göremez. Her korumalı ZEC diğer tüm korumalı ZEC ile aynı görünür. Bu, Mansfield'ın 1758'deki kuralının matematikle yeniden kurulmuş hâlidir.

Bu, coin'leri korur. Kişiler ve işletmeler için geçerli kurallar değişmez ve borsalar müşterilerinin kim olduğunu doğrulamayı sürdürür.

İstediğinizde kendi geçmişinizi gösterme seçeneği de sizde kalır. Bir [görüntüleme anahtarı](/zcash-tech/viewing-keys), bir muhasebecinin veya vergi dairesinin ödemelerinizi okumasını sağlar; ancak harcama yetkisi vermez.

<br/>

## Yeni başlayanların gözden kaçırdığı nokta

Zcash iki tür adrese sahiptir. Şeffaf (`t`) adresler Bitcoin gibi çalışır; bu nedenle bunlara gönderilen her coin herkese açık bir iz bırakır. Değiştirilebilirlik [korumalı havuzda](/using-zcash/shielded-pools) bulunur.

Borsadan alınan ZEC çoğu zaman şeffaf bir adrese gelir. Önce onu korumalı hâle getirin; sonrasında görünür bir geçmiş bırakmadan hareket eder.

<br/>

## Uygulamaya geçirin

1. Korumalı adresleri destekleyen [cüzdan listesinden](/using-zcash/wallets) bir cüzdan seçin.
2. ZEC'i korumalı (`z`) veya birleşik (`u`) bir adrese alın.
3. ZEC şeffaf bir `t` adrese gelirse harcamadan önce onu korumalı hâle getirin.
4. Her iki tarafın da gizli kalması için diğer kişilere korumalı adreslerinden ödeme yapın.

<br/>

## Kaynaklar

- [Miller v Race (1758) 1 Burr 452, dava özeti](https://swarb.co.uk/miller-v-race-1758/)
- [CoinDesk: Biri Tornado Cash'ten ETH göndererek ünlülere sataşıyor (Ağustos 2022)](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block: Aave, zincir üstü cüzdan adreslerini sansürlemek için DAO konsensüsü gerektiğini söylüyor (Ağustos 2022)](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [ABD Hazine Bakanlığı: Tornado Cash yaptırımlarının kaldırılması (Mart 2025)](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## İlgili sayfalar

- [Zcash ödemenizi kim görebilir?](/start-here/who-can-see-your-zcash-payment)
- [Korumalı havuzlar](/using-zcash/shielded-pools)
- [Görüntüleme anahtarları](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [Cüzdanlar](/using-zcash/wallets)
