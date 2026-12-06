<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Outgoing_View_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Maɓallan Viewing Keys na Fita (OVKs)

Maɓallin viewing key na fita (OVK) ƙima ce mai tsawon bytes 32 da ake amfani da ita kawai wajen ɓoye bayanan *fita* na sakamakon biyan kuɗi mai kariya ta sirri. Yana ba wani ɓangare damar dawo da rubutaccen bayanin Kimar kudi ta sirri da aka aika (adireshin karbar kudi, ƙima, da sakon sirri) ba tare da ikon kashe kuɗi ko ganin Kimar kudi ta sirri mai shigowa ba.

Mai karɓa kullum yana warware ɓoyayyen bayanin Kimar kudi ta sirri mai shigowa da incoming viewing key nasa. Zaɓin OVK ba ya canza abin da mai karɓa ke gani. Babu daidaitaccen tsarin rubuta OVK ɗin da ba a sarrafa ba; bytes 32 ne kawai.

## A taƙaice

- OVK yana sarrafa kawai wanda zai iya dawo da rubutaccen bayanin fita na biyan kuɗi mai kariya ta sirri.
- Wallets suna zaɓar ɗaya daga cikin manufofi uku: **Sender** (dawo da bayanai yadda aka saba da UFVK na asusun), **Custom** (dawo da bayanai da maɓallin da ku kuka bayar), ko **Discard** (ba wanda zai iya dawo da rubutaccen bayanin fita daga chain).
- Ko da an yi amfani da Discard ko OVK na musamman, mai riƙe da UFVK har yanzu yana ganin waɗanne Kimar kudi ta sirri aka kashe kuma yana iya ƙididdige jimillar kuɗin da suka fita daga asusun.
- Hanya guda ɗaya tabbatacciya ta ɓoye ƙima daga wani UFVK ita ce tabbatar da cewa Kimar kudi ta sirri ba ta taɓa kasancewa mallakin wannan asusun ba (wani asusu dabam ko wallet dabam).
- Manufofin ukun sun riga sun wanzu a cikin `zcash_client_backend`; kusan dukkan wallets a yau suna amfani da tsohuwar manufar Sender kawai.

---

## Manufofin ukun

Wallets da aka gina bisa `zcash_client_backend` suna zaɓar `OvkPolicy` lokacin da suke gina mu'amalar kudi:

| Manufa | Bayanan ɓoyayyen fita | Wanda zai iya dawo da rubutaccen bayanin fita daga baya |
|--------|----------------------|----------------------------------------------|
| **Sender** (tsoho) | An ɓoye su da OVK na asusun na yau da kullum | Unified Full Viewing Key na asusun da ya aika |
| **Custom** | An ɓoye su da maɓalli ko maɓallan da ku kuka bayar | Duk mai riƙe da maɓallin ko maɓallan da aka bayar |
| **Discard** | Ba a yi amfani da OVK ba (`ovk = ⊥`) | Babu kowa (har da wanda ya aika) |

Wata hanyar gina manufa mai sauƙi tana ƙirƙirar manufar `Custom` daga ƙima guda mai tsawon bytes 32, domin OVK na waje da na ciki su zama maɓalli ɗaya.

![Outgoing Viewing Key policy comparison](/content-images/ovk-policies.webp)

