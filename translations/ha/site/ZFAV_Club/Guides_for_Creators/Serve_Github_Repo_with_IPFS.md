<a href="https://github.com/Zechub/zechub/edit/main/site/ZFAV_Club/Guides_for_Creators/Serve_Github_Repo_with_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Bayar da GitHub Repo da IPFS

## Gabatarwa

A cikin wannan jagora za mu koyi yadda ake ƙirƙirar URL da za a iya amfani da shi wajen yin clone na git na ma’ajiyar GitHub, wadda ake bayarwa ta amfani da CID na IPFS.

Wannan yana da amfani wajen tabbatar da samuwar bayanai ba tare da la’akari da yankin ƙasa ba, juriya ga tantancewa, da kuma adana muhimman bayanai a matsayin madadin na dindindin!

Lura: Duk masu amfani da hanyar sadarwa za su iya samun bayanan da aka ɗora zuwa IPFS. Kuna iya rufaffen bayanai (encryption) na bayanan kanku/masu muhimmanci a na’urar ku.

## Shigar da Kubo na IPFS

Bi umarnin shigarwa da aka bayar [a nan](https://docs.ipfs.tech/install/command-line/#install-official-binary-distributions)

A wannan misali muna amfani da Linux, akwai wasu nau’ikan OS ma.

Duba ko shigarwar ta yi nasara ta amfani da   ipfs –version

## Kwafi ma’ajiya

Da farko, zaɓi ma’ajiyar Git da kuke son ɗaukar nauyinta, sannan ku yi clone:

Gudanar da umarni: “git clone https://github.com/zechub/zechub”

![https://i.ibb.co/HxFX37b/Screenshot-from-2023-05-20-14-14-46.png](/content-images/Screenshot-from-2023-05-20-14-14-46-8503afccc3.webp)

Yanzu, don shirya ta domin a iya yin clone ta hanyar IPFS.

cd zechub git update-server-info

Cire abubuwan Git daga kunshinsu:

![](/content-images/image-2024-04-20-175848513-2ceb90dd7b.webp)

Yin haka zai ba IPFS damar kawar da abubuwan da suka maimaitu idan kun sabunta ma’ajiyar Git daga baya.

## Ƙara zuwa IPFS

Da zarar kun gama haka, ma’ajiyar ta shirya don a bayar da ita. Abin da ya rage shi ne ƙara ta zuwa IPFS:

$ pwd

/code/myrepo

$ ipfs add -r 

![https://i.ibb.co/LJgK1q3/Screenshot-from-2023-05-20-14-22-38.png](/content-images/Screenshot-from-2023-05-20-14-22-38-3fc2f72d91.webp)

CID ɗin da aka samu: Qmbgqox5g3614gjTb43s5mdSmmk95aGWWA9EHksL2T91A2

![https://i.ibb.co/GvhCLwn/Screenshot-from-2023-05-20-14-26-34.png](/content-images/Screenshot-from-2023-05-20-14-26-34-6e00fee828.webp)

Madalla! Yanzu an ɗora ma’ajiyar ku zuwa hanyar sadarwa.

## Yin clone ta amfani da IPFS

Ya kamata yanzu ku iya samo ma’ajiyar GitHub ta amfani da:

git clone http://ipfs.io/ipfs/yourCID

A madadin haka, kuna iya bincika ku samo ta ta amfani da node na IPFS na gida.

Lura ta ƙarshe: Babban fayil ɗin ma’ajiya da ke kan IPFS ba ya samun sabuntawa tare da ainihin ma’ajiyar github. Ana ba da shawarar sake ɗora babban fayil ɗin a kai a kai.
