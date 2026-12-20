<a href="https://github.com/zechub/zechub/edit/main/site/guides/Maya_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Maya Àgbékalè tí a kò dá dúró

> Maya Protocol jẹ́ DEX tí ó ń ṣiṣẹ́ káàkiri cross-chain fún swap àbínibí (fún àpẹẹrẹ, ETH tàbí BTC sí ZEC) láìlo àwọn token tí a dì mọ́, àkáǹtì tàbí KYC.

## Àkótán Ojú-ẹsẹ̀ (TL;DR)

* Maya ń ṣe swap àwọn kọ́ìnì abinibi láàárín àwọn blockchain: o fi ohun ìní kan ránṣẹ́, o sì gba òmíràn lórí chain tirẹ̀. Kò sí token tí a dì, kò sí àkáǹtì, kò sì sí KYC.
* Ó jẹ́ ẹ̀ka àtọmọdọ́mọ ti THORChain, tí a fi SDK Cosmos kọ́, tí àwọn olùṣiṣẹ́ nódù sì ń dáàbò bò, àwọn tó ń fi owó ṣe Bọ́ǹdì (bond) (Proof of Bond).
* Token ìbílẹ̀ rẹ̀ ni $CACAO. Àwọn olùpèsè omi-ìṣúná ń gba Owó Nẹ́tíwọ́ọ̀kì swap (swap fees), a sì ń dáàbò bò wọ́n lọ́wọ́ Ìpàdánù Àìgbàgbọ́ (Impermanent Loss Protection, ILP) lẹ́yìn ọjọ́ 50.
* Maya jẹ́ ẹ̀yìn iṣẹ́ (backend): o máa ń lò ó nípasẹ̀ ojú iwájú (frontend) tàbí Àpò Owó bíi THORWallet, CacaoSwap, Asgardex, Ctrl Wallet tàbí KeepKey.
* Fídíò ìtọ́ni náà ṣàfihàn swap láti ETH sí ZEC lórí LeoDex, ọ̀kan lára àwọn ojú iwájú wọ̀nyí.
* Maya ń ṣe àtìlẹ́yìn fún ìfìsílẹ̀ ZEC tí a dáàbò bò/ìṣọ̀kan nípasẹ̀ SwapKit (ìjáde iye Gbangba pẹ̀lú Ọ̀rọ̀ Ìfiránṣẹ́ tí a dáàbò bò), èyí tó mú kí àwọn ojú iwájú kan lè fi ZEC ránṣẹ́ tààrà sí Àdírẹ́sì ìṣọ̀kan. Tí èyí tí o lò bá ń san sí Àdírẹ́sì Gbangba (t1), dáàbò bo ó nínú Àpò Owó rẹ lẹ́yìn náà fún Àṣírí.
* Maya kì í ṣe àṣàyàn kan ṣoṣo fún swap ZEC abinibi: THORChain náà ní Púùlù ZEC abinibi.

## Àlàyé Pàtàkì (Core Explanation)

Pẹpẹ Pàṣípààrọ̀ aláìní Olùṣàkóso Àárín kan di àwọn owó rẹ mú, ó sì nílò ìdánimọ̀ rẹ. Maya dípò bẹ́ẹ̀, ó ń lo Nẹ́tíwọ́ọ̀kì (network) àwọn nódù tó ń ṣàkóso àwọn àpamọ́ (vaults) lórí chain kọ̀ọ̀kan tí ó ṣe àtìlẹ́yìn fún. O fi àwọn owó ránṣẹ́ sí àpamọ́ Maya kan, ó kéré tán ìdámẹ́ta méjì àwọn nódù náà ló fìdí ìfipamọ́ náà múlẹ̀, lẹ́yìn náà ni a fi ohun ìní tó bá a mu ránṣẹ́ láti àpamọ́ mìíràn sí Àdírẹ́sì (address) rẹ lórí chain tí a ń lọ sí.

Àwọn olùṣiṣẹ́ nódù fi Bọ́ǹdì kan sílẹ̀ tí a lè gé kúrò bí wọ́n bá hùwà búburú, èyí sì fún wọn ní ìdí owó láti máa hùwà òtítọ́. Maya ń fi àwọn ẹ̀yà tuntun kún THORChain, bíi àwọn nódù owó olómi àti àgbékalẹ̀ ìpamọ́ tirẹ̀, ó sì tún ń ṣiṣẹ́ gẹ́gẹ́ bí nẹ́tíwọ́ọ̀kì kejì olómìnira lẹ́gbẹ̀ẹ́ rẹ̀.

Àwọn apá tó wà nísàlẹ̀ yìí ṣàlàyé bí Maya ṣe ń ṣiṣẹ́, Proof of Bond, bí ó ṣe yàtọ̀ sí THORChain àti àwọn Àpò Owó wo ló ń ṣe àtìlẹ́yìn fún un.

