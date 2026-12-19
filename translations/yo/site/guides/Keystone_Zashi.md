<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Keystone Zodl (tí a ń pè ní Zashi tẹ́lẹ̀) Ìtọ́sọ́nà Olùlò

> Pa ZEC tí a dáàbò bò mọ́ sínú ibi ìpamọ́ tútù: so hardware wallet Keystone pọ̀ mọ́ app Zodl (tí a ń pè ní Zashi tẹ́lẹ̀, tí a tún sọ orúkọ rẹ̀ di tuntun ní oṣù Kejìlá 2026), kí o sì fọwọ́ sí àwọn Ìṣípò Owó nípa lílo kóòdù QR.

## TL;DR

* Keystone 3 Pro (tàbí Keystone 3) pẹ̀lú firmware Cypherpunk ń ṣiṣẹ́ gẹ́gẹ́ bí ohun èlò ìfọwọ́sí tí kò sopọ̀ mọ́ ayélujára fún Zodl, kí ZEC tí a dáàbò bò lè wà ní ibi ìpamọ́ tútù.
* Láti ìgbà Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì NU7 (ní oṣù kọkànlá 5 2026), Keystone nílò firmware **3.2.2 tàbí tuntun jù** láti fọwọ́ sí àwọn Ìṣípò Owó Zcash. Tí o bá ṣètò rẹ̀ ṣáájú ìgbà yẹn, ṣe àtúnṣe ẹ̀rọ náà kí o tó fi owó ránṣẹ́ lẹ́ẹ̀kan sí i.
* Ṣáájú kí o tó bẹ̀rẹ̀: kí bátírì wà lókè 20%, okùn USB (tàbí káàdì MicroSD FAT32) fún àtúnṣe firmware, àti app Zodl lórí fóònù rẹ.
* Ṣàyẹ̀wò ẹ̀rọ náà lórí ojú-òpó wẹ́ẹ̀bù Keystone kọ́kọ́. Èyí ń jẹ́rìí pé ẹnikẹ́ni kò bá a jẹ́ nígbà tí wọ́n ń gbé e dé ọ̀dọ̀ rẹ.
* Ṣẹ̀dá Àpò Owó lórí Keystone, kí o sì kọ Ọ̀rọ̀ Ìmúpadàbọ̀ ọ̀rọ̀ 24 sílẹ̀ ní ibi àìsopọ̀. Kò wọ inú Zodl láé.
* So pọ̀: lórí Keystone tẹ “...” > Connect Software Wallet > Zodl, lẹ́yìn náà lórí Zodl tẹ Connect Hardware Wallet kí o sì ṣàwárí kóòdù QR náà.
* Zodl ló ń ṣe Ìṣípò Owó kọ̀ọ̀kan; ìwọ á fọwọ́ sí i, kí o sì fọwọ́ sí i lórí ìbòjú Keystone nípa ṣíṣàwárí àwọn kóòdù QR láti ẹ̀rọ kan sí òmíràn.

## Àlàyé Pàtàkì

Hardware wallet máa ń pa spending key rẹ mọ́ sínú ẹ̀rọ ọ̀tọ̀ kan tí kò ní sopọ̀ mọ́ ayélujára rárá. Keystone kò sopọ̀ mọ́ ayélujára: ó ń bá fóònù rẹ sọ̀rọ̀ nípasẹ̀ àwọn kóòdù QR nìkan, kì í ṣe Bluetooth tàbí USB.

Nínú ètò yìí, Zodl ni ẹ̀gbẹ́ “ìṣọ́.” Ó ń bá Nẹ́tíwọ́ọ̀kì Zcash ṣiṣẹ́ pọ̀ láti mú ìwọ̀ntúnwọ̀nsì rẹ tó wà ní ààbò jáde, ó sì ń pèsè àwọn Ìṣípò Owó. Keystone ló ní Ọ̀rọ̀ Ìmúpadàbọ̀, ó sì ń fọwọ́ sí àwọn Ìṣípò Owó. Fóònù tí wọ́n ti gbogun ti ààbò rẹ̀ lè rí ìwọ̀ntúnwọ̀nsì rẹ, ṣùgbọ́n kò lè gbé owó rẹ lọ láìsí ìfọwọ́sí lórí Keystone.

Ṣíṣe àtúnṣe app fóònù nìkan kò tó lẹ́yìn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì: Keystone náà gbọ́dọ̀ fọwọ́ sí àwọn Ìṣípò Owó fún ìmúdójúìwọ̀n pàtó kan. Lẹ́yìn tí NU7 bẹ̀rẹ̀ iṣẹ́ ní ọjọ́ 5 oṣù kọkànlá 2026, àwọn olùlò ròyìn pé Keystone wọn kò lè fọwọ́ sí àwọn Ìṣípò Owó Zcash mọ́ ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (ní ọjọ́ 11 oṣù kọkànlá 2026, Web3 àti Cypherpunk) tún èyí ṣe nípa gbígbé kóòdù Zcash ẹ̀rọ náà lọ sí àwọn ilé-ìkàwé ìtúsílẹ̀ NU7. Firmware Cypherpunk tún ti ní àyẹ̀wò ìmúdájú Àdírẹ́sì Kírípítò tí a dáàbò bò Zcash láti ìgbà 3.1.4 (ní oṣù kẹ̀wàá 2026): ẹ̀rọ náà máa ń ṣàyẹ̀wò bóyá àdírẹ́sì kan ṣoṣo tó parapọ̀ jẹ́ ti Àpò Owó tirẹ̀.

