<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Bonsai, A Sauƙaƙe

## A Taƙaice

- **Bonsai** wani sabon tsari ne na sa hannu na dijital da aka gabatar don adireshoshin Zcash **bayyane ga jama'a** na Zcash, waɗanda suke aiki kamar na Bitcoin.
- An gina shi da ayyukan hash na SHA-2 kaɗai. Masu bincike ba su san wata hanyar lissafin jimla da za ta iya karya ingantaccen hash cikin sauri ba.
- A kan Ledger Nano S Plus, yana sa hannu cikin kusan daƙiƙa 24, kuma kowane sa hannu yana ɗaukar baiti 7,812.
- Ƙungiyar Zakura ta wallafa shi a ranar 3 ga Disamba, 2026, da nufin fitar da shi cikin makonni. Ba a sanya ranar kunna shi ba tukuna.
- ZEC Mai kariya ta sirri yana da nasa shirin: pool na Ironwood yana ƙirƙirar Kimar kudi ta sirri da za a iya matsarwa zuwa wata yarjejeniya ta gaba mai jure lissafin jimla.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Ga wa aka yi wannan bayani

- Sabbin masu sha'awa da suka ga …Zcash mai jure lissafin jimla… a labarai kuma suke son taƙaitaccen bayani
- Duk wanda ke ajiye ZEC a adireshoshin bayyane ga jama'a ko a wallet na na'urar ajiya
- Marubuta da masu gudanar da al'umma da ke buƙatar shafin da za su iya turawa mutane

<br/>

## Makulli mai ramin da ake iya gani

Kowane biyan kuɗin crypto yana ɗauke da tabbacin dijital. Yana tabbatar da cewa mai kuɗin ya amince da biyan kuɗin.

Adireshin Zcash bayyane ga jama'a yana adana hash na maɓallin jama'arka. Maɓallin jama'ar kanta tana ɓoye har sai ka kashe kuɗi daga adireshin. A lokacin ne ake saka ta a sarkar tubalan domin kowa ya gani.

Sa hannun bayyane ga jama'a a yau yana amfani da lissafin lanƙwasasshen zagaye. Kwamfuta ta yau da kullum za ta buƙaci lokaci mai matuƙar tsawo da ba zai yiwu ba don yin aiki daga maɓallin jama'a zuwa maɓallin sirri. Babbar kwamfuta ta lissafin jimla za ta iya yin hakan da sauri ta amfani da wata hanya mai suna Shor's algorithm. Babu irin wannan na'ura a yau. Idan wata ta bayyana, adireshoshin da suka riga suka bayyana maɓallin jama'arsu ne za su fara fuskantar hari.

<br/>

## Na'urar niƙa hanya ɗaya

Bonsai yana amfani da aikin hash a matsayin tubalin gininsa shi kaɗai. Hash yana aiki kamar na'urar niƙa. Ana saka 'ya'yan itace a ciki, sai a samu ruwan 'ya'yan itace cikin daƙiƙa. Babu wanda zai iya mayar da ruwan ya zama 'ya'yan itacen da aka saka tun farko.

Sa hannun da aka gina bisa hash ra'ayi ne da aka yi nazari a kansa sosai. A watan Agusta 2024, NIST, hukumar ƙa'idoji ta Amurka, ta amince da wani mai suna SLH-DSA (FIPS 205). Yana cikin dangin ƙira mai suna SPHINCS, kuma Bonsai ma yana cikin wannan dangin. A cikinsa, sa hannun Bonsai tarin ƙananan bishiyoyi ne da aka gina da hash, wanda ya dace da sunan.

<br/>

## Ƙaramar bishiya, tushe mai ƙarfi

A kan wallet na na'urar ajiya, saitunan SLH-DSA na yau da kullum ko dai suna da jinkiri ko suna da nauyi. Zakura ya daidaita sigogin don amfani da sarkar tubalan: matakin tsaro mai 160-bit da zai ci gaba da kasancewa mai aminci na shekaru masu yawa, ƙananan sa hannu, sa hannu da wallet na na'urar ajiya zai iya sarrafawa, da kuma bincike mai arha ga kowane node.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Girman sa hannu | baiti 7,812 | baiti 16,224 |
| Sa hannu a kan Ledger Nano S Plus (gwaji 9 cikin 10) | kusan daƙiƙa 24 | kusan minti 11 |
| Aikin da nodes ke yi don tantancewa | sau 4 ƙasa | ma'aunin asali |

### Saituna biyu, tsari ɗaya

- Na yau da kullum na wayoyi da wallet na na'urar ajiya ne. Maɓalli ɗaya na iya sarrafa sa hannu kusan miliyan 2.9.
- Na yawan amfani na dandalan cinikin kudaden dijital, rukunin hakar kudaden dijital da sauran sabarori masu yawan aiki ne. Maɓalli ɗaya na iya sarrafa sa hannu kusan miliyan 462, kuma sabar tana sa hannu cikin kusan daƙiƙa 0.14.

