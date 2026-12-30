# Zcash Testnet

## TL;DR

- **Testnet** bụ Zcash blockchain dị iche nke nwere otu iwu ndị Mainnet, a na-eji ya anwale sọftụwia na network upgrade n’etinyeghị ego n’ihe ize ndụ.
- Mkpụrụ ego ya bụ **TAZ**. Ha enweghị uru, a pụghịkwa iji ha gbanwere ZEC.
- A na-anwale network upgrade na Testnet tupu ha amalite ịrụ ọrụ na Mainnet.
- Ị ga-achọ e-akpa ego Testnet ma ọ bụ node, na faucet iji nweta TAZ. [Zkool](/using-zcash/wallets) na Zingo! depụtara nkwado Testnet na ibe Wallets.
- Ezipụla ZEC ezigbo ego n’Adreesị akpa ego Testnet. Network abụọ a dị iche.

## Gịnị bụ Testnet nke Zcash?

**Testnet nke Zcash** bụ blockchain yiri netwọkụ bụ isi (Mainnet) nke Zcash n’ezie. Ọ na-emegharị kpọmkwem protocol, iwu na usoro Azụmahia—ma e nwere nnukwu ọdịiche abụọ:

1. **Mkpụrụ ego enweghị ezigbo uru ego**—a na-akpọ ha **TAZ**, ọ bụghị ZEC, a na-ejikwa ha naanị maka nnwale.  
2. **A na-anwale network upgrade, ngwá ọrụ na sọftụwia ebe a tupu e tinye ha** na blockchain Zcash n’ezie.  

N’ikwu ya n’ụzọ ọzọ, Testnet dị ka **ebe nnwale ma ọ bụ gburugburu nnwale** ebe ndị mmepe, ndị nyocha na ndị na-ewu ihe nwere ike ịnwale echiche n’etinyeghị ezigbo ego n’ihe ize ndụ.


## Gịnị mere Testnet ji dị?

Testnet dị ezigbo mkpa maka mmepe blockchain n’ihi na **blockchain n’ezie ndị dị ka Zcash anaghị agbanwe agbanwe**—ozugbo e kwadoro Azụmahia na netwọkụ bụ isi, a pụghị ịtụgharị ya. Testnet na-enye **ụdị oyiri dị nchebe** iji nwalee, nwalee ma chọpụta mmejọ dị na atụmatụ tupu e tinye ha na Mainnet.

### Ihe a na-eji Testnet eme

#### 1. Mmepe Sọftụwia na Njikọta

Ndị mmepe na-ewu e-akpa ego, exchange, sọftụwia ịgwụputa, ma ọ bụ ngwá ọrụ Nzuzo nwere ike ịnwale ha n’enweghị nsogbu na Testnet. Ihe a pụrụ ime gụnyere:

- Iziga na ịnata Azụmahia  
- Ịgwụputa block ọhụrụ site na mkpụrụ ego TAZ na-enweghị uru  
- Iwulite ihu onye ọrụ na API  
- Ịnwale atụmatụ Nzuzo nke Azụmahia (Oha ma ọ bụ nke e chebere echebe)  

**Ọmụmaatụ:**  
Ngwá ọrụ dị ka [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) na-eji Testnet emepụta Azụmahia ma nwalee arụmọrụ akụ nke e chebere echebe nke Zcash.  

**Ọnọdụ n’ezie:**  
Onye mmepe e-akpa ego nwere ike jikọọ sọftụwia na njedebe RPC Testnet ma ṅomie usoro ndụ niile—imepụta adreesị, izipu Azụmahia nke e chebere echebe, na inyocha nguzozi—tupu o malite ọrụ na Mainnet.

#### 2. Ịnwale Network Upgrade

Zcash na-eme ka protocol bụ isi ya nweta upgrade kwa oge (dịka NU6.3, Ironwood, na NU7). Testnet na-amalite iji upgrade ọhụrụ **tupu Mainnet**, nke na-enye ndị mmepe na obodo ohere ịchọpụta na idozi mmejọ.

**Ọmụmaatụ:**  
A na-ebufe iwu consensus ọhụrụ ma ọ bụ ụdị Azụmahia ọhụrụ na Testnet na mbụ. Mgbe nnwale gara nke ọma, ọ na-amalite ịrụ ọrụ na Mainnet n’ogo block e kpebiri tupu oge eruo.

#### 3. Ịnwale Mmejuputa Node

