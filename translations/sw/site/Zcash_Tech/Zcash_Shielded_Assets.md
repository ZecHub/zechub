<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>
# Zcash Mali za Faragha [Shielded Assets]

## Muhtasari

Zcash Mali za Faragha (ZSA) ni kiendelezi cha itifaki kinachopendekezwa ambacho kingeruhusu mali **nyingine isipokuwa ZEC** — sarafu thabiti [stablecoins], tokeni za utawala, au mali yoyote maalum — kuwepo ndani ya bwawa la faragha la Zcash, huku mtumaji, mpokeaji na kiasi vikiwa vya faragha.

- **Ni nini:** Mali maalum za mtindo wa ERC-20, lakini zikiwa za faragha kwa chaguomsingi.
- **Nani anayeijenga:** [QEDIT](https://qed-it.com/), kwa ruzuku kutoka kwa Zcash Foundation, kwa ushirikiano na Electric Coin Company.
- **Jinsi ilivyobainishwa:** [ZIP 226](https://zips.z.cash/zip-0226) (uhamisho na uchomaji) pamoja na [ZIP 227](https://zips.z.cash/zip-0227) (utoaji).
- **Hali:** Bado haijawekwa kwenye mainnet. NU7 iliwashwa tarehe 6 Novemba 2026 bila ZSA: [ZIP 259](https://zips.z.cash/zip-0259), inayoorodhesha kila kitu ambacho NU7 husambaza, haijumuishi ZIP 226 au ZIP 227. Hakuna tarehe ya kuwashwa kwa ZSA iliyowekwa.
- **Ada:** Hulipwa kwa ZEC kila wakati, bila kujali mali inayohamishwa.

---

## Maelezo ya Msingi

Zcash Mali za Faragha (ZSA) ni uboreshaji unaopendekezwa wa itifaki ya Zcash ambao ungewezesha kuunda, kuhamisha na kuchoma mali maalum kwenye mnyororo wa Zcash.

Ikiwa unaifahamu kiwango cha tokeni cha [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) kwenye blockchain ya Ethereum, ZSA zinahusiana na Zcash kama tokeni za ERC-20 zinavyohusiana na Ethereum.

Zcash Mali za Faragha zingewezesha kuunda tokeni maalum kwenye blockchain ya Zcash, na hivyo kuruhusu tokeni nyingine isipokuwa [ZEC](/guides/using-zec-privately) kunufaika na kutotambulika na faragha ya miamala ya faragha kwenye blockchain ya Zcash.

Matumizi makuu yanayowezekana ya ZSA ni kutoa sarafu thabiti kwenye itifaki ya Zcash. Sarafu thabiti ni sarafu za kidijitali ambazo thamani yake hufungamanishwa na sarafu ya kawaida, kama vile Dola ya Marekani au Euro. Kwa sasa, baadhi ya sarafu thabiti zinazosambazwa kwa wingi zaidi ni tokeni za ERC-20 kama vile [USDC](https://www.circle.com/en/usdc) na [Dai](https://docs.makerdao.com/).

Matumizi mengine yanayowezekana ya ZSA ni kutoa tokeni za utawala. Kwa mfano, ZecHub (mchapishaji wa wiki hii) ni Shirika Huru Lililogatuliwa (DAO), na linaweza kuunda na kuwapa wanachama wake ZSA ya kupigia kura mapendekezo na maamuzi ya utawala.

ZSA zinatengenezwa na [QEDIT](https://qed-it.com/), kwa ruzuku kubwa kutoka kwa [Zcash Foundation](/zcash-organizations/zcash-foundation) kwa ushirikiano na [Electric Coin Company](/zcash-organizations/electric-coin-company). Mradi bado uko katika hatua ya maendeleo. Taarifa za maendeleo huwekwa kwenye jukwaa la Zcash, kwenye [mjadala wa awali wa kila mwezi](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153) na kwenye [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) mpya zaidi. [maombi ya ruzuku ya ZSA](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/) ya QEDIT yanapatikana kwenye tovuti ya ruzuku ya Zcash Foundation.

---

## Taswira / Mfano

### Bahasha iliyofungwa

Hebu fikiria muamala wa faragha wa Zcash kama bahasha ya kawaida iliyofungwa na kuwekwa kwenye sanduku la posta la umma. Mtu yeyote anaweza kuona kuwa bahasha imetumwa. Hakuna anayeweza kuona aliyeituma, anayeichukua, au kilicho ndani yake — na kila bahasha inafanana kabisa na nyingine zote.

Kwa sasa, bahasha kwenye mtandao wa Zcash inaweza kubeba kitu kimoja tu: ZEC.

ZSA haibadilishi bahasha. Inabadilisha **kile kinachoruhusiwa kuwekwa ndani yake**. Baada ya ZSA, bahasha hiyo hiyo iliyofungwa inaweza kubeba sarafu thabiti, tokeni ya utawala ya DAO, au pointi ya uaminifu ya kampuni — na kwa mtu anayeitazama kwa nje, bado itaonekana sawa kabisa na bahasha nyingine yoyote kwenye mtandao.

Jambo moja la kukumbuka: **gharama ya posta hulipwa kwa ZEC kila wakati**, bila kujali kilicho ndani ya bahasha.

### Mambo ambayo mtu wa nje anaweza kuona

| Mtazamaji anaweza kuona... | ERC-20 kwenye Ethereum | ZSA kwenye Zcash |
| --- | --- | --- |
| Nani aliyeituma | Wazi kwa umma | Ya faragha |
| Nani aliyeipokea | Wazi kwa umma | Ya faragha |
| Kiasi kilichohamishwa | Wazi kwa umma | Cha faragha |
| Salio la kila mtu | Wazi kwa umma | Ya faragha |
| Jumla ya kiasi cha mali kilichopo | Wazi kwa umma | **Wazi kwa umma — kwa makusudi** |
| Sarafu inayotumika kulipa ada | ETH | ZEC |

### Kwa nini mstari wa jumla ya kiasi si hitilafu

Mistari miwili ya mwisho kwenye jedwali ndiyo inayoifanya ZSA ivutie.

ZIP 227 huweka **utoaji wazi kwa umma** kwa makusudi, ili kiasi cha kila mali kinachosambazwa kiweze kufuatiliwa kwenye mnyororo. Umiliki wa mtu binafsi na malipo ya mtu binafsi hubaki kuwa ya faragha; jumla ya idadi ya tokeni zilizopo haifichwi.

Kwa mtoaji wa sarafu thabiti, mchanganyiko huo ndio lengo, wala si maelewano ya lazima. Akiba inaweza kukaguliwa dhidi ya kiasi kilichopo kinachoweza kuthibitishwa hadharani, huku watumiaji wa tokeni wakiweka salio na malipo yao kuwa ya faragha.

### Mali moja, utambulisho mmoja

Kila mali hupata **Kitambulisho cha Kipekee cha Mali**, kinachotokana na ufunguo wa utoaji wa mtoaji pamoja na maelezo ya maandishi kuhusu mali hiyo. Watoaji wawili tofauti hawawezi kutoa kitambulisho kilekile, na kutengeneza au kubadilisha mali kunahitaji idhini ya kriptografia kutoka kwa mtoaji wake. Kwa mfano wa bahasha: mtu yeyote anaweza kutuma bahasha, lakini ni mnanaa unaomiliki mali fulani pekee unaoweza kuchapisha zaidi ya mali hiyo.

---

## Uchambuzi wa Kina

### Onyesho la ZSA kwenye Zebra

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="Onyesho la ZSA kwenye Zebra" className="w-full aspect-video"></iframe>
</div>

**Endesha onyesho mwenyewe!**

Nakili hazina ya zcash-tx-tool: [https://github.com/QED-it/zcash_tx_tool](https://github.com/QED-it/zcash_tx_tool)

### Mapendekezo ya Uboreshaji ya Zcash (ZIPs)

- [ZIP 226](https://zips.z.cash/zip-0226): Uhamisho na Uchomaji wa Mali za Faragha za Zcash
- [ZIP 227](https://zips.z.cash/zip-0227): Utoaji wa Mali za Faragha za Zcash
- [ZIP 230](https://zips.z.cash/zip-0230): Muundo wa Muamala wa Toleo la 6

> **Dokezo kuhusu ZIP 230:** ZIP 230 imeondolewa tangu wakati huo na haitasambazwa. Muamala wa toleo la 6 sasa unafafanuliwa na [ZIP 229](https://zips.z.cash/zip-0229). Tazama ilani iliyo juu ya ukurasa wa [ZIP 230](https://zips.z.cash/zip-0230).

ZIP 226 hufafanua itifaki ya OrchardZSA — kiendelezi cha itifaki ya Orchard kinachowezesha uhamisho na uchomaji wa mali maalum. ZIP 227 hufafanua jinsi mali hizo zinavyoundwa, na lazima itekelezwe pamoja na ZIP 226 pekee.

### Hali ya mradi

Kutoka kwenye mjadala wa ruzuku ya [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732):

| Tarehe | Taarifa |
|---|---|
| 22 Desemba 2025 | Zcash Community Grants iliidhinisha pendekezo na kuomba taarifa za kila mwezi |
| 2 Februari 2026 | Timu ilieleza kuwa testnet yao ya node moja ilikuwa imekamilika kwa vipengele vyote, ikijumuisha utoaji, uhamisho, uchomaji na ukamilishaji |
| Machi hadi Aprili 2026 | Ukaguzi wa msimbo wa mabadiliko ya Orchard uliendelea, huku maoni ya mkaguzi wa ECC yakijibiwa |

Taarifa ya hivi karibuni kwenye mjadala huo ina tarehe ya 1 Aprili 2026. Haitoi tarehe ya kuwashwa wala kueleza jinsi OrchardZSA inavyohusiana na Ironwood. Orchard imekuwa ya matumizi ya kutoa pekee tangu tarehe 28 Julai 2026, kwa hiyo angalia mjadala huo ili kupata taarifa mpya kabla ya kutegemea mpango wowote.

### Pendekezo la Ruzuku ya ZSA

Pendekezo la Mali za Faragha (ZSA/UDA) liliwasilishwa na timu ya [QEDIT](https://qed-it.com/) ili kujenga mali za faragha za jumla kwenye blockchain ya Zcash. Kwa kawaida mali hizi huitwa Mali Zilizobainishwa na Mtumiaji (UDA) au Mali za Faragha za Zcash (ZSA).

Kwa pendekezo hili, timu ya [QEDIT](https://qed-it.com/) inapanga kuleta DeFi kwenye mfumo ikolojia wa Zcash na, wakati huohuo, kuwezesha matumizi ya teknolojia bora zaidi ya faragha ndani ya mfumo ikolojia uliopo wa DeFi. Katika kura ya maoni, timu iliuliza na jumuiya ikajibu kuwa [mali za faragha za jumla (ZSA/UDA) ndicho kipengele kinachoombwa zaidi kwa sasa](https://twitter.com/BenarrochDaniel/status/1428327864034791429).

Mapendekezo haya yanafuata kitaalamu vipimo vya [Zcash Pendekezo la Uboreshaji (ZIP)](https://zips.z.cash/zip-0000) na yamefafanuliwa katika ZIP 226 na ZIP 227.

1. [ZIP 226](https://zips.z.cash/zip-0226): Uhamisho na Uchomaji wa Mali za Faragha za Zcash
2. [ZIP 227](https://zips.z.cash/zip-0227): Utoaji wa Mali za Faragha za Zcash

---

## Athari za Kiutendaji

**Ikiwa unamiliki au kutumia ZEC**

- ZSA zimefafanuliwa kama kiendelezi cha Orchard (“OrchardZSA”), kwa hiyo zingetumia mifumo ileile ya faragha ambayo ZEC tayari hutumia. Pochi yako itahitaji uwezo maalum wa kutumia ZSA kabla ya kuweza kuzishikilia au kuzituma.
- Utahitaji kuwa na kiasi fulani cha ZEC kila wakati. Ada za kutoa na kuhamisha ZSA hulipwa kwa ZEC, wala si kwa mali yenyewe.
- Hakuna kinachobadilika kuhusu miamala yako iliyopo ya ZEC.

**Ikiwa wewe ni mtoaji anayetarajiwa — mtoaji wa sarafu thabiti, DAO, au kampuni**

- Kutoa mali kunahitaji idhini ya kriptografia inayohusishwa na ufunguo wa utoaji, kwa hiyo ni wewe pekee unayeweza kutengeneza au kubadilisha sifa za mali yako.
- Kiasi cha mali yako kinachosambazwa kinaweza kukaguliwa hadharani, ilhali salio na uhamisho wa watumiaji wako haviwezi. Kwa mtoaji anayesimamiwa na kanuni, huu kwa kawaida ndio mchanganyiko unaohitajika kabisa.
- Muamala mmoja wa utoaji unaweza kuunda mali zaidi ya moja kwa wakati mmoja.

**Kwa mfumo ikolojia**

- Kwa sababu kila ada ya ZSA hukokotolewa kwa ZEC, shughuli za mali yoyote itakayotolewa kwenye Zcash zitazalisha mahitaji ya ZEC yenyewe.

---

## Makosa ya Kawaida

| Dhana ya kawaida | Hali halisi |
| --- | --- |
| “ZSA zinatumika kwenye Zcash leo.” | Sivyo. NU7 iliwashwa tarehe 6 Novemba 2026 bila ZSA: [ZIP 259](https://zips.z.cash/zip-0259) hufafanua NU7 bila ZIP 226 au ZIP 227. Kazi bado inakaguliwa na kufanyiwa majaribio. |
| “ZSA huleta mikataba mahiri kwenye Zcash.” | ZSA hubainisha utoaji, uhamisho na uchomaji wa mali. Si tabaka la mikataba inayoweza kuratibiwa kwa matumizi ya jumla. |
| “Unaweza kulipa ada za ZSA kwa tokeni ya ZSA yenyewe.” | Ada hulipwa kwa ZEC. |
| “Ikiwa tokeni ni ya faragha, basi kiasi cha tokeni zilizopo lazima pia kiwe siri.” | ZIP 227 hufanya utoaji uwe wazi kwa umma kwa makusudi, ili kiasi cha kila mali kiweze kufuatiliwa hadharani. Salio na uhamisho hubaki kuwa vya faragha; kiasi kilichopo hakifichwi. |
| “ZIP 230 ndiyo muundo wa sasa wa muamala wa toleo la 6.” | ZIP 230 imeondolewa. Toleo la 6 sasa linafafanuliwa na ZIP 229. |

---

## Kurasa Zinazohusiana

- [Halo](/zcash-tech/halo) — mfumo wa uthibitishaji ulio nyuma ya Orchard, itifaki inayopanuliwa na ZSA
- [Ironwood](/zcash-tech/ironwood) — bwawa la faragha lililochukua nafasi ya Orchard kwa fedha mpya mwaka 2026
- [zk-SNARKs](/zcash-tech/zk-snarks) — mathibitisho ya maarifa sifuri yanayowezesha uthibitishaji wa uhamisho wa faragha bila kuufichua
- [Mabwawa ya Faragha](/using-zcash/shielded-pools) — mahali ambapo ZSA zingeishi pamoja na ZEC
- [Miamala](/using-zcash/transactions) — jinsi muamala wa Zcash unavyoundwa
- [Zebra Full Node](/zcash-tech/zebra-full-node) — utekelezaji wa node uliotumika kwenye onyesho la ZSA hapo juu
