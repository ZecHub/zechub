# Valar Group

**Valar Group** ni kikundi huru cha uhandisi kinachofanya kazi ya kupanua uwezo [scaling] wa Zcash na kuimarisha utawala wa faragha [private governance] kwa wamiliki wa ZEC. Miradi yake mikuu ni Shielded Vote, mfumo wa faragha wa upigaji kura kwa wamiliki wa sarafu [private coinholder voting system], na [Zakura](/zcash-tech/zakura-node), full node ya Zcash ambayo inasimamia kwa pamoja na Project Tachyon.

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## Kwa muhtasari

| | |
|---|---|
| **Inaongozwa na** | Dev Ojha, mwanzilishi mwenza wa Osmosis |
| **Lengo** | Utawala wa faragha wa wamiliki wa sarafu, programu za full node, usawazishaji wa pochi na kupanua uwezo wa mtandao |
| **Miradi mikuu** | Shielded Vote, Zakura, Urejeshaji wa Taarifa za Kibinafsi (PIR) [Private Information Retrieval] |
| **Hushirikiana na** | Project Tachyon, ZODL, Zcash Foundation na Shielded Labs |

Valar Group huchangia kama shirika huru na halimiliki itifaki. Mabadiliko ya itifaki bado hupitia ZIP, utekelezaji, ukaguzi na maoni ya jamii. Jukumu lake ni kubuni, kujenga na kuchapisha mifumo inayofanya michakato hiyo iweze kutekelezeka.

## Shielded Vote

Zcash haina utawala wa kiotomatiki wa on-chain. Kura za maoni za wamiliki wa sarafu ni ishara za ushauri zinazochangia mchakato mpana wa makubaliano ya takribani [rough consensus]. Valar Group ilijenga **Shielded Vote** ili wamiliki waweze kupiga kura kwa kutumia salio la faragha bila kufichua wao ni nani au wana kiasi gani.

Jinsi inavyofanya kazi, kwa ufupi:

- **Kila ZEC, kura moja.** Kila Ironwood ZEC iliyokuwa imeshikiliwa katika urefu wa snapshot [snapshot height] huhesabiwa kama kura moja. Wapiga kura huthibitisha kuwa walikuwa na salio ambalo halikuwa limetumika katika urefu huo na kuunda dokezo la kupigia kura linalodhibitiwa na ufunguo tofauti wa utawala.
- **Kiasi kilichosimbwa fiche.** Kila kura hugawanywa katika vipande 16 vilivyosimbwa fiche na kutumwa kwa seva za kuwasilisha kura katika nyakati za nasibu, ili kura isiweze kuhusishwa na madokezo yaliyo nyuma yake. Kiasi hujumlishwa kwa kutumia usimbaji fiche wa homomofiki [homomorphic encryption].
- **Mathibitisho ya faragha.** Urejeshaji wa Taarifa za Kibinafsi (PIR) hutumiwa kuthibitisha kuwa dokezo halikuwa limetumika bila kufichua nullifier yake. Chapisho la jukwaani linasema kuwa kipengele cha PIR kilikaguliwa na Zellic.
- **Udhibiti wa pamoja.** Katika muundo uliopendekezwa, multisig ya mratibu inayohitaji idhini ya wawakilishi 2 kati ya 5 kutoka Project Tachyon, Zcash Foundation, ZODL, Shielded Labs na Valar Group huunda duru za upigaji kura na kuidhinisha wathibitishaji. Angalau wathibitishaji 10 huendesha mnyororo na kumiliki sehemu za ufunguo wa usimbuaji, na ili kufungua jumla ya mwisho ya kura, theluthi mbili ya wathibitishaji hao lazima waidhinishe. Hivyo, hakuna upande mmoja unaoweza kusoma kura za watu binafsi.

### Kura ya maoni ya NU7

Mfumo wa Valar Group uliendesha kura ya maoni ya wamiliki wa sarafu ya NU7 mwaka 2026. Ni ZEC pekee zilizoweza kutumika katika Ironwood wakati wa snapshot ya tarehe 24 Agosti ndizo zilizoweza kupiga kura, na upigaji kura ulifanyika kuanzia tarehe 25 Agosti hadi tarehe 14 Septemba. Takriban milioni 2.4 kati ya ZEC zinazostahiki kupiga kura, ambazo zilikuwa takriban milioni 3.6, zilishiriki. Idadi hii ilizidi kizingiti cha ushiriki cha milioni 1 cha ZEC. Tazama [Upigaji Kura wa Wamiliki wa Sarafu za Faragha](/zcash-tech/shielded-coinholder-voting) ili kujua kura ya maoni iliamua nini na jinsi ya kushiriki.

## Zakura

**Zakura** ni full node ya Zcash iliyojengwa kwa kutumia codebase ya Zebra na inayooana na kanuni zake za makubaliano. Valar Group na Project Tachyon wanaisimamia kwa pamoja. Toleo la 1.0.0 lilitolewa tarehe 15 Julai 2026, kabla ya zcashd kufikia mwisho wa muda wake wa matumizi tarehe 18 Julai. Inatumia Ironwood, ina hali ya uoanifu inayofuata kiolesura cha zcashd, na inaweza kuwashwa kutoka kwenye snapshot. Tazama [Zakura Node](/zcash-tech/zakura-node) kwa maelezo ya vipengele na usanidi, na [Full Nodes](/zcash-tech/full-nodes) ili kuona jinsi inavyolinganishwa na Zebra.

## Urejeshaji wa Taarifa za Kibinafsi

Pochi za faragha hulazimika kuchanganua data nyingi za mnyororo. Valar Group huunda huduma na maktaba za PIR ili pochi iweze kupata mathibitisho inayohitaji bila kupakua seti nzima za nullifier na bila kufichua ni madokezo gani inayohitaji. PIR ni sehemu muhimu ya Shielded Vote na inalenga kuharakisha usawazishaji wa faragha wa pochi kwa upana zaidi.

## Ironwood

Baada ya udhaifu wa Orchard, Project Tachyon, Valar Group na ZODL zilisaidia kufafanua usanifu wa [Ironwood](/zcash-tech/ironwood), zikaandika kanuni zake za makubaliano na kufanya kazi ya uthibitishaji rasmi [formal verification]. Shielded Labs na Zcash Foundation pia zilishiriki, na Foundation ilitekeleza Ironwood katika Zebra.

## Kurasa zinazohusiana

- [Zakura Node](/zcash-tech/zakura-node): full node ambayo Valar Group inasimamia kwa pamoja
- [Upigaji Kura wa Wamiliki wa Sarafu za Faragha](/zcash-tech/shielded-coinholder-voting): jinsi kura za maoni zinavyofanya kazi na jinsi ya kupiga kura
- [Project Tachyon](/zcash-tech/project-tachyon): juhudi ya kupanua uwezo ambayo Valar Group hushirikiana nayo
- [Shielded Labs](/zcash-organizations/shielded-labs): mojawapo ya mashirika matano katika multisig ya Shielded Vote
- [ZODL](/zcash-organizations/zodl): shirika jingine katika multisig ya Shielded Vote

## Vyanzo

- [Mnyororo wa Upigaji Kura wa Wamiliki wa Sarafu](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Jukwaa la Jamii, Agosti 2026
- [Zcash Ripoti ya Robo ya 3: Zakura Yazindua, Ugavi wa Bwawa la Faragha Warudi 29%](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs
