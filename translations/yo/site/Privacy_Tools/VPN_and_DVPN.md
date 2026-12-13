<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN àti dVPN

VPN máa ń fi ìrìnàjò dátà rẹ pamọ́ fún olupèsè Íńtánẹ́ẹ̀tì rẹ àti Nẹ́tíwọ́ọ̀kì rẹ nípa rírán án gba sẹ́fà kan tí ẹlòmíràn ń ṣàkóso. VPN aláìní Olùṣàkóso Àárín (decentralized VPN) (dVPN) máa ń pín iṣẹ́ yẹn káàkiri ọ̀pọ̀lọpọ̀ nódù (node) olómìnira. Ojú-ewé yìí ṣàlàyé ìyàtọ̀ náà, ohun tí o yẹ kí o wá nígbà tí o bá ń yan ọ̀kan, àti àwọn iṣẹ́ tí o lè fi Zcash sanwó fún.

> **Ṣàyẹ̀wò kí o tó sanwó.** Ọ̀pọ̀ iṣẹ́ tí a ti kọ síbí tẹ́lẹ̀ gẹ́gẹ́ bí èyí tó gba Zcash kò gba á mọ́ lónìí. Àwọn ọ̀nà ìsanwó máa ń yí padà, nítorí náà jẹ́rìí sí i lórí ojú-ewé ìsanwó ti olùpèsè fúnra rẹ kí o tó fi owó ránṣẹ́.

## VPN tàbí dVPN?

| | VPN Ìbílẹ̀ | VPN Aláìní Olùṣàkóso Àárín (dVPN) |
| --- | --- | --- |
| Bí ó ṣe ń ṣiṣẹ́ | Tọ́ọ̀nẹ́lì ìṣàmìpamọ́ (encryption) láti ẹ̀rọ rẹ sí sẹ́fà kan tí olùpèsè ń ṣàkóso | A máa ń darí ìrìnàjò dátà gba nẹ́tíwọ́ọ̀kì àwọn nódù olómìnira, tí àwọn ìwúrí tó dá lórí blockchain sábà máa ń wà fún wọn |
| Ohun tí ó ń fi pamọ́ | Ìṣe rẹ fún àwọn agbónilẹ́ẹ̀tì, olupèsè Íńtánẹ́ẹ̀tì rẹ àti àwọn nẹ́tíwọ́ọ̀kì agbègbè | Bákan náà, ó sì ṣòro fún ẹnikẹ́ni láti wo gbogbo ọ̀nà ìrìnàjò náà |
| Ewu ìgbẹ́kẹ̀lé pàtàkì | O ní láti gbẹ́kẹ̀ lé olùpèsè náà pé kò ní kọ ìrìnàjò dátà rẹ sílẹ̀ tàbí pín in | Ìgbẹ́kẹ̀lé ti tàn ká, ṣùgbọ́n dídára nódù àti àwọn ìwúrí yàtọ̀ |
| Ìdènà | A lè dí àwọn sẹ́fà mọ́ tàbí pàṣẹ fún wọn láti tẹ̀lé òfin | Ó lè fara da ìdènà dáadáa sí i, nítorí pé kò sí aláṣẹ àárín kan tó ń ṣàkóso nẹ́tíwọ́ọ̀kì náà |
| Àwọn ìlò tó wọ́pọ̀ | Ṣíṣàwárí Íńtánẹ́ẹ̀tì ní àṣírí, àkóónú tí a dí mọ́ agbègbè, ààbò lórí Wi-Fi gbogbogbòò | Bákan náà, pẹ̀lú agbára láti fara da ìdènà |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Ohun tí o yẹ kí o wá nínú VPN kan

