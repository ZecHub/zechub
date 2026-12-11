# Oblivious HTTP (OHTTP) nínú Àpò Owó Zcash

Oblivious HTTP (OHTTP) jẹ́ ìlànà IETF kan ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) fún fífi ìbéèrè ránṣẹ́ gba ọ̀nà àtúnfiránṣẹ́ kan, kí ẹgbẹ́ kan ṣoṣo má bàa rí ẹni tí o jẹ́ àti ohun tí o béèrè fún. ZODL ń lò ó láti fi àdírẹ́sì IP rẹ pamọ́ fún àwọn sásẹ́fà tí Àpò Owó rẹ ń bá ṣe ìmúṣiṣẹpọ̀. Lórí Android, ó jẹ́ ọ̀nà ìsopọ̀ àiyípadà láti ìgbà ZODL 3.20.0 (Oṣù kọkànlá 2026).

## Ní ṣókí

* Sásẹ́fà Àpò Owó fẹ́ẹ́rẹ́fẹ́ kò lè ka àwọn Ìṣípò Owó Tí a dáàbò bò rẹ, ṣùgbọ́n ó rí àdírẹ́sì IP rẹ àti ìgbà tí o bá ń ṣiṣẹ́ (wo [Àwọn Nódù Àpò Owó Fẹ́ẹ́rẹ́fẹ́](/zcash-tech/lightwallet-nodes)). OHTTP mú àdírẹ́sì IP kúrò nínú àwòrán yẹn.
* Àpò Owó rẹ ń fi gbogbo ìbéèrè ṣókùnkùn sí **ẹnubodè** ó sì ń rán án kọjá **àtúnfiránṣẹ́** kan. Àtúnfiránṣẹ́ náà rí IP rẹ ṣùgbọ́n kò lè ka ìbéèrè náà. Ẹnubodè náà ka ìbéèrè náà ṣùgbọ́n àdírẹ́sì àtúnfiránṣẹ́ nìkan ló rí.
* Àṣírí rẹ sinmi lórí pé àwọn olùṣiṣẹ́ àtúnfiránṣẹ́ àti ẹnubodè kò so àwọn àkọsílẹ̀ wọn pọ̀. Àpẹẹrẹ ZODL jẹ́ kí àwọn olùṣiṣẹ́ aládàáni ṣiṣẹ́ àwọn àtúnfiránṣẹ́, láti ìgbà 3.22.0 sì ni ohun èlò náà ń fi Private hàn gẹ́gẹ́ bí ó ti ń ṣiṣẹ́ nígbà tí gbogbo àtúnfiránṣẹ́ tí ó lè lò bá wà lórí àkójọ aládàáni rẹ̀.
* Nínú ZODL fún Android, **Private** (OHTTP) ni ọ̀nà ìsopọ̀ àiyípadà. **Public** àti **Manual** ni àwọn àṣàyàn mìíràn, Tor sì ṣì wà.
* Ó bo àwọn ìbéèrè sásẹ́fà ti Àpò Owó fúnra rẹ, àwọn iye paṣípààrọ̀ owó, swaps àti àwọn ìpè API ti Flexa. Kò bo àwọn sásẹ́fà àdáni, àwọn ojú-ewé wẹ́ẹ̀bù àti àwòrán ti Flexa, tàbí àwọn ìjápọ̀ tí o ṣí.

## Ìdí tí Àpò Owó fẹ́ẹ́rẹ́fẹ́ fi nílò rẹ̀

Àpò Owó fẹ́ẹ́rẹ́fẹ́ ń béèrè lọ́wọ́ sásẹ́fà fún àwọn Búlọ́ọ̀kù kéékèèké, àwọn ipò igi àti ìwífún owó Nẹ́tíwọ́ọ̀kì, ó sì ń fi àwọn Ìṣípò Owó tí ó ti parí fún un láti tàn káàkiri. Àwọn kọ́kọ́rọ́ rẹ dúró lórí ẹ̀rọ rẹ, sásẹ́fà kò sì lè ka iye Tí a dáàbò bò tàbí Ọ̀rọ̀ Ìfiránṣẹ́. Ohun tí ó lè mọ̀ dáadáa ni àdírẹ́sì IP rẹ àti àkókò ìgbòkègbodò rẹ. Àpẹẹrẹ ìhalẹ̀ app Àpò Owó [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) sọ àdírẹ́sì IP di ìdámọ̀ tí “ó lè mú wọn mọ ìdánimọ̀ gidi olumulo náà”.

