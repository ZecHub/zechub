<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Àdéhùn Ìsopọ̀-ọmọlépọ̀ (Crosslink Protocol)

## TL;DR

* Ìlànà Crosslink jẹ́ àbá fún ìpele Proof-of-Work/Proof-of-Stake (PoW/PoS) alápapọ̀ ti Zcash. Ó so PoW pọ̀ mọ́ ìlànà Byzantine Fault Tolerance (BFT), èyí tó ń mú kí ìparí tó dájú wà níwọ̀n ìgbà tí PoW tàbí PoS bá ṣì ní ààbò.
* Hybrid PoS ń mú àwọn notaries wá, tí wọ́n ń fìdí àwọn búlọ́ọ̀kù múlẹ̀ lórí ZEC tí a ti fi sílẹ̀ gẹ́gẹ́ bí ìdókòwò — èyí tí ó dúró ṣinṣin ní ìbẹ̀rẹ̀, tí a sì máa ń yan nígbà tó bá yá lórí ZEC tí a ti fi sílẹ̀ gẹ́gẹ́ bí ìdókòwò.
* Crosslink fẹ́ pèsè àwọn ìwé àkọsílẹ̀ méjì: **ìwé àkọsílẹ̀ tí a ti parí (LOG_fin)** fún ààbò lòdì sí yíyípadà sẹ́yìn, àti **ìwé àkọsílẹ̀ tí ó ní àkókò ìdúró kékeré (LOG_ba)** tí ó ń tẹ̀síwájú láti inú rẹ̀ pẹ̀lú kò ju *L* búlọ́ọ̀kù lọ.
* **Ipo Ààbò** máa ń ṣiṣẹ́ bí ìwé àkọsílẹ̀ tí a ti parí bá lọ sẹ́yìn ju *L* búlọ́ọ̀kù lọ: PoW ń bá a lọ, ṣùgbọ́n àwọn ìṣe ọrọ̀-ajé máa ń dáwọ́ dúró títí tí a ó fi yanjú ọ̀ràn náà.
* Bí àkókò ti ń lọ, àwọn olùfọwọ́sí PoS yóò gba ìpín tó ń pọ̀ sí i nínú àwọn ẹ̀bùn, èyí tó ń dín owó tí àwọn miners PoW ń rí kù; ìlànà náà ń mú àwọn ìyípadà wá díẹ̀díẹ̀.
* Shielded Labs ló ń ṣe àgbékalẹ̀ ìlànà náà, pẹ̀lú ètò àkókò fún fífi Crosslink 2* sínú oníbàárà Zebra ti Zcash.
* Crosslink kò ṣiṣẹ́ lórí mainnet Zcash. Ó ń ṣiṣẹ́ lórí Feature Net ti Shielded Labs, èyí tó jẹ́ nẹ́tíwọ́ọ̀kì ìdánwò tí ẹnikẹ́ni lè darapọ̀ mọ́. Wo “Ibi tí Crosslink wà” ní ìsàlẹ̀.

## Àlàyé Ìpilẹ̀ṣẹ̀

### Ìfilọ: Zcash Hybrid PoS ati awọn Crosslink Protocol

The Crosslink Protocol is a landmark development in Zcash evolution, steering it towards a **Hybrid Proof-of-Stake (PoS)** and **Proof-of-Work (PoW)** model. Traditional PoW, while reliable for ensuring network security, faces criticism for energy consumption and centralization risks associated with industrial mining. Crosslink introduces a hybrid system, merging the proven robustness of PoW with the efficiency and governance advantages of PoS.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

This transition aligns with global trends in blockchain innovation, where projects are shifting to environmentally sustainable and decentralized mechanisms. Crosslinks' dual consensus model ensures Zcash maintains its strong cryptographic privacy guarantees while evolving to meet contemporary challenges.

