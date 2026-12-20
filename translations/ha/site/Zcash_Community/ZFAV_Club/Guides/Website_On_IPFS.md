<a href="https://github.com/Zechub/zechub/edit/main/site/Zcash_Community/ZFAV_Club/Guides/Website_On_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Buga Gidan Yanar Gizo a IPFS 

![](/content-images/IPFS-40c2e22732.webp)

## Gabatarwa ga IPFS 

IPFS (InterPlanetary Tsarin Fayil) wata yarjejeniya da hanyar sadarwa ce ta tsara-zuwa-tsara da aka ƙera don samar da hanyar rarraba iko ta adanawa da raba fayiloli.

Ba kamar tsarin abokin ciniki-uwar garke na intanet na gargajiya ba, IPFS yana ba masu amfani damar raba fayiloli kai tsaye da juna, maimakon dogaro da uwar garke ta tsakiya don adanawa da rarraba abun ciki.

Ana gano fayiloli a cikin IPFS ta amfani da *adireshin abun ciki*, wato ana ba kowane fayil wata zanta ta musamman ko MAƘALLIN GANO ABUN CIKI (CID) bisa ga abun cikinsa, kuma ana amfani da wannan zanta don samo fayil ɗin daga hanyar sadarwa.

IPFS yana adana abun ciki a matsayin tubalan bayanai da ake gane su ta CIDs. Ƙara fayil yana adana shi a kan node ɗinku; ba ya kwafe shi kai tsaye zuwa wasu nodes. Ku ajiye kwafi da za a iya isa gare shi a kan layi, ko ku shirya masa manna daga nesa, domin sauran masu karatu su iya samo shi. Duba dagewar [IPFS](https://docs.ipfs.tech/concepts/persistence/).

Ku karanta [Gabatarwa ga IPFS](https://web.archive.org/web/20230206195124/https://blog.infura.io/post/an-introduction-to-ipfs)



## Ƙirƙirar Gidan Yanar Gizonku 

A wannan misalin, muna ƙirƙirar gidan yanar gizo mai sauƙi.

[Misalin Gidan Yanar Gizo](https://web.archive.org/web/20250719173722/http://www.squirrel.surf/)


**Mataki na 1:** Idan ba ku saba da ƙirar gidan yanar gizo ba, ku rubuta babban abun cikin gidan yanar gizonku, har da take, babban rubutu, hanyoyin haɗi zuwa wasu shafuka/shafukan yanar gizo da kuma ƙafafun shafi.

**Mataki na 2:** Ku yi amfani da [samfurin HTML!](https://nicepage.com/html-templates). Ku liƙa rubutun da kuka rubuta a wuraren da suka dace. Zaɓi ne ku kuma ƙirƙiri takardar salon .CSS don gidan yanar gizonku.

**Mataki na 3:** Ku sanya shafin farko a cikin `index.html` a tushen babban fayil ɗin shafin. Ku haɗa hotunansa da CSS, ta amfani da hanyoyi masu dangantaka kamar `style.css` domin su yi aiki a ƙarƙashin URL ɗin ƙofa ta IPFS ma.



## Kafa Node

[IPFS Desktop](https://docs.ipfs.tech/install/ipfs-desktop/) yana sarrafa node ɗin a madadinku. Ku bar shi yana aiki yayin da kuke raba shafinku.

Don hanyar [layin umarni](https://docs.ipfs.tech/how-to/command-line-quick-start/), ku fara sabon ma'ajiyar bayanai sau ɗaya:

```sh
ipfs init
```

Sannan ku fara node ɗin, ku bar wannan tashar a buɗe:

```sh
ipfs daemon
```

Ku gudanar da sauran umarnin a wata tashar ta biyu. Kada ku fara daemon na biyu idan IPFS Desktop ya riga yana sarrafa wannan ma'ajiyar bayanai.

**Ƙara Babban Fayil ɗin Shafi zuwa IPFS**:

A cikin IPFS Desktop, ku zaɓi babban fayil ɗin da ke ɗauke da fayilolin gidan yanar gizonku ta amfani da zaɓin Ƙara Babban Fayil.

![](/content-images/ipfs-site-folder-2c96524d98.webp)

--

Don hanyar CLI, ku gudanar da wannan daga babban fayil ɗin da ke ɗauke da babban fayil ɗin shafinku:

```sh
ipfs add -r folder_name
```

Ku maye gurbin `folder_name` da sunan babban fayil ɗinku (ku sanya sunaye masu sarari cikin alamar ƙauli). Ku adana CID ɗin da ke kan layin `added ... folder_name` na ƙarshe: yana gano babban fayil ɗin gaba ɗaya, ba `index.html` kaɗai ba.


### Manna Shafi a kan IPFS:

Umarnin CLI na `ipfs add` yana manna abun ciki da aka shigo da shi a na gida ta tsohuwa. Ku duba manna babban fayil ɗin da:

```sh
ipfs pin ls YOUR_FOLDER_CID
```

Ku maye gurbin `YOUR_FOLDER_CID` da CID ɗin da kuka samo a matakin baya; sakamakon ya kamata ya nuna `recursive`. Manna yana kare kwafin da ke kan wannan node daga sharewa yayin tattara shara, amma ba ya sa kwamfutar da aka kashe ta kasance a kan layi. Don samun damar shiga yayin da node ɗinku ba ya kan layi, ku shirya [manna daga nesa](https://docs.ipfs.tech/how-to/work-with-pinning-services/) kuma ku tabbatar cewa sabis ɗin na nesa ya kammala mannan.

### Samun damar shiga gidan yanar gizonku a kan IPFS: 

Da farko ku duba shafinku ta ƙofar gida a `http://127.0.0.1:8080/ipfs/YOUR_FOLDER_CID/` (ku yi amfani da lambar tashar ƙofa da daemon ɗinku ya nuna idan ta bambanta). Alamar slash a ƙarshen tana ba da damar warware hanyoyin haɗi masu dangantaka a cikin babban fayil ɗin.

Wata ƙofa ta jama'a kamar `https://ipfs.io/ipfs/YOUR_FOLDER_CID/` na iya nuna shafin da zarar za ta iya samo abun cikin daga node da ake iya isa gare shi. Duba shafin a gida cikin nasara ba ya tabbatar da cewa ana iya samunsa a bainar jama'a.

A misalinmu, CID = "QmW2UEfap1vrRRvS5H9wed8qmsx4WsvXBk3GPGVVfWx3r3"


## IPNS 

InterPlanetary Tsarin Sunayen (IPNS) yana ba ku damar sabunta CID ɗin IPFS da ke da alaƙa da gidan yanar gizonku, alhali kuna ci gaba da amfani da tsayayyen mahaɗi. Ana samar da shi a matsayin maɓalli.

![](/content-images/dns-query.a0134a75-9ef7817f80.webp)

A menu na saitunan babban fayil ɗin shafinku a manhajar IPFS desktop, ku zaɓi Buga zuwa IPNS.

![](/content-images/IPNS-2fe62cc369.webp)

Maɓalli: "k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n"

Haka kuma ana iya amfani da shi don duba shafinmu ta ƙofa: https://ipfs.io/ipns/k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n


## Mahadar DNS
 
An ƙirƙiri shafin, yanzu muna buƙatar hanyar da za ta nuna URL zuwa abun cikin.

Don `example.com`, ku ƙara wannan rikodin DNS, kuna maye gurbin `YOUR_FOLDER_CID` da CID ɗin kundinku:

| Nau'i | Suna | Ƙima |
|---|---|---|
| TXT | `_dnslink.example.com` | `dnslink=/ipfs/YOUR_FOLDER_CID` |

Wasu masu samar da DNS suna ƙara yankin kai tsaye; ku shigar da `_dnslink` kawai a wurin. Idan kuna amfani da sunan IPNS da ke sama, ƙimar na iya zama `dnslink=/ipns/YOUR_IPNS_NAME` maimakon haka. Duba [DNSLink](https://docs.ipfs.tech/concepts/dnslink/).

![](/content-images/example-c2a9edb28b.webp)

Bayan yaɗuwar DNS, ku gwada `https://ipfs.io/ipns/example.com/`. Nuna shafin kai tsaye a `https://example.com/` na buƙatar ƙofa mai iya DNSLink da saitin HTTPS ma; rikodin TXT kaɗai ba ya saita waɗannan. Ku bi [jagorar yankin musamman](https://docs.ipfs.tech/how-to/websites-on-ipfs/custom-domains/).

Muna taya ku murna! Kun kafa gidan yanar gizo mai jure takunkumi.


**Albarkatu**

[IPFS Takardu](https://docs.ipfs.tech)

[IPNS Takardu](https://docs.ipfs.tech/concepts/ipns/)

[DNS link Docs](https://dnslink.io/#introduction)