Node nke Zcash na-elekọta bụ **Zebra** (node dabere na Rust nke Zcash Foundation na-elekọta), e-akpa ego a na-elekọta bụ [Zallet](https://github.com/zcash/zallet). `zcashd`, mmejuputa node mbụ, ruru nkwụsị nkwado akpaghị aka ya na 18 Julaị 2026, a naghị elekọtakwa ya ọzọ—lee ntuziaka mbugharị [zcashd gaa na Zebra na Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet na-eme ka o kwe omume ịnwale node n’ọnọdụ n’ezie n’enweghị ihe ize ndụ ego.

Ndị mmepe node nwere ike:

- Inyocha mgbasa block  
- Ịnwale ihu RPC  
- Ileba omume node anya mgbe ọrụ dị ukwuu  
- Ịnwale mmekọrịta sọftụwia ịgwụputa  

#### 4. Ịmụ na Agụmakwụkwọ

Ndị mbido nwere ike ịmụ atụmatụ Zcash dịka ịgwụputa, imepụta Azụmahia nke e chebere echebe, na iji Adreesị jikọtara ọnụ.  
Nkuzi na akwụkwọ obodo na-enye ohere iji **faucet Testnet, ihe nchọgharị, na ntuziaka**.


## Ojiji Testnet n’Ezie

### 1. Nnwale Onye Mmepe (E-akpa ego / Ngwa)

- Jikọọ na Testnet Zcash  
- Rịọ TAZ n’aka faucet  
- Zipu Azụmahia nke e chebere echebe  
- Nyochaa Nzuzo na nkwụsi ike ihu onye ọrụ  

Ọ dịghị ZEC n’ezie ga-efu ọbụna ma e mee mmejọ.

### 2. Nnwale Njikọta Exchange

- Gbaa node Testnet  
- Jiri njedebe JSON-RPC nke Zebrad hazie Azụmahia  
- Nwale usoro itinye ego na iwepụ ego akpaghị aka  

Nke a na-eme ka koodu a ga-eji arụ ọrụ n’ezie dị nchebe ma gbochie mfu ego.

### 3. Nnwale Nhazi Ịgwụputa

- Jiri ndebiri ịgwụputa  
- Nwale nkwado block  
- Leba ụgwọ ọrụ ịgwụputa anya (naanị TAZ)  
- Hazie arụmọrụ ịgwụputa  

Nke a na-egbochi nkwụsị ọrụ ma ọ bụ mfu ego a gaara enweta mgbe a na-akwaga na Mainnet.

### 4. Nnyocha Agụmakwụkwọ / Protocol

Ndị nyocha nwere ike iji Testnet nwalee ihe ọhụrụ dịka **nnyocha na-enweghị ọnọdụ**, **imezi proof zero-knowledge**, ma ọ bụ nnwale protocol ndị ọzọ.  
Ndị ọrụ nwere ahụmịhe nwekwara ike ịgba **Testnet ahaziri ahazi ma ọ bụ gburugburu regtest** maka nnwale pụrụ iche.


## Ọdịiche Dị n’Etiti Mainnet na Testnet

| Atụmatụ               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Uru mkpụrụ ego        | ZEC n’ezie         | TAZ (enweghị uru ego)  |
| Ihe ize ndụ                  | Ihe ize ndụ ego   | Ọ dị nchebe maka nnwale         |
| Network upgrade     | Ojiji n’ezie       | Ịmalite ọrụ n’oge mbụ         |
| Ụgwọ ọrụ ịgwụputa        | Mwepụta n’ezie    | Naanị ụgwọ ọrụ nnwale         |
| Uru netwọkụ       | Azụmahia na-arụ ọrụ| Nnwale na mmepe  |

## Echiche na-ezighi ezi ndị a na-ahụkarị

- **Mkpụrụ ego Testnet bara uru** -> Ọ bụghị eziokwu, TAZ enweghị uru.  
- **Ịtụfu mkpụrụ ego Testnet bụ nsogbu** -> Ọ bụghị eziokwu, ọ dịghị uru n’ezie efu.  
- **Testnet na Mainnet bụ otu ihe** -> Ọ bụghị eziokwu. A pụrụ ịtọgharịa Testnet, nchekwa akụ na ụba ya adịghịkwa ka nke Mainnet.

---

## Gịnị bụ TAZ?

**TAZ** bụ ụdị mkpụrụ ego Zcash nke Testnet:  

- Ọ bụghị ezigbo ego; a pụghị iji ya gbanwere ZEC ma ọ bụ ego fiat  
- A na-eji ya maka nnwale, mmepe na mmụta  
- Ọ na-agbaso iwu Zcash niile: a pụrụ iziga ya, ịgwụputa ya, na iji ya na Adreesị nke e chebere echebe  

**Ọmụmaatụ:**  
Onye mmepe nwere ike izipu 100 TAZ site n’otu Adreesị akpa ego Testnet gaa na nke ọzọ iji nwalee atụmatụ e-akpa ego n’etinyeghị ezigbo ZEC n’ihe ize ndụ.  

Were TAZ dịka **…ego egwuregwu… maka Testnet Zcash**.


## Gịnị bụ Faucet?

**Faucet** bụ ọrụ na-enye mkpụrụ ego TAZ n’efu maka nnwale:

- Ọ na-abụkarị weebụsaịtị ma ọ bụ API  
- Ndị ọrụ na-enye Adreesị akpa ego Testnet; faucet eziga obere ego TAZ  
- Ọ na-ewepụ mkpa ịgwụputa TAZ n’aka gị  

**Ọmụmaatụ:**  
1. Gaa na faucet Testnet (dịka [fauzec.com](https://fauzec.com/))  
2. Tinye Adreesị akpa ego Testnet gị  
3. Rịọ TAZ  
4. Nata TAZ ozugbo e kwadoro Azụmahia ahụ, wee malite nnwale  

Faucet na-apụta ma na-apụ n’anya. Ibe [Faucets](/using-zcash/faucets) depụtara ndị nke wiki maara.

**Ihe mere o ji dị mkpa:**  
- Nnwale dị nchebe n’etinyeghị ZEC n’ihe ize ndụ  
- Ọ na-eme ka ndị mbido na ndị mmepe nwee ike ịnweta ya  
- Ime ụdị nnwale ngwa ngwa maka e-akpa ego, exchange na ngwa



## E-akpa ego Zkool na Zingo!

### Zkool

- E-akpa ego nwere ọtụtụ akaụntụ maka ndị ọrụ Zcash nwere ahụmịhe  
- Ọ na-akwado Mkpuru mgbake, viewing key, Adreesị Oha na nke e chebere echebe  
- Ọ nwere ike jikọọ na Mainnet, Testnet, ma ọ bụ Regtest site na full node ma ọ bụ sava lightwallet

### Zingo!

- E-akpa ego ekwentị lekwasịrị anya na Nzuzo na ịdị mfe iji  
- Ọ na-akwado Adreesị nke e chebere echebe na Adreesị jikọtara ọnụ  
- Ọ depụtara nkwado Testnet na ibe [Wallets](/using-zcash/wallets)

## Ịgbalite Testnet na E-akpa Ego

### E-akpa ego Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Testnet Zkool"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Ndụmọdụ:**  
- E-akpa ego nwere ike ịmalitegharịa mgbe a na-agbanwe netwọkụ  
- Nke a anaghị emetụta akaụntụ Mainnet ZEC  
- Jiri sava lightwallet Testnet ma ọ bụrụ na a rịọ gị

### E-akpa ego Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Testnet Zingo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Ozugbo i mepere ya, e-akpa ego nwere ike izipu ma nata TAZ, nwalee Azụmahia nke e chebere echebe, ma mee nnwale n’enweghị nsogbu.


## Mgbe Emechara Ịgbalite Testnet

- Azụmahia na-eme ka ọ dị na Mainnet ma jiri **TAZ na-enweghị uru**  
- A pụrụ ịnwale Azụmahia nke e chebere echebe, ọtụtụ Adreesị, na atụmatụ Nzuzo  
- Ndị mmepe nwere ike chọpụta mmejọ ma nwalee atụmatụ n’etinyeghị ezigbo ZEC n’ihe ize ndụ


## Nchịkọta Ngwa Ngwa

- **Testnet Zcash** bụ gburugburu nnwale dị nchebe maka iwulite, ịnwale na ime nnwale  
- Ojiji ya: nnwale mmepe, nnwale node, njikọta exchange, nnyocha na agụmakwụkwọ  
- A na-eji **mkpụrụ ego TAZ** kama ZEC, ha enweghịkwa ezigbo uru  
- Testnet dị mkpa tupu e tinye atụmatụ n’ọrụ n’ezie na Mainnet

## Ibe metụtara ya

- [Faucets](/using-zcash/faucets): ebe a ga-enweta TAZ
- [Wallets](/using-zcash/wallets): e-akpa ego ndị na-akwado Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): node a ga-agba maka Testnet
- [Zcash Network Upgrades](/start-here/network-upgrades): ihe a na-anwale tupu Mainnet