Títí di báyìí, ọ̀nà pàtàkì láti mú un kúrò ni Tor. OHTTP jẹ́ ọ̀nà kejì, tí a ṣe sínú ìsopọ̀ Àpò Owó fúnra rẹ.

## Bí ó ṣe ń ṣiṣẹ́

Ìṣètò ZODL's OHTTP ní ìgbésẹ̀ mẹ́ta:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Láti ìgbà ZODL fún Android 3.22.0 (Oṣù kọkànlá 30), gbogbo ìbéèrè máa ń gba ọ̀kan lára àwọn àtúnfiránṣẹ́ aládàáni mélòó kan kọjá, tí a yàn nípa lílo ìwọ̀n àtúnfiránṣẹ́ tí ZODL fọwọ́ sí. Àkójọ àwọn àtúnfiránṣẹ́ tí a kà sí aládàáni wá láti inú ìṣètò app àjọsọpọ̀ ti ZODL (app-config 1.2.0, àkójọ kan náà tí app iOS ń lò), dípò kí a kọ ọ sínú app náà. Bí àkójọ náà kò bá sí tàbí tí ó bàjẹ́, app náà ka pé kò sí àtúnfiránṣẹ́ tí ó jẹ́ aládàáni, kò sì fúnni ní Private.

1. Àpò Owó náà ń gba ìṣètò kọ́kọ́rọ́ gbogbogbò ti ẹnubodè, ó sì ń ṣàyẹ̀wò Àmì-ìfọwọ́sí rẹ̀ (ìkòkò Ed25519-signed, tí a fi pamọ́ sínú app náà). Ó gba a kọjá àtúnfiránṣẹ́ náà, ó sì lo ìwádìí DNS-over-HTTPS gẹ́gẹ́ bí àṣàyàn àfikún.
2. Ó ṣe ìbéèrè náà ní àtẹ̀jáde Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)), ó sì fi HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) dí i mọ́ kọ́kọ́rọ́ ẹnubodè náà.
3. Àtúnfiránṣẹ́ náà ń gbé ìbéèrè tí a dí mọ́ náà lọ láìyípadà, ó sì ń yọ àwọn àkọlé tí ó lè fi ìdámọ̀ oníbàárà hàn kúrò.
4. Ẹnubodè náà ṣí ìbéèrè náà, ó ṣàyẹ̀wò rẹ̀ lòdì sí àkójọ àwọn ibi tí a gbà láyè, ó sì fi ránṣẹ́ sí lightwalletd tàbí sí API tí a fọwọ́ sí (àwọn iye paṣípààrọ̀ owó, swaps, Flexa). A tún ń dí ìdáhùn náà mọ́, a sì ń ṣàn án padà ní ọ̀nà kan náà, kí Àpò Owó nìkan lè kà á.

Ohun tí ẹgbẹ́ kọ̀ọ̀kan rí, gẹ́gẹ́ bí ìwé àpẹẹrẹ ètò ti ZODL:

| Ẹgbẹ́ | Ohun tí ó rí | Ohun tí kò rí |
|:--|:--|:--|
| Àtúnfiránṣẹ́ | Àdírẹ́sì IP rẹ, àkókò, àti ìwọ̀n àwọn ìbéèrè àti ìdáhùn tí a dí mọ́ | Ohun tí o béèrè fún, tàbí sásẹ́fà tó dáhùn |
| Ẹnubodè | Àkóónú ìbéèrè àti ìdáhùn, àkókò, ìwọ̀n, àti àdírẹ́sì àtúnfiránṣẹ́ | Àdírẹ́sì IP rẹ |
| lightwalletd tàbí API ẹnikẹta | Ìbéèrè tí ẹnubodè rán síwájú, àdírẹ́sì ẹnubodè | Àdírẹ́sì IP rẹ, àtúnfiránṣẹ́ |

A ń fi àfikún òfo kún àwọn ìbéèrè láti mú wọn dé ìwọ̀n àtúnṣe (àwọn ìpele 4 KiB; fífi Ìṣípò Owó ránṣẹ́ ń lo 16 tàbí 32 KiB), a sì ń fi àfikún òfo kún àwọn ìdáhùn pẹ̀lú, kí àtúnfiránṣẹ́ má bàa mọ púpọ̀ láti inú ìwọ̀n wọn. Ẹnubodè kò ṣe àkọsílẹ̀ àdírẹ́sì oníbàárà, ó sì ń ṣe àkọsílẹ̀ àwọn ID ìbéèrè àtúnfiránṣẹ́ ní ọ̀nà tí kò ṣeé fi wé àwọn àkọsílẹ̀ àtúnfiránṣẹ́ lẹ́yìn tí a tún bẹ̀rẹ̀ ẹ̀rọ.

