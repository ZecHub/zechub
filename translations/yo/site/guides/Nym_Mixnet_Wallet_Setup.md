<a href="https://github.com/zechub/zechub/edit/main/site/guides/Nym_Mixnet_Wallet_Setup.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ṣe Àtúnjúwe Ìrìnkèrindò Àpò Owó Zcash Lórí Nym Mixnet

> Ìjẹ́rìísí tó kẹ́yìn: Oṣù Kẹ́sàn-án 29, 2026

Zcash Ìṣípò Owó Tí a dáàbò bò ń dáàbò bo dátà Ìṣípò Owó lórí on-chain, ṣùgbọ́n àwọn Àpò Owó ṣì ń bá ara wọn sọ̀rọ̀ lórí Íńtánẹ́ẹ̀tì. Àwọn tó ń ṣọ́ Nẹ́tíwọ́ọ̀kì lè rí àwọn àlàyé míì bíi Àdírẹ́sì IP rẹ, ìgbà tí Àpò Owó rẹ bá sopọ̀, àti àwọn ètò ìbánisọ̀rọ̀ tó kàn sí.

Nym ń fi ìpele Àṣírí Nẹ́tíwọ́ọ̀kì ọ̀tọ̀ kún un. Ní oṣù Kẹ́sàn-án 2026, ọ̀nà tó dára jù lọ sinmi lórí Àpò Owó náà:

1. **Yan ìṣọ̀kan Nym abinibi ti Àpò Owó kan tí ó bá wà.**
2. Bí kò bá sí, lo **ìpele ẹ̀rọ-ṣiṣẹ́ NymVPN Mixnet** kí ìrìnkèrindò Nẹ́tíwọ́ọ̀kì Àpò Owó lè gba ọ̀nà Nym láìsí ìgbẹ́kẹ̀lé lórí ìtìlẹ́yìn aṣojú pàtó ti Àpò Owó.

Fún àlàyé gbogbogbò nípa VPN àti dVPN, wo [VPN àti dVPN](../Privacy_Tools/VPN_and_DVPN.md).

## Ohun tí Nym ń kún un — àti ohun tí kò ṣe

Tí a dáàbò bò Zcash payment àti irinṣẹ́ Àṣírí nẹ́tíwọ́ọ̀kì kan ń yanjú àwọn ìṣòro ọ̀tọ̀ọ̀tọ̀:

- **Àwọn Púùlù Zcash Tí a dáàbò bò** ń dáàbò bo àwọn àlàyé Ìṣípò Owó lórí on-chain.
- **Ìdarí ìrìnkèrindò mixnet ti Nym** ni a ṣe láti dín ìsopọ̀ tó wà láàárín ìdánimọ̀ Nẹ́tíwọ́ọ̀kì gidi rẹ àti iṣẹ́ tó ń gba ìrìnkèrindò Àpò Owó kù.
- Ibùdó tí a bá kàn sí nípasẹ̀ tánẹ́lì NymVPN ẹ̀rọ-ṣiṣẹ́ yẹ kí ó rí ojú-ọ̀nà àbájáde Nym dípò Àdírẹ́sì IP ilé tàbí fóònù alágbèéká rẹ.

Mixnet ti Nym ń lo ọ̀pọ̀lọpọ̀ ìpele ìfò, dídàpọ̀ àwọn páketì, ìdádúró tí a ṣètò láìròtẹ́lẹ̀, ìrìnkèrindò ìbòrí, àti Ìṣàmìpamọ́ alubosa láti dín ìtújáde àlàyé Nẹ́tíwọ́ọ̀kì kù.

Nym **kò** dáàbò bo ọ́ lọ́wọ́ ẹ̀rọ tí wọ́n ti fọ́ sínú rẹ, sọ́fítíwè Àpò Owó búburú, gbólóhùn ìgbàpadà tí a ṣí payá, ìdánimọ̀ tí o ṣí payá nípasẹ̀ àkáǹtì ilé pàṣípààrọ̀, tàbí ìpàdánù Àṣírí tí ìṣe Zcash Gbangba fa.

## Ìtìlẹ́yìn Nym abinibi: kọ́kọ́ lo èyí tí ó bá wà

Nym kéde ní Oṣù Kẹ́sàn-án 24, 2026 pé iṣẹ́ Zcash Owó ìtìlẹ́yìn Agbègbè rẹ ti parí, àti pé ìtìlẹ́yìn mixnet abinibi ti ń dé sínú àwọn Àpò Owó Zcash gidi.

### Àpò Owó Zingo!

