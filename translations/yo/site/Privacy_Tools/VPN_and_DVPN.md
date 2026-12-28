<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>



# VPN àti dVPN

VPN kan máa ń fi ìrìnàjò dátà rẹ pamọ́ fún olùpèsè Íńtánẹ́ẹ̀tì rẹ àti nẹ́tíwọ́ọ̀kì rẹ nípa fífi ránṣẹ́ gba olupin tí ẹlòmíràn ń ṣàkóso. VPN aláìní olùṣàkóso àárín (dVPN) máa ń pín iṣẹ́ yẹn káàkiri ọ̀pọ̀ nódù olómìnira. Ojúewé yìí ṣàlàyé ìyàtọ̀ náà, ohun tí o yẹ kí o wá nígbà tí o bá ń yan ọ̀kan, àti àwọn iṣẹ́ tí o lè sanwó fún pẹ̀lú Zcash.

> **Ṣàyẹ̀wò kí o tó sanwó.** Ọ̀pọ̀ iṣẹ́ tí a ti kọ síbí tẹ́lẹ̀ pé wọ́n gba Zcash kò gba á mọ́ lónìí. Àwọn ọ̀nà ìsanwó máa ń yí padà, nítorí náà jẹ́rìí lórí ojúewé ìsanwó ti olùpèsè fúnra rẹ kí o tó fi owó ránṣẹ́.

## VPN tàbí dVPN?

| | VPN Ìbílẹ̀ | VPN Aláìní Olùṣàkóso Àárín (dVPN) |
| --- | --- | --- |
| Bí ó ṣe ń ṣiṣẹ́ | Ààbò ìbánisọ̀rọ̀ tí a fi ìṣàmìpamọ́ ṣe láti ẹ̀rọ rẹ sí olupin kan tí olùpèsè ń ṣàkóso | A máa ń darí ìrìnàjò dátà gba nẹ́tíwọ́ọ̀kì àwọn nódù olómìnira, tí ọ̀pọ̀ ìgbà wọ́n ní èrè tí blockchain ń fúnni |
| Ohun tí ó ń fi pamọ́ | Iṣẹ́ rẹ̀ fún àwọn agbékọ̀ọ́rọ̀, olùpèsè Íńtánẹ́ẹ̀tì rẹ àti àwọn nẹ́tíwọ́ọ̀kì agbègbè | Bákan náà, ó sì ṣòro fún ẹ̀yà kan ṣoṣo láti ṣọ gbogbo ipa ọ̀nà náà |
| Ewu ìgbẹ́kẹ̀lé pàtàkì | O ní láti gbẹ́kẹ̀ lé olùpèsè náà pé kò ní ṣàkọsílẹ̀ tàbí pín ìrìnàjò dátà rẹ | Ìgbẹ́kẹ̀lé ti pín káàkiri, ṣùgbọ́n dídára nódù àti àwọn èrè yàtọ̀ |
| Ìdènà àyẹ̀wò | A lè dí àwọn olupin lọ́nà tàbí pàṣẹ fún wọn láti tẹ̀lé òfin | Ó lè fara da ìdènà sí i, nítorí pé kò sí aláṣẹ àárín tó ń ṣàkóso nẹ́tíwọ́ọ̀kì náà |
| Ìlò tí ó wọ́pọ̀ | Ṣíṣàwárí Íńtánẹ́ẹ̀tì ní àṣírí, àkóónú tí a dín mọ́ agbègbè kan, ààbò lórí Wi-Fi gbogbogbòò | Bákan náà, pẹ̀lú agbára láti fara da ìdènà |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Ohun tí o yẹ kí o wá nínú VPN

