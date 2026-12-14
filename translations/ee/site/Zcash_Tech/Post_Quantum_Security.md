<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Quantum ƒe megbe dedienuwo le Zcash me

## Nu veviwo le kpɔɖeŋu me

- Quantum kɔmputa siwo ava le ŋgɔ me ate ŋu awɔ ŋutega, elabena woate ŋu abui public-key cryptography ƒe akpa aɖewo siwo blockchainwo zãna egbea.
- "Quantum megbe" (post-quantum) fia cryptography si wɔa dɔ le kɔmputa siwo menye quantum o dzi, gake wòɖo ɖe eme be wòatsɔ̃ ŋu akpɔ ɖe quantum kɔmputa siwo ava le ŋgɔ me ƒe aʋaŋutinya ŋu.
- Zcash menye quantum megbe blibo egbea o.
- Zcash ɣaɣla tsɔa gaɖoɖo nyatakaka siwo le public me la ƒe agbɔsɔsɔ ɖe anyi, ale be aʋatsɔ̃ŋutɔ siwo ava le ŋgɔ me ate ŋu akpɔ wo. Gake ɣaɣla zãzã mele eme be wòwɔ quantum aʋaŋu dɔmeɖeɖe blibo o.
- Zcash le ŋgɔkpɔŋu wɔm to ŋutinyanuwo, ZIPwo, kple mɔ̃ ƒe trɔtrɔ ɖoɖowo abe ZIP 2005, Project Tachyon, **Bonsai** asidede proposal si le ŋgɔgbɔna la ene, eye wòle transparent gaƒuƒoƒo me, kple **Epoch** project si ava le edziedzi me hena ɣaɣla quantum-megbe cryptography.
- Quantum megbe mɔ̃trɔtrɔ si le dedie la ele be wòakpɔ ga, ɣaɣla, gakotokuwɔwɔ, gatrɔƒewo, kple gbegbɔgblɔ ɖi ƒe sewo ŋu le ɣeyiɣi ma ke me.

Nu ka Ironwood trɔ, kple gbeɖeɣi si wowɔ ɖe nu sia nu ŋu la, kpɔ le [Zcash Quantum Megbe?](/zcash-tech/is-zcash-post-quantum).

## Nu Ka Nye Quantum Kɔmputa Dɔwɔwɔ?

Kɔmputa si menye quantum o dzra nyatakaka abe bits ene. Bit sia bit nye `0` alo `1`.

Quantum kɔmputa zãa quantum bits, siwo yɔna be qubits. Wozãa qubits le alɔ̃dɔwɔnu tɔxɛwo me siwo ate ŋu adze nu matematik ƒe nyawo siwo gɔmesese le vevie la me kabakaba wu kɔmputa si menye quantum o.

Esia fia be quantum kɔmputa le kabakaba le nu sia nu wɔwɔ me o. Ŋutega la le nu tɔxɛ aɖe si ŋu. Cryptography aɖewo dzia ɖe nuwo matematik me siwo kɔmputa si menye quantum o la tɔ̃a ŋu vevie, gake quantum kɔmputa si le ŋusẽ geɖe la ate ŋu awɔ wo kabakaba.

Hena blockchainwo, public-key cryptography nye kpɔɖeŋu vevi. Wozãa public keywo kple asidede agbalẽ tewo be woada ɖase be dɔwɔla aɖe li be wòasɔ ga.

## Nu Ka Ta Blockchainwo Le Eme

Blockchainwo zãa cryptography hena dɔwɔnu vovovowo:

| Cryptographic dɔwɔnu | Nu ka wòwɔna | Quantum ƒe nudzɔdzɔ |
| --- | --- | --- |
| Digital asidede agbalẽ tewo | Woda ɖase be tɔa da asi be wòasɔ ga | Ŋutega gã le elliptic-curve siwo zãna fũu la ŋu |
| Hash functions | Wɔa gaɖoƒe ƒe dzesiwo, adzɔgbeɖeɖewo, Merkle tsitsiwo, kple nyabiasewo | Ŋutega le sue, gake dedie ƒe kpɔɖeŋuwo le vevie |
| Zero-knowledge ɖaseɖigbalɛwo | Woda ɖase be gaɖoɖo ɣaɣla la le sewo nu, eye womeɖea nuwo ŋu nyatakaka o | Wòdzɔa ɖe ɖaseɖigbalɛ ƒe mɔ̃nu kple nyateƒe siwo wòdze dzi ŋu |
| Key agreement | Kpeɖea gakotokuwɔwɔwo be woaɣaɣla didienu nyatakaka na nuƒoƒoɖoɖola | Ele be woakpɔe nyuie le quantum ŋutega ƒe ɖoɖo me |

