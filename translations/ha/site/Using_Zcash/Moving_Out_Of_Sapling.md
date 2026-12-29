<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Matsar da ZEC daga Sapling

> Wata shawara za ta dakatar da duk kashewar Sapling daga 12 ga Janairu, 2027. Ba a yanke shawara ba tukuna. Idan kuna riƙe da Sapling ZEC, ku matsar da shi zuwa Ironwood kafin lokacin.

## A taƙaice

- **Abin da aka gabatar:** dakatarwa ta ɗan lokaci kan kowace mu'amalar kudi ta Sapling daga 12 ga Janairu, 2027, har sai an fara amfani da hanyar dawo da kuɗi mai jure wa hare-haren quantum.
- **An yanke shawara?** A'a. Za a rufe ƙuri'un shawarwari guda biyu a 5 ga Janairu, 2027, kuma masu haƙar ma'adinai su amince da canjin.
- **Abin da za ku yi:** ku sabunta wallet ɗinku, sannan ku matsar da Sapling ZEC zuwa Ironwood. ZODL, Zkool, Cake Wallet, Vizor da Nozy za su iya yin hakan.
- **Waɗanda bai kamata su jira ba:** duk mai makullai da aka fitar daga zcashd, ko makullai da ba su samo asali daga jumlolin dawowa da wallet da suke da su ba.
- **Abin da zai bayyana:** adadin da ya fita daga Sapling zai zama na jama'a. Ba za a ga inda ya sauka a cikin Ironwood ba.

_An duba na ƙarshe: 28 ga Disamba, 2026._

## Kuna riƙe da Sapling ZEC?

Sapling tsohon pool ne mai kariya ta sirri. Tun bayan kunna [NU8](/zcash-tech/nu8) a 17 ga Disamba, 2026, babu sabuwar ZEC da za ta iya shiga cikinsa, amma har yanzu ana iya kashe ZEC da ke cikinsa.

Ku bincika ko ɗaya daga cikin waɗannan ya shafe ku:

- Kun karɓi ZEC a adireshin karbar kudi da ke farawa da `zs`
- Wallet ɗinku yana nuna ma'aunin Sapling, ko saƙon da ke neman ku matsar da kuɗin Sapling
- Kuna da tsohon wallet, fayil ɗin `wallet.dat` ko jumlolin dawowa da wallet da ba ku buɗe ba tsawon shekaru

Adireshi Haɗe-haɗe (`u1...`) na iya ƙunsar mai karɓar Sapling ma, don haka amfani da shi ba ya tabbatar da cewa ba ku da wannan kuɗin. Hanya mafi tabbas ita ce ku buɗe wallet ɗin a manhajar da aka sabunta, ku bar ta ta daidaita.

ZEC a cikin Ironwood, Orchard ko adireshin bayyane ga jama'a ba ya cikin wannan shawara.

## Abin da aka gabatar

A ranar 22 ga Disamba, 2026, ƙungiyoyi goma na Zcash [sun gabatar da shawarar](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) dakatar da fitar da kuɗin Sapling daga 12 ga Janairu, 2027. Sapling na amfani da wani nau'in lanƙwasasshen zagaye dabam da na Orchard da Ironwood, kuma sanannun hare-hare mafi inganci kan irin wannan zagaye sun inganta cikin sauri tun Nuwamba. Zcash Foundation ta ce ba ta san da wani hari da ke gudana ba, kuma hare-haren da aka sani ba su da amfani a yau, saboda haka dakatarwar matakin kariya ce. Za a sake buɗe Sapling da zarar an fara amfani da hanyar dawo da kuɗi mai jure wa hare-haren quantum.

| Tambaya | Amsa |
| --- | --- |
| An kammala shawarar? | A'a. Ƙuri'un Kwamitin Ba da Shawara na Al'ummar Zcash da masu riƙe da kuɗin suna [na ba da shawara ne kawai](https://zfnd.org/the-sapling-pause-poll), kuma za a rufe su a 5 ga Janairu, 2027. Masu haƙar ma'adinai su amince da canjin ma. |
| Me zai faru idan na rasa wa'adin? | Idan aka aiwatar da dakatarwar, ba za ku iya kashe Sapling ZEC ba har sai an sake buɗe pool ɗin. Ba a sanya ranar sake buɗewa ba. |
| Zan iya samun kuɗina ta hanyar dawo da su? | Ana sa ran za a iya dawo da kuɗin da ke cikin wallet ɗin manhaja na yau da kullum waɗanda ke da jumlolin dawowa da wallet. Wasu makullai da aka fitar daga zcashd, misali ta amfani da `z_exportkey`, mai yiwuwa ba za a iya dawo da su ba. |

## Wallet ɗin da za su iya yin hakan a yau

