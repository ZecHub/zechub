# Zero to Zero Knowledge: Gbangba sí Tí a dáàbò bò Ìṣípò Owó àti Àwọn Àdírẹ́sì Ìṣọ̀kan

**Àkójọpọ̀:** Zero to Zero Knowledge

Tí o bá ń kọ́ nípa Zcash fún ìgbà àkọ́kọ́, wàá rí i pé oríṣi Ìṣípò Owó (transaction) méjì ló wà: **Gbangba** àti **Tí a dáàbò bò**.  

Lónìí, a ó kọ́ nípa wọn, a ó sì sọ̀rọ̀ nípa ọ̀kan lára àwọn ẹ̀yà tuntun nínú ètò àyíká #Zcash, **Àwọn Àdírẹ́sì Ìṣọ̀kan**.

---

## Ìṣípò Owó Gbangba sí Tí a dáàbò bò

- **Ìṣípò Owó Gbangba** máa ń lo **t-addresses** (tí a fi Base58 ṣe àkọsílẹ̀). Gbogbo nǹkan hàn fún gbogbo ènìyàn, gẹ́gẹ́ bíi ti Bitcoin.  
- **Ìṣípò Owó Tí a dáàbò bò** máa ń lo àwọn Àdírẹ́sì tí a ṣe àkọsílẹ̀ fún àwọn Púùlù **Sapling** tàbí **Orchard**. Àwọn wọ̀nyí máa ń fi òǹfààní olùránṣẹ́, olùgbà àti iye owó pamọ́ nípa lílo zero-knowledge proofs.

**Ìṣípò Owó Tí a dáàbò bò** túmọ̀ sí Ìṣípò Owó èyíkéyìí tó ní àwọn Àdírẹ́sì tí a ṣe àkọsílẹ̀ fún àwọn Púùlù Sapling/Orchard.