Quantum kɔmputa si le ŋusẽ geɖe ŋutɔ ate ŋu axe aʋa ɖe asidede mɔ̃nu geɖe siwo wozãna egbea ŋu, eye elliptic-curve asidede agbalẽ tewo hã le eme. Esia le vevie elabena asidede agbalẽ te nye nu si na network la nya be gaɖoɖo aɖe si tɔa ƒe futi nyuie wòɖe asi le eŋu.

Hash functions le mɔ̃nu bubu me. Grover ƒe algorithm ate ŋu adzro ŋu ɖe brute force me, gake womebu hash functions abe mɔ̃nu ma ke me o. Kpɔɖeŋu ɖoɖo siwo le dedie wu ate ŋu akpe ɖe ŋu.

## Nu Ka Nye Quantum Megbe Cryptography?

Quantum megbe cryptography nye cryptography si wòwɔ ɖe eme be wòalé dedie le kɔmputa siwo menye quantum o kple quantum kɔmputa siwo ava le ŋgɔ me ƒe ŋkume.

Esia fia be cryptography la zãa quantum kɔmputa o. Efia be ɖoɖo la dzia ɖe nu matematik bubuwo siwo le vevie ŋu.

Le 2024 me la, NIST ɖe quantum megbe standard siwo wowɔ mlɔetɔ la ɖe go:

- **ML-KEM** hena key ɖoɖo
- **ML-DSA** hena digital asidede agbalẽ tewo
- **SLH-DSA** hena hash dzi digital asidede agbalẽ tewo

Standard siawo nye mɔ̃kpɔɖeŋu gã, gake blockchain mate ŋu atrɔ algorithm ɖeka ɖe bubu dzi le zã ma me o. Gbengbɔgblɔ ɖi ƒe sewo, gakotokuwɔwɔwo, asikplɔwo dzra mɔ, gaɖoɖowo ƒe lolome, adzɔwo, kple ɣaɣla la katã ele be woakpɔ wo ŋu.

## Ale Si Quantum Ŋutega Nya Le ɖoɖonu Dzi

Mɔ bɔbɔe aɖe si míate ŋu asusu ŋutega la le:

1. Dɔwɔla wɔa futi ƒe ƒuƒoƒo.
2. Public key alo asidede nyatakaka ate ŋu ade ɖoɖonu dzi.
3. Quantum aʋatsɔ̃ŋutɔ si ava le ŋgɔ me ate ŋu azã nyatakaka public sia be wòanya private key.
4. Ne ga le futi ma teƒe dzi yeti, woate ŋu axe aʋa ɖe eŋu.

Transparent blockchainwo ɖea nyatakaka geɖe ɖe go le wo ƒe ɖoɖo nu. Gaɖoƒe ƒe dzesiwo, agbɔsɔsɔ, kple gaɖoɖo ƒe kadodo le public me. Public key nyatakaka hã ate ŋu afia ɖe asi ne wosɔa ga.

Esia nye nu vevi si ta gaɖoƒe ƒe dzesi zãzã bubue nye nu vɔ̃. Zãzã bubue naa be amewo ate ŋu akpɔ kadodo geɖe le nyatakaka me egbea, eye wònaa aʋatsɔ̃ŋutɔ siwo ava le ŋgɔ me nyatakaka xoxo geɖe be woate ŋu ade dzodzro.

## Nu Ka Vovototo Le Zcash Me?

Zcash ɖea transparent kple ɣaɣla gaɖoɖowo katã kpena ɖe ŋu.

Transparent Zcash dzea abe Bitcoin ƒe blockchain zãzã public ene. Gaɖoƒe ƒe dzesiwo, agbɔsɔsɔwo, kple gaɖoɖowo ƒe kadodo le public me.

ɣaɣla Zcash vovo. Gaɖoɖo ɣaɣla zãa zero-knowledge ɖaseɖigbalɛwo be network la ate ŋu akpɔe ɖa be gaɖoɖo la le sewo nu, eye womefia dɔwɔla, nuƒoƒoɖoɖola, alo agbɔsɔsɔ la o.

