# Oblivious HTTP (OHTTP) n'ime e-akpa ego Zcash

Oblivious HTTP (OHTTP) bụ ọkọlọtọ IETF ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) maka iziga arịrịọ site na relay ka otu onye ọ bụla ghara ịhụ ma onye ị bụ ma ihe ị rịọrọ. ZODL na-eji ya zoo Adreesị akpa ego IP gị n'ebe sava e-akpa ego gị na-esikọ ozi dị. Na Android, ọ bụ njikọ ndabara kemgbe ZODL 3.20.0 (Nọvemba 2026).

## Nchịkọta dị mkpirikpi

* Sava e-akpa ego dị mfe enweghị ike ịgụ Azụmahia gị nke e chebere echebe, mana ọ na-ahụ Adreesị akpa ego IP gị na oge ị na-arụ ọrụ (lee [Ọdụ Lightwallet](/zcash-tech/lightwallet-nodes)). OHTTP na-ewepụ Adreesị akpa ego IP ahụ na ihe a na-ahụ.
* E-akpa ego gị na-ezoro arịrịọ nke ọ bụla maka **gateway** ma ziga ya site na **relay**. Relay ahụ na-ahụ Adreesị akpa ego IP gị mana ọ pụghị ịgụ arịrịọ ahụ. Gateway ahụ na-agụ arịrịọ ahụ mana ọ na-ahụ naanị Adreesị akpa ego relay ahụ.
* Nzuzo gị dabere n’aka ndị na-arụ relay na gateway ka ha ghara ijikọta ndekọ ha. Nhazi ZODL na-eme ka ndị na-arụ ọrụ nọọrọ onwe ha na-elekọta relay ndị ahụ, kemgbe 3.22.0 kwa, ngwa ahụ na-egosi na Private na-arụ ọrụ naanị mgbe relay ọ bụla ọ nwere ike iji dị na ndepụta ndị nọọrọ onwe ha.
* Na ZODL maka Android, **Private** (OHTTP) bụ ụdị njikọ ndabara. **Public** na **Manual** bụ nhọrọ ndị ọzọ, Tor ka dịkwa.
* Ọ na-ekpuchi arịrịọ sava nke e-akpa ego n’onwe ya, ọnụego mgbanwe ego, Mgbawe na oku API nke Flexa. Ọ naghị ekpuchi sava omenala, ibe weebụ na onyonyo Flexa, ma ọ bụ njikọ ị mepere.

## Ihe mere e-akpa ego dị mfe ji chọọ ya

E-akpa ego dị mfe na-arịọ sava maka blocks dị mkpirikpi, ọnọdụ osisi na ozi gbasara ugwo, ma nyefee ya Azụmahia ndị e mechara ka o gbasaa ha. Igodo gị na-anọ n’ọrụ gị, sava ahụ enweghịkwa ike ịgụ ego e chebere echebe ma ọ bụ memo. Ihe ọ pụrụ ịmụta nke ọma bụ Adreesị akpa ego IP gị na oge ị na-arụ ọrụ. Ụdị ihe iyi egwu nke ngwa e-akpa ego [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) depụtara Adreesị akpa ego IP dị ka ihe na-egosi onye, nke “nwere ike iduga ha n’ezie njirimara onye ọrụ”.

Ruo ugbu a, ụzọ bụ isi e si ewepụ ya bụ Tor. OHTTP bụ ụzọ nke abụọ, e wuru ya n’ime njikọ nke e-akpa ego n’onwe ya.

## Otú o si arụ ọrụ

Nhazi ZODL nke OHTTP nwere ebe atọ a na-esi agafe:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Kemgbe ZODL maka Android 3.22.0 (Nọvemba 30), arịrịọ nke ọ bụla na-agafe n’otu n’ime ọtụtụ relay nọọrọ onwe ha, a na-ahọpụta ya site n’iji ibu relay nke ZODL bịanyere aka na ya. Ndepụta relay ndị a na-ewere dị ka ndị nọọrọ onwe ha sitere na nhazi ngwa jikọrọ ọnụ nke ZODL (app-config 1.2.0, otu ndepụta ahụ ngwa iOS na-eji), kama ide ya n’ime ngwa ahụ. Ọ bụrụ na ndepụta ahụ adịghị ma ọ bụ na emebighị ya nke ọma, ngwa ahụ anaghị ewere relay ọ bụla dị ka nke nọọrọ onwe ya, ọ naghịkwa enye nhọrọ Private.

