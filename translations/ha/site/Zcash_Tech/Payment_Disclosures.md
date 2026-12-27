<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Payment_Disclosures.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Tabbatar da biyan kuɗi ta hanyar bayanan sirri da bayyana bayanan biyan kuɗi

## A taƙaice

- ID ɗin mu'amalar kuɗi yana gano mu'amalar kuɗi, amma ba ya bayyana wanda aka aika wa kuɗi ta hanyar kariya ta sirri, adadin kuɗin, ko sakon sirri.
- An tsara bayanin biyan kuɗi domin mai aikawa ya iya tabbatar da wasu zaɓaɓɓun bayanai na biyan kuɗi guda ɗaya ba tare da tona sauran tarihin wallet ɗinsa ba.
- Viewing key yana ba da damar duba adireshin karɓar kuɗi ko asusu a kai a kai. Ku yi amfani da shi don ci gaba da binciken lissafi, ba don takaddama kan biyan kuɗi guda ɗaya ba.
- Bayanin biyan kuɗi ba zai iya tabbatar da isar da kaya ba, gano mutum da kansa ba, mayar da biyan kuɗi baya, ko maye gurbin binciken tabbatarwa ba.
- [ZIP 311](https://zips.z.cash/zip-0311) har yanzu **Daftarin** aiki ne. Rubutunsa na yanzu bai kammala tallafin Orchard, tallafin bayanan shigar da kuɗi na bayyane, tsarin rufawa, sarrafa sigogi, da ƙa'idojin mahaɗin mai amfani ba.

## Me ya sa ID ɗin mu'amalar kuɗi bai isa ba

Kowa na iya duba bayanan jama'a na mu'amalar kuɗi ta bayyane ga jama'a Zcash payment. Mai binciken block zai iya nuna adireshoshinta, adadin kuɗi, da matsayin tabbatarwa.

Biyan kuɗi mai kariya ta sirri yana aiki dabam. Chain yana tabbatar da cewa mu'amalar kuɗin ta bi ƙa'idojin Zcash, amma ba ya wallafa wanda ya aika kuɗin ta hanyar kariya ta sirri, wanda aka karɓa, adadin kuɗin, ko sakon sirri. Raba ID ɗin mu'amalar kuɗi na iya nuna cewa an haƙo mu'amalar kuɗin, amma ba zai tabbatar wa ɗan kasuwa ko wani ɓangare na uku wane biyan kuɗi na sirri ne ke cikinta ba.

Wannan yana haifar da matsala a aikace. Abokin ciniki na iya buƙatar warware takaddama da ɗan kasuwa, dandali na cinikin kuɗaden dijital na iya buƙatar tabbatar da cewa ya aiwatar da cire kuɗi, ko mai bayar da gudummawa na iya son tabbatar da gudummawa guda ɗaya. Raba cikakken viewing key zai tona bayanai fiye da abin da waɗannan lokuta ke buƙata.

[ZIP 311: Zcash Payment Bayyanawa](https://zips.z.cash/zip-0311) na ba da shawarar mafita mafi takaita: bayyana da tabbatar da sahihancin zaɓaɓɓun bayanai daga mu'amalar kuɗi guda ɗaya.

![A transaction ID proves that a transaction exists but does not reveal shielded payment details. A ZIP 311 payment disclosure would let a verifier authenticate only the selected recipient, amount, memo, and optional sender details against the mined transaction.](/content-images/payment-disclosure-proof-flow-208c033e06.webp)

## Yadda bayanin biyan kuɗi ke aiki

Tsarin asali shi ne:

1. Mai tantancewa ya ba mai aikawa wata ƙalubale ta musamman ko lambar tunani, idan tabbatarwa ta hanyar hulɗa ta dace.
2. Mai aikawa ya zaɓi mu'amalar kuɗi da fitarwar kuɗi ɗaya ko fiye masu kariya ta sirri da zai bayyana.
3. Manhajar wallet mai jituwa ta ƙirƙiri bayanin biyan kuɗi da ke da alaƙa da wannan mu'amalar kuɗi, da kuma ƙalubalen idan an zaɓi hakan.
4. Mai aikawa ya ba mai tantancewa bayanin.
5. Mai tantancewa ya samo ainihin mu'amalar kuɗin daga node Zcash amintacce, ya bincika cewa an haƙo ta, sannan ya tabbatar da bayanin bisa mu'amalar.
6. Ingantaccen sakamako yana tabbatar da iƙirarin da ke cikin wannan bayanin kawai.

Tsarin ZIP na Sapling yana amfani da maballin sirrin fitarwa domin dawo da kowane fitarwar kuɗi da aka zaɓa. Wannan na iya bayyana wanda aka aika wa fitarwar kuɗin, adadin kuɗin, da sakon sirri. Haka kuma yana buƙatar tabbacin ikon kashe kuɗi ga aƙalla shigarwar kuɗi ɗaya ta mu'amalar kuɗin, don haka mutumin da ya ga mu'amalar kuɗin kawai ba zai iya ƙirƙirar ingantaccen bayani kamar shi ne ya aika ta ba.

Bayanin biyan kuɗi na Sapling ba lallai ne ya bayyana adireshin mai aikawa ba. Ikon kashe kuɗi na iya sarrafa adireshoshin karɓar kuɗi da aka bambanta da yawa, don haka tabbatar da ikon kashe kuɗi ba ya gano adireshin karɓar kuɗi guda ɗaya kai tsaye. ZIP 311 ya ƙunshi zaɓin tabbatar da adireshin karɓar kuɗi ga lokutan da ake buƙatar haɗa tabbacin da sanannen adireshin karɓar kuɗin mai aikawa.

## Bayanin biyan kuɗi ko viewing key?

| Hanya | Amfani mafi dacewa | Abin da take bayyanawa | Damar samun shiga a kai a kai? | An haɗa ta da biyan kuɗin ta hanyar sirrin lissafi? |
| --- | --- | --- | --- | --- |
| Transaction ID | Duba ko an haƙo mu'amalar kuɗi | Bayanan mu'amalar kuɗi na jama'a da tabbatarwa | A'a | Eh, amma bayanan biyan kuɗi masu kariya ta sirri suna nan a ɓoye |
| Screenshot or receipt | Adana rikodin da ba na hukuma ba | Duk abin da mai aikawa ya zaɓa ya nuna | A'a | A'a; ana iya gyara hoton |
| Payment disclosure | Tabbatar da zaɓaɓɓun bayanai na biyan kuɗi guda ɗaya | Zaɓaɓɓun fitarwar kuɗi na mu'amalar kuɗi da duk wani tabbacin mai aikawa ko ƙalubale da aka haɗa | A'a, amma ana iya kwafe tabbataccen bayanin da aka raba | Eh |
| Incoming Viewing Key | Sa ido kan biyan kuɗin da asusu ya karɓa | Ayyukan shigar kuɗi da maballin ya ƙunsa | Eh | Yana buɗe rufaffen bayanan biyan kuɗi masu shigowa da suka dace |
| Full Viewing Key | Yin lissafin kuɗi ko binciken asusu | Ayyukan shigarwa da fitarwa, adadin kuɗi, sakonnin sirri, da ma'aunan kuɗi da maballin ya ƙunsa | Eh | Yana buɗe rufaffen ayyukan asusu masu dacewa |

Ku yi amfani da mafi ƙarancin bayanin da zai amsa tambayar. Takaddamar ɗan kasuwa kan biyan kuɗi guda ɗaya yawanci ba ta buƙatar damar shiga duk biyan kuɗin da ke cikin asusu. Akanta da ke buƙatar duba cikakken lokacin rahoto na iya buƙatar viewing key maimakon haka.

Babu ɗaya daga cikin hanyoyin da ke ba da izinin kashe kuɗi. Kada ku taɓa raba jumlolin dawowa da wallet, maballin kashe kuɗi, maballin sirri, ko madadin wallet a matsayin shaidar biyan kuɗi.

![A transaction record is available today but provides no new third-party proof. A payment disclosure would prove selected details of one payment. A viewing key provides broader, ongoing visibility.](/content-images/payment-disclosure-scope-0585cdc075.webp)

## Me zan iya amfani da shi a yau?

Ba a nuna wani wallet na yanzu a nan a matsayin wanda ke aiwatar da ƙirƙira ko tabbatar da bayanin biyan kuɗi na ZIP 311 ba. ZIP har yanzu daftari ne, kuma ya lissafa manhajar aiwatarwa ta misali a matsayin “TBD.” Kayan aikin da ake kula da su masu zuwa za su iya taimaka wa mai aikawa, mai karɓa, ko mai binciken lissafi da aka ba izini su duba bayanan da ake da su a yau:

| Manhaja | Amfani a yau | Muhimmin iyaka |
| --- | --- | --- |
| [Zkool](https://github.com/hhanh00/zkool2) | Duba cikakkun bayanan mu'amalar kuɗi, adadin kuɗi, shigarwa da fitarwa daga pool, da sakonnin sirri; shigo da Unified ko Sapling viewing keys cikin asusun duba-kawai | Ba ta tallata ƙirƙira ko tabbatar da bayanin ZIP 311 ba |
| [Zingo PC](https://github.com/zingolabs/zingo-pc) | Bincika tarihin mu'amalar kuɗi masu kariya ta sirri da sakonnin sirri; shigo da Unified Full Viewing Key a yanayin karantawa-kawai | Rikodin wallet ko asusun karantawa-kawai ba bayanin biyan kuɗi ne mai zaɓin iyakantaccen bayani ba |
| [Zallet](https://zcash.github.io/zallet/) | Ayyukan masu gudanarwa ta amfani da `z_viewtransaction`, `z_exportviewingkey`, da `z_importviewingkey` | Manhajar beta ce; viewing-key da transaction RPC nata sun fi faɗi ko kuma rikodin cikin gida ne, ba tabbacin ZIP 311 ba |

Ku fara da wallet ɗin da ya aika ko ya karɓi biyan kuɗin. Ku duba bayanan mu'amalar kuɗi, sakon sirri, ID ɗin mu'amalar kuɗi, da tabbatarwarsa, sannan ku nemi ɗayan ɓangaren ya kwatanta waɗannan bayanai da nasa rikodin. Kada ku girka sabon wallet ku shigar da jumlolin dawowa da wallet kawai don samar da shaida. Idan mai binciken lissafi yana buƙatar ganin bayanai a kai a kai, ku yi la'akari da asusun duba-kawai mai jituwa, kuma ku fahimci iyakar viewing key kafin ku raba shi.

Waɗannan manhajojin hanyoyi ne masu amfani don duba rikodin, ba hujjar cewa ana iya amfani da ingantaccen bayanin biyan kuɗi ba. Hoton allo zai iya taimaka wa mutane su kwatanta rikodi, amma ana iya gyara shi kuma ba tabbaci ne na sirrin lissafi ba.

## Inda bayanan biyan kuɗi suka dace

### Takaddamar ɗan kasuwa

Abokin ciniki zai iya tabbatar da cewa an aika takamaiman adadin kuɗi zuwa adireshin karɓar kuɗin ɗan kasuwa mai kariya ta sirri. Tabbacin ba ya tabbatar da cewa an kai kaya, ana bin kuɗin mayarwa, ko cewa mutumin da ya gabatar da shi yana da wata takamaiman shaida ta doka. Waɗannan tambayoyin har yanzu sun dogara da rikodin oda da yarjejeniyar ɓangarorin.

### Cire kuɗi ta hanyar kariya ta sirri

ZIP 311 ya lissafa cire kuɗi ta hanyar kariya ta sirri a matsayin amfanin aikace aikace da aka nufa: dandali na cinikin kuɗaden dijital zai tabbatar da wanda ya karɓi kuɗin da adadinsa ba tare da wallafa waɗannan bayanan a kan blockchain ba. Tabbatar da shigar kuɗi na bayyane har yanzu bai kammala ba, don haka wannan bai zama cikakken tsari na yau da kullum ba tukuna. Abokin ciniki kuma dole ne ya bincika matsayin tabbatarwar mu'amalar kuɗin da kansa.

### Gudummawa

Mai bayar da gudummawa ko kamfen zai iya tabbatar da wata gudummawa ta musamman yayin da yake ɓoye biyan kuɗin da ba su da alaƙa da ita. Wallafa bayanin zai bayyana zaɓaɓɓun bayanansa ga duk wanda ya sami kwafi, don haka hanyar tantancewa ta sirri ta fi aminci idan ba a buƙatar tabbacin jama'a ba.

### Lissafin kuɗi

Ku yi amfani da bayanin biyan kuɗi idan akanta yana buƙatar shaida ga mu'amalar kuɗi guda ɗaya. Ku yi amfani da viewing key mafi takaita kuma mai dacewa idan akanta yana buƙatar ci gaba da samun damar duba mu'amaloli da yawa ko cikakken lokacin rahoto.

## Tsarin aiki mai kiyaye sirri

ZIP 311 bai zama ƙa'idar wallet da ta kammala kuma za a iya amfani da ita ko'ina ba tukuna. Idan kayan aikin mai aikawa da mai tantancewa masu jituwa suka samu, ku bi wannan jerin:

1. **Ku fara tabbatar da jituwa.** Dole ne kayan aikin biyu su goyi bayan tsarin bayanin iri ɗaya da pool mai kariya ta sirri da aka yi amfani da shi wajen biyan kuɗin.
2. **Ku fara warware matsalolin yau da kullum.** Ku bincika daidaita wallet, ID ɗin mu'amalar kuɗi, adadin tabbaci, matsayin ƙarewa, da rikodin mai karɓa kafin ku bayyana bayanan sirri.
3. **Ku nemi ƙalubale.** Idan akwai takaddama, mai tantancewa ya bayar da sabon lambar oda ko ƙalubale na bazata domin a haɗa bayanin da wannan buƙatar.
4. **Ku zaɓi fitarwar kuɗin da ake buƙata kawai.** Kada ku haɗa fitarwar kuɗi marasa alaƙa daga mu'amalar kuɗi ɗaya.
5. **Ku duba kowane filin da za a bayyana.** Ku bincika wanda aka aika wa kuɗin, adadin kuɗi, sakon sirri, tabbacin adireshin mai aikawa, da ƙalubale kafin fitarwa.
6. **Ku raba ta hanyar sirri.** Bayanin ba maballin kashe kuɗi na sirri ba ne, amma duk wanda ya karɓa zai iya adana ko sake rarraba bayanan da yake bayyanawa.
7. **Ku tabbatar da shi bisa chain.** Mai tantancewa dole ne ya samo ainihin mu'amalar kuɗin daga node amintacce, ya tabbatar tana kan network da tubalin bayanai da aka nufa, sannan ya tantance bayanin.
8. **Ku rubuta sakamakon, ba ƙarin sirri ba.** Ku adana abin da tsarin takaddama, cire kuɗi, gudummawa, ko lissafin kuɗi ke buƙata kawai.

Idan wallet ba zai iya samar da bayani ba, kada ku maye gurbinsa da cikakken viewing key ba tare da fahimtar faɗin ikonsa da dindindin ba. Ku tambayi ko mai karɓa zai iya tabbatar da biyan kuɗin daga rikodin wallet ɗinsa ko ya amince da wani rikodin da ba shi da sirri sosai.

## Abin da ingantaccen bayani ba ya tabbatarwa

Tabbatarwa mai nasara ba ta tabbatar da cewa:

- Mu'amalar kuɗin tana da isassun tabbaci bisa ƙa'idar haɗarin mai tantancewa
- Sauyin tsarin chain ba zai iya cire mu'amalar kuɗi ta baya-bayan nan ba
- An kai kaya ko an bayar da ayyuka
- Ana buƙatar mayar da kuɗi ko juyar da cajin
- Mai aikawa yana sarrafa takamaiman adireshin karɓar kuɗi, sai dai idan an haɗa ingantaccen tabbacin adireshin karɓar kuɗi
- Mutumin da ya gabatar da bayanin yana da iƙirarin ainihin mutum a duniyar zahiri
- Fitarwar kuɗin da ba a bayyana ba, wasu mu'amaloli, ko ma'aunin kuɗin wallet suna da wani takamaiman ƙima
- Bayanin zai kasance a ɓoye bayan an raba shi

Dole ne mai tantancewa ya bincika shigar mu'amalar kuɗi cikin chain da matsayin tabbatarwa dabam. Tsarin tabbatarwa na ZIP 311 yana ɗauka cewa mai kiran ya riga ya samo mu'amalar kuɗin da aka haƙo da tsayin tubalin bayananta.

## Iyakoki na yanzu

Ku ɗauki ZIP 311 a matsayin ƙa'idar da ake shawarwari a kai, ba alƙawarin cewa wallet na yanzu yana da maɓallin **Tabbatar da biyan kuɗi** mai aiki ba.

Daftarin a halin yanzu ya fayyace kashe kuɗi da fitarwa na Sapling, amma har yanzu akwai abubuwan da ba a kammala ba game da Orchard, shigarwar kuɗi na bayyane, tsarin rufin bayanin, sarrafa sigogi, da yadda wallet ya kamata ya nuna matakan inganci daban-daban. An kuma lissafa manhajar aiwatarwa ta misali a matsayin “TBD.” Kamar yadda aka rubuta, ba ya fayyace bayanan biyan kuɗi don biyan kuɗin Orchard ko Ironwood.

Mai aikawa na iya kasa bayyana fitarwar kuɗi idan an ƙirƙiri mu'amalar kuɗin da gangan ba tare da maballin duba fitarwa na wannan fitarwar ba. ZIP 311 yana kiyaye wannan zaɓin sirri maimakon ƙirƙirar sabuwar hanyar dawo da bayanai.

Tsoffin takardu sun bayyana umarnin gwaji na `z_getpaymentdisclosure` da `z_validatepaymentdisclosure` a cikin `zcashd`. Waɗannan umarni suna tallafa wa **fitarwar Sprout JoinSplit kawai**, ba tsarin Sapling na ZIP 311 ba, kuma an daina amfani da su. `zcashd` ya kai ga dakatarwar ƙarshe ta tallafi a Yuli 2026. Kada ku yi amfani da tsohon jagorar a matsayin umarni kan kuɗin yanzu.

Waɗannan gibin ba sa sa ra'ayin ya zama marar amfani. Suna bayyana dalilin da ya sa jagora mai kyau dole ne ya bambanta tsarin sirri da amfanin aikace aikace daga manhajar da ta shirya don masu amfani na yau da kullum.

## Tambayoyi da ake yawan yi

### Zan iya tabbatar da biyan kuɗi mai kariya ta sirri da ID ɗin mu'amalar kuɗi kawai?

A'a. ID ɗin na iya gano mu'amalar kuɗin da matsayin tabbatarwarta, amma wanda aka aika wa kuɗi ta hanyar kariya ta sirri, adadin kuɗin, da sakon sirri ba a bayyane suke ga jama'a ba.

### Bayanin biyan kuɗi iri ɗaya ne da viewing key?

A'a. Bayani yana takaita ga zaɓaɓɓun bayanai na mu'amalar kuɗi guda ɗaya. Viewing key na iya bayyana ayyukan da suka dace na adireshin karɓar kuɗi ko asusu na tsawon lokaci.

### Mai karɓa zai iya ƙirƙirar tabbacin mai aikawa?

Ba bisa tsarin ZIP 311 ba. Ingantaccen bayani dole ne ya tabbatar da ikon kashe kuɗi ga aƙalla shigar kuɗi ɗaya. Mai karɓa na iya tabbatar da biyan kuɗi ta amfani da rikodin wallet ɗinsa, amma wannan wata iƙirari dabam ce.

### Zan iya soke bayani bayan na raba shi?

A'a. Ba ya ba da damar shiga asusu a nan gaba kamar viewing key, amma ana iya kwafe bayanan da tabbacin da aka bayyana. Ku raba shi da kulawa iri ɗaya da kowane rikodin kuɗi na sirri.

### Tabbatarwa tana motsa ko kulle wani ZEC?

A'a. Ƙirƙira ko tabbatar da bayani ba ya kashe kuɗi, mayar da su, daskarar da su, ko juyar da su.

### Me zan yi amfani da shi a yau idan wallet ɗina ba shi da fasalin bayyana bayanai?

Ku fara da rikodin wallet na mai karɓa, ID ɗin mu'amalar kuɗi da matsayin tabbatarwa, lambar daftari a cikin sakon sirri da aka rufawa, ko wani rasit da kuka amince da juna. Ku yi amfani da viewing key ne kawai idan da gaske ana buƙatar faɗin ikonsa kuma kun fahimce shi.

## Bayanai

- [ZIP 311: Zcash Payment Bayyanawa](https://zips.z.cash/zip-0311) - tsarin daftarin, buƙatu, tsarin tabbatarwa, da la'akarin sirri
- [ZIP 310: Kaddarorin Tsaro na Sapling Viewing Keys](https://zips.z.cash/zip-0310) - bayanan da viewing keys ke bayyanawa da tabbacin da suke bayarwa
- [ZIP 304: Sapling Tabbacin Adireshin Karɓar Kuɗi](https://zips.z.cash/zip-0304) - tsarin zaɓin tabbatar da adireshin da ZIP 311 ya ambata
- [Zcash ƙayyadaddun tsarin aiki](https://zips.z.cash/protocol/protocol.pdf) - ɓoye bayanan Sapling na kuɗi, maballan duba fitarwa, da izinin kashe kuɗi
- [Tsohon zcashd takardar bayanin biyan kuɗi](https://github.com/zcash/zcash/blob/master/doc/payment-disclosure.md) - aiwatarwar tarihi ta Sprout kawai, ba jagorar yanzu ba
- [zcashd fasalolin da aka daina amfani da su](https://zcash.github.io/zcash/user/deprecation.html) - matsayin tsoffin umarnin gwaji na bayyana bayanai

## Shafuka masu alaƙa

- [Mu'amalolin kuɗi](/using-zcash/transactions) - biyan kuɗi masu kariya ta sirri, tabbatarwa, da warware matsalolin mu'amalar kuɗi
- [Viewing keys](/zcash-tech/viewing-keys) - damar duba bayanai a kai a kai da zaɓuɓɓukan fitarwa na yanzu
- [Abin da mai binciken block zai iya gani](/zcash-tech/what-a-block-explorer-can-see) - filayen mu'amalar kuɗi na jama'a da na sirri
- [Adana rikodi da ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) masu kariya ta sirri - lissafin kuɗi ba tare da wallafa tarihin wallet ba