Esia naa Zcash ɣaɣla ƒe viɖe vevi:

- Wotsɔa gaɖoɖo nyatakaka si wotsɔa ɖe go na ame sia ame la ƒe agbɔsɔsɔ ɖe anyi.
- Ne wode le ɣaɣla me la, amewo mekɔa fexexe public ƒe kadodoƒe o.
- Ɣeyiɣi siwo le ŋgɔ me kpɔla la ƒe nyatakaka public si wòate ŋu adzro le ŋu la su.
- Selective disclosure ate ŋu adzɔ to nukpɔsafuiwo me, esia meɖea asi le record siwo le public me le woƒe ɖoɖo nu o.

Gake ɣaɣla Zcash mefia quantum megbe le eɖokui me o. Gaƒuƒoƒo ɣaɣla la dzia ɖe cryptography nyateƒe aɖewo ŋu. Fexexe ɖoɖo, didienu adzɔgbeɖeɖewo, gaɣaɣla ɖeɖe dzesiwo, ɖaseɖigbalɛ mɔ̃nuwo, ɣaɣlaŋlɔŋlɔ, kple gakotoku ƒe futiwo katã ele be woakpɔ wo ŋu nyuie.

Nu vevi si wòle:

> ɣaɣla zãzã tsɔa nu si le public me la ƒe agbɔsɔsɔ ɖe anyi, gake Zcash hiã quantum megbe trɔtrɔ si wowɔ ɖe ŋutilã.

## Zcash Ŋutega Ƒe Nyaɖoɖo

| Akpa | Gɔmesese bɔbɔe | Quantum megbe nudzɔdzɔ |
| --- | --- | --- |
| Transparent gaɖoƒe ƒe dzesiwo | Gaɖoƒe ƒe dzesiwo kple fexexe ƒe kadodoƒe le public me | Ŋutega abe blockchain transparent bubuwo ene |
| Fexexe ɖoɖo | ɖaseɖigbalɛ be dɔwɔla ate ŋu asɔ ga | Ele be woatrɔ asidede mɔ̃nuwo alo woaɖo mɔ̃nu yeye dzi |
| Didienu ɣaɣla | Ga si le didienu me le gaƒuƒoƒo ɣaɣla me | Akpa aɖewo ate ŋu ahiã nyateƒe yeye alo gakpɔkpɔ dɔwɔnuwo |
| zk-SNARKs | ɖaseɖigbalɛwo be gaɖoɖo ɣaɣla la le sewo nu | Ele be woakpɔ ɖaseɖigbalɛ mɔ̃nu ƒe nyateƒe ŋu |
| Gakotoku ƒe dzodzro | Ale si gakotokuwɔwɔwo kpɔa didienu siwo woɣo ɖe wo ŋu eye woɣaɣla wo | Ele be woakpɔ key agreement kple didienu ɣaɣla ŋu |
| Mɔ̃trɔtrɔ | Ga si le mɔ̃nu dedie wu dzi tsɔtsɔ | Ele be wòakpɔ ga buɖiɖi kple ɣaɣla nu fukpekpe ŋu |

## Ale Si Zcash Le Ŋgɔkpɔŋu Wɔm

### Zcash Le Network Ƒe Mɔ̃trɔtrɔ Ƒe Ɖoɖo Si Wole

Zcash trɔ eƒe cryptography va yi. Sapling na gaɖoɖo ɣaɣla zãzã bɔbɔe wu. NU5 kplɔ Orchard, Unified Addresses, kple Halo 2 va.

Esia le vevie elabena quantum megbe dedinɔnɔ menye software patch ƒe kɔkɔ o. Ehiã network mɔ̃trɔtrɔ siwo woɖo ɖe anyi, gakotoku trɔtrɔwo, dzodzro nyuie, kple ɣeyiɣi si amewo ate ŋu atrɔ.

Zcash xoxo ƒe mɔ̃trɔtrɔwo ɖea fia be ecosystem la nya ale si wòatrɔ cryptography xoxo ɖe mɔ̃nu yeye dzi.

### Halo Kple Orchard Ɖe Nyateƒe Xoxo Ƒe Agbɔsɔsɔ ɖe Anyi