Àbá Proof-of-Stake (PoS) jẹ́ àdàkọ ti a ṣe láti da ẹ̀rí iṣẹ́ pọ̀ pẹ̀lú PoS, tí ó ní ìlépa lati yanjú àwọn àìlera bí 51% ìjà nígbàtí o ń tọ́jú ìdásílẹ̀ àti dín ìlò agbára kù. Hybrid PoS ṣafihan awọn notaries tó fọwọsi bulọọki dá lórí ZEC tí wọ́n fi okùn sí i. Ẹrọ yìí ni wọn ṣe fún títún ètò aabo pápá ati fífi ìdíwòdìgbà mú ọ̀nà mu, èyí sì n pèsè ọ̀kan mìíràn díẹ̀ lọ́lára ju ìlànà PoW lásán lọ.

### Kí nìdí Hybrid PoS/PoW bi akọkọ igbeyewo?

* O ṣe ilọsiwaju si PoS mimọ.
* O mu ki iwakusa ati awọn ọran lilo staking ni akoko kanna ati agbelebu ilolupo eda abemi.
* Ó ń dín àwọn ìṣòro ààbò tó ṣeé ṣe pẹ̀lú ìlànà PoS kù títí tí yóò fi ní ìfọkànbalẹ̀ àti ìdánilójú.
* Ọ̀nà tí wọ́n gbà ń ṣe é ni Ethereum in Production fi hàn.

### Kí ni Crosslink jẹ́?

The Crosslink protocol is a proposed design for Zcash's hybrid Proof-of-Work/Proof-of-Stake (PoW/PoS) stage. It integrates PoW with a Byzantine Fault Tolerance (BFT) protocol, enabling assured finality as long as either PoW or PoS remains secure. The design aims to strengthen network security and decentralization by incorporating staked validation while maintaining miner participation. A key feature of the proposal, called Crosslink 2, simplifies the architecture by unifying BFT proposers and miners. This streamlined approach minimizes structural changes and allows the use of a "dummy" BFT layer, making it easier to prototype and deploy while maintaining high-security standards.

