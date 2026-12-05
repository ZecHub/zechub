<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>
# FROST


## Taƙaitaccen bayani

* FROST (Flexible Round-Optimised Schnorr Threshold Signatures) tsari ne na tabbacin dijital na ƙofa da samar da maɓalli a rarrabe: masu sa hannu da dama suna riƙe kaso na maɓalli na sirri ɗaya, kuma adadin masu sa hannu da ya kai ƙofar dole ne su haɗa kai don samar da tabbacin dijital guda ɗaya.
* Saboda sakamakon tabbacin dijital guda ɗaya ne na Schnorr, mu'amalar kudi da aka yi ta wannan hanya tana kama da mu'amalar kudi ta yau da kullum a kan hanyar sadarwa.
* Yana buƙatar zagayen sadarwa kaɗan, ana iya gudanar da shi a layi ɗaya, kuma yana iya gano mahalarcin da ke nuna halin rashin haɗin kai tare da cire shi.
* Ga Zcash, wannan yana nufin FROST na ba da damar ɓangarori da dama da ke wurare daban-daban su sarrafa ikon kashe kuɗin ZEC masu kariya ta sirri — abin da ke da amfani ga ajiyar kuɗi, ajiyar kuɗi a matsayin jingina, ayyukan da ba na ajiyar da kamfani dake kula da ita ba, da Zcash Shielded Assets (ZSA).
* Chelsea Komlo (Jami'ar Waterloo, Zcash Foundation) da Ian Goldberg (Jami'ar Waterloo) ne suka ƙirƙire shi.

## Bayani na asali

### Menene tabbacin dijital na Schnorr?

Tabbacin dijital na Schnorr jerin algorithms ne: (KeyGen, Sign, Verify).

Tabbacin dijital na Schnorr yana da fa'idodi da dama. Wani babban fa'ida shi ne cewa idan aka yi amfani da maɓallai da dama wajen sa hannu kan saƙo ɗaya, ana iya haɗa sakamakon tabbacin dijital su zama guda ɗaya. Wannan na iya rage girman biyan kuɗin multisig da sauran mu'amalolin kudi masu alaƙa da multisig sosai.

### Menene FROST?

**Flexible Round-Optimised Schnorr Threshold Signatures** -
*Chelsea Komlo (Jami'ar Waterloo, Zcash Foundation) da Ian Goldberg (Jami'ar Waterloo) ne suka ƙirƙire shi.*

FROST tsari ne na tabbacin dijital na ƙofa da samar da maɓalli a rarrabe wanda ke buƙatar zagayen sadarwa kaɗan kuma ana iya gudanar da shi a layi ɗaya. Tsarin FROST sigar ƙofa ce ta tsarin tabbacin dijital na Schnorr.

Ba kamar tabbacin dijital a yanayin mutum guda ba, tabbacin dijital na ƙofa yana buƙatar haɗin kai tsakanin masu sa hannu da ya kai adadin ƙofa, inda kowannensu ke riƙe kaso na maɓalli na sirri ɗaya.