Zingo PC ní ìrìnkèrindò Nym abinibi. Zingo Mobile tún ní Ipo Mixnet lórí iOS àti Android, ó sì ń lo aṣojú Nym inú ìṣàfilọ́lẹ̀.

Ìṣe lọ́wọ́lọ́wọ́ tí Zingo ṣàkọsílẹ̀ ni:

- Ìṣàkóso Nym wà lábẹ́ **Settings → Nym Mixnet**.
- A máa ń fi ìsanwó ránṣẹ́ nípasẹ̀ mixnet.
- Ìfiránṣẹ́ ìṣípò Ironwood náà ń gba ọ̀nà ìfìránṣẹ́ ààbò kan náà.
- Àwọn ìbéèrè iye owó ZEC náà ń gba ọ̀nà nípasẹ̀ mixnet.
- Ìfìránṣẹ́ máa ń kùnà dípò kí ó yí ọ̀nà padà ní ìkọ̀kọ̀ nígbà tí Nym bá ṣiṣẹ́: bí ìrìnkèrindò mixnet kò bá sí, a kì í fi ìsanwó ránṣẹ́ lórí clearnet láìsọ fún ọ.
- **Ìmúṣiṣẹ́pọ̀ chain kò gba ọ̀nà mixnet lọ́wọ́lọ́wọ́** nínú Zingo PC. Àwọn búlọ́ọ̀kù kéékèèké, àwọn ìbéèrè nullifier, gbígbà Ìṣípò Owó, ìrìnkèrindò mempool, àti àyẹ̀wò ìlera olupin ṣì ń lo ìsopọ̀ olupin déédéé.

Ìyàtọ̀ yìí ṣe pàtàkì: Ìṣọ̀kan abinibi Zingo ń dáàbò bo ọ̀nà ìkéde Ìṣípò Owó tí ó ní ìsopọ̀ jù lọ, ṣùgbọ́n kò tíì jẹ́ tánẹ́lì Nẹ́tíwọ́ọ̀kì fún gbogbo ẹ̀rọ.

Bí àwòṣe ewu rẹ bá tún béèrè pé kí a fi ìrìnkèrindò ìmúṣiṣẹ́pọ̀ pamọ́ fún olupin, lo tánẹ́lì Àṣírí ẹ̀rọ-ṣiṣẹ́ bíi NymVPN pẹ̀lú, kí o sì mọ̀ pé èyí máa ń mú ìdádúró àti dídíjú sí i.

Àwọn orísun:

- https://github.com/zingolabs/zingo-pc#the-nym-mixnet
- https://github.com/zingolabs/zingo-mobile
- https://nym.com/blog/nym-mixnet-zcash-wallets

### Zkool

Nym sọ pé **Zkool** ti ń ṣe àtìlẹ́yìn báyìí fún sísopọ̀ mọ́ ètò RPC Zcash lórí mixnet Nym nípa lílo ìṣàkóso abinibi.

Zkool ni arọ́pò YWallet tí wọ́n ń tọ́jú ní ṣíṣe lọ́wọ́lọ́wọ́. Iṣẹ́ náà tún ń ṣe àtìlẹ́yìn fún ṣíṣe aṣojú Tor àti àwọn iṣẹ́ alubosa fún àwọn ìsopọ̀ olupin Zcash.

Yan àṣàyàn Nym abinibi ti Zkool dípò gbígbìyànjú láti fipá mú àkójọpọ̀ YWallet àtijọ́ gba ọ̀nà aṣojú tí a kò ṣàkọsílẹ̀.

Àwọn orísun:

- https://nym.com/blog/nym-mixnet-zcash-wallets
- https://github.com/hhanh00/zkool2

### Nozy

NozyWallet tún ní àwọn ọ̀nà ìrìnkèrindò tó mọ̀ nípa Nym. Ìmúṣẹ́ lọ́wọ́lọ́wọ́ rẹ̀ ń ṣe àtìlẹ́yìn fún ṣíṣe ìdarí fífi Ìṣípò Owó jáde lórí mixnet Nym àti ọ̀nà dVPN Nym ọ̀tọ̀ fún ìmúṣiṣẹ́pọ̀ búlọ́ọ̀kù kéékèèké. Ka àwọn wọ̀nyí sí ààbò ọ̀tọ̀ọ̀tọ̀; má ṣe rò pé gbogbo ìbéèrè Àpò Owó ló máa ń lo mixnet láìṣàyẹ̀wò.

Àwọn orísun:

- https://github.com/LEONINE-DAO/Nozy-wallet
- https://github.com/LEONINE-DAO/Nozy-wallet/blob/master/docs/reference/NYM_SEND_EGRESS_CASE_BREAKDOWN.md
- https://github.com/LEONINE-DAO/Nozy-wallet/blob/master/docs/reference/NYM_DVPN_SYNC_CASE_BREAKDOWN.md

