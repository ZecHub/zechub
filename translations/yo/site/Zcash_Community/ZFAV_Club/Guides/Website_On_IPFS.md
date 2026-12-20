<a href="https://github.com/Zechub/zechub/edit/main/site/Zcash_Community/ZFAV_Club/Guides/Website_On_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Tẹ Àwòrán Ìkànnì kan lórí IPFS 

![](/content-images/IPFS-40c2e22732.webp)

## Ìfilọ́lẹ̀ sí IPFS 

IPFS (InterPlanetary File System) jẹ́ ìlànà àti ẹ̀rọ alájọṣe-sí-aládàáṣiṣẹ́ tí a ṣe láti dá ọ̀nà tí kò ní ààlà sílẹ̀ fún ìpamọ́ àti pínpín àwọn fáìlì. 

Ko dabi awoṣe onibara-olupese ti aṣa ti intanẹẹti, IPFS gba awọn olumulo laaye lati pin awọn faili taara pẹlu ara wọn, dipo igbẹkẹle lori olupin aarin kan lati tọju ati pinpin akoonu. 

Àwọn fáìlì ní IPFS ni wọ́n máa ń lò láti fi adirẹsi ìsọfúnni *content-addressing*, èyí tó túmọ̀ sí wípé a fún fáìlù kọ̀ọ̀kan ní àkànṣe hash tàbí CONTENT IDENTIFIER (CID) tí ó dá lórí àwọn ohun tí ó wà nínú rẹ̀, tí a sì máa ń lo hash yìí láti gba fáìlẹ̀ náà padà láti inú nẹ́ẹ̀kì.