Halo 2 nye nu si Orchard zãna, eye nye Zcash ƒe gaƒuƒoƒo ɣaɣla yeyetɔ. Trɔtrɔ vevi aɖe nye be Halo ɖe trusted setup hiãhiã ɖa le Orchard ɖaseɖigbalɛ mɔ̃nu la.

Esia menye nu ve si nye quantum megbe dedinɔnɔ o. Eya hã le vevie elabena wòfia be ne mɔ̃nu nyuie wu li la, Zcash ate ŋu atsɔ cryptography ƒe dɔwɔnu gãwo atrɔ.

### ZIP 2005 Tsɔa Ŋku Ɖo Quantum Ƒe Gakpɔkpɔ Ŋu

ZIP 2005 ƒe ŋkɔe nye "Orchard Quantum Gakpɔkpɔ." Etsɔa trɔtrɔwo ɖoɖo siwo le be woakpe ɖe Orchard dɔwɔla geɖewo be woagakpɔ alo woatrɔ ga ne quantum aʋaŋu ɖe nyateƒe xoxo aɖewo ŋu va nɔ dɔwɔwɔm.

Gakpɔkpɔ menye quantum megbe dedinɔnɔ blibo o. Eya ƒe afɔdi le kpɔkpɔ me, gake wòle vevie:

- Quantum megbe dedinɔnɔ blibo dzia ɖe quantum aʋaŋu ƒe dɔwɔwɔ ŋu be woagbe.
- Gakpɔkpɔ naa ame nyateƒeawo mɔ nyuie wu ne cryptography xoxo la megbɔ dedie o.

Ne wòle gɔmedzedze me la, susuae abe tsi tsɔtsɔ ƒe mɔ̃ kpɔɖeŋu ene. Emegbɔa xɔ me katã o, gake wòkpena ɖe amewo be woaɖe le xɔ xoxo la me dedie ne agbalẽfuti xoxo la megbɔ ŋusẽ o.

Ironwood (NU6.3) ɖe didienu siwo woate ŋu akpɔ wo ɖa le quantum ŋutega me la ɖe go abe lẽ ene. Esia naa gaƒuƒoƒo ɣaɣla ZEC ƒe tɔwo ƒe geɖe la mɔ be woagakpɔ, ne elliptic-curve nyateƒe siwo wòdzia ɖo la megbɔ dedie o, esi wole mɔ̃nu quantum megbe si ava le edziedzi me la wɔm.

### Bonsai: NEAR-ɣeyiɣi Ƒe Quantum Megbe Asidede agbalẽ tewo Hena Gaƒuƒoƒo Transparent

Le 2026 ƒe December ƒe gɔmedzedze me la, Zakura (Zcash ƒe full-node project si Project Tachyon kple Valar Group wɔ la) kplɔ **Bonsai**, asidede quantum megbe mɔ̃nu si woɖo ɖe Zcash ƒe gaƒuƒoƒo transparent ŋu ɖe go.

Bonsai nye 160-bit dedie ƒe mɔ̃nu si tso SPHINCS ƒe hash dzi asidede family me (technical identifier ZPQ-SHA2-160). Wowɔe ɖe NIST ƒe SLH-DSA standard (FIPS 205) ƒe susuwo dzi, gake wowɔ parameters la ɖe blockchain zãzã ŋu. Nu veviwoe nye:

- Public key ƒe lolome: byte 40
- Asidede ƒe lolome: byte 7,812 (esɔ abe standard parameter set aɖewo ƒe afã ene)
- Asidede wɔwɔ ŋusẽ le asikplɔwo dzra mɔ kple mɔbail dɔwɔnuwo dzi
- Mɔ̃nu eve: mɔ̃nu si dze na dɔwɔla ɣesiaɣi kple asikplɔwo dzra mɔ (si kpena ŋu na asidede miliɔ geɖe le key ɖeka dzi) kple mɔ̃nu si le volume gã me na gatrɔƒewo, nukuku gaƒuƒoƒowo, kple dɔwɔnu bubu aɖewo

Zakura gblɔ be eƒe taɖodzinu nye be woatsɔ Bonsai aɖe Zcash me le kwasiɖa geɖe me. Gbe ma ke si wode announcement la ɖe go la, amegbetɔwo gblɔ be gbegbɔgblɔ ɖi gã le dɔwɔla kple cryptography nyalawo dome le ecosystem la katã be woaɖo SPHINCS-ƒe mɔ̃nu abe Bonsai ene le 2026 ƒe December me.