Ẹnubodè, ilé-ìkàwé oníbàárà àti àtúnfiránṣẹ́ ìdánwò jẹ́ orísun-ṣíṣi ní [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Lílò rẹ̀ nínú ZODL

ZODL fún Android 3.20.0 yí ojú-ewé sásẹ́fà padà (ẹ̀rọ ètò, lẹ́yìn náà **Àwọn Ètò Gíga**, lẹ́yìn náà àṣàyàn sásẹ́fà) sí ọ̀nà ìsopọ̀ mẹ́ta:

| Ọ̀nà | Ohun tí ó ń ṣe |
|:--|:--|
| **Private** | Àwọn sásẹ́fà ZODL nípasẹ̀ OHTTP. Àiyípadà fún àwọn Àpò Owó tuntun àti àwọn Àpò Owó tí ó wà lórí yíyan sásẹ́fà Automatic |
| **Public** | Sásẹ́fà gbogbogbò tó yára jù, tí a ń yí padà láìfọwọ́sí. Àwọn sásẹ́fà gbogbogbò lè rí àdírẹ́sì IP rẹ àyàfi tí o bá tan Tor tàbí lo VPN |
| **Manual** | Sásẹ́fà tí o yàn, títí kan èyí àdáni. Sásẹ́fà àdáni tí o ti ṣètò ṣáájú ìmúdójúìwọ̀n náà dúró gẹ́gẹ́ bí ó ti rí |

Bí a kò bá lè dé àtúnfiránṣẹ́ àṣírí náà, ZODL kì í yí padà fúnra rẹ̀. Ó ṣí ìwé kékeré kan tí ó fún ọ láàyè láti dúró tàbí yí padà sí àwọn sásẹ́fà gbogbogbò, pẹ̀lú yíyí Tor kan tí o lè lò láti fi IP rẹ pamọ́ lórí wọn. Swaps àti iye owó kò ní tẹ̀ síwájú títí ìsopọ̀ àṣírí yóò fi padà. Bí o bá yí padà láti inú ìwé kékeré yẹn, Àpò Owó náà padà sí Private fúnra rẹ̀ nígbà tí àtúnfiránṣẹ́ bá tún ṣiṣẹ́. Ìpinnu Public tàbí Manual tí a ṣe lọ́wọ́lọ́wọ́ kì í yí padà láìfọwọ́sí láé.

Àwọn Àpò Owó tó wà lórí Public tàbí Manual máa rí ìfiránṣẹ́ lórí ojú-ewé Àkọ́lé tó ń fúnni ní ìsopọ̀ àṣírí, pẹ̀lú àṣàyàn “Kì í ṣe báyìí” tí ó fi í pamọ́ títí láé.

App iOS ti ZODL kò tíì ṣe àgbéjáde ìsopọ̀ àṣírí náà nígbà ìtújáde 3.17.1 rẹ̀ (Oṣù kẹwàá 2026), bó tilẹ̀ jẹ́ pé SDK Àpò Owó iOS ti ZODL ti ní oníbàárà OHTTP nínú tẹ́lẹ̀. Ṣàyẹ̀wò àkọsílẹ̀ ìtújáde app náà láti mọ ìgbà tí yóò dé.

## OHTTP tàbí Tor?

Àwọn méjèèjì fi àdírẹ́sì IP rẹ pamọ́ fún sásẹ́fà Àpò Owó. Wọ́n ní àwọn ìpinnu ìyàtọ̀:

| | OHTTP (ZODL Private) | Tor |
|:--|:--|:--|
| Àwọn ìgbésẹ̀ láàárín ìwọ àti sásẹ́fà | Àtúnfiránṣẹ́ kan pẹ̀lú ẹnubodè | Ìyíká àwọn àtúnfiránṣẹ́ Tor mẹ́ta tí àwọn olùfẹ́ ṣiṣẹ́ |
| Ta ni kò gbọdọ̀ fọwọ́sowọ́pọ̀ | Olùṣiṣẹ́ àtúnfiránṣẹ́ àti ZODL gẹ́gẹ́ bí olùṣiṣẹ́ ẹnubodè | Àwọn àtúnfiránṣẹ́ ìwọlé àti ìjáde ti ìyíká rẹ |
| Iyára | Ìgbésẹ̀ àfikún kan nínú ọ̀nà | Ó lọra: ìtọ́sọ́nà onion ń fi àkókò ìdádúró kún un, nítorí náà ìmúṣiṣẹpọ̀ ń gba àkókò sí i |
| Àwọn sásẹ́fà wo | Àwọn sásẹ́fà ZODL nìkan | Sásẹ́fà èyíkéyìí, títí kan tìrẹ tàbí èyí àdáni |
| Ohun tí olùṣiṣẹ́ sásẹ́fà ṣì lè mọ̀ | Àwọn ìbéèrè rẹ (nípasẹ̀ ẹnubodè), kì í ṣe IP rẹ | Àwọn ìbéèrè rẹ, kì í ṣe IP rẹ |

Kò sí èyí tó fi ohun tí o béèrè pamọ́ fún ẹni tó bá dáhùn ìbéèrè náà. Ìṣòro yẹn ni ìwádìí [Ìgbàpadà Ìwífún Àṣírí](/zcash-tech/private-information-retrieval) ń ṣiṣẹ́ lé lórí. Bí o kò bá fẹ́ gbẹ́kẹ̀ lé ẹnubodè ZODL fún àwọn ìbéèrè rẹ, lo ọ̀nà Manual pẹ̀lú Tor, tàbí [ṣiṣẹ́ sásẹ́fà tìrẹ](/zcash-tech/lightwallet-nodes).

## Àwọn Àṣìṣe Tó Wọ́pọ̀

**Ríronú pé OHTTP ń fi gbogbo nǹkan pamọ́.** Ó fi àdírẹ́sì IP rẹ pamọ́ fún àwọn sásẹ́fà. Ẹnubodè ZODL ṣì rí àwọn Búlọ́ọ̀kù kéékèèké àti Ìṣípò Owó tí Àpò Owó rẹ ń béèrè fún, àtúnfiránṣẹ́ náà sì ṣì rí i pé àdírẹ́sì IP rẹ ń bá a sọ̀rọ̀, ìgbà wo àti iye ìwífún mélòó.

**Ìrò pé ó bo àwọn sásẹ́fà àdáni.** Sásẹ́fà àdáni nínú ọ̀nà Manual ni a máa ń dé tààrà, àyàfi tí o bá tan Tor. Ojú-ewé sásẹ́fà fi “Custom · not private” hàn fún un.

**Ìrò pé ó bo gbogbo nǹkan inú app náà.** Àwọn ojú-ewé wẹ́ẹ̀bù àti àwòrán Flexa, àti àwọn ìjápọ̀ tí o ṣí, máa ń ṣí tààrà. ZODL máa ń béèrè kí o tó ṣí àwọn ojú-ewé Flexa nípasẹ̀ ìsopọ̀ àṣírí, kò sì gba àwọn àwòrán Flexa sílẹ̀ níbẹ̀.

**Ìrò pé a kò lè so àtúnfiránṣẹ́ àti ẹnubodè pọ̀ mọ́ra.** Ìlérí OHTTP dúró níwọ̀n ìgbà tí àwọn olùṣiṣẹ́ méjèèjì kò bá so àwọn àkọsílẹ̀ wọn pọ̀. Ìwé àpẹẹrẹ ètò ZODL sọ ní kedere pé ìfiwéra àkókò àti ìwọ̀n láti ọ̀dọ̀ àwọn olùṣiṣẹ́ tí wọ́n fọwọ́sowọ́pọ̀ kì í ṣe ohun tí OHTTP ń pèsè ààbò sí.

## Àwọn Ojú-ewé Tó Jọmọ́

* [Àwọn Nódù Àpò Owó Fẹ́ẹ́rẹ́fẹ́](/zcash-tech/lightwallet-nodes): ohun tí sásẹ́fà Àpò Owó fẹ́ẹ́rẹ́fẹ́ ń ṣe àti ohun tí ó lè rí, àti bí a ṣe ń yí àwọn sásẹ́fà padà
* [Ta Ni Ó Lè Rí Zcash Payment](/start-here/who-can-see-your-zcash-payment) Rẹ? Àlàyé ìpìlẹ̀ nípa àṣírí nẹ́tíwọ́ọ̀kì
* [Ìgbàpadà Ìwífún Àṣírí](/zcash-tech/private-information-retrieval): ìwádìí lórí fífi irú ìwífún tí Àpò Owó ń béèrè pamọ́
* [ZODL](/zcash-organizations/zodl): àjọ tó wà lẹ́yìn Àpò Owó náà

## Ibo ni mo ti lè kẹ́kọ̀ọ́ sí i?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [ìkójọ kóòdù zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) àti [ìwé àlàyé ìtòlẹ́sẹẹsẹ rẹ̀](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL fún Androidàkọsílẹ̀ àwọn àtúnṣe](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Ìmúdójúìwọ̀n tó kẹ́yìn:** Oṣù kọkànlá 2026
