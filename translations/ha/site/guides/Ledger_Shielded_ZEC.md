<a href="https://github.com/zechub/zechub/edit/main/site/guides/Ledger_Shielded_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Jagorar Mai Amfani da Ledger Mai kariya ta sirri [Shielded] ZEC

> Riƙe, karɓa da aika kuɗi masu zaman kansu (Mai kariya ta sirri) ZEC tare da wallet na na'urar ajiyar Ledger a cikin Ledger Wallet Desktop.

## A Taƙaice

* Tun daga 23 Satumba 2026, Ledger Wallet Desktop yana tallafa wa ZEC masu kariya ta sirri. Asusun Zcash guda yana da ma'auni bayyane ga jama'a da ma'auni mai zaman kansa a cikin pool na Ironwood.
* A halin yanzu na kwamfuta kawai. An sanar cewa tallafin wayar hannu …yana zuwa nan ba da jimawa ba….
* Kuna buƙatar na'urar Nano S Plus, Nano X, Stax ko Flex (ba asalin Nano S ba), sabon sigar Ledger Wallet Desktop (aƙalla 4.25.0) da manhajar Zcash mai sigar 3.12.0 ko sama da haka. Tsofaffin sigogi ba sa iya sanya wa hannu kan mu'amalolin kudi na Zcash tun daga NU7 (6 Nuwamba 2026), kuma sigogin manhaja da suka girmi 3.12.0 ba sa karɓar ID reshen NU8 (NU8 zai fara aiki a tubalin bayanai na 3,685,000, 17 Disamba 2026).
* Danna **Kunna kariya ta sirri** sau ɗaya: Ledger ɗinku yana fitar da viewing key domin manhajar kwamfuta ta iya gano kuɗaɗenku masu zaman kansu. Maballan kashe kudi ba sa barin na'urar.
* Ku karɓi kuɗi zuwa adireshin mai zaman kansa (u1...) idan za ku iya. Matsar da ZEC daga ma'aunin bayyane ga jama'a zuwa na mai zaman kansa yana yiwuwa, amma hakan yana danganta su.
* Ana duba kowane aika kuɗi kuma a sanya wa hannu a allon Ledger. Ku duba adireshoshi a wurin, harafi bayan harafi.

## Bayani na Asali

Zcash yana da nau'ikan ma'auni guda biyu. ZEC na bayyane ga jama'a (adireshoshin t1) yana aiki kamar na Bitcoin: adadi da adireshoshi a bayyane suke ga jama'a. ZEC na kariya ta sirri yana cikin pool mai kariya ta sirri, inda ake ɓoye mai aikawa, mai karɓa da adadin a kan blockchain.

Ledger yana ajiye maballan kashe kuɗinku a kan na'urar hardware. Domin nuna ma'auni mai zaman kansa, Ledger Wallet Desktop yana buƙatar Unified Full Viewing Key (UFVK). Na'urar tana fitar da shi sau ɗaya, sannan manhajar kwamfuta ta yi amfani da shi wajen bincika blockchain don gano Kimar kuɗi ta sirri [notes] ɗinku masu kariya ta sirri. Viewing key na iya ganin tarihin kuɗaɗenku masu kariya ta sirri, amma ba zai iya kashe su ba, don haka ku ɗauke shi a matsayin bayanin sirri.

Matakan da ke ƙasa sun ƙunshi girka manhajar Zcash, ƙara asusu, kunna ma'auni mai zaman kansa, karɓar kuɗi, sanya ZEC na bayyane ga jama'a kariya ta sirri, da aikawa daga ma'auni mai zaman kansa.

## Taƙaitaccen Bayani

A ranar 23 Satumba 2026, Ledger ya ƙara tallafin asali na ZEC masu kariya ta sirri a cikin Ledger Wallet Desktop. Yanzu asusun Zcash guda yana riƙe da ma'auni bayyane ga jama'a da ma'auni mai zaman kansa a cikin pool na Ironwood na Zcash. Maballan sirrinku suna nan a kan Ledger ɗinku, kuma ana duba kowace mu'amalar kudi sannan a sanya mata hannu a na'urar.

