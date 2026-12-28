<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Request_URIs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Payment Buƙatun URI

## A taƙaice

* URI na buƙatar biyan kuɗi hanyar haɗi ce da ke farawa da `zcash:` kuma take ɗauke da bayanan biyan kuɗi: adireshin karbar kudi, adadin kuɗi, da zaɓin sakon sirri.
* Idan aka raba ta a matsayin lambar QR ko hanyar haɗi da za a iya dannawa, tana ba wallet ɗinku damar cike bayanan biyan kuɗi. Ku duba bayanan, sannan ku amince.
* [ZIP 321](https://zips.z.cash/zip-0321) ne ke ayyana tsarin. Ya samo asali ne daga BIP 21 na Bitcoin.
* Buƙata guda na iya biyan masu karɓa da dama a cikin mu'amalar kudi guda.
* ZecHub na samar da widget ɗin biyan kuɗi da na'urar ƙirƙira, don haka shago zai iya ƙara maɓallin Zcash payment ba tare da rubuta URI da hannu ba.

## Babban Bayani

URI na buƙatar biyan kuɗi hanyar haɗi ce ta `zcash:` da [ZIP 321](https://zips.z.cash/zip-0321) ya ayyana. Wallets masu jituwa suna karanta adireshin karbar kudi, adadin kuɗi, da sakon sirri na zaɓi daga hanyar haɗi ko QR, sannan su cike mu'amalar kudi tun da farko. Babu ƙarin asusu, babu mai sarrafa biyan kuɗi a tsakani.

<div className="my-6 flex flex-wrap items-center gap-3">
  <a
    href="/zcash-payment-uri"
    className="inline-flex items-center justify-center rounded-xl bg-[#F4B728] px-5 py-3 text-sm font-semibold text-zinc-900 no-underline shadow-sm hover:bg-[#e5a420]"
  >
    Buɗe widget ɗin biyan kuɗi
  </a>
  <a
    href="/tools"
    className="inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-zinc-600 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-zinc-100 no-underline hover:bg-slate-50 dark:hover:bg-zinc-800"
  >
    Ƙirƙiri buƙatar biyan kuɗi
  </a>
</div>

Misalin widget ɗin taga ce mai buɗewa ta ZIP-321: QR, kwafe adireshin karbar kudi/URI, gajeriyar hanyar haɗi, da Buɗe a Wallet. Shafin kayan aikin software shi ne na'urar ƙirƙira idan kuna son fara saita adireshinku da adadin kuɗi.

### Tsarinsa

```
zcash:<address>?amount=<zec>&memo=<base64url>&label=<text>
```

| Filin | Ana buƙata? | Bayani |
| --- | --- | --- |
| address | eh | An fi son Unified Address (`u1` / `utest1`) |
| amount | a'a | ZEC na ƙima da `.` a matsayin alamar raba goma, kuma ba zai wuce guraben goma 8 ba (`0.5`, ba `0,5` ba) |
| memo | a'a | Adireshoshin masu kariya ta sirri kawai. Ana canza bytes na UTF-8 na sakon sirri (har zuwa 512) zuwa base64url ba tare da cikon `=` ba: `Thanks!` ya zama `VGhhbmtzIQ`, ba rubutu na fili ba |
| label | a'a | Suna mai sauƙin karantawa da wasu wallets ke nunawa. Yi percent-encode ga sarari da haruffan musamman (`Coffee%20shop`); `+` yana nufin alamar ƙari ce kai tsaye, ba sarari ba |

Cikakkun ƙa'idoji: [ZIP 321](https://zips.z.cash/zip-0321).

### Amfanin aikace aikace

- Biya: cike farashi da sakon sirri na oda tun da farko, domin abokin ciniki ya tabbatar kawai a wallet ɗinsa
- Rasit: raba hanyar haɗi ɗaya ko QR
- Gudummawa: saka widget ɗin a shafi
- P2P: aika hanyar haɗi ta `zcash:` a tattaunawa

### Saka shi a shafi

Nuna wannan rubutun script ɗin zuwa adireshinku mai kariya ta sirri. Ana samun kwafin da aka shirya a ZecHub:

```html
<div id="zcash-pay"></div>
<script
  src="https://zechub.wiki/zcash-payment-request-widget.embed.v2.js"
  data-target="#zcash-pay"
  data-address="u1..."
  data-amount="0.01"
  data-label="Pay with Zcash"
  data-memo="order-42"
  data-theme="dark"
  data-api-base="https://zechub.wiki/api"
></script>
```

Abubuwan da ake buƙata: `data-address`, `data-amount`, `data-target`.

Ku fara gwadawa da maɓallin da aka shirya: [Buɗe widget ɗin biyan kuɗi](/zcash-payment-uri).

### Bidiyoyi

Yadda ake ƙirƙirar Buƙatun Biyan Kuɗi da Zcash:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/l5auYQIzYsQ"
    title="Yadda ake ƙirƙirar Buƙatun Biyan Kuɗi da Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

Ƙara Widget ɗin Gudummawa na Zcash zuwa Shafin Yanar Gizonku:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/NbP4BcHC0uM"
    title="Ƙara Widget ɗin Gudummawa na Zcash zuwa Shafin Yanar Gizonku"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Kwatanci

Ku yi tunanin fom ɗin tura kuɗi na banki mai filayen lambar asusu, adadin kuɗi, da bayanin dalilin biyan kuɗin. Cike shi da hannu yana ɗaukar lokaci, kuma kuskuren lamba ɗaya zai aika kuɗin wurin da bai dace ba.

URI na buƙatar biyan kuɗi wannan fom ɗin ne, shagon ne ya cika shi. Lambar QR hoton fom ɗin ce. Kyamarar wayarku tana karanta hoton, wallet ɗin yana kwafe kowane bayani zuwa inda ya dace, sannan ku duba lambobin ku sa hannu.

Hanyar haɗi a shafin yanar gizo ma tana yin wannan aiki. Dannawa yana miƙa fom ɗin da aka cika ga wallet ɗinku.

## Cikakken Bayani

### Misali na ainihi

Ga misali daga ZIP 321, wanda aka rubuta don testnet:

```
zcash:ztestsapling10yy2ex5dcqkclhc7z7yrnjq2z6feyjad56ptwlfgmy77dmaqqrl9gyhprdx59qgmsnyfska2kez?amount=1&memo=VGhpcyBpcyBhIHNpbXBsZSBtZW1vLg&message=Thank%20you%20for%20your%20purchase
```

Yana neman 1 ZEC zuwa adireshin karbar kudi Sapling Mai kariya ta sirri (shielded). Sakon sirri (memo) yana buɗewa zuwa …This is a simple memo.… Saƙon …Thank you for your purchase… shi ne rubutun da wallet ke nunawa a allon.

### Ƙa'idojin da wallet ke dubawa

Tsarin adadin kuɗi yana da tsauraran ƙa'idoji. `amount=0.5` da `amount=50` suna da inganci. `amount=50,000.00`, `amount=.5`, da `amount=0.123456789` ba su da inganci: digo ne kaɗai ake amfani da shi wajen raba goma, kuma ba za a iya samun lambobi sama da 8 bayansa ba. Babu adadin kuɗi da zai iya wuce 21,000,000 ZEC.

A cikin ainihin URI, ana ɓoye sakon sirri da base64url, kuma bayan an warware shi zai iya ɗaukar har zuwa bytes 512. Sako sirri da aka haɗa da adireshin bayyane ga jama'a yana sa buƙatar gaba ɗaya ta zama marar inganci, domin adireshoshin bayyane ga jama'a ba sa iya ɗaukar saƙonnin sirri. Ba a yarda da adireshoshin Sprout ko kaɗan, kuma dole ne a ƙi buƙatar da ba ta bi tsarin nahawun ZIP 321 ba.

Akwai ƙarin filaye 2 fiye da waɗanda ke cikin teburin da ke sama. `message` bayanin biyan kuɗi ne da wallet zai nuna. `req-asset` an keɓe shi don Kadarorin Musamman, kamar yadda aka ayyana a cikin ZIP 227.

### Biyan mutane da dama a lokaci guda

Ana ƙara lambar jeri a sunayen ma'aunin biyan kuɗi na kowane ƙarin biya, misali `address.1`, `amount.1` da `memo.1`. Wallet ɗin yana gina mu'amalar kudi guda ɗaya da za ta biya kowa da ke cikin jerin. Wannan yana da amfani ga wurin biya da ke raba biyan kuɗi, ko kuma ga rukunin gudummawa da aka aika tare.

### Asalin tsarin

Bitcoin yana da tsoffin ƙa'idoji 2 na buƙatun biyan kuɗi: BIP 21, hanya mai sauƙi ta biyan mai karɓa guda, da BIP 70, wata babbar yarjejeniya don biyan kuɗi masu rikitarwa. ZIP 321 ya ɗauki matsakaiciyar hanya, tsarin hanyar haɗi da zai iya ɗaukar masu karɓa da dama. Tattaunawar ta fara a 2018 a ma'ajiyar ZIPs ta Zcash, inda aka zaɓi lamba 321 don ta tuna da BIP 21, kuma an ƙirƙiri ZIP ɗin a watan Agusta 2020.

## Shafuka Masu Alaƙa

- [Saƙonnin Sirri](/using-zcash/memos): abin da filin sakon sirri a cikin buƙatar biyan kuɗi yake nufi.
- [Masu Sarrafa Biyan Kuɗi](/using-zcash/payment-processors): ayyukan da ke kula da biyan kuɗin shaguna.
- [Wallets](/using-zcash/wallets): yi amfani da matatar Buƙatun Biyan Kuɗi don nemo wallets da ke karanta waɗannan hanyoyin haɗi.
- [Zcash Kadarori Masu Kariya Ta Sirri](/zcash-tech/zcash-shielded-assets): Kadarorin Musamman da `req-asset` yake nufi.
- [Menene Adireshoshin TEX?Zcash](/using-zcash/transparent-exchange-addresses): wata ƙa'ida ta adireshi da wallet ɗinku ke karantawa kafin ya biya.

**An sabunta ta ƙarshe:** Oktoba 2026