## Àwọn ẹ̀kọ́ àkànṣe


<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/f1k6xhNfTV8"
    title="How to Swap Ethereum to Zcash on LeoDex"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Kí ni Maya Protocol?

Maya jẹ́ ọmọbìnrin kan tó ń gbé nílùú New York. [àdàpọ̀ tí kò dáwọ́ lé](https://nym.com/blog/what-is-dex) (DEX) system that enables trading of cryptocurrencies across different blockchains. You can, for example, swap Bitcoin (BTC) on the Bitcoin blockchain with Ethereum (ETH) on the Ethereum blockchain in an easy way, without holding the assets or involving any centralized authorities or Know Your Customer (KYC) procedures.

Maya Protocol ni a ṣe agbekalẹ nipa lilo Cosmos Software Development Kit (Cosmos SDK) ati ṣiṣẹ lori Ẹri ti Bond (PoB) ilana ifọkanbalẹ. Atilẹyin naa jẹ nipasẹ "Node Operators", ẹniti o npa olu sinu eto naa ki o si gba awọn ipadabọ bi ẹsan fun alabapin wọn ati igbiyanju wọn. Ni pataki, awọn akopọ jẹ kọnputa ṣiṣe sọfitiwia ti o fọwọsi paṣipaarọ olumulo ati abojuto ohun-ini ninu awọn adirẹsi ti a yan kọja oriṣiriṣi blockchains .

To complete a swap, the supported cryptocurrency must be received in one of Maya's addresses, sent by a user, and then an equivalent amount is sent from another of Maya's addresses on a different blockchain. This process is managed and approved by at least two-thirds of the nodes, particularly ensuring that the funds are properly received.

Ni ọna yii, awọn olumulo le firanṣẹ iru ami kan lori blockchain kan ki o gba oriṣiriṣi oriṣi miiran lori ẹlomiran blockchains, gbogbo abinibi ati laisi lilo awọn aami ti a fi sinu.

## Kí Ni Ẹ̀rí Ìdè?

Proof of Bond (PoB) jẹ ọ̀nà Ìfohùnṣọ̀kan tí àwọn olùṣiṣẹ́ nódù gbọdọ̀ fi Bọ́ǹdì kan (ní ọ̀pọ̀ ìgbà ní irú token ìbílẹ̀ ti nẹ́tíwọ́ọ̀kì) sílẹ̀ kí wọ́n tó lè kópa nínú nẹ́tíwọ́ọ̀kì náà. Bọ́ǹdì yìí ń ṣiṣẹ́ gẹ́gẹ́ bí ààbò ọrọ̀-ajé, ó sì ń rí i dájú pé àwọn nódù ń hùwà òtítọ́, wọ́n sì ń pa ìdúróṣinṣin nẹ́tíwọ́ọ̀kì náà mọ́. Tí nódù kan bá gbìyànjú láti hùwà búburú tàbí tí kò bá ṣe àwọn ojúṣe rẹ̀, a lè gé apá kan Bọ́ǹdì rẹ̀ kúrò gẹ́gẹ́ bí ìjìyà.

In Maya Protocol, this mechanism helps to produce economic value from the staked resources of node operators, increasing capital efficiency. Similarly, in THORChain, node operators bond RUNE (the native token) to secure the network and ensure cooperation among participants.

## Ìyàtọ̀ láàrin Maya àti THORChain

Maya jẹ ẹ̀ka ti THORChain ṣùgbọ́n ó kún fún àwọn àfikún àti iṣẹ́-ṣiṣe tuntun tí wọ́n ń ṣiṣẹ́ bí ọ̀nà yíyẹ. Àwọn tó ṣe pàtàkì jùlọ ni:

### Àwọn Ìkànnì Owó-ìṣúná

Rather than following the Pure Bond Model, Maya is contemplating a shift to a Liquidity Nodes model. In this system, nodes are enabled to directly contribute liquidity, bonding it to the network. This approach means node operators face a significant risk: if they misuse funds, they incur losses, acting as a powerful deterrent. As a result, node operators use Liquidity Units from Liquidity Pools, which simultaneously provide liquidity and bolster network security.

### Ààbò Ìdánù Tí Kò Dúró Ṣinṣin

Ètò kan tí ń dáàbò bo àwọn olùpèsè Púùlù (LPs) lọ́wọ́ àdánù ìgbà díẹ̀ tí wọ́n lè ní nígbà tí wọ́n bá ń pèsè Púùlù, nítorí àwọn ìyípadà tó ń ṣẹlẹ̀ nígbà gbogbo nínú iye àwọn dúkìá crypto.
ILP ní 10% ti ìpèsè $CACAO (10 mílíọ̀nù $CACAO), àwọn owó ìlànà 10% sì ń tún un kún nígbà gbogbo. ILP máa ń ṣiṣẹ́ 50 ọjọ́ lẹ́yìn ìfipamọ́ Púùlù, pẹ̀lú ààlà ìdáàbòbò tó jẹ́ 100%.

Iye akoko ti ILP bo da lori iṣẹ-ṣiṣe ASSET ati $ CACAO. A ṣe iṣeduro kikun lẹhin ọjọ 150 bi ASSETS ba ṣiṣẹ dara julọ, ati lẹhin awọn ọjọ 450 ti o ba jẹ pe $ CCAO nṣiṣẹ daradara. ILP ni a sanwo mejeeji ki o tun pada sipo nigbati idasilẹ pipe ṣugbọn ko ni ipa nipasẹ awọn yiyọ kuro diẹ ninu apakan. Fun afikun, ILP ti wa ni atunbere ṣugbọn kii ṣe isanwo.

### Àpẹẹrẹ ìkápá tó yàtọ̀ sí ti tẹ́lẹ̀

The Liquidity Auction was a 21-day event designed to distribute $CACAO tokens among participants. During the event, users deposited supported assets to a specific address. At the conclusion of the auction, 90% of the $CACAO tokens were allocated to participants in proportion to their liquidity contributions, while the remaining 10% was allocated to the ILP reserve. The participants became liquidity providers, with their deposited assets and $CACAO tokens placed into Maya's pools, enabling them to earn a share of the generated fees.

### Ọ̀nà Mìíràn Láti Máa Lo Àwọn Àkáǹtì Owó Ìpamọ́

At the genesis of Maya Protocol, the available CACAO reserves were only 10% of the total supply, compared to 44% for THORChain, and were primarily intended for Impermanent Loss Protection (ILP). Maya does not have block emissions; and if Protocol Owned Liquidity and Lending are implemented, they will feature a different design, as in THORChain, these aspects are closely integrated with the Reserves.

Síbẹ̀síbẹ̀, láìfi ìyàtọ̀ rẹ̀ pè Maya tún ṣiṣẹ́ gẹ́gẹ́ bí àfikún ojútùú sí THORChain, ó ńfúnni ní ìmúpọ̀jù, ìtẹsiwaju àti ìdánilójú, tí yóò sì ṣe àkópọ̀ àwọn nẹtiwọọki tuntun ti kò si nínú ìṣèṣe THORCHAIN tó wà lọ́wọ́lọ́wọ.

Bákan náà, ibi-afẹ́de Maya ni láti di *backend* tí àwọn iṣẹ́ mìíràn lè kọ́ lé lórí, pẹ̀lú ìrètí pé a ó rí ọ̀pọ̀ *frontends* tuntun, tàbí àwọn iṣẹ́ DEX tí a kọ́ lé lórí ètò ìpìlẹ̀ Maya.

## Àdásílẹ̀ àpò owó Maya Protocol integration

Ṣiṣẹ bi * backend, Maya nilo lati ni atilẹyin nipasẹ awọn UI oriṣiriṣi ati awọn apamọwọ ti yoo lo. 
Àtòjọ àwọn iṣẹ́ tó ti ń ṣe àtìlẹyìn fún Maya rèé:

[THORWallet DEX](https://www.thorwallet.org/): Ledger, XDEFI, MetaMask, Keystore

El Dorado: kò sí lórí ayélujára mọ́, orúkọ agbègbè rẹ̀ kò sì yanjú.

[CacaoSwap](https://cacaoswap.app/): Keystore, MetaMask, XDEFI, Keplr, Leap Àwọn ojúewé wọ̀nyí jápọ̀ mọ́:

[Asgardex (ì í ì ë°)](https://www.asgardex.com/): Keystore, Ledger ì í ë ¤ì 'ë¦¬í ¬ê° ê3μì§

DefiSpot: kò sí lórí ẹ̀rọ mọ́, àdúgbò rẹ ò yanjú.

[Ctrl Wallet (XDEFI)](https://ctrl.xyz/): àpò owó tí ó ní ètò-ayé ìbílẹ̀ tó ń dáàbò bo ara rẹ pẹlú atilẹyin fún àwọn ẹyọ ọ̀pá ìdánilẹ́kọ̀ọ́ 30+ àti gbogbo EVM ati Cosmos, títí kan Bitcoin, Ethereum, Solana, THORChain, Maya Protocol, TRON, àti púpọ̀lọpúpọ̀.

[KeepKey ](https://keepkey.com/): Àpò owó ẹ̀rọ fún ìpamọ́ àwọn ohun-ìní díjítálí ní ààbò.
