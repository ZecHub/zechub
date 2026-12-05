<a href="https://github.com/Zechub/zechub/edit/main/site/Zcash_Community/ZFAV_Club/Guides/Github_With_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Shirya Shafi"/>
</a>

# Yi wa Repo na GitHub hidima da IPFS 

## Gabatarwa

A cikin wannan jagora za mu koyi yadda ake ƙirƙirar URL da za a iya amfani da shi wajen yin clone na Git don ma'ajiyar bayanai ta GitHub, wadda ake bayar da ita ta amfani da CID na IPFS. Wannan yana da amfani wajen tabbatar da samuwar abun ciki ba tare da la'akari da yankin ƙasa ba, jure wa takunkumi, da kuma adana muhimman bayanai na dogon lokaci!

Lura: Duk bayanan da aka ɗora zuwa IPFS suna samuwa ga *duk* masu amfani da hanyar sadarwar. Kuna iya rufaffen bayanai a gida idan na sirri ne ko masu muhimmanci.


## Sanya Kubo na IPFS

Bi umarnin shigarwa da aka bayar [a nan](https://docs.ipfs.tech/install/command-line/#install-official-binary-distributions)

A wannan misali muna amfani da Linux, akwai wasu sigogin OS ma. 

Tabbatar da nasarar shigarwar ta amfani da "ipfs --version" 


## Yi Clone na Ma'ajiya 

Da farko, zaɓi ma'ajiyar Git da kake son ɗaukar nauyin ta, sannan ka yi clone ɗinta:

Gudanar da umarni: "git clone https://github.com/zechub/zechub"

![](/content-images/Screenshot-from-2023-05-20-14-14-46-8503afccc3.webp)


Yanzu, domin shirya ta yadda za a iya yin clone ta amfani da IPFS.

cd zechub
git update-server-info


Ciro abubuwan Git daga kunshin:

mv objects/pack/*.pack .
git unpack-objects < *.pack
rm -f *.pack objects/pack/*

Yin haka zai ba IPFS damar cire kwafin abubuwa idan ka sabunta ma'ajiyar Git daga baya.


## Ƙara zuwa IPFS 

Da zarar ka gama hakan, ma'ajiyar ta shirya don a samar da ita. Abin da ya rage shi ne ƙara ta zuwa IPFS:

$ pwd

/code/myrepo

$ ipfs add -r .

![](/content-images/Screenshot-from-2023-05-20-14-22-38-3fc2f72d91.webp)

CID ɗin da aka samu: Qmbgqox5g3614gjTb43s5mdSmmk95aGWWA9EHksL2T91A2

![](/content-images/Screenshot-from-2023-05-20-14-26-34-6e00fee828.webp)

Madalla! Yanzu an ɗora ma'ajiyar ka zuwa hanyar sadarwar.


## Yi Clone ta amfani da IPFS 

Yanzu ya kamata ka iya samun ma'ajiyar GitHub ta amfani da:

git clone http://ipfs.io/ipfs/"yourCID"

A madadin haka, za ka iya bincika ka kuma samo ta ta amfani da node na IPFS na gida. 

Lura ta ƙarshe: Babban fayil ɗin ma'ajiyar da ke kan IPFS ba ya samun sabuntawa tare da ainihin ma'ajiyar GitHub. Ana ba da shawarar a sake ɗora babban fayil ɗin a kai a kai.