[Menene Tabbacin Dijital na Ƙofa? Chelsea Komlo - Zcon3](https://youtu.be/cAfTTfblzoU?t=110)

Saboda haka, samar da tabbacin dijital a yanayin ƙofa yana da ƙarin nauyi saboda zagayen sadarwa tsakanin masu sa hannu, wanda ke sa aikin ya yi tsada idan an adana kaso na sirri a na'urorin da ke da ƙarancin damar sadarwa ko kuma idan ana tsara haɗin kai ta hanyoyin sadarwa marasa tabbas.

Ana rage nauyin sadarwa a lokacin sa hannu ta hanyar amfani da sabuwar dabara da ke kariya daga hare-haren ƙirƙirar bogi, kuma ana iya amfani da ita a wasu tsare-tsare ma.

FROST yana inganta tsarin tabbacin dijital na ƙofa ta hanyar ba da damar gudanar da ayyukan sa hannu marasa iyaka cikin aminci a layi ɗaya (a lokaci guda).

Ana iya amfani da shi ko dai a matsayin tsari mai zagaye 2, inda masu sa hannu ke aikawa da karɓar saƙonni 2 gaba ɗaya, ko kuma a matsayin ingantaccen tsarin sa hannu na zagaye guda tare da matakin shirye-shirye tun da wuri.

FROST yana samun ingantaccen aiki a wani ɓangare ta hanyar ba da damar dakatar da tsarin idan mahalarci ya nuna halin rashin haɗin kai, sannan a gano shi kuma a cire shi daga ayyukan gaba.

An gabatar da [shaidun tsaro da ke nuna cewa FROST yana da kariya daga hare-haren zaɓen saƙo, bisa zato cewa matsalar logarithm mai rarrabe tana da wahala, kuma maharin yana iko da mahalarta ƙasa da adadin ƙofa](https://eprint.iacr.org/2020/852.pdf#page=16).

### Ta yaya FROST ke aiki?

Tsarin FROST yana da muhimman sassa biyu:

Da farko, mahalarta n suna gudanar da tsarin samar da maɓalli a rarrabe (DKG) don samar da maɓallin tantancewa na bai ɗaya. A ƙarshe, kowane mahalarci yana samun kaso na maɓalli na sirri da kaso na maɓallin tantancewa na jama'a.

Bayan haka, mahalarta t cikin n za su iya gudanar da tsarin sa hannu na ƙofa tare don samar da ingantaccen tabbacin dijital na Schnorr.

<a href="">
    <img src="/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp" alt="" width="400" height="300"/>
</a>

## Hoton tunani / Misali

Ku yi tunanin FROST kamar akwatin ajiya mai buɗewa ne kawai idan masu riƙe da maɓalli da dama da aka ba izini suka juya maɓallansu tare — amma ba a buƙatar duk masu riƙe da maɓalli; adadi kayyade kawai ake buƙata (misali, duk wani 3 cikin 5). Da zarar an buɗe akwatin, mai kallo daga waje ba zai iya sanin waɗanne masu riƙe da maɓalli suka zo ba, ko ma sanin cewa fiye da mutum ɗaya ne suka shiga. Haka nan, ƙungiya za ta iya ba da izinin mu'amalar kudi ta Zcash tare, yayin da hanyar sadarwa ke ganin tabbacin dijital guda ɗaya kacal da ya yi kama da na yau da kullum.

## Cikakken bayani

**Samar da maɓalli a rarrabe (DKG)**

Manufar wannan mataki ita ce samar da kaso na maɓalli na sirri masu ɗorewa da maɓallin tantancewa na haɗin gwiwa. Mahalarta n ne ke gudanar da wannan mataki.

FROST yana gina nasa matakin samar da maɓalli bisa tsarin DKG na Pedersen (GJKR03), wanda ke amfani da raba sirri na Shamir da tsarin raba sirri mai tabbaci na Feldman a matsayin matakan taimako. Ƙari ga haka, dole ne kowane mahalarci ya tabbatar da sanin sirrinsa ta hanyar aika proof na zero-knowledge ga sauran mahalarta, wanda shi kansa tabbacin dijital ne na Schnorr. Wannan ƙarin mataki yana kariya daga hare-haren maɓalli na bogi idan t ≥ n/2.

A ƙarshen tsarin DKG, ana samar da maɓallin tantancewa na haɗin gwiwa vk. Kowane mahalarci Pᵢ yana riƙe da ƙima (i, skᵢ ) wadda ita ce kaso na maɓalli na sirri mai ɗorewa, da kaso na maɓallin tantancewa vkᵢ = skᵢ *G. Ana amfani da kaso na maɓallin tantancewa vkᵢ na mahalarci Pᵢ wajen tantance sahihancin kaso na tabbacin dijital na Pᵢ da sauran mahalarta suka yi a lokacin sa hannu, yayin da ɓangarorin waje ke amfani da maɓallin tantancewa vk don tantance tabbacin dijital da ƙungiyar ta bayar.

**Sa hannu na ƙofa**

Wannan mataki yana ginuwa ne a kan sanannun dabaru da ke amfani da raba sirri ta hanyar haɗawa da sauya kaso domin samar da nonce na kowane tabbacin dijital ba tare da mu'amala ba. Haka kuma yana amfani da dabarun ɗaurewa don kauce wa sanannun hare-haren ƙirƙirar bogi ba tare da takaita gudanar da ayyuka a lokaci guda ba.

A matakin shirye-shirye tun da wuri, kowane mahalarci yana shirya tsayayyen adadin nau'i-nau'i na maki na Elliptic Curve (EC) don amfani daga baya. Ana gudanar da wannan mataki sau ɗaya a cikin matakan sa hannu na ƙofa da dama.

<a href="">
    <img src="/content-images/preprocess-5cbb14f892.webp" alt="" width="400" height="300"/>
</a>

Zagayen sa hannu na 1: Kowane mahalarci Pᵢ yana farawa da samar da nau'i ɗaya na nonce na sirri (dᵢ, eᵢ) da nau'i biyu na maki na EC masu dacewa (Dᵢ, Eᵢ), sannan ya watsa waɗannan maki biyu ga duk sauran mahalarta. Kowane mahalarci yana adana waɗannan nau'i-nau'i na maki na EC don amfani daga baya. Zagayen sa hannu na 2 da na 3 su ne ainihin ayyukan da mahalarta t cikin n ke haɗa kai don ƙirƙirar ingantaccen tabbacin dijital na Schnorr.

Zagayen sa hannu na 2: Mahalarta suna aiki tare don ƙirƙirar ingantaccen tabbacin dijital na Schnorr. Babbar dabara a bayan wannan zagaye ita ce raba sirri ta hanyar haɗawa daga t zuwa t.

Wannan matakin yana hana hare-haren ƙirƙirar bogi saboda maharan ba za su iya haɗa kaso na tabbacin dijital daga ayyukan sa hannu daban-daban ba, ko sauya tsarin masu sa hannu ko maki da kowane mai sa hannu ya wallafa.

<a href="">
    <img src="/content-images/sign-402794d36a.webp" alt="" width="400" height="300"/>
</a>

Bayan ƙididdige ƙalubalen c, kowane mahalarci zai iya ƙididdige martanin zᵢ ta amfani da nonces na amfani sau ɗaya da kaso na maɓalli na sirri na dogon lokaci, waɗanda kaso ne na sirri na Shamir na maɓallin ƙungiyar mai ɗorewa daga t cikin n (mai mataki t-1). A ƙarshen zagayen sa hannu na 2, kowane mahalarci yana watsa zᵢ ga sauran mahalarta.

[Karanta cikakken takardar bincike](https://eprint.iacr.org/2020/852.pdf)

### Amfani da FROST a faɗin tsarin

**FROST a cikin [Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)**

Don inganta ingancin tsarin sa hannu na ƙofa na Coinbase, sun ƙirƙiri sigar FROST. Wannan aiwatarwar Coinbase ta yi ƙananan canje-canje daga daftarin asali na FROST.

Sun zaɓi kada su yi amfani da matsayin mai haɗa tabbacin dijital. Maimakon haka, kowane mahalarci yana matsayin mai haɗa tabbacin dijital. Wannan tsari ya fi tsaro: duk mahalarta a tsarin suna tantance lissafin sauran mahalarta, ta haka suna samun babban matakin tsaro da rage haɗari. An kuma cire matakin shirye-shirye na amfani sau ɗaya don hanzarta aiwatarwar, tare da amfani da zagayen sa hannu na uku maimakonsa.

---

**[ROAST](https://eprint.iacr.org/2022/550.pdf) daga Blockstream**

An gabatar da ingantawa ta musamman ga manhaja a kan FROST don amfani a kan [Blockstream Liquid Sidechain](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/) na Bitcoin.

“ROAST na'ura ce mai sauƙi da ke aiki tare da tsarin tabbacin dijital na ƙofa kamar FROST. Tana tabbatar da cewa ƙungiyar masu sa hannu masu gaskiya da suka kai ƙofar, misali masu gudanar da aikin Liquid, za su iya samun ingantaccen tabbacin dijital koyaushe ko da akwai masu sa hannu masu kawo cikas, lokacin da jinkirin haɗin hanyar sadarwa zai iya kaiwa kowane irin tsawo.”

---

**FROST a cikin IETF**

Ƙungiyar Injiniyoyin Intanet, wadda aka kafa a 1986, ita ce babbar ƙungiyar tsara ƙa'idoji don Intanet. IETF tana haɓaka ƙa'idojin sa-kai waɗanda masu amfani da Intanet, masu sarrafa hanyoyin sadarwa, da masu sayar da kayan aiki sukan amince da su, ta haka tana taimakawa wajen tsara alkiblar Intanet.

An [miƙa sigar 11 ta FROST (nau'in zagaye biyu) ga IRTF](https://datatracker.ietf.org/doc/draft-irtf-cfrg-frost/11/). Wannan muhimmin mataki ne zuwa ga cikakken tantancewar FROST a matsayin sabon ma'aunin tsarin tabbacin dijital na ƙofa don amfani a faɗin Intanet, a na'urorin kayan aiki, da sauran ayyuka a shekaru masu zuwa.


## Abubuwan da hakan ke nufi a aikace

I, ƙwarai. Gabatar da FROST ga Zcash zai ba ɓangarori da dama da ke wurare daban-daban damar sarrafa ikon kashe kuɗin ZEC masu kariya ta sirri. Mu'amalolin kudi da aka watsa ta amfani da wannan tsarin tabbacin dijital ba za a iya bambance su da sauran mu'amalolin kudi a kan hanyar sadarwa ba, yana kiyaye ƙaƙƙarfan kariya daga bibiyar biyan kuɗi tare da takaita adadin bayanan sarkar tubalan da ake da su don nazari.

A aikace, wannan yana ba da damar gina manhajoji sababbi iri-iri a kan hanyar sadarwa, tun daga masu samar da ajiyar kuɗi a matsayin jingina har zuwa sauran ayyukan da ba na ajiyar da kamfani dake kula da ita ba.

FROST kuma zai zama muhimmin sashi wajen bayarwa da sarrafa Zcash Shielded Assets (ZSA) cikin aminci, yana ba da damar sarrafa ikon kashe kuɗi cikin aminci a ƙungiyoyin masu haɓakawa da masu kula da kadarori na ZEC kamar dandalan ciniki, tare da samar da wannan damar ga masu amfani da Zcash.

## Kurakuran da aka saba yi

**Rikita FROST da multisig na gargajiya a kan blockchain**. Multisig na gargajiya na iya bayyana masu sa hannu da dama ko tabbacin dijital da dama a kan blockchain. FROST yana samar da tabbacin dijital guda ɗaya haɗe na Schnorr, don haka ba za a iya bambance mu'amalar kudin da ta yi da mu'amalar kudin mai sa hannu guda ɗaya ba.

**Zaton cewa mutane ƙasa da adadin ƙofa za su iya sa hannu**. Mahalarta adadin ƙofa kawai (t daga cikin n) da suka yi aiki tare ne za su iya samar da ingantaccen tabbacin dijital; ƙungiya mafi ƙanƙanta ba za ta iya ba.

**Zaton cewa FROST yana ɓoye komai a wajen blockchain**. FROST yana kare tabbacin dijital a kan blockchain, amma haɗin kai tsakanin masu sa hannu har yanzu yana gudana a wajen blockchain kuma yana buƙatar nasa matakan kula da sirri da tsaro.


## Shafuka masu alaƙa

- [Halo](/zcash-tech/halo) — tsarin proof mara buƙatar amincewa, mai maimaituwa, da ake amfani da shi a pool na Zcash na Orchard.
- [Maɓallan Kallo](/zcash-tech/viewing-keys) — bayyana zababbun bayanai game da mu'amalolin kudi masu kariya ta sirri.
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets) — inda FROST ke taimakawa wajen sarrafa ikon kashe kuɗi/ bayarwa.
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing) — wani muhimmin ɓangare na kayayyakin more rayuwa na sirrin kudi na Zcash.


## Ƙarin koyo

[Coinbase Labari - Tabbacin Dijital na Ƙofa](https://www.coinbase.com/blog/threshold-digital-signatures)

[Shamir Raba Sirri - Bayani da Misali](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)

[Gajeren Bidiyo game da Schnorr Tabbacin Dijital](https://youtu.be/r9hJiDrtukI?t=19)

___
___