IPFS máa ń tọ́jú àkóónú gẹ́gẹ́ bí àwọn Búlọ́ọ̀kù tí àwọn CID ń dá mọ̀. Fífi fáìlì kún un máa ń tọ́jú rẹ̀ sórí nódù rẹ; kò túmọ̀ sí pé a máa ń ṣe ẹ̀dà rẹ̀ sí àwọn nódù mìíràn láìsí ìgbésẹ̀ míì. Jẹ́ kí ẹ̀dà kan wà lórí ayélujára tí a lè dé, tàbí ṣètò píńpìnnì láti ọ̀nà jíjìn, kí àwọn òǹkàwé mìíràn lè rí i gbà. Wo [IPFS ìpamọ́ pípẹ́](https://docs.ipfs.tech/concepts/persistence/).

Ka [Ìfilọlẹ sí IPFS](https://web.archive.org/web/20230206195124/https://blog.infura.io/post/an-introduction-to-ipfs)



## Ṣídá Ìkànnì Rẹ 

Fun apẹẹrẹ yii a n ṣe oju opo wẹẹbu ti o rọrun. 

[Àpẹẹrẹ Ìkànnì](https://web.archive.org/web/20250719173722/http://www.squirrel.surf/)


**Igbesẹ 1:** Ti o ko ba mọ nipa apẹrẹ oju-iwe ayelujara kọ akoonu akọkọ fun oju opo wẹẹbu rẹ pẹlu Akọle, Ara akọkọ ti ọrọ, pẹlu awọn ọna asopọ si awọn oju-ewe miiran / aaye ati awọn ẹsẹ.

**Igbesẹ 2:** Lo àdàkọ HTML!](https://nicepage.com/html-templates) Fi ọrọ ti o ti kọ ni ibamu. Oṣiṣẹ lati tun ṣẹda iwe aṣa .CSS fun oju opo wẹẹbu rẹ. 

**Ìgbésẹ̀ 3:** Fi ojú-ìwé àkọ́kọ́ rẹ sí `index.html` ní gbòngbò fódà ojú-òpó náà. Fi àwọn àwòrán àti CSS rẹ kún un, kí o lo àwọn ọ̀nà ojúlówó bíi `style.css` kí wọ́n lè ṣiṣẹ́ lábẹ́ URL ẹnu-ọ̀nà IPFS kan náà.

## Ṣíṣètò Ìkànnì kan

[IPFS Desktop](https://docs.ipfs.tech/install/ipfs-desktop/) ló ń ṣàkóso nódù fún ọ. Jẹ́ kí ó máa ṣiṣẹ́ nígbà tí o ń pín ojúlé rẹ.

Fún ọ̀nà [laini àṣẹ](https://docs.ipfs.tech/how-to/command-line-quick-start/), bẹ̀rẹ̀ ibi ìpamọ́ tuntun lẹ́ẹ̀kan ṣoṣo:

```sh
ipfs init
```

Lẹ́yìn náà, bẹ̀rẹ̀ nódù náà, kí o sì fi terminal yìí sílẹ̀ ní ṣíṣí:

```sh
ipfs daemon
```

Ṣiṣe àwọn àṣẹ tó kù nínú ebute kejì. Má ṣe bẹ̀rẹ̀ daemon kejì bí IPFS Desktop bá ti ń ṣàkóso ibi ìpamọ́ yìí.

**Fikun Àpamọ́ Ìkànnì sí IPFS**: 

Nínú IPFS Desktop, yan fódà tí àwọn fáìlì ojú-òpó wẹ́ẹ̀bù rẹ wà pẹ̀lú àṣàyàn Add Folder.

![](/content-images/ipfs-site-folder-2c96524d98.webp)

--

Fún ọ̀nà CLI, ṣiṣẹ́ èyí láti inú àpò ìpele òbí ti àpò ojú-òpó wẹ́ẹ̀bù rẹ:

```sh
ipfs add -r folder_name
```

Rọ́pò `folder_name` pẹ̀lú orúkọ fódà rẹ (fi àmì àyọkà yí orúkọ tó ní àlàfo ká). Fi CID pamọ́ sí ìlà `added ... folder_name` tó gbẹ̀yìn: ó dá gbogbo àkójọpọ̀ fáìlì mọ̀, kì í ṣe `index.html` nìkan.

### Ibi tí wọ́n ti fi àmì ìdánimọ̀ IPFS sí: 

Aṣẹ CLI `ipfs add` máa ń pin àkóónú tí a kó wọlé sí ẹ̀rọ agbègbè ní ìbámu pẹ̀lú ààbò. Ṣàyẹ̀wò pin folda pẹ̀lú:

```sh
ipfs pin ls YOUR_FOLDER_CID
```

Rọ́pò `YOUR_FOLDER_CID` pẹ̀lú CID láti ìgbésẹ̀ tó ṣáájú; àbájáde yẹ kí ó sọ pé `recursive`. Píńnìngì (pinning) ń dáàbò bo ẹ̀dà nódù yìí lọ́wọ́ ìkójọpọ̀ ìdọ̀tí, ṣùgbọ́n kò mú kí kọ̀ǹpútà tí a ti pa wà lórí ayélujára. Fún kíkọ́lé sí i nígbà tí nódù rẹ kò sí lórí ayélujára, ṣètò [píńnìngì láti ọ̀dọ̀ iṣẹ́ òde](https://docs.ipfs.tech/how-to/work-with-pinning-services/) kí o sì jẹ́rìí pé iṣẹ́ òde náà ti parí píńnìngì.

### Wọlé sí ìkànnì rẹ lórí IPFS: 

Kọ́kọ́ ṣàyẹ̀wò ojú-òpó rẹ nípasẹ̀ ẹnu-ọ̀nà agbègbè ní `http://127.0.0.1:8080/ipfs/YOUR_FOLDER_CID/` (lo èbúté ẹnu-ọ̀nà tí daemon rẹ tẹ̀ jáde bí ó bá yàtọ̀). Àmì ìdásílẹ̀ tó wà ní ìparí máa ń jẹ́ kí àwọn ìjápọ̀ ojúlówó ṣiṣẹ́ nínú àkójọ fáìlì náà.

Ẹnu-ọ̀nà gbogbogbòò bíi `https://ipfs.io/ipfs/YOUR_FOLDER_CID/` lè pèsè rẹ̀ nígbà tí ó bá lè gba àkóónú náà láti ọ̀dọ̀ nódù tí a lè dé. Àyẹ̀wò àwòrán ṣáájú ní agbègbè kò fi hàn pé gbogbo ènìyàn lè rí i.

Ninu ọran wa CID = "QmW2UEfap1vrRRvS5H9wed8qmsx4WsvXBk3GPGVVfWx3r3"


## IPNS ì ì 

InterPlanetary Ètò Orúkọ (IPNS) jẹ́ kó o lè ṣe àtúnṣe sí IPFS CID tí ó so mọ́ ìkànnì rẹ, tí yóò sì máa ṣiṣẹ́ gẹ́gẹ́ bí ìjápọ̀ dídúró. A pèsè rẹ̀ gẹ́gẹ́ bí kọ́kọ́rọ́.

![](/content-images/dns-query.a0134a75-9ef7817f80.webp)

Ni awọn eto akojọ aṣayan fun rẹ ojula foldre on IPFS tabili ohun elo yan Tẹjade si IPNS. 

![](/content-images/IPNS-2fe62cc369.webp)

Key: "k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n"

O tun le ṣee lo lati wo aaye wa nipasẹ ẹnu-ọna kan: https://ipfs.io/ipns/k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n


## Ìjápọ̀ DNS 
 
A ti dá ìkànnì náà, ní báyìí a nílò ọ̀nà kan láti tọ URL lọ sí ìsọfúnni inú rẹ̀. 

Fún `example.com`, ṣàfikún àkọsílẹ̀ DNS yìí, kí o sì rọ́pò `YOUR_FOLDER_CID` pẹ̀lú CID àkójọpọ̀ fáìlì rẹ.

| Irú | Orúkọ | Iye |
|---|---|---|
| TXT | `_dnslink.example.com` | `dnslink=/ipfs/YOUR_FOLDER_CID` |

Àwọn olùpèsè DNS kan máa ń fi agbègbè náà kún un fúnra wọn; tẹ `_dnslink` nìkan síbẹ̀. Tí o bá ń lo orúkọ IPNS tó wà lókè, iye náà lè jẹ́ `dnslink=/ipns/YOUR_IPNS_NAME` dípò. Wo [DNSLink](https://docs.ipfs.tech/concepts/dnslink/).

![](/content-images/example-c2a9edb28b.webp)

Lẹ́yìn ìtànkálẹ̀ DNS, dán `https://ipfs.io/ipns/example.com/` wò. Láti fi ojú-òpó náà hàn tààrà ní `https://example.com/` tún nílò ẹnu-ọ̀nà tó lè ṣe DNSLink àti ìṣètò HTTPS; àkọsílẹ̀ TXT nìkan kò ṣètò àwọn ohun wọ̀nyí. Tẹ̀lé [ìtọ́sọ́nà àkànsí-àgbègbè àdáni](https://docs.ipfs.tech/how-to/websites-on-ipfs/custom-domains/).

Ẹ kú ìkíni! Ẹ ti dá ojú-ewé kan tí kò lè gba àyẹ̀wò. 


**Àwọn ohun àmúṣọrọ̀**

[Àwọn ìwé IPFS](https://docs.ipfs.tech)

[Àwọn ìwé IPNS](https://docs.ipfs.tech/concepts/ipns/)

[DNS link Docs](https://dnslink.io/#introduction)