| Wallet | Sapling zuwa Ironwood | Yadda ake yi |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 ko sabo (iPhone da Android) | E, a turawa ɗaya | Ku bar ta ta daidaita, sannan ku bi tayin da ke allon Gida. Wallet ɗin manhaja kaɗai. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 ko sabo | E, cikin ƙananan adadi | Ku buɗe Note Migration. Ku zaɓi Sapling a matsayin tushen kuɗi da Ironwood a matsayin wurin aikawa. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 ko sabo | Kai tsaye | Ku ci gaba da sabunta manhajar kuma ku bar ta ta daidaita. Babu maɓallin da za a danna. |
| [Vizor](https://vizor.cash/) 0.0.73 ko sabo | E, a mataki ɗaya | Ku bi saƙon da ke allon Gida. Ba don asusun Keystone ko Ledger ba. |
| [Nozy](https://www.nozywallet.com/) desktop beta.13 | E, Kimar kudi ta sirri ɗaya bayan ɗaya | Ku buɗe shafin Sapling, ku danna Shield Sapling, sannan ku maimaita har sai babu komai. Yana buƙatar node na Zebra, saboda haka ya dace da ƙwararrun masu amfani. |
| Zingo | Ba tukuna ba | Zingo PC 3.1.2 da Zingo mobile 3.1.1 suna matsar da kuɗin Orchard kawai. |
| YWallet | A'a | Ba ya goyon bayan Zcash kuma. Ku maido da jumlolin dawowa da wallet ɗinku a Zkool. |

Ba a tabbatar da goyon bayan Sapling ga Edge, Unstoppable da Noir ba. Ku tambayi ƙungiyar wallet ɗin kafin ku dogara da su.

## Yadda za ku matsar da shi mataki-mataki

1. **Ku fara da yin ajiyar baya.** Ku tabbatar kun rubuta jumlolin dawowa da wallet ɗinku.
2. **Ku sabunta wallet ɗinku** daga shafin yanar gizonsa ko shagon manhajoji na hukuma. Sigogin da suka gabaci NU8 ba za su iya aikawa ba.
3. **Ku bar ta ta daidaita gaba ɗaya.** Tsohon wallet na iya ɗaukar ɗan lokaci. Idan ma'aunin ya yi ƙasa fiye da yadda ya kamata, ku duba [tsayin toshewar ranar fara wallet](/using-zcash/wallet-birthday-height).
4. **Ku fara matsar da kuɗin** ta amfani da teburin da ke sama. Ku karanta adadin da kudin sarrafa mu'amalar kafin ku tabbatar.
5. **Ku jira a tabbatar da mu'amalar.** Sannan ku duba cewa ma'aunin Sapling ɗinku ya kai sifili ko ya kusanci hakan. Ƙananan adadi sosai na iya ragewa idan darajarsu ta yi ƙasa da kudin sarrafa mu'amalar.
6. **Ku raba sabon adireshi.** Ku daina bayar da adireshin `zs` ɗinku: ZEC da ke cikin Sapling kaɗai ne zai iya tura kuɗi zuwa gare shi har yanzu.

Kada ku jira sai 11 ga Janairu. Tsohon wallet ko wanda ke da kuɗi da yawa na iya buƙatar mu'amalar kudi fiye da ɗaya.

## Ku kiyaye sirrinku

Duk matsar da kuɗi daga Sapling yana nuna adadin a kan chain na jama'a. Ba ya nuna adireshin karɓar kuɗi ko inda ZEC zai je a cikin Ironwood.

- **Turawa ɗaya** ita ce hanya mafi sauri, amma tana nuna cikakken adadin lokaci guda
- **Ƙananan adadi a cikin kwanaki da dama** suna bayyana bayanai kaɗan. Zkool na iya raba matsar da kuɗin gida-gida
- **Ku guji aikawa zuwa adireshin bayyane ga jama'a.** Adadin da sabon ma'auninku duk za su zama na jama'a

Idan wa'adin ya kusa, matsar da kuɗin cikin lokaci ya fi muhimmanci fiye da rarraba shi daidai.

## Tsoffin fayilolin wallet da makullai da aka fitar

Ku fara da wannan idan lamarin ya shafe ku, domin mai yiwuwa ba za a iya dawo da kuɗin waɗannan makullai ba.

- **zcashd `wallet.dat`, Zecwallet Lite, ko makullin Sapling guda ɗaya:** ku yi amfani da [Argos](https://argos.sovright.com/) 2.1.0 ko sabo. Yana bincika fayil ko makulli, sannan ya aika abin da ya samu zuwa adireshin da kuka zaɓa. Ku yi amfani da sabon Adireshi Haɗe-haɗe daga wallet da aka sabunta
- **Jumlolin dawowa da wallet daga tsohon wallet:** ku maido da su a Zkool, sannan ku yi amfani da Note Migration

Ku bi cikakkun matakan da ke [Maido da Kuɗi](/using-zcash/recovering-funds).

## Ku zauna lafiya

Masu damfara kan yi amfani da wa'adin ƙarshe.

- Matsar da kuɗin yana faruwa ne a cikin wallet ɗinku. Babu wanda ke buƙatar jumlolin dawowa da wallet ɗinku don ya taimaka muku
- Kada ku taɓa shigar da jumlolin dawowa da wallet ko makulli a shafin yanar gizo, kuma kada ku aika ZEC ga wanda ya yi tayin matsar muku da shi
- Ku sauke wallet daga shafukansa na hukuma kawai

## Majiyoyi

- [Shawarar dakatar da Sapling cire kuɗi a ranar 12 ga Janairu (Zcash Dandalin Al'umma)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Kuri'ar dakatarwar Sapling (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Dakatar da ƙara sabon ƙima cikin Rukunin Ƙimar Chain na Sapling](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 na Android: tarihin canje-canje](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL na iPhone: tarihin sigogin App Store](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool tarihin canje-canje](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: ƙaura ta Ironwood](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: ƙaura ta Sapling](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: lambar tushe daga Sapling zuwa Ironwood](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC bayanan sakin sigar 3.1.1](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Zan Iya Kariyar Sirri: bayanan kowane wallet tare da tushen bayani](https://canishield.app/sapling), waɗanda marubucin wannan shafi ya adana

## Shafuka masu alaƙa

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools)
- [Maido da Kuɗi](/using-zcash/recovering-funds)
- [Wallet](/using-zcash/wallets)
