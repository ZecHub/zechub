<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS jẹ́ ètò ìṣiṣẹ́ alágbèéká tí kì í ṣe ti èrè, tó jẹ́ orísun-ṣíṣí, tí ó dojú kọ Àṣírí (privacy) àti ààbò. Ó ń ṣiṣẹ́ àwọn app ojoojúmọ́ Android, ṣùgbọ́n ó ń mú àwọn apá tí àwọn olùkọlù máa ń kọlù lágbára sí i: ààyè ìyàsọ́tọ̀ app (app sandbox), àwọn ìdènà ìlò àìlera (exploit mitigations) àti àwòṣe ìyọ̀nda, láìjẹ́ kí lílo fóònù náà nira sí i. Fún olùlò Zcash kan, ó jẹ́ ìpìlẹ̀ tó lágbára fún ìṣàkóso owó alágbèéká fúnra ẹni (mobile self-custody): so ó pọ̀ mọ́ Àpò Owó (wallet) Tí a dáàbò bò (shielded) tí a ń tọ́jú dáadáa àti àwọn àṣà ìṣiṣẹ́ tó dára.

> **Àwọn ẹ̀rọ tí a ń ṣe àtìlẹ́yìn fún.** GrapheneOS máa ń fi ara rẹ̀ sórí àwọn fóònù Google Pixel tí a ń ṣe àtìlẹ́yìn fún nìkan. Motorola kéde ìbáṣepọ̀ pẹ̀lú GrapheneOS Foundation ní MWC 2026 ([Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), ṣùgbọ́n wọn kò tíì dárúkọ fóònù kankan. Ṣàyẹ̀wò [ojú-ewé fífi sori ẹ̀rọ òṣìṣẹ́](https://grapheneos.org/install/web) fún àkójọ tó wà lọ́wọ́lọ́wọ́ kí o tó ra ẹ̀rọ kan.

## Ohun tí o rí gbà

- **Ààyè ìyàsọ́tọ̀ app tí a mú lágbára sí i.** A ya àwọn app sọ́tọ̀ kúrò lọ́dọ̀ ara wọn lọ́nà tó lágbára ju ti Android àtilẹ̀wá lọ, èyí tó dín ohun tí app tí a ti gbogun rẹ̀ lè dé ọ̀dọ̀ kù.
- **Àwọn ìdènà ìlò àìlera.** Mímú ààbò ìrántí lágbára sí i àti àwọn ààbò tó dá lórí compiler máa ń dín àwọn irú àìlera tó wọ́pọ̀ kù.
- **Ìbẹ̀rẹ̀ ẹ̀rọ tí a fìdí rẹ̀ múlẹ̀.** Àwọn kọ́kọ́rọ́ tí ẹ̀rọ ń dáàbò bò máa ń jẹ́ kí fóònù náà ṣàyẹ̀wò pé a kò tíì ṣe àtúnṣe ètò ìṣiṣẹ́ náà láìfọwọ́sí.
- **Àwọn ìyọ̀nda tó ṣe kedere.** Ìwọ ló ń pinnu ohun tí app kọ̀ọ̀kan lè wọ̀lé sí, títí kan àwọn ìyọ̀nda Nẹ́tíwọ́ọ̀kì àti Sensọ̀ fún app kọ̀ọ̀kan, Pẹpẹ Àfihàn Àṣírí sì ń fi àwọn app tí wọ́n ti lò hàn.
- **Ààbò ibùdó USB.** A máa ń dí ìlò ibùdó USB lọ́wọ́ nígbà tí fóònù bá wà ní títìpa, èyí tó ń dí ọ̀nà tí àwọn ìkọlù ìwádìí ẹ̀rí àti àwọn ìkọlù okùn máa ń gbà lọ́pọ̀ ìgbà.
- **Ìṣàmìpamọ́ (encryption) láìsí ìṣètò àfikún.** A ti ṣe àmìpamọ́ ibi ìpamọ́ ẹ̀rọ náà láti ìbẹ̀rẹ̀.
- **Àwọn àtúnṣe ààbò kíákíá.** A máa ń tú àwọn àtúnṣe jáde déédéé, kí ààbò rẹ lè sún mọ́ àwọn ààbò tuntun jù lọ.
- **Ẹ̀rọ aṣàwákiri tí a mú lágbára sí i àti àwọn app tí a ti fi sílẹ̀ tẹ́lẹ̀ díẹ̀.** Ẹ̀rọ aṣàwákiri àìyípadà, Vanadium, ni a ṣe fún ààbò àti dídènà ìtọpinpin, ètò náà sì ní àwọn sọ́fítíwè díẹ̀ láti jẹ́ kí ojú ilẹ̀ ìkọlù kéré.

## Fi GrapheneOS sori ẹ̀rọ

Lo àwọn ìtọ́sọ́nà fífi sori ẹ̀rọ òṣìṣẹ́ nìkan. Ọ̀nà méjì ni a ń ṣe àtìlẹ́yìn fún:

| Ọ̀nà | Ó dára jù fún | Ìtọ́sọ́nà |
| --- | --- | --- |
| WebUSB olùfi sori ẹ̀rọ | Ọ̀pọ̀ ènìyàn; ó ń ṣiṣẹ́ nínú ẹ̀rọ aṣàwákiri tí a ń ṣe àtìlẹ́yìn fún | [Ìtọ́sọ́nà fífi sori ẹ̀rọ lórí ayélujára](https://grapheneos.org/install/web) |
| Laini àṣẹ | Àwọn olùlò tó mọ̀ nípa ìmọ̀ ẹ̀rọ tí wọ́n fẹ́ ní ìṣàkóso pípé | [Ìtọ́sọ́nà fífi sori ẹ̀rọ CLI](https://grapheneos.org/install/cli) |

Àwọn ọ̀nà méjèèjì nílò Pixel tí a ń ṣe àtìlẹ́yìn fún, okùn USB kan (A tàbí C) àti ààyè ìpamọ́ òfo tó tó lórí kọ̀ǹpútà náà. Àkójọ àwọn ètò ìṣiṣẹ́ àti ẹ̀rọ aṣàwákiri tí a ń ṣe àtìlẹ́yìn fún máa ń yí padà pẹ̀lú ìtújáde kọ̀ọ̀kan, nítorí náà ka àwọn ohun tí o nílò ṣáájú lórí ojú-ewé òṣìṣẹ́ ([ayélujára](https://grapheneos.org/install/web#prerequisites), [CLI](https://grapheneos.org/install/cli#prerequisites)) dípò kí o gbẹ́kẹ̀ lé ẹ̀dà tó wà níbí. A kò dámọ̀ràn ọ̀nà laini àṣẹ àyàfi tí o bá mọ bí a ṣe ń lò ó.

## Àwọn àṣà tó dára

**Ẹ̀rọ náà**

- Jẹ́ kí ètò ìṣiṣẹ́ náà wà ní ìmúdójúìwọ̀n, kí o sì yan PIN tàbí ọ̀rọ̀ aṣínà tó lágbára tí o kò lò fún nǹkan mìíràn.
- Lo ìbòjú ìtìpa tó ní ààbò dípò kí o fi fóònù náà sílẹ̀ ní ṣíṣí.
- Ṣe àwọn àfọwọ́kọ àfikún déédéé bí fóònù bá sọnù tàbí bàjẹ́.
- Má ṣe fi ìwọ̀n àṣẹ gbòǹgbò sí fóònù náà, má sì ṣe ṣí bootloader sílẹ̀ ju ohun tí olùfi sori ẹ̀rọ nílò lọ; ṣíṣe bẹ́ẹ̀ ń sọ àwọn ààbò tí a mẹ́nu kàn lókè di aláìlágbára.

**Àwọn app àti àkọọ́lẹ̀**

- Fún app kọ̀ọ̀kan ní àwọn ìyọ̀nda tí ó nílò nìkan, kí o sì tún yẹ̀ wọ́n wò lẹ́ẹ̀kọ̀ọ̀kan.
- Fi àwọn app sori ẹ̀rọ láti orísun tí o lè fìdí rẹ̀ múlẹ̀, kí o sì yọ àwọn tí o kò lò mọ́ tàbí tí o kò gbẹ́kẹ̀lé mọ́ kúrò.
- Mú ìfìdí múlẹ̀ ní ìpele méjì ṣiṣẹ́ lórí àwọn àkọọ́lẹ̀ ayélujára rẹ; [kọ́kọ́rọ́ ààbò ẹ̀rọ](/privacy-tools/2fa-hardware-devices) ni àṣàyàn tó lágbára jù lọ.
- Ṣàyẹ̀wò àwọn ètò àìyípadà, kí o sì ṣètò wọn gẹ́gẹ́ bí ìfẹ́ rẹ nípa Àṣírí.

**Nẹ́tíwọ́ọ̀kì àti ibi tí o wà**

- Ṣọ́ra nígbà tí o bá ń lo Wi-Fi gbogbogbòò, kí o sì lo VPN nígbà tó bá yẹ.
- Dín àǹfààní ìwọlé sí ibi tí o wà kù fún app kọ̀ọ̀kan.
- Máa fura sí àwọn ìjápọ̀ àti àfikún fáìlì tí a kò béèrè fún; wọ́n lè jẹ́ ìtanilẹ́kọ̀ọ́ jíjí ìwífún.

**Àwùjọ**

- Ẹgbẹ́ GrapheneOS àti àpéjọ orí ayélujára wọn ni ibi tó dára jù lọ láti rí àwọn ìròyìn tuntun àti ìmọ̀ràn nípa ààbò: [kan sí ẹgbẹ́ náà](https://grapheneos.org/contact).

## Àwọn ojú-ewé tó jọmọ́

- [Àwọn App Ìfiránṣẹ́ Ààbò](/privacy-tools/secure-messengers): ìbánisọ̀rọ̀ aládàáni lórí ẹ̀rọ tí a mú lágbára sí i
- [Ìṣàmìpamọ́ PGP](/privacy-tools/pgp-encryption): ìfiránṣẹ́ lẹ́tà àti pàṣípààrọ̀ fáìlì tí a fi àmì pamọ́
- [VPN àti DVPN](/privacy-tools/vpn-and-dvpn): Àṣírí ní ìpele Nẹ́tíwọ́ọ̀kì lórí fóònù alágbèéká
- [Àwọn Ẹ̀rọ Aṣàwákiri Ayélujára](/privacy-tools/web-browsers): yíyan àti mímú ẹ̀rọ aṣàwákiri alágbèéká lágbára sí i
