<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Memos.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Sakonnin Sirri

## A Taƙaice

* Sakon sirri gajeren rubutu ne da kuke haɗawa da biyan kuɗi da kuka aika zuwa adireshin karbar kudi mai kariya ta sirri. Ana rufaffen bayanansa, don haka mutanen da ke sa ido kan sarkar tubalan ba za su iya karanta shi ba.
* Filin sakon sirri yana ɗaukar rubutu har zuwa bytes 512.
* Mutane suna amfani da sakonnin sirri don bayyana wanda ya aika da biyan kuɗi da abin da aka biya, ko kuma don aika saƙo na sirri.
* Biyan kuɗi zuwa adireshoshin bayyane ga jama'a ba sa iya ɗaukar sakon sirri.
* Mahaɗin [buƙatar biyan kuɗi](/using-zcash/payment-request-uris) na iya cika muku sakon sirri domin shago ya iya yi wa kowane oda alama.

## Bayani na Asali

### Aika Sakonnin Sirri Masu Rufaffen Bayanai

Lokacin aika mu'amalar kudi ta Z2Z (daga adireshin mai kariya ta sirri zuwa wani mai kariya ta sirri), za ku iya haɗa sakon sirri (saƙo) a cikin mu'amalar kudi. Ana iya amfani da wannan sakon sirri ta hanyoyi daban-daban.

### Sa Hannu kan Mu'amalolin Kudi

Ana amfani da sakonnin sirri musamman don sanya hannu kan biyan kuɗi. Tun da mu'amalolin kudi masu kariya ta sirri suna ɓoye bayananku, ba za ku iya ganin wanda ya aiko muku da ZEC da kuma abin da aka yi amfani da ZEC a kai ba. Masu amfani za su iya amfani da filin sakon sirri su sanya suna ko laƙabinsu, don wanda suka yi mu'amalar kudi da shi ya san wanda ya aika ta. Haka kuma za su iya bayyana abin da aka yi mu'amalar kudin dominsa.

### Aika Saƙo

Wani amfanin aikace aikace na sakon sirri mai rufaffen bayanai shi ne aika saƙo ga wani mai adireshin z. Saƙonnin na iya zama game da komai, ko dai [tunatarwa ga aboki](https://twitter.com/iansagstette/status/1542142468505870336) ce ko kuma [saƙo mai matuƙar sirri da ya kamata ya kasance a ɓoye gwargwadon iko](https://twitter.com/InsideZcash/status/1545800146352578560).

### Saƙonnin Soyayya a Sarkar Tubalan

Akwai wani mutum da ya aika wa abokin zamansa saƙon soyayya a ɗaya daga cikin tubalan farko a cikin Zcash sarkar tubalan. Wani ya gano cewa abokin zamansa ya aika masa da fayil ta hanyar Zcash sakon sirri. Fayil ɗin tikiti ne na wani taro na musamman a ƙasar waje, wanda ita da masoyinta da ke nesa suka tattauna halartar tare. Sakon sirrin saƙon soyayya ne.

## Misali / Kwatanci

Ku ɗauki biyan kuɗi mai kariya ta sirri a matsayin ambulan rufaffe da kuɗi a ciki. Sakon sirri takarda ce da aka naɗe aka saka tare da kuɗin.

Sarkar tubalan ita ce gidan waya. Tana ɗaukar ambulan kuma tana rubuta cewa ya isa, amma ba ta buɗe shi. Mutumin da ya buɗe ambulan ne ke karanta takardar. Biyan kuɗi na bayyane ga jama'a kuwa kamar katin wasiƙa ne, don haka babu ambulan da za a saka takarda a ciki.

## Cikakken Bayani

### Abin da ya dace a cikin sakon sirri

Filin sakon sirri koyaushe yana da bytes 512 daidai. Ana ƙara sifili bytes a ƙarshen gajeren rubutun sakon sirri kafin a rufaffen bayanansa, don haka kowane sakon sirri yana da girma iri ɗaya a kan chain.

Yawancin sakonnin sirri rubutu ne na UTF-8 na yau da kullum. [ZIP 302](https://zips.z.cash/zip-0302) kuma yana tanadi sakonnin sirri da suka fara da byte na `0xF5` ko sama da haka don wasu nau'ikan bayanai, kuma sakon sirri mai `0xF6` sannan sifili yana nufin …babu sakon sirri….

Kowane fitarwa mai kariya ta sirri a cikin mu'amalar kudi yana ɗauke da nasa sakon sirri, don haka mu'amalar kudi guda ɗaya da ke biyan mutane da dama na iya haɗa takarda dabam ga kowane ɗayansu.

### Na Ci Gaba

> **Na tarihi. Wannan gwajin ba ya aiki kamar yadda aka rubuta a nan.**
>
> Gwajin da ke ƙasa yana amfani da zcashd, kuma [rubutun karɓa](https://github.com/ZecHub/zechub/blob/main/site/tutorials/ZcashMagicWormhole/receiveOwlsWormhole.sh) nasa yana karanta sakonnin sirri ta hanyar `zcash-cli`. zcashd ya kai lokacin dakatar da tallafi ta atomatik a ranar 18 ga Yuli, 2026, saboda haka wannan rubutu ba zai iya haɗuwa da node mai aiki ba, kuma ba a mayar da shi zuwa sabon tsari ba.
>
> Karanta sakonnin sirri masu kariya ta sirri daga layin umarni har yanzu yana aiki a kan Zallet: `zallet rpc z_listunspent` yana dawo da kowace Kimar kudi ta sirri mai kariya ta sirri da aka karɓa, tare da filin `memoStr` ɗaya da rubutun ke karantawa. Dubi [Zallet Jagorar Taƙaitaccen Bayani](/using-zcash/zallet-quick-reference-guide) don umarnin, da kuma [jagorar ƙaura zuwa Zebra da Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) don cire node daga zcashd. Zallet har yanzu yana cikin gwajin beta.
>
> An bar wannan sashe a matsayin tarihin gwajin Magic-Wormhole.

Ga yadda ake amfani da Zcash Sakonnin Sirri Masu Kariya ta Sirri tare da Magic-Wormhole CLI da zcashd don aika fayiloli cikin tsaro daga wata kwamfuta zuwa wata!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/8iqPCza9o6A"
    title="GWAGWARMAYA: Canja wurin Fayil Mai Rufaffen Bayanai tare da Zcash 📁"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Shafuka Masu Alaƙa

- [URI na Buƙatar Biyan Kuɗi](/using-zcash/payment-request-uris): saka sakon sirri a cikin mahaɗin `zcash:` ko lambar QR.
- [Mu'amalolin Kudi](/using-zcash/transactions): nau'ikan mu'amalolin kudi masu kariya ta sirri da bayyane ga jama'a.
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools): inda Kimar kudi ta sirri masu ɗauke da sakonnin sirri suke.
- [Wallets](/using-zcash/wallets): yi amfani da matatar Shielded Memo don nemo wallets da ke tallafa wa sakonnin sirri.
- [Zallet Jagorar Taƙaitaccen Bayani](/using-zcash/zallet-quick-reference-guide): karanta sakonnin sirri da aka karɓa daga layin umarni.
- [Zcash Kayan Aikin Masu Ƙirƙira](/using-zcash/creators-and-tips): kayan aikin bayar da tukuici da ke aika saƙo tare da tukuicin.

### Manazarta

[Filin Sakon Sirri Mai Rufaffen Bayanai](https://electriccoin.co/blog/encrypted-memo-field/)

**Sabuntawa ta ƙarshe:** Oktoba 2026