**Na kwamfuta kawai.** Sanarwar Ledger ta ce kariya ta sirri ga ZEC …tana samuwa ne kawai a Ledger Wallet Desktop. A halin yanzu babu tallafin wayar hannu, amma yana zuwa nan ba da jimawa ba…. Manhajar kwamfuta tana nuna wannan sanarwa. An duba a ranar 15 Oktoba 2026.

## Shiri

- Na'urar Ledger da ke gudanar da manhajar Zcash: Nano S Plus, Nano X, Stax ko Flex. Ba a gina manhajar Zcash ta yanzu domin asalin Nano S ba.
- Sabuwar Ledger Wallet Desktop, sigar 4.25.0 ko sama da haka, wadda aka sauke daga [ledger.com](https://www.ledger.com) kawai. An ƙara ZEC mai kariya ta sirri a sigar 4.21, amma sigar 4.25.0 ce ta farko da ke sa hannu bisa ID na reshen yarjejeniyar NU7 ([ledger-live#23671](https://github.com/LedgerHQ/ledger-live/pull/23671)). An kunna NU7 a tubalin bayanai na 3,543,405 a ranar 6 ga Nuwamba 2026. Sigar 4.33.0 ce ta farko da mai sa hannun Zcash ([device-signer-kit-zcash 0.12.0](https://github.com/LedgerHQ/device-sdk-ts/blob/main/packages/signer/signer-zcash/CHANGELOG.md)) ke tallafa wa ID na reshen NU8. Ledger bai wallafa mafi ƙarancin sigar Desktop da ake buƙata don NU8 ba, saboda haka ku sabunta zuwa sabuwar siga. An ɗauki hotunan allo na wannan jagora da sigar 4.24.0.
- Manhajar Zcash sigar 3.12.0 ko sama da haka a kan Ledger ɗinku. Sigar 3.10.0 ce ta farko da ta karɓi ID na reshen yarjejeniyar NU7, kuma sigar 3.12.0 ce ta farko da ta karɓi na NU8 ([app changelog](https://github.com/LedgerHQ/app-zcash/blob/main/CHANGELOG.md)). An rubuta wannan jagora da sigar 3.9.4.
- Ƙaramin adadin ZEC don gwaji. An yi duk matakan da ke ƙasa a mainnet da 0.001 ZEC. Kowace mu'amalar kudi tana cin ɗan kudin sarrafa mu'amalar cibiyar sadarwa (0.00015 ZEC a gwajinmu).
- Jimlar kalmomin dawo da asusunku 24 tana nan a takarda. Kada ku taɓa rubuta ta a kwamfuta ko raba ta.

## Jagora Mataki-mataki (Ledger Wallet Desktop)

**1. Girka ko sabunta manhajar Zcash**
- Buɗe Ledger Wallet, haɗa kuma buɗe Ledger ɗinku, sannan ku buɗe **My Ledger**. Ku amince da haɗin a na'urar.
- Bincika **Zcash** a kundin manhajoji, sannan ku danna **Girka**, ko **Sabunta** idan an riga an girka ta.
- Buɗe manhajar Zcash a kan Ledger ɗinku. Allon yana cewa …Manhajar Zcash a shirye take…. Gungura dama zuwa **Bayanin manhaja** don duba sigar.

**2. Ƙara asusun Zcash**
- A cikin Ledger Wallet, zaɓi **Ƙara asusu**. A cikin **Zaɓi kadara**, bincika Zcash sannan ku zaɓi **Zcash (ZEC)**, ba wani kaddarar dijital da aka naɗe kamar Binance-Peg Zcash Token ba.
- Yayin da manhajar Zcash take buɗe a kan Ledger ɗinku, Ledger Wallet zai nemo asusunku. Yi alama a kansa ƙarƙashin **Zaɓi asusun da kuke son ƙarawa** sannan ku danna **Tabbatar**.
- Shafin asusun yana nuna **Ma'auni da ake da shi**, **Ma'auni bayyane ga jama'a** da **Ma'auni mai zaman kansa**, tare da maɓallin **Kunna kariya ta sirri**.

![Zcash account in Ledger Wallet Desktop showing the desktop-only notice, transparent and private balances, and the Enable shielded button](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-01-account-desktop-only.png)

**3. Kunna ma'auni mai zaman kansa**
- Danna **Kunna kariya ta sirri**. Tagar **Kunna ma'auni mai zaman kansa na Zcash** tana da matakai huɗu: Ranar ƙirƙira, UFVK, Na'ura da Tabbatarwa.
- **Ranar ƙirƙira:** ga sabon asusu, ku bar tsayin tubalin bayanai na ranar ƙirƙira ya kasance a ranar yau. Ku yi alama a kan …Wannan asusun ya taɓa karɓar ZEC masu kariya ta sirri a baya… kawai idan kun san hakan ya faru, domin bincike daga tubalin bayanai na 0 na iya ɗaukar lokaci mai tsawo.
- **UFVK da Na'ura:** Ledger Wallet zai nemi Ledger ɗinku ya fitar da Unified Full Viewing Key (UFVK). Ku karanta saƙonnin allon na'urar sannan ku amince. Idan kuka ga …Haɗin na'ura ya ɓace…, ku tabbatar manhajar Zcash a buɗe take, ku amince da sauri, sannan ku danna **Sake gwadawa**.
- Idan kuka ga **An shigo da UFVK cikin nasara**, danna **Fara daidaitawa**. Da zarar daidaitawa ta ƙare, maɓallin zai koma **Sabunta ma'auni** tare da lokacin …Daidaitawa ta ƙarshe….
- Viewing key yana nan a kwamfutarku. Zai iya gano kuɗaɗenku masu kariya ta sirri amma ba zai iya kashe su ba.

![Enable Zcash private balance window showing UFVK successfully imported and the Start sync button](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-02-ufvk-imported.png)

**4. Karɓi ZEC kuma tabbatar da adireshoshin biyu a kan Ledger ɗinku**
- Danna **Karɓa** sannan ku zaɓi asusun Zcash ɗinku. Ledger Wallet yana nuna **Adireshin karɓar kudi na Zcash na 1** (mai bayyane ga jama'a, yana farawa da t1) da **Adireshin karɓar kudi mai zaman kansa na Zcash na 1** (yana farawa da u1). Tsofaffin adireshoshi suna nan suna aiki.
- Ledger ɗinku yana nuna …Tabbatar da adireshoshin Zcash…, **Adireshin mai zaman kansa** a shafuka biyu, sannan **Adireshin jama'a**. Kwatanta kowane harafi da abin da ke allon kafin ku raba kowane adireshi, sannan ku tabbatar a na'urar.
- Ku fi son adireshin mai zaman kansa; ku yi amfani da na bayyane ga jama'a kawai idan mai aikawa bai goyi bayan wani zaɓi ba.

![Ledger Wallet Receive window showing the transparent address and the private address for Zcash 1](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-03-receive-addresses.png)

![Ledger device screens: Verify Zcash addresses, Private address in two pages, then Public Address](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-04-device-verify-addresses.png)

**5. Matsar da ZEC na bayyane ga jama'a zuwa ma'auni mai zaman kansa**
- Danna **Aika**. Ƙarƙashin **Canja wuri zuwa kanku**, zaɓi **Aika zuwa ma'auni mai zaman kansa**.
- Shigar da adadi ko amfani da 25%, 50%, 75% ko **Mafi yawa**. Duba kuɗin sarrafa mu'amalar cibiyar sadarwa, sannan danna **Dubawa**.
- A kan Ledger ɗinku, bi matakan: …Duba mu'amalar kudi don aika ZEC…, …Canja wuri daga adireshin jama'a zuwa na mai zaman kansa…, adadin, adireshin fitarwa a shafuka biyu, kuɗin sarrafa mu'amalar da tsayin tubalin bayanai na ƙarewa. Ku duba cewa adireshin fitarwa ya yi daidai da adireshin kanku mai zaman kansa daga mataki na 4, sannan ku danna maballan biyu a kan **Sanya wa mu'amala hannu**.
- Ledger Wallet yana nuna **An aika mu'amalar kudi**. A bayanan mu'amalar kudi, nau'in ya nuna **Mai zaman kansa (Ironwood)**.
- Ledger Wallet ya lura cewa canja wuri zuwa kanku yana danganta kuɗaɗenku masu kariya ta sirri da adireshinku na jama'a. Karɓar kuɗi kai tsaye zuwa adireshinku mai zaman kansa yana sa su kasance ba a danganta su ba.

![Send ZEC window in Ledger Wallet with the Self transfer option Send to private balance](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-05-send-to-private-balance.png)

![Ledger device review screens for moving ZEC from the transparent balance to the private address, ending with Sign transaction and Transaction signed](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-06-device-review-shielding.png)

- Bayan an tabbatar da mu'amalar kudi, ma'auni bayyane ga jama'a yana raguwa kuma ma'auni mai zaman kansa yana ƙaruwa. Sabbin kuɗaɗe masu kariya ta sirri suna bayyana a matsayin …suna balaga… har sai sun sami isassun tabbaci da za a iya kashe su.

![Zcash account after shielding: transparent balance reduced, private balance increased and shown as maturing](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-07-balances-after-shielding.png)

**6. Aika ZEC daga ma'auni mai zaman kansa**
- Da zarar ana iya kashe kuɗin da ke ma'auni mai zaman kansa, danna **Aika** sannan ku sa **Canja wuri daga** zuwa **Ma'auni mai zaman kansa**.
- Manna adireshin mai karɓa sannan ku shigar da adadin. Kuna iya ƙara **Sakon sirri (na zaɓi)** da aka rufaffen bayanai mai tsawon har zuwa bytes 512, wanda mai karɓa kaɗai zai iya karantawa.
- Ku duba mai karɓa, adadi da kuɗin sarrafa mu'amalar a kan Ledger ɗinku, sannan ku danna maballan biyu a kan **Sanya wa mu'amala hannu**.

![Sent transaction from the private balance in Ledger Wallet transaction details](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-08-private-send.png)

## Abubuwan da Ya Kamata Ku Sani

- ZEC masu kariya ta sirri a kan Ledger na kwamfuta kawai ne a halin yanzu (an duba 15 Oktoba 2026).
- Ma'auni mai zaman kansa na Ledger Wallet yana amfani da pool na Ironwood.
- Ledger ya ce za ku iya ba mai ba da shawarar haraji damar duba tarihin mu'amalar kudinku kawai. Duk mai mallakar viewing key ɗinku zai iya ganin tarihin kuɗaɗenku masu kariya ta sirri, don haka ku raba shi ne kawai da gangan.
- An ɗauki hotunan allon na'ura na wannan jagora da emulator ɗin Speculos na Ledger (Nano S Plus) yana gudanar da manhajar Zcash 3.9.4, wanda aka haɗa da Ledger Wallet Desktop 4.24.0 a kan mainnet na Zcash. Na'urar Ledger ta zahiri tana gudanar da manhaja iri ɗaya kuma tana nuna allo iri ɗaya. Duk nau'ikan biyu sun riga NU7, saboda haka ku girka nau'ikan da aka lissafa a ƙarƙashin Shiri.

## Ƙarin Taimako

- [Sabo a Ledger Wallet: Tallafin Asali na Zcash Masu Kariya ta Sirri](https://www.ledger.com/blog-native-shielded-zcash-support) (sanarwar Ledger)
- [Ledger Cibiyar Taimako](https://support.ledger.com)
- [Shafin ZecHub na wallet](/using-zcash/wallets)
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) da [Viewing Keys](/zcash-tech/viewing-keys) a kan ZecHub
- Wani zaɓi na wallet na na'urar ajiya: Jagorar Mai Amfani da [Keystone Zashi](/guides/keystone-zashi)
