# Zero to Zero Knowledge: Yarjejeniyar Lelantus

**Jeri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus yarjejeniya ce ta sirrin kudi (privacy) da aka gabatar a 2019. An gina ta bisa Zerocoin, kuma Firo (wanda a da ake kira Zcoin) ya yi amfani da ita wajen mu'amalar kudi (transactions) na sirri a kan blockchain (on-chain). Tun daga lokacin, Firo ya dakatar da Lelantus V1.0, ya koma amfani da wanda ya gaje ta, Spark. Wannan shafi ya bayyana ra'ayoyin da ke bayan Lelantus, dalilin da ya sa Firo ya maye gurbinta, da yadda dukkansu suka bambanta da Zcash.

## Matsayi

| Yarjejeniya | Matsayi, bisa ga Firo |
|---|---|
| Lelantus V1.0 | An dakatar da ita. Ba za a iya ƙirƙirar sabbin kuɗaɗe ba. Lokacin karɓar kuɗaɗen da aka mallaka kafin 18 Janairu 2024 ya ƙare a tubalin bayanai (block) na 1,223,500, kimanin 20 Disamba 2025. |
| Spark | Tana aiki a mainnet tun 18 Janairu 2024. Ita ce yarjejeniyar mu'amalar kudi ta sirri ta Firo a yau. |

An bayyana cikakkun bayanai da ranaku a sanarwar Firo: [Spark ya fara aiki](https://firo.org/2024/01/18/spark-is-live.html) da [Lokacin karɓar kuɗaɗen Lelantus V1.0 yana ƙarewa](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## Asalinta

Zcash da Firo sun samo asali daga tushe daban-daban. Zcash an gina shi bisa yarjejeniyar **Zerocash** da zk-SNARKs. Firo an gina shi bisa **Zerocoin**, kuma yarjejeniyoyin sirrin kudinsa sun bunƙasa a matakai:

1. **Zerocoin**: ƙirar asali; daga baya aka karya ingancin tabbacin tsaronta.
2. **Sigma**: ta cire taron kafa amintattun ma'aunai (trusted setup), amma ta ba da damar ƙirƙirar kuɗaɗen da ke da ƙayyadaddun ƙima kawai.
3. **Lelantus**: ta cire ƙayyadaddun ƙimomin kuɗaɗe.
4. **Spark**: magajiyar Lelantus ce, tana da nata adireshoshin karɓar kuɗi da ƙirar proof mai sassauƙan tsari.

## Matsalar Sigma

Masu amfani da Sigma za su iya ƙirƙirar kuɗaɗe masu ƙayyadaddun ƙima kawai. Hakan ya raba rukunin ɓoye asalin kuɗaɗe bisa ƙima, wanda ya sa kowane rukuni ya zama ƙarami. Haka kuma, ya buɗe ƙofa ga nazarin lokaci tsakanin ƙirƙirar kuɗi da karɓar kuɗin daga baya, da kuma matsalar …canjin kuɗi mai gurɓataccen tarihi… (tainted change), inda za a iya danganta canjin da aka samu daga kashe kuɗi da kuɗin da aka fara da shi.

## Yadda Lelantus ta inganta sirrin kudi

Lelantus tana bai wa masu amfani damar ƙirƙirar kuɗaɗen kowace irin ƙima a cikin babban rukuni guda, wanda:

- ke kawar da rukunin ɓoye asali da ake warewa ga kowane ƙima,
- ke rage hare-haren nazarin lokaci tsakanin ƙirƙirar kuɗi da karɓar kuɗi,
- ke kawar da matsalar canjin kuɗi mai gurɓataccen tarihi, domin karɓar wani ɓangare na kuɗi yana barin sauran kuɗin a ɓoye, haka kuma ƙimomin ba sa bayyana.

## Muhimman ra'ayoyi

- **Alƙawuran kuɗi (Coin commitments).** Alƙawarin kuɗi alƙawari ne mai ɓoyewa sau biyu game da lambar serial da ƙimar kuɗin. Yana da rawar da ta yi kama da Kimar kudi ta sirri a cikin Zcash. Ana wallafa shi a kan ledger lokacin da aka ƙirƙiri kuɗin.
- **Daga basecoin zuwa zerocoin.** Masu amfani suna matsawa tsakanin …basecoin… na bayyane ga jama'a (transparent) da kuɗaɗe na sirri. Kamar yadda yake a Zcash, mu'amaloli na bayyane ga jama'a zaɓi ne da ake yi da gangan.
- **Proof na ɗaya daga cikin da yawa.** Waɗannan suna ba mai kashe kuɗi damar tabbatar da cewa alƙawari guda a cikin babban rukuni nasa ne, da kuma dawo da ƙimomin da ake buƙata don duba ma'auni, ba tare da bayyana wanne ne ba, kuma ba tare da taron kafa amintattun ma'aunai ba. Ana amfani da wata dabara mai alaƙa a binciken Monero (duba [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo yana ɓoye adireshin IP na node da ke watsa mu'amalar kudi. A matakin farko (stem phase), mu'amalar kudi tana zuwa ga abokin hulɗa guda da aka zaɓa ba bisa ƙa'ida ba; a matakin fluff kuma, tana komawa ga yada bayanai na yau da kullum, ta yadda zai yi wuya a gano inda ta samo asali.

## Spark: Magajiyar Lelantus

An tsara Spark don ɓoye mai aikawa, mai karɓa da adadin kuɗi. Bisa ga Firo, tana amfani da tarin proofs na zero-knowledge, kowanne yana tabbatar da wata sifa ta musamman, maimakon amfani da circuit guda mai sarkakiya, kuma ba ta buƙatar taron kafa amintattun ma'aunai. Spark tana da nata tsarin adireshi, dabam da adireshoshin Firo na bayyane ga jama'a.

A watan Agusta 2026 Firo ya bayyana wata matsalar tsaro da ke shafar kashe kuɗi na Spark da ke da bayanan shigarwa da yawa, sannan ya wallafa matakin rage haɗarin. Ku karanta rahoton [Firo](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) don samun cikakkun bayanai da halin da ake ciki bayan matakin, domin har yanzu ana kan warware matsalar lokacin da aka wallafa rahoton.

## Yadda ta bambanta da Zcash

| | Firo (Lelantus, yanzu Spark) | Rukunin ZEC masu kariya ta sirri (shielded pools) na Zcash |
|---|---|---|
| Tushe | Asalin Zerocoin | Asalin Zerocash |
| Tsarin proof | Proof na ɗaya daga cikin da yawa da sauran proofs na zero-knowledge; babu taron kafa amintattun ma'aunai | zk-SNARKs (Orchard yana amfani da Halo 2, ba tare da taron kafa amintattun ma'aunai ba) |
| Rukunin ɓoyewa | Babban rukuni na kuɗaɗe | Kowace Kimar kudi ta sirri a cikin rukunin kuɗaɗen masu kariya ta sirri |
| Mu'amaloli na bayyane ga jama'a | Na zaɓi ne, ana zaɓar su da gangan | Na zaɓi ne, ana zaɓar su da gangan |

## Karin karatu

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakken jerin
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools): yadda rukunin kuɗaɗen Zcash ke aiki
- Fasahar [Firo](https://firo.org/about/tech/): bayanin Firo na yarjejeniyoyinsa
