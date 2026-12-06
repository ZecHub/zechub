<a href="https://github.com/zechub/zechub/edit/main/site/guides/Raspberry_pi_4_Zebra_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Jagorar Raspberry Pi 4 don Gudanar da Zebra

<img src="/content-images/image-2023-11-28-172907488-e7e9fd4ac5.webp" alt="raspberry pi" width="300" height="300"/>

Gudanar da manhajar node ta Zebra a kan Raspberry Pi 4 yana ba ku damar shiga cibiyar sadarwar Zcash a matsayin node mai zaman kansa, mai dacewa da yarjejeniyar nodes [consensus]. Wannan jagorar za ta bi da ku cikin matakan kafa da gudanar da Zebra a kan Raspberry Pi 4 ɗinku.

## Abubuwan da ake buƙata

1. Raspberry Pi 4 (ana ba da shawarar RAM mai 2GB ko fiye).

2. Katin MicroSD (ana ba da shawarar 16GB ko fiye) wanda aka girka Raspberry Pi OS (Raspbian) a ciki.

3. Ingantaccen haɗin intanet.

4. Allon madannai, linzamin kwamfuta, da na'urar nuna hoto (don saitin farko).

5. Abokin ciniki na SSH (na zaɓi, don samun dama daga nesa).

## Girkawa

1. __Sabunta Tsarinka__
   Buɗe tashar umarni ko shiga Raspberry Pi ɗinka ta SSH, sannan ka tabbatar tsarin ya sabunta ta hanyar gudanar da waɗannan:

   __sudo apt update__

   __sudo apt upgrade__

2. __Girka Abubuwan Dogaro__
   Za ku buƙaci girka wasu abubuwan dogaro da ake buƙata don gina da gudanar da Zebra:

   __sudo apt install build-essential cmake git clang libssl-dev pkg-config__

3. __Kwafi Ma'ajiyar Zebra__
   Buɗe tashar umarni, sannan ka kwafi ma'ajiyar Zebra zuwa Raspberry Pi ɗinka:

   __git clone https://github.com/ZcashFoundation/zebra.git__

   __cd zebra__

4. __Gina Zebra__
   Don gina Zebra, yi amfani da waɗannan umarni:

   __cargo build --release__

   Wannan aikin na iya ɗaukar lokaci. Ka tabbatar ana sanyaya Raspberry Pi ɗinka yadda ya kamata, domin tattara lambar na iya haifar da zafi.

5. __Saita__
   Ƙirƙiri fayil ɗin saituna na Zebra. Za ka iya amfani da tsoffin saituna a matsayin mafari:

   __cp zcash.conf.example zcash.conf__

   Gyara fayil ɗin zcash.conf don keɓance saitunan node ɗinka. Za ka iya ƙayyade cibiyar sadarwa, kunna hakar kudaden dijital [mining], saita haɗin takwarori, da ƙari.

6. __Fara Zebra__
   Yanzu za ka iya fara Zebra da saitunanka na musamman:

   __./target/release/zebrad -c zcash.conf__

   __git comment__

   Wannan umarni zai fara node na Zebra, kuma zai fara daidaitawa da sarkar tubalan [blockchain] ta Zcash.

7. __Sa Ido__
   Za ka iya sa ido kan ci gaba da halin node na Zebra ta buɗe burauzar yanar gizo sannan ka je __http://127.0.0.1:8233/status__.

<img src="/content-images/image-2023-11-28-173024853-99540511cf.webp" alt="tambarin zebra" width="200" height="200"/>

## Magance Matsaloli

Idan ka gamu da wata matsala yayin gina ko gudanar da Zebra, duba takardun [Zebra](https://zebra.zfnd.org/user/troubleshooting.html) don samun shawarwarin magance matsaloli da ƙarin bayani.

Ka tabbatar kana sanyaya Raspberry Pi ɗinka, domin gudanar da node na iya haifar da zafi. Za ka iya amfani da na'urar sanyaya, kamar fanka ko na'urar watsa zafi.

## Kammalawa

Ta bin wannan jagora, ya kamata ka sami nasarar kafawa da gudanar da Zebra a kan Raspberry Pi 4 ɗinka. Yanzu kana ba da gudummawa ga cibiyar sadarwar Zcash a matsayin node mai zaman kansa, kana taimakawa wajen kare sirrin mu'amalar kudi [transaction] ta Zcash.