Àwọn ìgbésẹ̀ tó wà ní ìsàlẹ̀ yìí ṣàlàyé bí a ṣe ń mú ẹ̀rọ náà sílẹ̀, ṣàyẹ̀wò rẹ̀, ṣe àtúnṣe firmware, ṣẹ̀dá Àpò Owó, àti so ó pọ̀ mọ́ Zodl.

## Àkótán

Twitter Ìtọ́sọ́nà:  => [Zodl (tí a ń pè ní Zashi tẹ́lẹ̀) x Àkópọ̀ Hardware Wallet Keystone Ìtọ́sọ́nàTwitter](https://x.com/zashi_app/status/1869793574880973144) 

Ìsopọ̀ yìí jẹ́ ìlọsíwájú pàtàkì nínú bí a ṣe lè lo Zcash, nípa mímú kí ó ṣeé ṣe láti pa ZEC tí a dáàbò bò mọ́ sínú ibi ìpamọ́ tútù. Àwùjọ Zcash ti kojú ìṣòro pẹ̀lú àwọn pẹpẹ hardware wallet mìíràn tẹ́lẹ̀, ṣùgbọ́n Keystone di alábàáṣiṣẹ́pọ̀ tí ó múra láti ta ààlà síwájú àti láti ṣe àtúnṣe tuntun pọ̀ mọ́ Electric Coin Company. Ẹgbẹ́ Keystone gba Owó ìtìlẹ́yìn ZCG láti ṣe àtìlẹ́yìn fún apá iṣẹ́ tiwọn.

## Ìtọ́ni Keystone X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Keystone X Zodl Tutorial"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Ìmúrasílẹ̀
[Paṣẹ̀ fún Keystone 3 Pro tàbí Keystone 3](https://keyst.one) 

Ìpele Bátírì: Rí i dájú pé ìpele bátírì ẹ̀rọ keystone rẹ ga ju 20% lọ.

Okùn USB tàbí Káàdì SD:

- Okùn USB fún àtúnṣe firmware (ó wà nínú àpótí).
- Káàdì Micro SD (tí kò tó 1 TB) fún àwọn ìmúdójúìwọ̀n (ra lọ́tọ̀).

Wọlé sí ojú-òpó wẹ́ẹ̀bù Keystone fún Ìmúdájú àti Àtúnṣe Firmware.

Ṣètò app Zodl lórí ẹ̀rọ alágbèéká rẹ.

## [Ìtọ́sọ́nà Ìgbésẹ̀-ní-Ìgbésẹ̀(Ẹ̀rọ Keystone)](https://keyst.one/get-started) 


**Yan Èdè Rẹ**

- **Ìmúdájú Ẹ̀rọ (nípasẹ̀ QR):** Ìmúdájú Ẹ̀rọ ṣe pàtàkì láti ṣàwárí bóyá ẹnìkan ti ba ẹ̀rọ náà jẹ́ nígbà ìrìnàjò, láti dènà ìkọlù sí ẹ̀wọ̀n ìpèsè, àti láti rí i dájú pé firmware tí a fi sórí ẹ̀rọ náà wà ní ààbò.
  - Ṣàbẹ̀wò sí ojú-ìwé Ìmúdájú Ẹ̀rọ lórí ojú-òpó wẹ́ẹ̀bù Keystone.
  - Tẹ Scan QR Code lórí ojú-òpó wẹ́ẹ̀bù òṣìṣẹ́.
  - Lo kámẹ́rà Keystone rẹ láti ṣàwárí kóòdù QR tó hàn lórí ojú-òpó wẹ́ẹ̀bù náà.
  - Kóòdù ìmúdájú kan yóò hàn lórí ìbòjú Keystone rẹ.
  - Tẹ kóòdù yìí sí ojú-òpó wẹ́ẹ̀bù láti parí ìlànà ìmúdájú náà.

- **Ìmúdójúìwọ̀n Firmware:**
  - Fún Zcash, fi 3.2.2 tàbí èyí tó tún wà lẹ́yìn rẹ̀ sí i. Firmware àtijọ́ kò lè fọwọ́ sí Ìṣípò Owó láti ìgbà NU7 (wo òkè).
  - Ṣe ìmúdójúìwọ̀n nípasẹ̀ káàdì MicroSD
    - Rí i dájú pé Àpò Owó Keystone rẹ ní agbára bátírì tó kéré tán tó 20%.
    - Fi káàdì SD sínú kọ̀ǹpútà rẹ, kí o sì ṣe fọ́ọ̀mà rẹ̀ sí FAT32.
    - Ṣe ìgbàsílẹ̀ ẹ̀dà firmware tuntun jù lọ ti Cypherpunk láti ojú ìwé Ìmúdójúìwọ̀n Firmware [Keystone](https://keyst.one/firmware), kí o sì fi fáìlì keystone3.bin pamọ́ sínú gbòngbò káàdì MicroSD rẹ.
    - Fi káàdì SD tó ní firmware sínú Àpò Owó Keystone rẹ.
    - Wọ inú àṣàyàn “Ṣe Ìmúdójúìwọ̀n” lórí Àpò Owó Keystone rẹ, lẹ́yìn náà tẹ̀lé àwọn ìtọ́ni tó hàn lójú-iboju láti bẹ̀rẹ̀ ìmúdójúìwọ̀n náà.
  - **Ṣe Ìmúdójúìwọ̀n nípasẹ̀ Okùn USB**
    - Tí ẹ̀dà firmware rẹ bá kéré sí 1.0.4, o ní láti kọ́kọ́ ṣe ìmúdójúìwọ̀n àkọ́kọ́ nípasẹ̀ káàdì MicroSD kí o tó lè tẹ̀síwájú pẹ̀lú ìmúdójúìwọ̀n USB.
    - Rí i dájú pé Àpò Owó Keystone rẹ ní agbára bátírì tó kéré tán tó 20%.
    - Fọwọ́ kan “Nípasẹ̀ USB”, kí o sì lo okùn USB láti so Àpò Owó Keystone rẹ mọ́ kọ̀ǹpútà rẹ. Fọwọ́ kan [“Fọwọ́ sí” láti fún Àpò Owó Keystone rẹ ní àṣẹ láti lo USB; bí bẹ́ẹ̀ kọ́, ó lè gba agbára ìgbàjáde nìkan.
    - Ṣí ẹ̀rọ aṣàwárí wẹ́ẹ̀bù kọ̀ǹpútà rẹ, kí o sì lọ sí ojú ìwé Ìmúdójúìwọ̀n Firmware [Keystone](https://keyst.one/firmware)
    - Lórí ojú ìwé ìmúdójúìwọ̀n náà, tẹ bọ́tìnì “Fi Ìmúdójúìwọ̀n Sí I”, kí o sì tẹ̀lé àwọn ìtọ́ni tí a pèsè láti fi firmware tuntun jù lọ sí i.
- **Ṣẹ̀dá Àpò Owó:**
    - Ọ̀rọ̀ aṣínà tó lágbára: Yan PIN tàbí ọ̀rọ̀ aṣínà tó lágbára láti dáàbò bo Àpò Owó rẹ.
    - Sọ orúkọ fún Àpò Owó rẹ (Kò pọndandan): Tí o bá fẹ́, fún Àpò Owó rẹ ní orúkọ kí o lè mọ̀ ọ́n ní rọrùn, tàbí fo ìgbésẹ̀ yìí kọjá.
    - Yan “Ṣẹ̀dá Àpò Owó Tuntun” tí èyí bá jẹ́ ìgbà àkọ́kọ́ tí o ń ṣètò Àpò Owó kan.
    - Ẹ̀rọ rẹ yóò ṣe ìpilẹ̀ṣẹ̀ Ọ̀rọ̀ Ìmúpadàbọ̀ ọ̀rọ̀ 24 kan.
    - Kọ Ọ̀rọ̀ Ìmúpadàbọ̀ yìí sílẹ̀, kí o sì tọ́jú rẹ̀ sí ibi ààbò.
    - Jẹ́rìí sí Ọ̀rọ̀ Ìmúpadàbọ̀ náà nípa rírí i dájú pé àwọn ọ̀rọ̀ náà wà ní ìtòlẹ́sẹẹsẹ tó tọ́ gẹ́gẹ́ bí wọ́n ṣe hàn lójú-iboju.
- **So Zodl + Àpò Owó Keystone Mọ́ra:**
    - Lórí ẹ̀rọ Keystone: Fọwọ́ kan … lójú ìwé àkọ́kọ́
    - Fọwọ́ kan “So Àpò Owó Sọ́fítíwẹ́ọ̀” kí o sì yan Zodl. Kóòdù QR láti so mọ́ Zodl yóò hàn.
    - Nínú Àpù Zodl: Fọwọ́ kan àkójọ ìsàlẹ̀ Zodl (ní òkè òsì ojú-iboju)
    - Fọwọ́ kan “So Àpò Owó Ohun Èlò Mọ́ra”
    - Fọwọ́ kan “Ṣetán Láti Ṣàyẹ̀wò”
    - Ṣàyẹ̀wò QR tó hàn lórí Ẹ̀rọ Keystone
    - Nínú Àpù Zodl: Jẹ́rìí sí Àkọọ́lẹ̀ Àpò Owó Keystone nípa fífọwọ́ kan àkọọ́lẹ̀ tó hàn
    - Fọwọ́ kan “So Mọ́ra” ní ìsàlẹ̀ ojú-iboju


## Ìrànlọ́wọ́ Àfikún

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Connect Keystone Hardware Wallet to Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Sign an Outgoing Transaction with Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