**Nya veviwo le ɣeyiɣi si nye egbea ŋu**: Bonsai nye ŋutinyanu proposal. Le 2026 ƒe December ƒe gɔmedzedze me la, mɔ̃nu la mekpɔ formal security ɖaseɖigbalɛ o, external review si le mɔ̃nu nu o, ZIP menɔ o, eye activation height hã menɔ o. Ne wodae ɖo vɔ hã la, transparent tɔwo ele be woatrɔ ga ɖe gaɖoƒe ƒe dzesi yeye siwo Bonsai kpɔa ŋu wo ŋutɔ; mɔ̃trɔtrɔ la mekpɔa ga transparent xoxo la ŋu le eɖokui me o.

Bonsai ɖoa ŋku ɖe gaƒuƒoƒo transparent ƒe ŋutega ŋu (elliptic-curve asidede agbalẽ tewo) le ɣeyiɣi si sɔ kpuie me. Mèkpɔa gaɖoɖo ɣaɣla ŋu o.

### Epoch: Quantum Megbe Cryptography Si Ava Le Edziedzi Me Hena Zcash Ɣaɣla

Le 2026 ƒe October me la, Shielded Labs ɖe **Epoch** project ɖe go. Project sia kɔ ŋutinyanu kple mɔ̃ ƒe dɔwɔwɔ be woawɔ quantum megbe cryptography si dze dɔ wɔwɔ gã kple dedie xoxoe hena Zcash.

Epoch ƒe taɖodzinu nye be wòawɔ Zcash si dze ŋgɔ be quantum kɔmputa, AI si wòate ŋu awɔ nu geɖe, hacker siwo le aʋatsɔ̃ŋutinya ŋu, kple dziƒo ƒe amesiwo le aʋaŋu dɔwɔm la me. Project la di be wòakpɔ cryptography implementation si dze dɔwɔwɔ me va 2027 ƒe nuwuwu, si naa dedie ƒe bits 128 hena ɣaɣla nyatakaka kple nyateƒe, dzia ɖe nyateƒe siwo menye geɖe o, eye woate ŋu ase wo ŋu, kple formal verification. Wòle be wòakpe ɖe dɔwɔwɔ bubuwo ŋu (Project Tachyon hã le eme), eye wòana quantum ƒe ɣeyiɣi siwo menya ɖo o ƒe nya la wòagbe vevie le Zcash dɔwɔla ƒe ga kple ɣaɣla ŋu.

Epoch cryptography team la me Ulrich Haböck (Chief Cryptographer), Luke Edwards, kple Suyash Bagad le.

### Project Tachyon Tsɔa Ŋku Ɖo Protocol Ƒe Trɔtrɔ Gãwo Ŋu

Project Tachyon nye Zcash mɔ̃trɔtrɔ proposal si wòtsɔ ŋku ɖo gãwɔwɔ, sync, kple state ƒe agbɔsɔsɔ ŋu. Eƒe public website gblɔ be proposal la di be wòatrɔ gaɖoɖowo ƒe lolome ɖe anyi, wòadzra validator state ƒe agbɔsɔsɔ ɖe anyi, eye wòakpɔ quantum megbe ɣaɣla blibo abe nudzɔdzɔ ene.

Elabena Tachyon nye proposal, eya la dzia ɖe mɔ̃ ƒe dɔwɔwɔ, review, kple amewo ƒe approval ŋu hafi wòava dɔwɔwɔ me. Ele be wòabu edzi abe Zcash ƒe ŋutinyanu kple mɔ̃trɔtrɔ si le dɔwɔwɔm la ƒe akpa ene, menye nu si dɔwɔla zãna egbea o.

### Ŋutinyanu Kple Standardwo Le Ɖoɖo Wɔm

Cryptography ƒe dɔwɔwɔ gã la hã le mɔ̃trɔtrɔ wɔm. NIST ƒe quantum megbe standardwo naa algorithm wɔla mɔ̃nu nyuie wu hena asidede agbalẽ tewo kple key ɖoɖo. Zero-knowledge ŋutinyanuwɔla le ɖaseɖigbalɛ mɔ̃nu siwo ate ŋu alé quantum nyateƒeawo me ɖoƒe ŋu dzodzro wɔm.