Duba takardun [OvkPolicy](https://zcash.github.io/librustzcash/rustdoc/latest/zcash_client_backend/wallet/enum.OvkPolicy.html) da [ZIP 310](https://zips.z.cash/zip-0310).

## Amfanin kowace manufa

**Sender** ita ce halayyar wallet ta yau da kullum. Bayan an haƙo tubalin bayanai mai ɗauke da mu'amalar kudi, duk mai riƙe da UFVK na asusun zai iya warware ɓoyayyen bayanan fita ya dawo da adireshoshin karbar kudi, ƙimomi, da sakonnin sirri.

**Custom** tana ba ku damar ba wani ɓangare na uku (mai binciken kuɗi, mai sarrafa biyan kuɗi, tsarin rasit, ko wata na'ura dabam) damar warware takamaiman biyan kuɗin fita ba tare da ba shi cikakken viewing key ba. Haka kuma kuna iya amfani da maɓalli na ɗan lokaci wanda za ku zubar bayan mu'amalar kudi, ko amfani da maɓallai dabam ga ɓangarorin da kuke mu'amala da su, domin babu maɓalli guda da zai ga dukkan biyan kuɗin fita.

**Discard** yana nufin wallet ɗin mai aikawa ba zai iya dawo da rubutaccen bayanin fita daga chain ba. Wannan yana da amfani idan kuna son rage bayanan da za a iya dawo da su idan aka samu damar amfani da UFVK ba tare da izini ba daga baya, ko kuma idan da gangan ba ku son samun rikodin a kan blockchain da OVK na asusun zai iya buɗewa.

## Abin da mai riƙe da UFVK har yanzu yake gani

Ko da an yi amfani da Discard ko OVK na musamman, mai riƙe da UFVK na asusun har yanzu yana iya:

- Gano waɗanne Kimar kudi ta sirri na asusun aka kashe (ta amfani da alamun hana sake kudi).
- Sanin ƙimar waɗannan Kimar kudi ta sirri na shigar kuɗi.
- Dawo da duk wani Kimar kudi ta sirri na canji (ana ɓoye su da incoming viewing key na ciki, ba da OVK ba).
- Saboda haka, ƙididdige jimillar kuɗin da suka fita daga asusun.

Abin da ba a iya gani shi ne adireshoshin karɓa na kowane mutum, yadda aka raba jimillar kuɗin, da sakonnin sirri. Takardun `WalletWrite` sun yi gargaɗin cewa ba za a iya dawo da bayanan mu'amalolin kudi da aka ƙirƙira ƙarƙashin Discard (ko OVK na musamman da aka zaɓa ba bisa ƙa'ida ba) daga bayanan chain ba idan aka rasa rikodin na cikin gida.

## Hana wani UFVK ganin ƙimomi

`OvkPolicy` yana sarrafa dawo da rubutaccen bayanin fita kawai. Ba ya ɓoye kashe kuɗi ko jimillar kuɗin da suka fita daga UFVK na asusun kansa.

Hanya guda ɗaya tabbatacciya ta hana wani UFVK ganin ƙima ita ce tabbatar da cewa Kimar kudi ta sirri da suka ɗauki wannan ƙimar ba ta taɓa kasancewa mallakin asusun da wannan UFVK ke sarrafawa ba:

1. **Asusu daban na ZIP-32** (iri ɗaya) — Ƙirƙiri sabon lambar asusu, matsar da kuɗi zuwa gare shi, kuma kada ku taɓa fitar da UFVK na wannan asusun. UFVK na asusun na asali zai ga canja kuɗin zuwa sabon asusun kawai.
2. **Wallet dabam gaba ɗaya** (iri dabam) — Sanya kuɗi a sabon wallet, kashe su daga wurin, sannan ku zubar da iri ko UFVK ɗin. Wallet na asali zai yi rikodin canja kuɗin zuwa sabon wallet kawai.
3. **Wallets na lokaci ɗaya** — Kamar yadda yake a sama, amma ku ɗauki wallet ɗin kashe kuɗi a matsayin wanda za a zubar.

UFVK na kowane asusu ne. Kimar kudi ta sirri da ba ta taɓa kasancewa a cikin wannan asusun ba ba za ta taɓa bayyana a ma'auninsa ko jimillar kuɗin da suka fita ba.

## Yadda wallets ke amfani da manufofin a yau

Kusan dukkan wallets da ake amfani da su suna amfani da manufar **Sender** ta tsoho kawai, don haka ana iya dawo da cikakken tarihin fita daga UFVK. Sauran manufofin biyu suna cikin ɗakin karatu amma ba kasafai ake gabatar da su a mu'amalar mai amfani ba.

Zaɓuɓɓukan da za su iya samuwa nan gaba sun haɗa da:

- Alamar zaɓi ga kowace mu'amalar kudi da za ta ba mai amfani damar zaɓar Custom ko Discard don biyan kuɗi guda.
- Yanayin Discard na dindindin (maido da seed zai nuna jimillar kuɗin da suka fita kawai).
- OVKs na musamman don bayyana zababbun bayanai game da biyan kuɗi guda-guda (mafi sauƙi fiye da cikakken bayanin biyan kuɗi na [ZIP 311](https://zips.z.cash/zip-0311)).
- Ci gaba da amfani da raba asusu ko wallet don samun ƙarin keɓewa.

## Albarkatu

- [ZIP 310: Abubuwan Tsaro na Maɓallan Viewing Keys na Sapling](https://zips.z.cash/zip-0310)
- [ZIP 316: Unified Addresses da Unified Viewing Keys](https://zips.z.cash/zip-0316)
- [ZIP 315: Kyawawan Ayyuka don Aiwatar da Wallets](https://zips.z.cash/zip-0315)
- [OvkPolicy a cikin zcash_client_backend](https://zcash.github.io/librustzcash/rustdoc/latest/zcash_client_backend/wallet/enum.OvkPolicy.html)
- [librustzcash](https://github.com/zcash/librustzcash)
- [zingolib](https://github.com/zingolabs/zingolib)

## Shafuka masu alaƙa

- [Maɓallan Viewing Keys](/zcash-tech/viewing-keys)
- [Bayyanannun Biyan Kuɗi](/zcash-tech/payment-disclosures)
- [Unified Addresses](/zcash-tech/unified-addresses)
- [Abin da Mai Binciken Block Zai Iya Gani](/zcash-tech/what-a-block-explorer-can-see)