The implementation plan includes a roadmap with estimated engineering costs for integrating Crosslink 2* into Zcash's Zebra client. This phased deployment focuses on balancing stakeholder incentives, reducing disruption, and aligning with Zcash goals for scalability, usability, and decentralization. Growing confidence in the protocol's robust security properties further solidifies its potential as a key step in Zcash evolution. By addressing energy efficiency and enhancing consensus mechanisms, Crosslink offers a forward-looking solution to evolving blockchain challenges. For more details, refer to the [Àkójọ GitHub](https://github.com/ShieldedLabs/zebra-crosslink) àti àwọn [Àjọ Ìgbìmọ̀ Zcash Forum](https://forum.zcashcommunity.com).

### Àwọn Àfojúsùn àti Ìlépa Crosslink

A ṣe apẹrẹ Ilana Crosslink lati koju awọn ibi-afẹde iṣakoso pupọ pataki fun ọjọ iwaju Zcash:

1. **Ipa-ipinlẹ**:
   * Nípa fífi PoS kún, Zcash dín ìgbẹ́kẹ̀lé lórí ohun èlò tí a ṣe fún PoW (ASICs) kù, èyí tó sábà máa ń kó agbára ìṣọ́wó lọ sókè láàárín àwọn oníṣẹ́-òṣìṣẹ́ ńláńlá díẹ̀.
   * PoS gba ikopa lati agbegbe ti o gbooro, nibiti awọn oniwun owo ṣe idogo dukia wọn lati ni aabo nẹtiwọọki naa, ṣiṣe idaniloju ifọkanbalẹ pinpin diẹ sii.
   * Nípa fífi ìfọwọ́sílẹ̀ tí ó nípìn-ín nínú ṣe, àgbékalẹ̀ náà rí i dájú pé àwọn olùkópa ètò ọrọ̀ ajé ń kó ipa tó lágbára nínú àdéhùn, èyí sì dín bí wọ́n ti gbẹkẹle iṣẹ́ iwakusa kù.
2. **Ìdarí tí ó dára sí i**:
   * Coinholders gain voting rights through staking, enabling them to influence decisions about network upgrades, funding allocations, and ecosystem priorities. This democratic mechanism aligns the protocol's evolution with community interests.
3. **Ìlówó tó ń mú kí agbára lò**:
   * Transitioning partially to PoS significantly lowers energy demands, aligning Zcash with global sustainability initiatives. PoS is inherently less resource-intensive compared to the computationally heavy PoW. Hybrid systems aim to lower energy use compared to PoW-only systems while maintaining high security.
4. **Awọn eto-ọrọ ati Idagbasoke Iṣowo**:
   * Ajọpọ PoW ati PoS ṣe iyatọ awọn iwuri eto-ọrọ fun awọn olukopa nẹtiwọọki, ni idaniloju aabo to lagbara laisi igbẹkẹle pupọ lori ilana kan.
   * Staking tun ṣe afihan awoṣe ere ti o ni asọtẹlẹ fun awọn olukopa, ṣiṣẹda imọran ifamọra fun awọn oludokoowo igba pipẹ.
5. **Ilọsiwaju Aabo**: Crosslink ni ifọkansi lati mu agbara ti nẹtiwọọki pọ si lodi si awọn ikolu atunse ẹwọn nipa sisopọ PoS lẹgbẹẹ PoW.

## Ìran / Àfiwé

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Think of a parcel service that issues two different documents for the same delivery. The first is a tracking scan: it appears quickly, tells you where the parcel most likely is, and is occasionally corrected. The second is a signed delivery receipt: it arrives later, but once it exists nobody disputes it.

Ìwé tí kò ní ìjáfara tó pọ̀ jù ni ìwé àyèwò ìṣẹ̀lẹ̀, èyí tá a fi ń mọ ibi téèyàn ti ṣe nǹkan àti àkọsílẹ̀ náà. Àwọn méjèèjì ló sì ṣàpèjúwe àwọn ohun kan náà; ìyàtọ̀ wà nínú bí wọ́n ṣe tètè fara hàn àtàwọn ọ̀nà táwọn èèyàn gbà gba ẹ̀rí wọn.

Ọ̀nà Ààbò ni ohun tí ilé ìpamọ́ máa ń ṣe nígbàtí àwọn àkáǹtì tó fọwọ́ sí bá dáwọ́ dídé dúró bí àwárí sì ti ń pọ̀. Àwọn páálí ṣì ń rìn káàkiri inú ilé náà  ṣùgbọ́n ọ́fíìsì ò san owó fún wón nítorí wípé wọ́n fi ojúwòrán yà á sókè títí dìgbà táwọn aláṣẹ yóò dé.

## Wọlé Lọ Jìnnà

### Ààbò àti Ìlépa Iṣẹ́-ìṣe ti Crosslink

Àgbékalẹ̀ Crosslink ní láti pèsè oríṣi ìwé àkọsílẹ̀ méjì fún Zcash: àgbékalẹ̀ tí ó parí (LOG_fin) àti èyí tó pẹ́ díẹ̀ jù lọ (LO G ba). A ṣe é kí á wà láàyè, kó sì dáàbò bò wá.

Igbimọ-iṣowo ti o kere ju n fa ifunni ipari nipasẹ ko si diẹ sii ju awọn bulọọki * L *. O ṣe idaniloju aabo atunṣe labẹ ilana blockchain nikan ati ṣetọju idaduro ati ailewu kii buru julọ ju awoṣe Zcash tẹlẹ lọ. Ni apẹrẹ Crosslink 2* ti a sọ di mimọ, iwe ifowopamọ idadoro kekere jẹ simplifies idagbasoke ati gbigba nipa ṣiṣẹ bi pq kan PoW okun .

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

### Àyè Ìmúṣẹ àti Ọ̀nà Aàbò (Limited Availability and Safety Mode)

Crosslink ṣe àgbéyẹ̀wò àwọn ewu tó jẹ mọ́ ìwé àkọsílẹ̀ tí ó ní ìmúrasílẹ̀ díẹ̀, èyí sì ń dáàbò bo ètò náà. Èyí ni kò jé kí àìṣe bára mu wáyé bí irú ti ìṣirò òǹkà orí kọǹpútà tàbí ìdánilójú nípa ìdáhùn ìgbàdígbà láti ọwọ́ àwọn olùfúnni-níṣẹ́. Àṣà Ìdáàbòbò máa n ṣiṣẹ nígbàtí iwe àkọsílé parí bá fi ẹyọ *L* ju iye kan lọ sílẹ̀. Ní àkókò yìí, blockchain yóò tẹsiwaju pẹlú iṣẹ PoW (ìdásílẹ̀ ààbò), ṣùgbọ́n ìgbésè ọròjà á dúró títí aáwọ̀ yíi yoo fi yanjú. Ẹ̀rọ yìí wà fún gbígba ara rẹ padà kúrò nínú ipò pàtó bíi lílo ogun ńlá lákòókò tí wọ́n ń ṣètìlẹyìn sí ìlànà atúnpadà sẹ́yìn lórí ìbáwí ìjọba.

### Àwọn Àlàyé Ìmọ̀ Iṣé́ àti Bí Wọ́n Ṣe Ń Ṣiṣẹ́ Lára Rèé

Àdéhùn Crosslink ni a ń ṣe ìdàgbàsókè rẹ̀ tí a sì ń gbé e sí iṣẹ́ ní ìfọwọ́sowọ́pọ̀ pẹ̀lú Shielded Labs àti àwọn alábàáṣiṣẹ́ pàtàkì nínú ètò àyíká bíi ZODL. Ìmúlò àdéhùn náà ní:

* Ṣiṣeto awọn ilana idaduro ailewu fun awọn olukopa PoS.
* Ṣiṣatunṣe eto ẹsan lati ṣe iwontunwonsi awọn idilọwọ laarin awọn oniwakiri ati awọn ti o ni ipa.
* Rii daju pe o ni ibamu si ẹhin ati iriri olumulo ti ko ni idiwọ lakoko iyipada.
* Eto Notary: Ilana naa ṣafikun awọn notari ti o fọwọsi lori bulọọki. Ni akọkọ, a lo awọn notaries static, iyipada si eto onigbọwọ nibiti wọn yan awọn notarii daadaa ZEC.
* Àlàyé Ìṣiṣẹ́: Ifilọlẹ̀ Crosslink gba àtúnṣe sí ìlànà ìfohùnmọ̀sọ̀rọ Zcash, títí kan yíyan ètò pínpín ìpín àti títún àwọn òfin àdéhùn nẹtiwọki ṣe láti ṣètìléyìn fún àmúlùmálà èrò orí.
* Ifilọlẹ ni ipele: A yoo ṣe ilana naa ni awọn ipo lati rii daju iduroṣinṣin nẹtiwọki ati adaṣe agbegbe. Awọn ipele akọkọ fojusi lori imuse imọ-ẹrọ, atẹle nipasẹ iṣọpọ ijọba fun yiyan awọn notaries.

Àwòkọ́ṣe àkọ́kọ́ àti àkọsílẹ̀ rẹ̀ wà nínú [ibi ìpamọ́ zebra-crosslink lórí GitHub](https://github.com/ShieldedLabs/zebra-crosslink), tí a dáwọ́ dúró ní 12Oṣù kọkànlá 2026, àti [Ìwé zebra-crosslink](https://shieldedlabs.github.io/zebra-crosslink/). A ṣàlàyé iṣẹ́ tó ń lọ lọ́wọ́ nínú apá tó kàn.

### Ibi tí Crosslink wà

Crosslink ṣì jẹ́ àbá. FAQ Shielded Labs ti [Crosslink ](https://shieldedlabs.net/crosslink-faq/) sọ pé ó “ní láti tẹ̀lé ìlànà Ìṣàkóso Zcash déédéé” kí ó tó lè ṣiṣẹ́ lórí mainnet.

Ohun tó wà lónìí ni **Feature Net**: Nẹ́tíwọ́ọ̀kì ìdánwò tí Shielded Labs ń ṣiṣẹ́, pẹ̀lú owó ìdánwò tirẹ̀, cTAZ, níbi tí ẹnikẹ́ni ti lè ṣe mining, staking, kí ó sì ṣiṣẹ́ finalizer. [Ẹ̀dà 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), tí a tú síta ní 1 Oṣù Kẹ̀wá 2026, bẹ̀rẹ̀ gẹ́gẹ́ bí proof-of-work lásán, ó sì mú Crosslink ṣiṣẹ́ ní ìpele: staking láti Búlọ́ọ̀kù 20,736, àkójọ àkọ́kọ́ ti àwọn finalizer tí a mú ní Búlọ́ọ̀kù 34,560, àti ìpinnu BFT tó dájú láti Búlọ́ọ̀kù 36,288 ([orisun](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L546-L555)). Àwọn ẹ̀dà tó tẹ̀ lé e máa ń ṣe ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì kan náà: [ẹ̀dà 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) ní gíga PoW 55,296, [ẹ̀dà 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Oṣù Kọkànlá 2026) ní gíga 165,000, àti [ẹ̀dà 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Oṣù Kọkànlá 2026) ní Búlọ́ọ̀kù 189,000. Láti ìbẹ̀rẹ̀ pẹ̀lú [ẹ̀dà 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), ẹ̀dà kọ̀ọ̀kan máa ń dá iṣẹ́ dúró ní ọ̀sẹ̀ 2 lẹ́yìn tí a bá tú u síta, nítorí náà máa lo [ẹ̀dà tuntun jùlọ](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Àwọn ohun méjì lórí ojú-ewé yìí ti yípadà láti ìgbà tí a ti kọ ọ́.

* **Ipa tí a pè ní notary níbí ni a ń pè ní finalizer** nínú sọfitiwia àti àwọn àkọsílẹ̀ ìtúsílẹ̀ Shielded Labs. Àwọn tó ń ṣe staking máa ń fi owó wọn lé finalizer lọ́wọ́, àwọn finalizer tí staking wọn pọ̀ jù sì máa ń dìbò láti fìdí àwọn búlọ́ọ̀kù múlẹ̀.
* **Kóòdù náà ti yí ibi padà.** A ti dá ibi ìpamọ́ zebra-crosslink tí a mẹ́nuba lókè dúró ní 12 Oṣù kọkànlá 2026, README rẹ̀ sì ti ń tọ́ka sí ojúewé [Shielded Labs' Crosslink](https://shieldedlabs.net/crosslink) báyìí. Àwọn ìtújáde Feature Net ti ń wá láti [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), a sì ti kọ àpẹẹrẹ rẹ̀ sínú ìwé [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Láti dán án wò fúnra rẹ, tẹ̀lé ìtọ́sọ́nà [Crosslink Feature Net](/guides/crosslink-feature-net). Láti wo Nẹ́tíwọ́ọ̀kì láìṣiṣẹ́ ohunkóhun, ṣí taabu Crosslink lórí [ZecHub Àwọn Irinṣẹ́](https://zechub.wiki/tools?tool=crosslink).

## Àwọn Ohun Tó Lè Yọrí sí Lóòótọ́

### Ipa lori Owó-ìdókòwò Àwọn Olùgbèrú PoW

Crosslink mọ ipa ipilẹ ti awọn oniwakiri PoW ni idagbasoke Zcash lakoko igbaradi fun iyipada laiyara:

* **Iye owo ẹsan ti o dinku**:
  * Ni akoko, awọn olutọtọ PoS yoo gba ipin ti o pọ si ninu ẹsan, dinku owo-ori ti awọn oniṣẹ miners. Iyipada yii ṣe afihan ipa idinku ti PoW ni awoṣe idapọmọra.
* Ìyípadà Òdodo:
  * Àkọsílẹ̀ náà ṣafihan àwọn àyípadà ní pẹrẹu, tí ó ń rí i dájú pé àwọn tó n wa owó lókè-òkun ni àkókò to láti ṣe ìmúṣẹ tàbí kí wọ́n ṣàwárí ipa tuntun nínú ètò ìṣètò Zcash, bí yípò sí dídínwó tabi fífi kún iṣẹ́ mìíràn ti ẹ̀rọ.
* **Ipa Awọn Ewu Iṣọkan**:
  * PoS staking pools ti wa ni a še lati se idiwọ ifojusi agbara, ipese kere awọn ẹrọ orin kan anfani lati kopa lori dogba. yi gbogbo-ni ona counteres lọwọlọwọ ifọkansi ri ninu ASIC orisun iwakusa.
* PoW miners will experience reduced revenue as part of the block reward is reallocated to PoS validators. This reallocation ensures a balanced incentive system, rewarding both miners and stakers for securing the network.
* A ti gbero iyipada ni igbesẹ lati dinku ipa ọrọ-aje lori awọn oniṣẹ iwakusa lakoko igbega ikopa awọn oniduro.

Ọna ìfọwọ́sowọ́pọ̀ méjì yìí ń fún ìgbésẹ̀ Zcash ní agbára sí àṣírí, àtidúróṣinṣin àti dídásílẹ̀-sípò, tí ó sì fi í ṣe olórí tó máa wojú ọjọ́ iwájú nínú ẹ̀ka blockchain.

## Àwọn Àṣìṣe Tó Máa Ń Ṣẹlẹ̀ Lóde Òní

**Kìkà Crosslink gẹ́gẹ́ bí ìlànà ìfọwọ̀sí tó ń ṣiṣẹ́**. Ojúewé yìí ṣàpèjúwe àbá tí a dá sílẹ̀ pẹlú ètò ìdásílẹ̀ ní ìgbésẹ̀-gbesẹ̀ kan. Ṣíṣe é nílò àwọn ayipada sí òfin ìfọkansi Zcash, èyí ni ohun ti ìwé ìrìnnà àti iṣẹ́ isọdọkan Zebra wà fún.

** Ifá pé PoS yípò ìwakùsà**. Crosslink jẹ́ àdàkọ: Ìṣẹ̀dá àwọn ẹyọ PoW ńlọ pẹlú ìdánimọ tí ó wà nídìí rẹ̀. Kódà nínú Àṣètò Aàbò, blockchain tẹsiwaju iṣẹ́ PoW nígbàtí ìgbòkègbodò ọrọ̀ ajé bá dáwọ́ dúró.

**Tíṣe "ìparẹ̀" gẹ́gẹ́ bí ìmúdájú tó yá jù**. Àkọsílẹ̀ tí a ṣe parí ni wọ́n dá fún àkókò dídákẹ́ jẹ́ nǹkan bíi méjì ti àtẹ Zcash tòní láti fi mú ìdánilójú àwọn ẹyọ-àdìpò kan náà ṣẹ. Ohun tí ó ńfi kún un ni ètò ìdápadà, kì í ṣe iyara  ìwé àkọọ́lẹ̀ pẹpẹ -titi o dín kù ní ojú ìwòye yíyára kánkán.

**Ṣíṣipò àwọn ìwé àkọsílẹ̀ méjì**. LOG_ba kìí ṣe àlàfo ọ̀tọ̀: ó ń mú kí iwe-ìwé tí a ti parí pọ̀ sí *L* ìdìpọ̀, àti nínú ètò Crosslink 2*, ó ṣiṣẹ́ bí ẹyọ PoW kan.

## Àwọn ojúewé tó ní í ṣe pẹ̀lú rẹ̀

- [Crosslink Feature Net](/guides/crosslink-feature-net) — Fi ohun èlò kọ̀ǹpútà orí tábìlì Feature Net sí ẹ̀rọ rẹ, ṣe staking sí finalizer, kí o sì ṣàyẹ̀wò ipò rẹ.
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — oníbàárà tí Crosslink 2* gbero láti ṣàkópọ̀ sínú.
- [Nódù Kíkún](/zcash-tech/full-nodes) — bí àwọn nódù ṣe ń fọwọ́sí àwọn òfin Ìfohùnṣọ̀kan lónìí, kí àyípadà Ìfohùnṣọ̀kan onípọ̀là èyíkéyìí tó wáyé.
- [Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades) — bí àwọn àyípadà òfin Ìfohùnṣọ̀kan ṣe ń dé sí nẹ́tíwọ́ọ̀kì Zcash.
- [Zcash Ìlànà Owó](/start-here/zcash-monetary-policy) — ètò èrè Búlọ́ọ̀kù tí Crosslink yóò pín káàkiri.

## Àwọn Owó Àfikún

- Ìjíròrò àwùjọ: [Crosslink: Feature Net tí a ń san èrè fún, lórí Zcash Fọ́ọ̀mù Àwùjọ](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- Àwọn ìmúdójúìwọ̀n òṣìṣẹ́: [Crosslink ní Shielded Labs](https://shieldedlabs.net/crosslink/) àti àwọn ìtújáde [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- Ìtọ́kasí àpẹẹrẹ: [Ìwé Crosslink](https://shieldedlabs.github.io/crosslink_book/)

  Àlàyé:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