### Zodl

Zodl ní **Ààbò Tor** tí a ṣe sínú rẹ̀ lọ́wọ́lọ́wọ́, èyí tí kì í ṣe ìṣọ̀kan Nym abinibi kan náà gẹ́gẹ́ bí èyí tí a ṣàlàyé lókè fún Zingo, Zkool, àti Nozy.

Ẹ̀yà Tor ti Zodl lè darí fífi Ìṣípò Owó jáde, gbígba dátà Ìṣípò Owó, àwọn ìbéèrè oṣùwọ̀n pàṣípààrọ̀, àti àwọn ìpè API ẹnikẹta gba ọ̀nà Tor. Nym sọ ní Oṣù Kẹ́sàn-án 24, 2026 pé ìjíròrò tó ń lọ lọ́wọ́ pẹ̀lú ẹgbẹ́ Zodl nípa ìṣọ̀kan mixnet tó gbòòrò ṣì ń lọ lọ́wọ́.

Fún Zodl lónìí, lo ọ̀kan nínú àwọn wọ̀nyí:

- Ààbò Tor tí Zodl ṣàkọsílẹ̀, tàbí
- NymVPN ẹ̀rọ-ṣiṣẹ́ bí ète rẹ bá jẹ́ láti darí ìrìnkèrindò gbogbogbò ti ẹ̀rọ Àpò Owó gba ọ̀nà Nym.

Má ṣe rò pé Tor àti Nym jẹ́ ìrìnkèrindò tí a lè fi rọ́pò ara wọn nínú Àpò Owó nítorí pé àwọn méjèèjì jẹ́ àwọn Nẹ́tíwọ́ọ̀kì Àṣírí.

Zodl Tor àwọn ètò:

**More → Advanced Features → Beta: Tor Protection → Enable → Save changes**

Àwọn orísun:

- https://support.zodl.com/article/17-enabling-tor-protection
- https://nym.com/blog/nym-mixnet-zcash-wallets

## Ọ̀nà ìgbàpadà: NymVPN ẹ̀rọ-ṣiṣẹ́

Èyí ni àṣàyàn Nym tó bá ọ̀pọ̀lọpọ̀ nǹkan mu jù lọ, nítorí pé kò béèrè pé kí Àpò Owó mọ bí a ṣe ń ṣètò aṣojú pàtó fún Nym.

### 1. Fi NymVPN sí ẹ̀rọ

Ṣe ìgbàsílẹ̀ NymVPN láti ojúlé wẹ́ẹ̀bù òṣìṣẹ́ Nym nìkan tàbí láti ilé ìtajà ìṣàfilọ́lẹ̀ òṣìṣẹ́ kan:

- https://nym.com/
- https://nym.com/blog/nymvpn-v2026.12

NymVPN ń ṣe àtìlẹ́yìn fún Android, iOS, Linux, Windows, àti macOS.

### 2. Yan ipo Mixnet

NymVPN ní **Ipo Yára**, ọ̀nà dVPN ìfò 2 kan tí a mú dára sí fún ìdádúró kékeré, àti **Ipo Mixnet**, ọ̀nà mixnet ìfò 5 kan tí a mú dára sí fún ààbò tó lágbára sí i lòdì sí ìtújáde àlàyé Nẹ́tíwọ́ọ̀kì. Fún ìṣe Àpò Owó tó ní ìmọ̀lára, yan ipo Mixnet, kí o sì dúró títí oníbàárà náà yóò fi sọ pé ìsopọ̀ ti fìdí múlẹ̀ kí o tó ṣí tàbí tún Àpò Owó ṣe.

### 3. Fi àwọn ètò Nẹ́tíwọ́ọ̀kì déédéé sílẹ̀ fún Àpò Owó

Tí ẹ̀rọ-ṣiṣẹ́ bá ti ń darí ìrìnkèrindò nípasẹ̀ NymVPN tẹ́lẹ̀, ọ̀pọ̀ Àpò Owó kò nílò àwọn ètò aṣojú àkànṣe.

Ṣí Àpò Owó bí o ṣe máa ń ṣe, kí o sì jẹ́ kí ó mú ara rẹ̀ ṣiṣẹ́pọ̀.

Bí NymVPN bá ní ìdarí ìpín tánẹ́lì lórí ẹ̀rọ rẹ, jẹ́rìí pé Àpò Owó wà **nínú tánẹ́lì ààbò**, tí kò sì sí lórí àkójọ àwọn tí a yọ kúrò tàbí tí a gbà wọlé láìlo tánẹ́lì.