1. **Ìṣàmìpamọ́ tó lágbára.** Lo àwọn ìlànà òde òní bíi WireGuard tàbí OpenVPN.
2. **Ìlànà àìkọsílẹ̀ ìrìnàjò dátà,** ó dára jù lọ bí àwọn olùṣàyẹ̀wò òmìnira bá ti ṣàyẹ̀wò rẹ̀.
3. **Agbègbè àṣẹ.** Ṣàyẹ̀wò ibi tí olùpèsè náà ti wà àti àwọn òfin tó kan pípa dátà mọ́.
4. **Ìdádúró pajawiri,** tó gé ìsopọ̀ rẹ bí VPN bá já, kí ohunkóhun má bàa tú jáde.
5. **Ààbò lòdì sí jíjá dátà** DNS àti WebRTC.
6. **Àwọn ibi tí sẹ́fà wà,** fún wíwọlé sí àkóónú ní àwọn agbègbè mìíràn àti láti dín àkókò ìdáhùn kù.
7. **Iye owó àti àwọn ẹ̀yà ara iṣẹ́,** kí ètò náà bá bí o ṣe máa lò ó mu.

## Sísanwó pẹ̀lú Zcash

### NymVPN

[NymVPN](https://nym.com/) jẹ́ VPN aláìní Olùṣàkóso Àárín tó lè darí ìrìnàjò dátà gba mixnet kan. Kò béèrè fún ìwífún ara ẹni, ó sì gba ZEC Tí a dáàbò bò nígbà ìsanwó nípasẹ̀ BTCPay ([bí o ṣe lè sanwó](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Ránṣẹ́ láti **Àdírẹ́sì Kírípítò Tí a dáàbò bò.** Ríránṣẹ́ láti Àdírẹ́sì Gbangba ṣì lè ṣiṣẹ́, ṣùgbọ́n nígbà náà ni Àdírẹ́sì àti iye owó ti máa jẹ́ ohun gbogbo ènìyàn lè rí lórí blockchain. Nígbà tí a kọ ìtọ́sọ́nà Nym, a kò tíì ṣe àtìlẹ́yìn fún Àdírẹ́sì àpapọ̀.
- Rán iye tó péye tí a fihàn, kí o sì dúró de ìmúdájú kan, èyí tó sábà máa ń gba ìṣẹ́jú díẹ̀. A ó fi ìforúkọsílẹ̀ rẹ sí àkọọ́lẹ̀, o sì lè ṣẹ̀dá kóòdù ìwọlé rẹ.
- Ẹnikẹ́ni lè ṣiṣẹ́ nódù kan kí ó sì jèrè èrè, èyí tó ń jẹ́ kí nẹ́tíwọ́ọ̀kì náà jẹ́ aláìní Olùṣàkóso Àárín.

Láti darí ìrìnàjò dátà Àpò Owó Zcash gba Nym, wo [Darí Ìrìnàjò Dátà Àpò Owó Zcash Gba Mixnet Nym](/guides/nym-mixnet-wallet-setup). Fún ìṣètò, wo [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) kéde pé ó ń ṣe àtìlẹ́yìn fún ìsanwó Zcash Tí a dáàbò bò ní ọdún 2018 ([ìkéde](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). A kò lè jẹ́rìí sí i pé èyí ṣì wà, nítorí náà ṣàyẹ̀wò ojú-ewé ìsanwó rẹ̀.

## Àwọn VPN Àṣírí tí kò gba ZEC

A sábà máa ń dámọ̀ràn àwọn wọ̀nyí fún Àṣírí, ṣùgbọ́n àwọn ojú-ewé ìsanwó wọn kò darúkọ Zcash.

| Iṣẹ́ | Ohun tí ó gba |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning àti owó àgbà. Àwọn àkọọ́lẹ̀ jẹ́ nọ́mbà alàìlétò, láìsí kúlẹ̀kúlẹ̀ ara ẹni. |
| [NordVPN](https://nordvpn.com/) | Kírípítò nípasẹ̀ CoinGate: Bitcoin, Ethereum, Litecoin, àwọn owó ìdúróṣinṣin àti Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin nípasẹ̀ BitPay. |

Tí o bá lo ọ̀kan nínú àwọn wọ̀nyí, o lè kọ́kọ́ ra owó oni-nọ́ńbà tí wọ́n gba pẹ̀lú ZEC nípasẹ̀ iṣẹ́ swap kan. Wo [Àwọn Swap Àárín Gbùngbùn](/using-zcash/centralized-swaps), kí o sì rántí pé èyí lè so ìsanwó náà mọ́ ọ.