![Transparent vs Shielded intro](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

A ṣe àwọn **Àdírẹ́sì Ìṣọ̀kan (UAs)** láti **ṣọ̀kan** Ìṣípò Owó tí a dáàbò bò tàbí èyí tó jẹ́ Gbangba sínú Àdírẹ́sì kan ṣoṣo.

---

## Àwọn Oríṣi Àdírẹ́sì nínú Zcash

Oríṣi Àdírẹ́sì 3 ló wà ní lílò:

1. **(T) Gbangba** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Àdírẹ́sì Ìṣọ̀kan** – Bech32m  

Iye àwọn ààmì (àti nítorí náà, ìwọ̀n kóòdù QR) máa ń pọ̀ sí i fún oríṣi kọ̀ọ̀kan.

![Address types comparison](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![QR code size comparison](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Bí Àwọn Àdírẹ́sì Ìṣọ̀kan Ṣe Ń Ṣiṣẹ́

A máa ń ṣe àkọsílẹ̀ Àdírẹ́sì àti kọ́kọ́rọ́ gẹ́gẹ́ bí ìtẹ̀léra byte (**Ìṣàkọsílẹ̀ Àìlèsílẹ̀ (Raw Encoding)**).  
**Ìṣàkọsílẹ̀ Olùgbà (Receiver Encoding)** ní gbogbo ìwífún tó pọndandan láti gbe ohun ìní kan lọ nípa lílo ètò pàtó kan.

Ìṣàkọsílẹ̀ àìlèsílẹ̀ ti Àdírẹ́sì Ìṣọ̀kan jẹ́ àkópọ̀ àwọn ìṣàkọsílẹ̀ (typecode, length, addr) ti àwọn olùgbà:

- UA: `0x03`  
- Sapling: `0x02`  
- Gbangba: `0x01`  

**Pàtàkì**: Ó gbọ́dọ̀ wà ní ó kéré tán **Àdírẹ́sì ìsanwó kan tí a dáàbò bò** nínú gbogbo UA. (A kò tún ṣe àtìlẹ́yìn fún àwọn Àdírẹ́sì Sprout lẹ́yìn ìgbéga Canopy.)

![UA encoding structure](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Pàtó kíkún: **[ZIP-316: Àwọn Àdírẹ́sì Ìṣọ̀kan](https://zips.z.cash/zip-0316)**

---

## Àwọn Àǹfààní Àwọn Àdírẹ́sì Ìṣọ̀kan

- **Ó rọrùn fún àwọn pẹpẹ pàṣípààrọ̀ (exchanges)** - Wọ́n lè ṣe àtìlẹ́yìn fún fífi owó tí a dáàbò bò sínú àti yíyọ ọ́ jáde láìléwu sí i.  
- **Ó ṣe tán fún ọjọ́ iwájú** - A lè fi àwọn Púùlù tuntun tí a dáàbò bò kún un láì ba àwọn Àpò Owó jẹ́.  
- **A máa ń dáàbò bò ó láti ìbẹ̀rẹ̀** - Gbogbo UA ní ó kéré tán Àdírẹ́sì kan tí a dáàbò bò, nítorí náà, Àṣírí máa ń wà nílẹ̀ ní gbogbo ìgbà.

Èyí jẹ́ ìyípadà pàtàkì tó ti ń ran àwọn ZEC púpọ̀ sí i lọ́wọ́ láti ṣí lọ sí Púùlù tí a dáàbò bò.

---

## Orchard Ìṣípò Owó àti Àwọn Ìgbésẹ̀

Orchard ṣe àgbékalẹ̀ èrò tuntun kan tí wọ́n pè ní **Àwọn Ìgbésẹ̀**:

- Wọ́n dín jíjáde àwọn metadata kù nípa lílo **anchor kan ṣoṣo** fún gbogbo Ìgbésẹ̀ nínú Ìṣípò Owó kan.  
- Wọ́n so àwọn pápá (V4) Spend + Output pọ̀ sí commitment iye kan ṣoṣo.  
- Èyí mú kí ó ṣeé ṣe láti mú ètò proof Halo2 ṣiṣẹ́ dáadáa sí i.

Daira ṣàlàyé àwọn ipò Anchor (zcon3):

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/f6UToqiIdeY"
    title="Zcon3"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

## Ìwọ̀ntúnwọ̀nsì Iye àti Àṣírí

Ní àwọn ipò kan (fún àpẹẹrẹ, Ìṣípò Owó láàárín àwọn Púùlù), iye owó lè hàn sí ẹni tó ń ṣọ́nà láti òde. Síbẹ̀síbẹ̀, `valueBalanceSapling` àti `valueBalanceOrchard` máa ń lo **homomorphic commitments** láti fi hàn pé gbogbo ZEC tó wà nínú àwọn Púùlù tí a dáàbò bò tọ́, àti láti dènà ṣíṣe owó èké.

Ka sí i: [ZIP 209: Dídènà Ìwọ̀ntúnwọ̀nsì Iye Owó Chain Pool Tó Kọjá Ààlà](https://zips.z.cash/zip-0209)

---

## Ṣíṣàyẹ̀wò Ohun Tí Ìṣípò Owó Kan Ń Fihàn

Nígbà tí a kọ àkọlé yìí, ẹgbẹ́ ECC ìgbà yẹn (tó ti di ZODL báyìí, Ilé-iṣẹ́ Ìdàgbàsókè Ṣíṣí ti Zcash, tí Àpò Owó Zashi rẹ̀ sì ti di Zodl) ń pète àwọn ọ̀nà RPC tuntun ti `zcashd` tó máa jẹ́ kí àwọn olùlò ṣàyẹ̀wò Ìṣípò Owó tí wọ́n dábàá, kí wọ́n sì fọwọ́ sí i tàbí kọ̀ ọ́ ní ìbámu pẹ̀lú àwọn ànímọ́ Àṣírí rẹ̀. Ní ìṣe, `zcashd` gba àríyànjiyàn `privacyPolicy` kan lórí [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html), èyí tó kọ̀ fífi owó ránṣẹ́ èyíkéyìí tó bá fi ohun tó ju ohun tí ìlànà gbà lọ hàn (àṣàyàn àìyípadà jẹ́ `FullPrivacy`). `zcashd` fúnra rẹ̀ dé [ìparí àkókò iṣẹ́](https://zcash.github.io/zcash/user/end-of-life.html) rẹ̀ ní 18 Oṣù Keje 2026, kò sì ṣiṣẹ́ mọ́.

Àpò Owó ìrọ́pò rẹ̀, [Zallet](https://github.com/zcash/zallet) (tí ó ṣì wà ní ìpele beta), pa àwọn iye ìlànà kan náà mọ́. Ìtọ́kasí RPC [rẹ̀](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) tún ṣàlàyé `pczt_create`, èyí tó ń kọ́ Ìṣípò Owó kan, tó sì ń ròyìn ìlànà Àṣírí tó kéré jù tí ó nílò, àti `pczt_sign`, èyí tó ń fọwọ́ sí i lẹ́yìn tí olùpè bá ti jẹ́rìí sí ìlànà náà. Ní ìpapọ̀, wọ́n ń mú kí ó ṣeé ṣe láti ṣàyẹ̀wò àkọ́kọ́, kí o sì fọwọ́ sí i lẹ́yìn náà, gẹ́gẹ́ bí àkọlé náà ti ṣàpèjúwe.

---

## Ìmọ̀ràn

Àkọlé yìí tọ́ka sí **YWallet** ní ìpilẹ̀ṣẹ̀, fún ètò Ìṣípò Owó tó fi hàn kí o tó tẹ bọ́tìnì ìránṣẹ́. A kò ṣe àbójútó YWallet mọ́, a kì yóò sì mú un bá Ironwood mu; nítorí náà, kò lè tẹ̀lé chain mọ́. Yan Àpò Owó tí a ṣì ń ṣe àbójútó rẹ̀ láti ojú ìwé [Àwọn Àpò Owó](https://zechub.wiki/wallets) dípò rẹ̀, kí o sì fẹ́ èyí tó máa ń sọ ohun tí Ìṣípò Owó kan yóò fi hàn fún ọ kí ó tó jáde.

Àpilẹ̀kọ tó dára nípa Àṣírí Ìṣípò Owó: https://medium.com/@hanh.huynh/

---

**Àkọlé Àkọ́kọ́ láti ọwọ́ ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*Ojú ìwé yìí ni a kó jọ láti inú àkọlé Zero to Zero Knowledge ìpilẹ̀ṣẹ̀ fún wiki ZecHub.*