### 4. Ṣàyẹ̀wò tánẹ́lì kí o tó lo Àpò Owó

Àyẹ̀wò ẹ̀rọ-ṣiṣẹ́ tó rọrùn:

1. Ge ìsopọ̀ NymVPN.
2. Ṣèbẹ̀wò sí iṣẹ́ gbogbogbò fún ṣíṣàyẹ̀wò IP, tàbí lórí ẹ̀rọ ìkọ̀wé ṣiṣẹ́:

   ```bash
   curl https://api.ipify.org
   ```

3. Kọ IP tí a rí sílẹ̀.
4. Sopọ̀ mọ́ NymVPN ní ipo Mixnet.
5. Tún àyẹ̀wò náà ṣe.

IP gbogbogbò tí a rí yẹ kí ó yí padà.

Èyí jẹ́rìí sí tánẹ́lì ẹ̀rọ-ṣiṣẹ́. Kò **jẹ́rìí** pé gbogbo ìbéèrè tí Àpò Owó pàtó kan bá ṣe ń gba ọ̀nà kan náà bí ìṣàfilọ́lẹ̀ tàbí ẹ̀rọ-ṣiṣẹ́ bá ní àwọn òfin ìdarí pàtàkì.

Fún ìdánilójú sí i lórí ẹ̀rọ ìkọ̀wé:

- ṣe àyẹ̀wò ìlànà Àpò Owó pẹ̀lú irinṣẹ́ àbójútó Nẹ́tíwọ́ọ̀kì ẹ̀rọ-ṣiṣẹ́,
- jẹ́rìí pé kò sí ìyọkúrò nínú tánẹ́lì ìpín,
- jẹ́rìí pé ìṣe Àpò Owó tí a retí máa ń yí padà tí a bá ge ìsopọ̀ NymVPN.

Má ṣe fi àwọn fọ́tò ìbòjú tó ní àwọn Àdírẹ́sì Àpò Owó, ìwọ̀ntúnwọ̀nsì owó, àwọn ID Ìṣípò Owó, àwọn Àdírẹ́sì IP, tàbí ohun èlò ìgbàpadà hàn ní gbangba nígbà tó o bá ń yanjú ìṣòro.

## Ipo aṣojú dApp / Àpò Owó NymVPN

NymVPN tún ní ipo aṣojú fún ìṣàfilọ́lẹ̀ àti Àpò Owó tí ń lo ìdarí SOCKS5 / RPC nípasẹ̀ mixnet.

Àkọsílẹ̀ ìṣètò gbogbogbò ti Nym fi èyí hàn jù lọ pẹ̀lú ìṣètò RPC irú Ethereum. Ó wúlò fún sọ́fítíwè tó ṣe àtìlẹ́yìn pàtó fún ọ̀nà aṣojú/RPC gbogbogbò tó bá mu, ṣùgbọ́n kò yẹ kí a **rò** pé yóò ṣiṣẹ́ pẹ̀lú gbogbo Àpò Owó Zcash.

Lo ọ̀nà yìí kìkì nígbà tí àkọsílẹ̀ Àpò Owó fúnra rẹ̀ bá jẹ́rìí pé ó ń ṣe àtìlẹ́yìn fún aṣojú tàbí RPC tó bá mu.

Bí bẹ́ẹ̀ kọ́, yan:

- ìṣọ̀kan Nym abinibi ti Àpò Owó, tàbí
- NymVPN ẹ̀rọ-ṣiṣẹ́.

## Ìyípadà ìṣe àti àkókò ìdádúró

Mixnet máa ń fi iyára rúbọ mọ̀ọ́mọ̀ kí ààbò ìtújáde àlàyé lè lágbára sí i.

Rétí pé ó lè ní ipa lórí:

- ìmúṣiṣẹ́pọ̀ Àpò Owó àkọ́kọ́,
- àwọn ìmúṣiṣẹ́pọ̀ ìmúgbàbọ̀ ńlá,
- àwọn ìbéèrè ìtàn Ìṣípò Owó,
- àwọn ìgbà ìdádúró RPC tó kọjá ààlà,
- àwọn ìpè API ẹnikẹta.

Ìtọ́sọ́nà tó wúlò:

- Bẹ̀rẹ̀ pẹ̀lú àwọn ètò Nym àiyipada.
- Rétí pé ìmúṣiṣẹ́pọ̀ àkọ́kọ́ tàbí ìmúṣiṣẹ́pọ̀ ìmúgbàbọ̀ gígùn yóò gba àkókò púpọ̀ sí i.
- Tún ìgbà ìdádúró tó kọjá ààlà gbìyànjú kí o tó dín àwọn ètò Àṣírí kù.
- Má ṣe yí àwọn ipo Àṣírí padà léraléra lẹ́sẹ̀kẹsẹ̀ ṣáájú Ìṣípò Owó tó ní ìmọ̀lára.
- Bí o bá lo ọ̀nà tó yára fún ìmúṣiṣẹ́pọ̀ ńláńlá, mọ̀ pé ètò ìbánisọ̀rọ̀ tí o kàn sí lè rí ìdánimọ̀ Nẹ́tíwọ́ọ̀kì gidi rẹ ní àkókò yẹn.
- Ní ti Zingo PC pàtó, rántí pé ìrìnkèrindò Nym abinibi rẹ̀ ń dáàbò bo àwọn ìfìránṣẹ́ àti ìṣàyẹ̀wò iye owó lọ́wọ́lọ́wọ́, nígbà tí ìmúṣiṣẹ́pọ̀ ṣì ń gba ọ̀nà tààrà.

## Àwọn ohun tó yẹ ká gbé yẹ̀wò lórí fóònù alágbèéká

Lórí Android àti iOS, ihò VPN ẹ̀rọ-ṣiṣẹ́ sábà máa ń jẹ́ ọ̀nà tó rọrùn jù lọ láti darí ìrìnkèrindò gbogbogbò Àpò Owó gba ọ̀nà NymVPN: kọ́kọ́ so NymVPN pọ̀, lẹ́yìn náà ṣí Àpò Owó.

Bí VPN míì, ogiriina, tàbí ìdènà ìpolówó tó ń lo VPN agbègbè bá ti ń lo ìsopọ̀ VPN ẹ̀rọ-ṣiṣẹ́, ó ṣeé ṣe kí àwọn ọjà méjèèjì má lè ṣiṣẹ́ lẹ́ẹ̀kan náà. Ṣàyẹ̀wò ipò VPN ẹ̀rọ-ṣiṣẹ́ kí o tó rò pé Àpò Owó wà lábẹ́ ààbò.

## Àkójọ àyẹ̀wò àwòṣe ewu

Kí o tó gbẹ́kẹ̀ lé ìṣètò náà, bi ara rẹ pé:

- Ṣé mo ń lo àwọn Àdírẹ́sì Zcash Tí a dáàbò bò níbi tó yẹ?
- Ṣé Àpò Owó mi ní ìtìlẹ́yìn Nym abinibi?
- Bí ó bá rí bẹ́ẹ̀, irú ìrìnkèrindò wo gan-an ni ìṣọ̀kan abinibi yẹn ń dáàbò bo?
- Bí mo bá nílò ààbò tó gbòòrò sí i, ṣé NymVPN ti sopọ̀ kí Àpò Owó tó bẹ̀rẹ̀ ìṣe Nẹ́tíwọ́ọ̀kì?
- Ṣé òfin ìdarí tánẹ́lì ìpín kan ti yọ Àpò Owó kúrò?
- Ṣé mo gbẹ́kẹ̀ lé ipo aṣojú kan tí àkọsílẹ̀ Àpò Owó sọ pé ó ń ṣe àtìlẹ́yìn fún?
- Ṣé mo ń ṣí ìdánimọ̀ mi payá nípasẹ̀ ilé pàṣípààrọ̀, ìgbà ìlò aṣàwákiri, API ẹnikẹta, tàbí Àdírẹ́sì Gbangba?
- Ṣé mo ti múra sílẹ̀ fún ìmúṣiṣẹ́pọ̀ tó lọra sí i àti àwọn ìgbà ìdádúró tó kọjá ààlà lẹ́ẹ̀kọ̀ọ̀kan?

## Àwọn orísun

- Nym: mixnet Nym ti ń ṣiṣẹ́ báyìí nínú àwọn Àpò Owó Zcash, Oṣù Kẹ́sàn-án 24, 2026: https://nym.com/blog/nym-mixnet-zcash-wallets
- Ìṣe Nym ti Zingo PC: https://github.com/zingolabs/zingo-pc#the-nym-mixnet
- Ìrìnkèrindò Nym Mobile ti Zingo: https://github.com/zingolabs/zingo-mobile
- Ibi ìkópamọ́ kóòdù Zkool: https://github.com/hhanh00/zkool2
- Iṣẹ́ ìrìnkèrindò Nym ti NozyWallet: https://github.com/LEONINE-DAO/Nozy-wallet
- NymVPN v2026.12: https://nym.com/blog/nymvpn-v2026.12
- Ààbò Tor ti Zodl: https://support.zodl.com/article/17-enabling-tor-protection