Zcash ate ŋu adzro nu vevi aɖewo tso dɔwɔwɔ sia me, gake ele be wòatrɔ wo ɖe blockchain ɣaɣla ƒe nyawo ŋu.

## Quantum Megbe Mɔ̃trɔtrɔ Ƒe Mɔnu Siwo Ate Ŋu Ava

### Quantum Megbe Fexexe Ɖoɖo

Zcash ate ŋu ahiã fexexe ɖoɖo si medzia ɖe asidede mɔ̃nu si quantum ate ŋu abui ŋu o.

Esia ate ŋu azã quantum megbe asidede agbalẽ tewo, asidede agbalẽ te eve siwo wɔa dɔ kpena, alo mɔ̃nu bubu. Mɔ̃nu si wɔa dɔ kpena zãa classical kple quantum megbe kpɔkpɔwo katã le trɔtrɔ ɣeyiɣi me, ale be ɖoɖo la medzia ɖe nyateƒe ɖeka pɛ dzi o.

Nyaŋu la nye lolome kple vevie. Quantum megbe asidede agbalẽ tewo ate ŋu asɔ wu asidede agbalẽ tewo siwo wozãna egbea, si ate ŋu atrɔ gaɖoɖo ƒe lolome, bandwidth, adzɔwo, mɔbail gakotokuwɔwɔwo, kple asikplɔwo dzra mɔ.

Bonsai nye kpɔɖeŋu si dze ŋgɔgbɔna le mɔ̃ sia ŋu, eye wòzãa gaƒuƒoƒo transparent: hash dzi asidede mɔ̃nu si wowɔ ɖe eme be wòawɔ asidede le asikplɔwo dzra mɔ dzi, eye asidede ƒe lolome le ɖoɖonu dzi nɔ ŋutɔ.

### Gaɖoƒe Ɖoɖo Yeye Kple Futi Ƒe Lolome

Cryptography yeye hiãa futi kple gaɖoƒe ƒe dzesi yeye ɣesiaɣi. Ele be wòana dɔwɔla mɔ si gbɔmee wòatrɔ tso lolome xoxo dzi ɖe lolome dedie wu dzi.

Ele be mɔ̃trɔtrɔ la nɔ bɔbɔe le gakotokuwɔwɔwo me. Dɔwɔla geɖe mele be woase cryptography ƒe nya ɖesiaɖe gɔme hafi woanɔ dedie o.

### Mɔ̃trɔtrɔ Si Ɖea ɣaɣla kpɔ

Mɔ̃trɔtrɔ le ŋu vevie na Zcash. Ne dɔwɔla geɖe trɔ ga tso gaƒuƒoƒo xoxo me ɖe gaƒuƒoƒo yeye me le mɔnu siwo fia le public me, mɔ̃trɔtrɔ la ŋutɔ ate ŋu ɖe nyatakaka ɖe go.

Mɔ̃trɔtrɔ ƒe ɖoɖo nyuie ele be wòakpɔ:

- Dɔwɔla ƒe ga
- Dɔwɔla ƒe ɣaɣla
- Gakotokuwɔwɔ ƒe kadodo
- Gatrɔƒe ƒe kpekpeɖeŋu
- Asikplɔwo dzra mɔ ƒe kpekpeɖeŋu
- Network consensus ƒe dedinɔnɔ

### Quantum Megbe Ɖaseɖigbalɛ Mɔ̃nu Ƒe Dzodzro

Asidede agbalẽ tewo trɔtrɔ pɛ koe meɖu nu ɖe eme o. Zcash ƒe ɣaɣla mɔ̃nu hã dzia ɖe zero-knowledge ɖaseɖigbalɛwo kple adzɔgbeɖeɖe ŋu.

Mɔ̃yeye dɔwɔwɔ ate ŋu ahiã be woakpɔ alo woatrɔ:

- zk-SNARK ƒe nyateƒe
- Polynomial adzɔgbeɖeɖewo
- Fiat-Shamir ƒe challenge hashwo
- Didienu adzɔgbeɖeɖewo
- Gaɣaɣla ɖeɖe dzesi ƒe wɔwɔ
- Merkle tsitsi ƒe nyateƒe
- Didienu ɣaɣla kple nukpɔsafui ƒe dɔwɔwɔ

