<a href="https://github.com/Zechub/zechub/edit/main/site/ZFAV_Club/Guides_for_Creators/Publish_Site_on_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Tẹ Àwòrán kan jáde lórí IPFS

<a href="">
    <img src="/content-images/IPFS-40c2e22732.webp" alt="" width="800" height="400"/>
</a>



## Ìfilọ́lẹ̀ sí IPFS

IPFS (InterPlanetary File System) jẹ́ ìlànà àti ẹ̀rọ alájọṣe-sí-aládàáṣiṣẹ́ tí wọ́n ṣe láti dá ọ̀nà dídásílẹ̀ sílẹ̀ fún ìpamọ́ àti pínpín àwọn fáìlì.

Ko dabi awoṣe onibara ati olupin ti Intanẹẹti, IPFS gba awọn olumulo laaye lati pin awọn faili taara pẹlu ara wọn, dipo igbẹkẹle lori olupin aarin kan lati tọju ati pinpin akoonu.

Àwọn fáìlì ní IPFS ni wọ́n máa ń lò láti fi adirẹsi ìsọfúnni *content-addressing*, èyí tó túmọ̀ sí wípé a fún fáìlù kọ̀ọ̀kan ní àkànṣe hash tàbí CONTENT IDENTIFIER (CID) tí ó dá lórí àwọn ohun tí ó wà nínú rẹ̀, tí a sì máa ń lo hash yìí láti gba fáìlẹ̀ náà padà láti inú nẹ́ẹ̀kì.

