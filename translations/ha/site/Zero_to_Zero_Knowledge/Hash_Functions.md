# Zero to Zero Knowledge: Ayyukan Hash

**Gabatarwar Jerin**  
Barka da zuwa sabon jerin: **Zero to Zero Knowledge**!  

A cikin wannan jerin za mu koyi muhimman abubuwan fasahohi iri-iri da ake amfani da su wajen ƙirƙirar ƙa’idojinmu masu kare sirrin kudi.

---

## Sashe na 1: Ayyukan Hash

A yau za mu fara da **Ayyukan Hash** — muhimmin ɓangare na ƙirar ɓoye-ɓoye da ake amfani da shi a sarkar tubalan. Daga baya a cikin wannan jerin za mu tattauna wasu batutuwa da suka dogara da siffofinsu.

### Menene Aikin Hash?

Ayyukan Hash suna ɗaukar shigarwa mai tsayi ko wane iri, su samar da fitarwa mai tsayayyen tsayi.

- **Saƙon da za a yi wa hash** = Shigarwa  
- **Algorithm ɗin da ake amfani da shi** = Aikin Hash  
- **Fitarwar da aka samu** = Darajar Hash  


![Hash Function diagram](/content-images/Fn_NkFHXgAEtgse-474c24c373.webp)

### Gwada da kanku!

Mu fahimci yadda yake aiki ta hanyar amfani da wannan kayan aikin!  
Shigar da duk wani rubutu don samar da fitarwa mai tsayayyen tsayi. Ku lura da yadda fitarwar take canzawa bisa ga algorithm ɗin hash daban-daban.

**Ku gwada:** https://cryptii.com/pipes/hash-function

---

### Siffofin Ayyukan Hash na Ƙirar Ɓoye-Ɓoye

Ayyukan Hash na ƙirar ɓoye-ɓoye dole ne su kasance da **siffofi 3**:

1. **Mai hanya ɗaya** - Ya kamata a gagara juya aikin hash  
2. **Mai jure karo** - Shigarwa biyu daban-daban kada su samar da fitarwa iri ɗaya ta hash  
3. **Mai tabbas** - Ga kowace shigarwa, aikin hash dole ne ya bayar da sakamako iri ɗaya a kowane lokaci

---

### Shahararrun Ayyukan Hash

Akwai nau’o’in Ayyukan Hash da dama. Ga wasu misalai:

- Algorithm ɗin Hashing Mai Tsaro (**SHA-3**)  
- Algorithm ɗin Takaitaccen Saƙo 5 (**MD5**)  
- **BLAKE2b** - Ana amfani da shi wajen samo maɓalli na Zcash

**Gabatarwa ga BLAKE2**: https://www.blake2.net

---

### Amfanin Ayyukan Hash a Duniyar Haƙiƙa

#### 1. Hashing don Tabbatar da Mutuncin Bayanai (Binciken Mutuncin Bayanai)
Binciken mutuncin bayanai misali ne na …hashing don tabbatar da mutunci…. Ana amfani da shi wajen samar da lambobin checksum na fayilolin bayanai da kuma tabbatar wa mai amfani cewa bayanan daidai ne.

![Integrity Hashing example](/content-images/Fn_Or0MWIAI6sgx-9aab89b808.webp)

#### 2. Bishiyoyin Merkle (Bishiyoyin Hash)
**Bishiyar hash** ko **bishiyar Merkle** tana ƙunshe da rassa da ganyen node waɗanda aka yi wa lakabi da hash na ƙirar ɓoye-ɓoye na tubalin bayanai.

![Merkle Tree diagram](/content-images/Fn_O7ndWIAY5PA-8e30e442ed.webp)

Bishiyoyin Merkle misali ne na **tsarin commitment na ƙirar ɓoye-ɓoye**. Ana ɗaukar saiwar bishiyar a matsayin commitment, kuma ana tabbatar da cewa ganyen node ɓangare ne na ainihin commitment ɗin.

Suna tabbatar da bayanan da aka adana ko aka aika a kan hanyoyin sadarwar P2P, don tabbatar da cewa bayanan da aka karɓa daga takwarorinsu ba a sauya su ba.

#### 3. Bishiyar Commitment ta Kimar kudi ta sirri a Zcash
A cikin rukunin ZEC masu kariya ta sirri na **Sapling** & **Orchard** na Zcash, ana amfani da **Bishiyar Commitment ta Kimar kudi ta sirri** don tabbatar da cewa mu'amalar kudi sun yi daidai da yarjejeniyar nodes, tare da ɓoye mai aikawa, mai karɓa da adadin kuɗin da aka kashe gaba ɗaya.

#### 4. Hash na Tabbacin Dijital (Tubalan irin na Bitcoin)
**SHA256** misali ne na …hash na tabbacin dijital… da ake amfani da shi don tabbatar da cewa ba za a iya sauya kowane tubali a cikin Bitcoin chain ba. Masu hakar ma'adinan crypto suna amfani da hash na tubalin da ya gabata + hash na dukkan mu'amalar kudi da ke cikin tubalin yanzu (hashMerkleRoot) + tambarin lokaci + ƙimar bazata / wahalar hanyar sadarwa wajen ƙirƙirar sabbin tubalan.

![SHA256 block diagram](/content-images/Fn_PaVZXoAApHPf-936e479067.webp)

#### 5. Equihash (Hakar kudaden dijital ta Zcash)
**Equihash** shi ne algorithm ɗin hashing da ake amfani da shi wajen hakar kudaden dijital na Zcash. Ana kuma amfani da shi a hanyoyin sadarwa kamar Komodo da Horizen. Ku duba [Equihash](/zcash-tech/equihash) don ganin yadda ƙalubalen yake aiki da kuma yadda Zcash ke amfani da shi.

**Equihash: Tabbacin Aiki Mara Daidaito Bisa Matsalar Ranar Haihuwa Gabaɗaya** (Biryukov and Khovratovich): https://eprint.iacr.org/2015/946

---

### Karin Karatu

Don ƙara fahimtar nau’o’in ayyukan hash daban-daban da amfaninsu, ga ingantaccen kayan karatu:  
https://en.wikipedia.org/wiki/Hash_function

---

**Zaren saƙonni na ZecHub (@ZecHub)**  
Asalin zaren saƙonnin X: https://x.com/ZecHub/status/1621240109663227906  

---

*An tattara wannan shafi daga asalin zaren saƙonnin Zero to Zero Knowledge don wiki na ZecHub.*