1. **Ìṣàmìpamọ́ tó lágbára.** Lo àwọn ìlànà òde òní bíi WireGuard tàbí OpenVPN.
2. **Ìlànà àìsí àkọsílẹ̀,** ó dára jù bí àwọn olùṣàyẹ̀wò olómìnira bá ti ṣàyẹ̀wò rẹ̀.
3. **Ìlànà agbègbè.** Ṣàyẹ̀wò ibi tí olùpèsè ti wà àti àwọn òfin ìpamọ́ dátà tó kan án.
4. **Yíyọ ìsopọ̀ kúrò,** tó máa gé ìsopọ̀ rẹ bí VPN bá jáde kí ohunkóhun má bàa tú jáde.
5. **Ààbò lòdì sí jíjáde dátà** DNS àti WebRTC.
6. **Àwọn ibi tí olupin wà,** fún wíwọlé sí àkóónú ní àwọn agbègbè mìíràn àti fún ìdádúró ìbánisọ̀rọ̀ tó kéré.
7. **Owó àti àwọn ẹ̀yà ara iṣẹ́,** kí ètò náà bá bí o ṣe máa lò ó mu.

## Sísanwó pẹ̀lú Zcash

### NymVPN

[NymVPN](https://nym.com/) jẹ́ VPN aláìní olùṣàkóso àárín tó lè darí ìrìnàjò dátà gba mixnet. Kò béèrè fún ìwífún ara ẹni, ó sì gba ZEC tí a dáàbò bò nígbà ìsanwó nípasẹ̀ BTCPay ([bí o ṣe lè sanwó](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Ránṣẹ́ láti inú **Àdírẹ́sì Kírípítò tí a dáàbò bò.** Ríranṣẹ́ láti inú Àdírẹ́sì Kírípítò gbangba tún lè ṣiṣẹ́, ṣùgbọ́n nígbà náà Àdírẹ́sì Kírípítò náà àti iye owó yóò hàn gbangba lórí blockchain. Nígbà tí a kọ ìtọ́sọ́nà Nym, àwọn Àdírẹ́sì Kírípítò ìṣọ̀kan kò tíì ṣe àtìlẹ́yìn.
- Rán iye tó pé tí a fi hàn, lẹ́yìn náà dúró de ìmúdájú 1, èyí tó sábà máa ń gba ìṣẹ́jú díẹ̀. A ó fi owó ìforúkọsílẹ̀ rẹ kún àkọọ́lẹ̀ rẹ, o sì lè ṣẹ̀dá kóòdù ìwọlé rẹ.
- Ẹnikẹ́ni lè ṣiṣẹ́ nódù kí ó sì gba èrè, èyí sì ń jẹ́ kí nẹ́tíwọ́ọ̀kì náà wà ní àìní olùṣàkóso àárín.

Láti darí ìrìnàjò dátà Àpò Owó Zcash gba Nym, wo [Darí Ìrìnàjò Dátà Àpò Owó Zcash Gba Mixnet Nym](/guides/nym-mixnet-wallet-setup). Fún ìṣètò, wo [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) kéde àtìlẹ́yìn fún àwọn ìsanwó Zcash tí a dáàbò bò ní 2018 ([ìkéde](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). A kò lè jẹ́rìí bóyá èyí ṣì wà, nítorí náà ṣàyẹ̀wò ojúewé ìsanwó wọn.

## Àwọn VPN fún Àṣírí tí kò gba ZEC

Àwọn wọ̀nyí ni a sábà máa ń dámọ̀ràn fún àṣírí, ṣùgbọ́n àwọn ojúewé ìsanwó wọn kò ṣe àkójọ Zcash.

| Iṣẹ́ | Ohun tí ó gba |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning àti owó lówó. Àwọn àkọọ́lẹ̀ jẹ́ nọ́ńbà àrìndìn, láìsí àlàyé ara ẹni. |
| [NordVPN](https://nordvpn.com/) | Kírípítò nípasẹ̀ CoinGate: Bitcoin, Ethereum, Litecoin, àwọn owó dúró ṣinṣin àti Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin nípasẹ̀ BitPay. |

Tí o bá lo ọ̀kan nínú àwọn wọ̀nyí, o lè kọ́kọ́ ra owó oni-nọmba tí wọ́n gba pẹ̀lú ZEC nípasẹ̀ iṣẹ́ swap kan. Wo [Àwọn Swap Àárín](/using-zcash/centralized-swaps), kí o sì rántí pé èyí lè so ìsanwó náà mọ́ ọ.