1. E-akpa ego ahụ na-enweta nhazi igodo ọha nke gateway ma nyochaa signature ya (envelope Ed25519 bịanyere aka na ya, nke e tinyere n’ime ngwa ahụ). Ọ na-enweta ya site na relay, DNS-over-HTTPS lookup na-abụ ụzọ ọzọ ma ọ bụrụ na nke ahụ ada.
2. Ọ na-edepụta arịrịọ ahụ ka ọ bụrụ Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) ma were HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) mechie ya n’iji igodo gateway.
3. Relay ahụ na-ebufe arịrịọ e mechiri emechi ahụ n’agbanweghị ya, ma tụfuo headers nwere ike igosi onye ahịa.
4. Gateway ahụ na-emepe arịrịọ ahụ, nyochaa ya megide ndepụta ebe a kwadoro, ma nyefee ya lightwalletd ma ọ bụ API e tinyere na ndepụta ikike (ọnụego mgbanwe ego, Mgbawe, Flexa). A na-emechikwa azịza ahụ ọzọ ma na-eziga ya n’otu ụzọ ahụ, ka e-akpa ego ahụ naanị nwee ike ịgụ ya.

Ihe ndị akụkụ nke ọ bụla na-ahụ, dịka akwụkwọ nhazi nke ZODL si kwuo:

| Akụkụ | Ihe ọ na-ahụ | Ihe ọ naghị ahụ |
|:--|:--|:--|
| Relay | Adreesị akpa ego IP gị, oge, nha arịrịọ na azịza e mechiri emechi | Ihe ị rịọrọ, ma ọ bụ sava zara |
| Gateway | Ihe dị n’arịrịọ na azịza, oge, nha, Adreesị akpa ego relay ahụ | Adreesị akpa ego IP gị |
| lightwalletd ma ọ bụ API ndị ọzọ | Arịrịọ gateway ahụ na-ebufe, Adreesị akpa ego gateway ahụ | Adreesị akpa ego IP gị, relay |

A na-etinye arịrịọ n’otu n’ime nha a kapịrị ọnụ (nzọụkwụ 4 KiB; iziga Azụmahia na-eji 16 ma ọ bụ 32 KiB), a na-etinyekwa azịza n’ime nha ndị ahụ, ka relay ghara ịmụta ọtụtụ ihe site na nha. Gateway anaghị edekọ Adreesị akpa ego ndị ahịa, ọ na-edekọkwa ID arịrịọ relay naanị n’ụdị a na-apụghị ijikọ na ndekọ relay ahụ mgbe e malitere ya ọzọ.