IPFS máa ń tọ́jú àkóónú gẹ́gẹ́ bí àwọn Búlọ́ọ̀kù (blocks) tí a fi àwọn CID dá mọ̀. Fífi fáìlì kan kún un máa ń tọ́jú rẹ̀ sórí nódù (node) rẹ; kò sì máa ń ṣe ẹ̀dà rẹ̀ sí àwọn nódù mìíràn fúnra rẹ̀. Jẹ́ kí ẹ̀dà kan tó ṣeé dé wà lórí ayélujára, tàbí ṣètò píníngì láti ọ̀nà jíjìn, kí àwọn òǹkàwé mìíràn lè rí i gbà. Wo [IPFS ìpamọ́ pẹ́ títí](https://docs.ipfs.tech/concepts/persistence/).

**Ka: [Ìfilọ́lẹ̀ sí IPFS](https://blog.infura.io/post/an-introduction-to-ipfs)**

## Ṣídá Ìkànnì Rẹ

Fun apẹẹrẹ yii a n ṣe oju opo wẹẹbu ti o rọrun.

[Àpẹẹrẹ Ìkànnì](https://squirrel.surf/)

**Igbesẹ 1:** Ti o ko ba mọ nipa apẹrẹ oju-iwe ayelujara kọ akoonu akọkọ fun oju opo wẹẹbu rẹ pẹlu Akọle, Ara akọkọ ti ọrọ, pẹlu awọn ọna asopọ si awọn oju-ewe miiran / aaye ati awọn ẹsẹ.

**Igbesẹ 2:** Lo àdàkọ HTML!](https://nicepage.com/html-templates) Fi ọrọ ti o ti kọ ni ibamu. Oṣiṣẹ lati tun ṣẹda iwe aṣa .CSS fun oju opo wẹẹbu rẹ.

**Igbésẹ 3:** Fi ojú-ìwé àkọ́kọ́ rẹ sínú `index.html` ní gbòǹgbò àpò ojúlé náà. Fi àwọn àwòrán rẹ àti CSS kún un, kí o lo àwọn ọ̀nà ìtọ́kasí ojúlówó bíi `style.css` kí wọ́n lè ṣiṣẹ́ lábẹ́ URL ẹnu-ọ̀nà IPFS náà pẹ̀lú.

## Ṣíṣètò Ìkànnì kan

[IPFS Ẹ̀rọ ìkọ̀ǹpútà](https://docs.ipfs.tech/install/ipfs-desktop/) ló ń bójú tó nódù náà fún ọ. Jẹ́ kí ó máa ṣiṣẹ́ nígbà tí o bá ń pín ojú òpó rẹ.

Fún [ọ̀nà ìlà àṣẹ](https://docs.ipfs.tech/how-to/command-line-quick-start/), ṣe ìpilẹ̀ ibi ìpamọ́ (repository) tuntun lẹ́ẹ̀kan:

```sh
ipfs init
```

Lẹ́yìn náà, bẹ̀rẹ̀ nódù náà kí o sì fi ebute yìí sílẹ̀ ní ṣíṣí:

```sh
ipfs daemon
```

Ṣiṣe àwọn àṣẹ tó kù nínú fèrèsé àṣẹ kejì. Má ṣe bẹ̀rẹ̀ daemon kejì bí IPFS Desktop bá ti ń ṣàkóso ibi ìpamọ́ yìí.

### **Fikun Àpamọ́ Ìkànnì sí IPFS**:

Nínú IPFS Desktop, yan àpò ìwé tó ní àwọn fáìlì ojúlé wẹ́ẹ̀bù rẹ pẹ̀lú àṣàyàn Add Folder.

<a href="">
    <img src="/content-images/ipfs-site-folder-2c96524d98.webp" alt="" width="400" height="200"/>
</a>

–

Fún ọ̀nà CLI, ṣiṣẹ́ èyí láti inú fódà òbí ti fódà ojúlé rẹ:

```sh
ipfs add -r folder_name
```

Rọ́pò `folder_name` pẹ̀lú orúkọ fódà rẹ (fi àwọn orúkọ tó ní ààyè sínú àmì àyọkà). Fi CID pamọ́ sí ìlà `added ... folder_name` ìkẹyìn: ó dá gbogbo àkójọpọ̀ fáìlì mọ̀, kì í ṣe `index.html` nìkan.

### Ibi tí wọ́n ti fi àmì ìdánimọ̀ IPFS sí:

Àṣẹ CLI `ipfs add` máa ń pin àkóónú tí a kó wọlé sí ẹ̀rọ agbègbè láìsí àtúnṣe. Ṣàyẹ̀wò pin àpótí náà pẹ̀lú:

```sh
ipfs pin ls YOUR_FOLDER_CID
```

Fi `YOUR_FOLDER_CID` rọ́pò rẹ̀ pẹ̀lú CID láti ìgbésẹ̀ tó ṣáájú; ohun tó jáde yẹ kí ó sọ `recursive`. Pípín mọ́lẹ̀ ń dáàbò bo ẹ̀dà nódù (node) yìí lọ́wọ́ ìkójọpọ̀ ègbin, ṣùgbọ́n kò mú kí kọ̀mpútà tí a ti pa wà lórí ayélujára. Tí o bá fẹ́ kí nódù rẹ wà lárọwọ́tó nígbà tí kò sí lórí ayélujára, ṣètò [pípín mọ́lẹ̀ láti ọ̀dọ̀ olùpèsè jíjìnnà](https://docs.ipfs.tech/how-to/work-with-pinning-services/), kí o sì fìdí rẹ̀ múlẹ̀ pé iṣẹ́ jíjìnnà náà ti parí pípín mọ́lẹ̀.

### Wọlé sí ìkànnì rẹ lórí IPFS:

Kọ́kọ́ ṣàyẹ̀wò ojú-òpó wẹ́ẹ̀bù rẹ nípasẹ̀ ẹnu-ọ̀nà agbègbè ní `http://127.0.0.1:8080/ipfs/YOUR_FOLDER_CID/` (lo èbúté ẹnu-ọ̀nà tí daemon rẹ tẹ̀ jáde bí ó bá yàtọ̀). Àmì ìdádúró tó wà ní ìparí jẹ́ kí àwọn ìjápọ̀ ojúlówó ṣiṣẹ́ nínú àkójọ fáìlì náà.

Ọ̀nà ìwọlé gbogbogbò bíi `https://ipfs.io/ipfs/YOUR_FOLDER_CID/` lè fi í hàn nígbà tí ó bá lè gba àkóónú náà láti ọ̀dọ̀ nódù kan tí a lè dé. Àwòyẹ àdúgbò tó ṣàṣeyọrí kò fi hàn pé gbogbo ènìyàn lè rí i.

Ninu ọran wa CID = QmW2UEfap1vrRRvS5H9wed8qmsx4WsvXBk3GPGVVfWx3r3

## IPNS ì ì

Ètò Orúkọ Àgbáyé (IPNS) jẹ́ kó o lè ṣe àtúnṣe sí IPFS CIDs tí ó ní í ṣe pẹ̀lú ìkànnì rẹ, tí yóò sì máa ṣiṣẹ́ gẹ́gẹ́ bí ìjápọ̀ dídúró.


<a href="">
    <img src="/content-images/dns-query.a0134a75-9ef7817f80.webp" alt="" width="400" height="100"/>
</a>


Ninu akojọ aṣayan awọn eto fun apoti aaye rẹ lori ohun elo tabili tabili IPFS yan Tẹjade si IPNS.

<a href="">
    <img src="/content-images/IPNS-2fe62cc369.webp" alt="" width="400" height="200"/>
</a>


Key: k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n

O tun le ṣee lo lati wo aaye wa nipasẹ ẹnu-ọna kan: https://ipfs.io/ipns/k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n

## Ìjápọ̀ DNS

A ti dá ìkànnì náà, ní báyìí a nílò ọ̀nà kan láti tọ URL lọ sí ìsọfúnni inú rẹ̀.

Fún `example.com`, fi àkọsílẹ̀ DNS yìí kún un, kí o sì rọ́pò `YOUR_FOLDER_CID` pẹ̀lú CID àkójọpọ̀ fáìlì rẹ.

| Irú | Orúkọ | Iye |
|---|---|---|
| TXT | `_dnslink.example.com` | `dnslink=/ipfs/YOUR_FOLDER_CID` |

Àwọn olùpèsè DNS kan máa ń fi àgbègbè DNS kún un fúnra wọn; tẹ `_dnslink` nìkan síbẹ̀. Tí o bá ń lo orúkọ IPNS tó wà lókè, iye náà lè jẹ́ `dnslink=/ipns/YOUR_IPNS_NAME` dípò. Wo [DNSLink](https://docs.ipfs.tech/concepts/dnslink/).

<a href="">
    <img src="/content-images/example-c2a9edb28b.webp" alt="" width="400" height="100"/>
</a>


Lẹ́yìn tí DNS bá ti tàn ká, dán `https://ipfs.io/ipns/example.com/` wò. Láti ṣe ìfihàn ojú-òpó náà tààrà ní `https://example.com/`, o tún nílò ẹnu-ọ̀nà tí ó lè ṣe DNSLink àti ètò HTTPS; àkọsílẹ̀ TXT nìkan kò ṣètò àwọn wọ̀nyí. Tẹ̀lé [ìtọ́sọ́nà fún domain àdáni](https://docs.ipfs.tech/how-to/websites-on-ipfs/custom-domains/).

Ẹ kú oríire, ẹ ní ìkànnì kan tí kò lè ṣe àyẹ̀wò.

____

**Àwọn ohun àmúṣọrọ̀**

[Àwọn ìwé IPFS](https://docs.ipfs.tech/)

[Àwọn ìwé IPNS](https://docs.ipfs.tech/concepts/ipns/)

[DNS link Docs](https://dnslink.io/#introduction)
