<a href="https://github.com/Zechub/zechub/edit/main/site/ZFAV_Club/Guides_for_Creators/Publish_Site_on_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Buga Shafi a kan IPFS

<a href="">
    <img src="/content-images/IPFS-40c2e22732.webp" alt="" width="800" height="400"/>
</a>



## Gabatarwa ga IPFS

IPFS (InterPlanetary Tsarin Fayil) ƙa'ida ce da hanyar sadarwa ta tsara-da-tsara, wadda aka ƙera don samar da hanyar adanawa da raba fayiloli mai rarraba iko.

Ba kamar tsarin abokin ciniki da uwar garke na intanet na gargajiya ba, IPFS yana ba masu amfani damar raba fayiloli kai tsaye da juna, maimakon dogaro da uwar garke ta tsakiya wajen adanawa da rarraba abun ciki.

Ana gano fayiloli a cikin IPFS ta hanyar *adireshin abun ciki*, ma'ana ana bai wa kowane fayil zanta na musamman ko MAƘAMIN GANO ABUN CIKI (CID) bisa ga abun cikinsa, kuma ana amfani da wannan zanta wajen samo fayil ɗin daga hanyar sadarwa.

IPFS yana adana abun ciki a matsayin tubalan bayanai da ake gano su ta CIDs. Ƙara fayil yana adana shi a kan node ɗinka; ba ya kwafe shi ta atomatik zuwa wasu nodes. Ka ajiye kwafi da ake iya isa gare shi a kan layi, ko ka shirya masa saka alamar riƙewa daga nesa, domin sauran masu karatu su iya samo shi. Duba [IPFS dagewar adanawa](https://docs.ipfs.tech/concepts/persistence/).

**Karanta: [Gabatarwa ga IPFS](https://blog.infura.io/post/an-introduction-to-ipfs)**

## Ƙirƙirar Shafinka

A wannan misali, muna ƙirƙirar sauƙaƙƙen gidan yanar gizo.

[Shafin Misali](https://squirrel.surf/)

**Mataki na 1:** Idan ba ka saba da ƙirar yanar gizo ba, rubuta muhimmin abun cikin gidan yanar gizonka, har da take, babban rubutu, hanyoyin haɗi zuwa wasu shafuka ko gidajen yanar gizo, da bayanan ƙasan shafi.

**Mataki na 2:** Yi amfani da [samfurin HTML!](https://nicepage.com/html-templates). Liƙa rubutun da ka rubuta a wuraren da suka dace. Za ka iya kuma ƙirƙirar fayil ɗin salon .CSS na gidan yanar gizonka.

**Mataki na 3:** Sanya shafin farko a cikin `index.html` a tushen babban fayil ɗin shafin. Haɗa hotunansa da CSS ɗinsa, ta amfani da hanyoyin fayil na zumunta kamar `style.css`, domin su yi aiki a ƙarƙashin URL ɗin ƙofar shiga ta IPFS ma.

## Saita Node

[IPFS Desktop](https://docs.ipfs.tech/install/ipfs-desktop/) yana sarrafa node ɗin a madadinka. Ka bar shi yana aiki yayin da kake raba shafinka.

Don [hanyar layin umarni](https://docs.ipfs.tech/how-to/command-line-quick-start/), fara sabon ma'ajiyar bayanai sau ɗaya:

```sh
ipfs init
```

Sai ka kunna node ɗin, kuma ka bar wannan tashar buɗe:

```sh
ipfs daemon
```

Gudanar da sauran umarnin a wata tasha ta biyu. Kada ka kunna wani daemon na biyu idan IPFS Desktop ya riga ya sarrafa wannan ma'ajiyar bayanai.

### **Ƙara Babban Fayil ɗin Shafin zuwa IPFS**:

A cikin IPFS Desktop, zaɓi babban fayil ɗin da ke ɗauke da fayilolin gidan yanar gizonka ta amfani da zaɓin Ƙara Babban Fayil.


<a href="">
    <img src="/content-images/ipfs-site-folder-2c96524d98.webp" alt="" width="400" height="200"/>
</a>

–

Idan kana amfani da CLI, gudanar da wannan daga babban fayil ɗin da ke ɗauke da babban fayil ɗin shafinka:

```sh
ipfs add -r folder_name
```

Sauya `folder_name` da sunan babban fayil ɗinka (ka saka sunayen da ke da sarari cikin alamar zance). Ajiye CID ɗin da ke layin `added ... folder_name` na ƙarshe: yana gano dukkan kundin adireshin, ba `index.html` kaɗai ba.

### Saka Alamar Riƙe Shafi a kan IPFS:

Umarnin CLI na `ipfs add` yana saka alamar riƙewa ga abun cikin da aka shigo da shi a gida ta tsohuwa. Duba alamar riƙewar babban fayil ɗin da:

```sh
ipfs pin ls YOUR_FOLDER_CID
```

Sauya `YOUR_FOLDER_CID` da CID ɗin da ka samu a matakin da ya gabata; sakamakon ya kamata ya nuna `recursive`. Saka alamar riƙewa yana kare kwafin da ke kan wannan node daga sharewa yayin tattara shara, amma ba ya sa kwamfutar da aka kashe ta kasance a kan layi. Don a samu abun cikin yayin da node ɗinka ba ya kan layi, shirya [saka alamar riƙewa daga nesa](https://docs.ipfs.tech/how-to/work-with-pinning-services/), kuma ka tabbatar da cewa sabis ɗin nesa ya gama saka alamar riƙewar.

### Samun damar gidan yanar gizonka a kan IPFS:

Da farko, duba shafinka ta ƙofar shiga ta gida a `http://127.0.0.1:8080/ipfs/YOUR_FOLDER_CID/` (ka yi amfani da lambar tashar ƙofar shiga da daemon ɗinka ya nuna idan ta bambanta). Alamar karkata ta ƙarshe tana sa hanyoyin haɗi na zumunta su warware a cikin kundin adireshin.

Ƙofar shiga ta jama'a kamar `https://ipfs.io/ipfs/YOUR_FOLDER_CID/` za ta iya nuna shafin da zarar ta iya samo abun cikin daga node da ake iya isa gare shi. Samun damar duba shafin a gida cikin nasara ba ya tabbatar da cewa jama'a za su iya samunsa.

A misalinmu, CID = QmW2UEfap1vrRRvS5H9wed8qmsx4WsvXBk3GPGVVfWx3r3

## IPNS

Tsarin Sunayen Tsakanin Taurari (IPNS) yana ba ka damar sabunta CIDs na IPFS da ke da alaƙa da gidan yanar gizonka, kana ci gaba da samar da tsayayyen hanyar haɗi. Ana samar da shi a matsayin maɓalli.


<a href="">
    <img src="/content-images/dns-query.a0134a75-9ef7817f80.webp" alt="" width="400" height="100"/>
</a>


A menu na saituna na babban fayil ɗin shafinka a manhajar IPFS na tebur, zaɓi Buga zuwa IPNS.

<a href="">
    <img src="/content-images/IPNS-2fe62cc369.webp" alt="" width="400" height="200"/>
</a>


Maɓalli: “k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n”

Haka kuma za a iya amfani da shi don duba shafinmu ta ƙofar shiga: https://ipfs.io/ipns/k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n

## Haɗin DNS

An ƙirƙiri shafin, yanzu muna buƙatar hanyar nuna URL zuwa abun cikin.

Don `example.com`, ƙara wannan rikodin DNS, ka sauya `YOUR_FOLDER_CID` da CID na kundin adireshinka:

| Nau'i | Suna | Ƙima |
|---|---|---|
| TXT | `_dnslink.example.com` | `dnslink=/ipfs/YOUR_FOLDER_CID` |

Wasu masu samar da DNS suna ƙara yankin kai tsaye; shigar da `_dnslink` kaɗai a wurin. Idan kana amfani da sunan IPNS da ke sama, ƙimar na iya zama `dnslink=/ipns/YOUR_IPNS_NAME` a maimakon haka. Duba [DNSLink](https://docs.ipfs.tech/concepts/dnslink/).


<a href="">
    <img src="/content-images/example-c2a9edb28b.webp" alt="" width="400" height="100"/>
</a>


Bayan yaɗuwar DNS, gwada `https://ipfs.io/ipns/example.com/`. Samar da shafin kai tsaye a `https://example.com/` yana kuma buƙatar ƙofar shiga mai iya DNSLink da saitin HTTPS; rikodin TXT kaɗai ba ya saita waɗannan. Bi [jagorar yankin musamman](https://docs.ipfs.tech/how-to/websites-on-ipfs/custom-domains/).

*Madalla! Yanzu kana da gidan yanar gizo mai jure wa takunkumi.*

____

**Manazarta**

[IPFS Takardun bayani](https://docs.ipfs.tech/)

[IPNS Takardun bayani](https://docs.ipfs.tech/concepts/ipns/)

[DNS link Docs](https://dnslink.io/#introduction)