Gateway, ụlọakwụkwọ ndị ahịa na relay nnwale bụ koodu mepere emepe na [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Iji ya na ZODL

ZODL maka Android 3.20.0 gbanwere ihuenyo sava (igbe Settings, wee **Advanced Settings**, ma họrọ nhọrọ sava) ka ọ nwee ụdị njikọ atọ:

| Ụdị | Ihe ọ na-eme |
|:--|:--|
| **Private** | Sava ZODL site na OHTTP. Ọ bụ ndabara maka e-akpa ego ọhụrụ na ndị e-akpa ego họọrọ Automatic server selection |
| **Public** | Sava ọha kacha ọsọ, a na-agbanwe ya na akpaghị aka. Sava ọha nwere ike ịhụ Adreesị akpa ego IP gị ma ọ bụrụ na i meghị ka Tor rụọ ọrụ ma ọ bụ jiri VPN |
| **Manual** | Sava ị họọrọ, gụnyere nke omenala. Sava omenala ị debere tupu mmelite ahụ ga-adịkwa otu ahụ |

Ọ bụrụ na relay nzuzo enweghị ike iru, ZODL anaghị agbanwe gaa n’ụzọ ọzọ n’onwe ya. Ọ na-egosi mpempe nhọrọ na-enye gị ohere ichere ma ọ bụ gbanwee gaa na sava ọha, yana bọtịnụ Tor iji zoo Adreesị akpa ego IP gị na ha. Mgbawe na ọnụ ahịa ego na-akwụsị ruo mgbe njikọ nzuzo laghachiri. Ọ bụrụ na i si na mpempe nhọrọ ahụ gbanwee, e-akpa ego ahụ na-alaghachi na Private n’onwe ya ozugbo relay ahụ malitere ịrụ ọrụ ọzọ. A naghị agbanwe nhọrọ Public ma ọ bụ Manual i ji aka mee na akpaghị aka.

E-akpa ego ndị nọ na Public ma ọ bụ Manual na-ahụ ozi na Home nke na-enye njikọ nzuzo, yana nhọrọ “Ọ bụghị ugbu a” nke na-ezo ya ruo mgbe ebighị ebi.

Ngwa iOS nke ZODL ewepụtabeghị njikọ nzuzo ruo n’oge mwepụta 3.17.1 ya (Ọktoba 2026), n’agbanyeghị na SDK e-akpa ego iOS nke ZODL enweelarị onye ahịa OHTTP. Lelee ndetu mwepụta ngwa ahụ ka ị mara mgbe ọ ga-abịa.

## OHTTP ka ọ bụ Tor?

Ha abụọ na-ezo Adreesị akpa ego IP gị n’aka sava e-akpa ego. Ha na-eme mgbanwe dị iche iche:

| | OHTTP (ZODL Private) | Tor |
|:--|:--|:--|
| Ebe ole dị n’etiti gị na sava | Otu relay tinyere gateway | Circuit nke relay Tor atọ ndị ọrụ afọ ofufo na-elekọta |
| Ndị na-ekwesịghị imekọ ihe | Onye na-arụ relay na ZODL dịka onye na-arụ gateway | Relay mbata na ọpụpụ nke circuit gị |
| Ọsọ | Otu ebe mgbakwunye n’ụzọ | Dị nwayọọ karịa: onion routing na-agbakwunye oge igbu oge, ya mere mmekọrịta na-ewe ogologo oge |
| Sava ndị a na-eji | Sava ZODL naanị | Sava ọ bụla, gụnyere nke gị ma ọ bụ nke omenala |
| Ihe onye na-arụ sava ka na-amụta | Arịrịọ gị (site na gateway), ọ bụghị Adreesị akpa ego IP gị | Arịrịọ gị, ọ bụghị Adreesị akpa ego IP gị |

Ọ dịghị nke ọ bụla n’ime ha na-ezo ihe ị rịọrọ n’aka onye zara arịrịọ ahụ. Nke ahụ bụ nsogbu nyocha [iweghachite ozi nkeonwe](/zcash-tech/private-information-retrieval) na-arụ ọrụ na ya. Ọ bụrụ na ị chọghị ịtụkwasị gateway nke ZODL obi maka arịrịọ gị, jiri ọnọdụ Manual na Tor, ma ọ bụ [gbaa sava nke gị](/zcash-tech/lightwallet-nodes).

## Mmejọ ndị a na-emekarị

**Iche na OHTTP na-ezo ihe niile.** Ọ na-ezo Adreesị akpa ego IP gị n’aka sava. Gateway nke ZODL ka na-ahụ blocks dị mkpirikpi na Azụmahia e-akpa ego gị na-arịọ, relay ahụ ka na-ahụ na Adreesị akpa ego IP gị na-agwa ya okwu, oge ọ na-eme ya, na oke ozi ọ na-eziga.

**Iche na ọ na-ekpuchi sava omenala.** A na-enweta sava omenala nọ n’ọnọdụ Manual ozugbo ma ọ bụrụ na i meghị ka Tor rụọ ọrụ. Ihuenyo sava na-akara ya “Custom · not private”.

**Iche na ọ na-ekpuchi ihe niile dị n’ime ngwa ahụ.** Ibe weebụ na onyonyo Flexa, na njikọ ị mepere, na-ebu ozugbo. ZODL na-ajụ tupu imepe ibe Flexa na njikọ nzuzo, ọ naghị ebudata onyonyo Flexa n’ebe ahụ.

**Iche na a pụghị ijikọ relay na gateway.** Nkwa OHTTP na-adị naanị ma ndị na-arụ akụkụ abụọ ahụ ejikọtaghị ndekọ ha. Akwụkwọ nhazi nke ZODL kwuru hoo haa na OHTTP anaghị edozi njikọ oge na nha nke ndị na-arụ ọrụ na-emekọ ihe ọnụ nwere ike ime.

## Ibe ndị metụtara ya

* [Ọdụ Lightwallet](/zcash-tech/lightwallet-nodes): ihe sava e-akpa ego dị mfe na-eme na ihe ọ pụrụ ịhụ, na otu esi agbanwe sava
* [Onye nwere ike ịhụ Zcash Payment](/start-here/who-can-see-your-zcash-payment): nkọwa nzuzo netwọk maka ndị mbido
* [Iweghachite ozi nkeonwe](/zcash-tech/private-information-retrieval): nyocha banyere izochi data e-akpa ego na-arịọ
* [ZODL](/zcash-organizations/zodl): otu dị n’azụ e-akpa ego ahụ

## Ebee ka m ga-amụtakwu?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* Ebe nchekwa [zodl-ohttp repository](https://github.com/zodl-inc/zodl-ohttp) na [akwụkwọ nhazi ya](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL maka changelog nke Android](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Emelitere ikpeazụ:** Nọvemba 2026