Duk saitunan biyu suna samar da sa hannu mai girman baiti 7,812 iri ɗaya. Kowane maɓalli yana da adadin sa hannu da aka ƙayyade, kuma kowane sa hannu da aka yi cikin wannan adadin yana kiyaye cikakken matakin tsaro na 160-bit. Ga mutum ɗaya, sa hannu miliyan 2.9 ya fi biyan kuɗin rayuwa gaba ɗaya.

<br/>

## Me game da ZEC Mai kariya ta sirri?

Bonsai ya shafi adireshoshin bayyane ga jama'a kaɗai. ZEC Mai kariya ta sirri na bin wata hanya dabam.

An kunna haɓaka [Ironwood](/zcash-tech/ironwood) a ranar 28 ga Yuli, 2026. Ana ƙirƙirar sabbin kuɗaɗe a cikin pool na Ironwood a matsayin Kimar kudi ta sirri da za a iya dawo da ita ta hanyar lissafin jimla. Idan aka taɓa kashe yarjejeniyar lanƙwasasshen zagaye ta yanzu, za a iya matsar da waɗannan Kimar kudi ta sirri zuwa wata yarjejeniya ta gaba mai jure lissafin jimla.

<br/>

## Me ya sa yanzu

An wallafa Bonsai kwana ɗaya bayan Hukumar Tsaron Ƙasa ta Amurka ta yi kira da a hanzarta sauya sheƙa zuwa tsarin ɓoye bayanai mai jure lissafin jimla. Zakura na shirin fitar da shi cikin makonni, don haka masu amfani da adireshoshin bayyane ga jama'a za su samu zaɓi mai jure lissafin jimla tun da wuri, shekaru kafin wata babbar kwamfuta ta lissafin jimla ta wanzu.

<br/>

## Kurakurai da aka saba yi

- **…Bonsai yana sa dukkan Zcash su jure lissafin jimla….** Ya shafi adireshoshin bayyane ga jama'a. ZEC Mai kariya ta sirri yana da nasa shiri ta hanyar Ironwood.
- **…Kwamfutocin lissafin jimla za su iya satar ZEC a yau….** Babu wata na'ura da za ta iya yin hakan a halin yanzu. Bonsai shiri ne na yin tanadi.
- **…An riga an fara amfani da Bonsai….** An gabatar da shi a ranar 3 ga Disamba, 2026. Ku sa ido kan sanarwar ranar kunna shi da kuma tallafin wallet.
- **…Wannan ita ce takardar bincike ta Bonsai daga Commonware….** Wata takardar bincike ta 2026 mai suna …Bonsai: Scalable Private Payments… tana da suna iri ɗaya, amma tana bayanin wani tsari dabam.
- **…Adadin sa hannu da aka ƙayyade yana nufin maɓallai marasa ƙarfi….** Adadin wani ɓangare ne na ƙirar tsarin. Kowane sa hannu a cikin adadin yana kiyaye tsaron 160-bit.

<br/>

## Yadda za ku yi amfani da shi

1. Ku ajiye tanadin kuɗi na dogon lokaci a matsayin [Mai kariya ta sirri](/using-zcash/shielded-pools). Sabbin kuɗaɗe a cikin pool na Ironwood sun riga sun yi amfani da tsarin da za a iya dawo da shi ta hanyar lissafin jimla.
2. Idan kuna amfani da adireshoshin bayyane ga jama'a, ku zaɓi wallet da ke aika kuɗin canjinku zuwa sabon adireshin bayan kowane kashewa. Adireshin da bai taɓa kashe kuɗi ba yana ɓoye maɓallin jama'arsa.
3. Idan aka kunna Bonsai, ku sabunta wallet ɗinku da manhajar cikin wallet na na'urar ajiyarku, sannan ku bi matakan haɓakawa na wallet.

<br/>

## Manazarta

- [Zakura: Bonsai, sa hannun da ke jure lissafin jimla na Zcash bayyane ga jama'a](https://bonsai.zakura.com/)
- [CoinDesk: Masu habbaka manhajar Zcash sun haɗa kai kan haɓaka Bonsai mai jure lissafin jimla (Disamba 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Masu habbaka manhajar Zcash sun sanar da Bonsai (Disamba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- Littafin [Ironwood: Yiwuwar Dawo da Kuɗi Ta Hanyar Lissafin Jimla](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [Matsayin NIST FIPS 205: Ƙa'idar Sa Hannun Dijital Marar Jiha Mai Amfani da Hash (Agusta 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Shafuka masu alaƙa

- [Tsaron Bayan Zaman Lissafin Jimla a Zcash](/zcash-tech/post-quantum-security)
- [Shin Zcash yana Jure Lissafin Jimla?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura Node](/zcash-tech/zakura-node)
- [Aikin Tachyon](/zcash-tech/project-tachyon)
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools)