Akpa aɖewo ate ŋu adze ne woatrɔ parameters. Akpa bubuwo ate ŋu ahiã mɔ̃nu yeye. Project abe Epoch ene tsɔ ŋku ɖo ɣaɣla ƒe fukpekpe siwo ava le edziedzi me ŋu.

## Kpɔɖeŋuwo Na Gɔmedzedze

### Kpɔɖeŋu 1: Agbalẽfuti Xoxo

Bu eɖokui be kadzo aɖe li si li ƒe futi dedie egbea. Dɔwɔnu yeye si woatsɔ adi le ŋgɔ me ate ŋu aʋu futi xoxo ma kabakaba.

Quantum megbe cryptography le abe wòatrɔ futi la ɖe ɖoɖo si dɔwɔnu yeye la megbɔ ate ŋu abui o ene.

Hena blockchain la, futi trɔtrɔ sesẽ elabena gakotoku ɖesiaɖe, ɣaɣla dzesi ŋɔŋlɔ ɖesiaɖe, gatrɔƒe kple asikplɔ dɔwɔnu ɖesiaɖe ele be woase ɖoɖo yeye la gɔme.

### Kpɔɖeŋu 2: Ɖoƒe Si Wotsɔa Fexexe Ƒe Agbalẽwo Ɖoa

Transparent blockchain ƒe nyatakaka le abe wòatsɔ fexexe ƒe agbalẽ ɖesiaɖe ade ɖoƒe public la me le ɣeyiɣi mavɔ me ene. Ne ame aɖeke mate ŋu ase nuwo ƒe mɔnuwo katã egbea hã la, dɔwɔnu siwo ava le ŋgɔ me ate ŋu ase nu geɖe.

ɣaɣla Zcash tsɔa kpɔ be wòagbe fexexe ƒe agbalẽ siawo tsɔtsɔ ɖe go le gɔmedzedze me. Esia kpena ɖe ɣaɣla si ava le ɣeyiɣi didi me ŋu, gake ele be woakpɔ futi si kpɔa gaƒuƒoƒo ɣaɣla la ŋu le quantum ƒe ŋgɔkpɔŋu me.

### Kpɔɖeŋu 3: Tsi Ƒe Mɔ

Gakpɔkpɔ le abe tsi ƒe mɔ woɖo ɖo hafi dzo va ene. Èle mɔ be mèhiãe o, gake wòle dedie ŋutɔ be woaɖo eŋu do ŋgɔ wu ne wòana dɔwɔ le dzɔgbevɔ̃ me.

ZIP 2005 de eƒe susu ɖe Orchard didienuwo ŋu.

## Nu Si Dɔwɔla Ate Ŋu Awɔ Egbea

Dɔwɔla mele be woabu vɔvɔ̃ o. Quantum kɔmputa gã siwo ate ŋu abui blockchain cryptography si woda ɖo dɔwɔwɔ me la menɔ egbea o.

Nɔnɔme nyuiwo kpena ŋu:

- Ne wòate ŋu la, zãa ɣaɣla Zcash.
- Gbe gaɖoƒe ƒe dzesi zãzã bubue.
- Dzra gakotokuwɔwɔwo yeyee.
- Kpɔ Zcash network mɔ̃trɔtrɔ ƒe nyagblɔɖiwo.
- Ɖo ŋku ɖe ZIPwo kple gakotoku ɖoɖo ŋu tso gakpɔkpɔ alo mɔ̃trɔtrɔ ŋu.
- Mebusu transparent dɔwɔwɔ abe nu si le ɣaɣla me ene o.
- Meɖo ga ɖe mɔ bubu dzi le nya siwo ɖe asi le ŋu ta o; lɔ̃ ŋgɔkpɔŋu si tso Zcash mɔ̃ ƒe ɖoɖoŋlɔla kple gakotoku teamwo gbɔ la.

## Nyaŋuwo

Quantum megbe mɔ̃trɔtrɔwo sesẽ na blockchain ɖesiaɖe.

Nyaŋu siwo doa dzesi le eme:

- Futi kple asidede agbalẽ te siwo ƒe lolome le gã
- Gaɖoɖo siwo ƒe lolome le gã
- Dzodzro vevie ƒe adzɔ si le gã
- Bandwidth zãzã si le gã
- Security dzodzro yeye
- Asikplɔwo dzra mɔ ƒe kpekpeɖeŋu
- Mɔbail gakotoku ƒe dɔwɔwɔ ŋusẽ
- Gatrɔƒe kple asikplɔ dɔwɔwɔ ƒe kadodo
- ɣaɣla nu fukpekpe le mɔ̃trɔtrɔ me
- Amewo ƒe gbegbɔgblɔ ɖi ɖe consensus ƒe trɔtrɔwo ŋu

Hena Zcash la, nya sesẽtɔ menye ga didi si wòate ŋu asɔ ɣesiaɣi koe o. Nya sesẽtɔe nye ga sɔsɔ si menye be wòagblẽ ɣaɣla si na Zcash vovo.

## Nya Ƒe Nufiafia

Quantum kɔmputa ate ŋu axe aʋa ɖe cryptography si blockchainwo zãna la ƒe akpa aɖewo ŋu le ŋgɔ me. Quantum megbe cryptography nye mɔ si ava le ɣeyiɣi didi me, gake ele be woaɖoe ɖo nyuie.

Zcash menye quantum megbe blibo egbea o. Gake Zcash le ŋusẽ vevi aɖewo si: gaɖoɖo ɣaɣla ɖea nu si le public me la ƒe agbɔsɔsɔ ɖe anyi, network la ƒe nyawo tso cryptography mɔ̃trɔtrɔwo wɔwɔ ŋu le, eye ŋutinyanu kple proposal siwo le egbea, siwo kpena ŋu me ZIP 2005 / Ironwood gakpɔkpɔ, Bonsai ƒe asidede ɖe ga transparent ŋu, Project Tachyon, kple Epoch project la, katã tsɔ ŋku ɖo quantum ŋutega siwo ava le ŋgɔ me ŋu.

Ne wòle gɔmedzedze me la, susu vevi la bɔbɔe: ɣaɣla egbea tsɔa nyatakaka si ate ŋu afia le ŋgɔ me la ƒe agbɔsɔsɔ ɖe anyi, eye mɔ̃trɔtrɔ si woɖo ɖo nyuie ate ŋu akpe ɖe Zcash be wòatrɔ ɖe quantum-ɣeyiɣi dedinɔnɔ si le ŋusẽ wu dzi, eye meɖea zãzã bɔbɔe ŋu o.

## Nyatakaka Ƒe Axa

- [Zcash Quantum Megbe?](/zcash-tech/is-zcash-post-quantum) - Nu ka Ironwood trɔ, nu ka le public me, kple ɣeyiɣi ƒe status table
- [Gaƒuƒoƒo ɣaɣla](/using-zcash/shielded-pools) - Ale si Zcash gaɖoɖo ɣaɣla kpɔa gaɖoɖo ƒe nyawo
- [Halo](/zcash-tech/halo) - Zcash ƒe ɖaseɖigbalɛ mɔ̃nu si menye trusted setup o
- [ZKP kple zk-SNARKs](/zcash-tech/zk-snarks) - Ale si zero-knowledge ɖaseɖigbalɛwo wɔna le Zcash me
- [Nukpɔsafuiwo](/zcash-tech/viewing-keys) - Ale si nyatakaka tɔxɛ ɣaɣla zãa le Zcash ɣaɣla me
- [Zcash Nu dzra ɣaɣla](/zcash-tech/zcash-shielded-assets) - Nu dzra ɣaɣla siwo ava le ŋgɔ me kple nu dzra tɔxɛ ƒe kpekpeɖeŋu

## Nyatakaka Ƒe Dzɔɖɔɖo

- [NIST: Quantum megbe ɣaɣla standard siwo wòwɔ mlɔetɔ](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [NIST ƒe Quantum Megbe Cryptography Project](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [ZIP 2005: Orchard Quantum Gakpɔkpɔ](https://zips.z.cash/zip-2005)
- [Project Tachyon](https://tachyon.z.cash/)
- [Bonsai (Zakura proposal)](https://bonsai.zakura.com/)
- [Epoch: Cryptography Si Woawɔ ɖe Ŋgɔkpɔŋu Na Zcash (Shielded Labs)](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf)
- [Halo 2 Book](https://zcash.github.io/halo2/)
