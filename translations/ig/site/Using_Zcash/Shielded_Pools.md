<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Zcash Ọdọ mmiri uru 

## Nchịkọta dị nkenke

- Zcash nwere **ọdọ mmiri uru ise**: Oha, Sprout, Sapling, Orchard na Ironwood.
- **Ironwood** bụ ọdọ mmiri nke e chebere echebe kacha ọhụrụ. Ọ malitere ọrụ na NU6.3 na 28 Julaị 2026 na block 3,428,143, ma uru ọhụrụ nke e chebere echebe na-abanye na ya.
- **Orchard** bụ nke **imefu naanị**: uru ọhụrụ enweghị ike ịbanye na ya, a pụkwara imefu ego dị na ya ma kwaga ya na Ironwood.
- **Sapling** (Adreesị akpa ego ndị na-amalite na `zs`) ka a na-anabata ma ọtụtụ ihe na-akwado ya.
- **Sprout** bụ ọdọ mmiri mbụ nke e chebere echebe malitere na 2016. E-akpa ego ndị ọhụrụ na-elekwasị anya na Sapling na Ironwood.
- Adreesị Oha (`t...`) na-arụ ọrụ ka nke Bitcoin: ihe niile bụ nke ọha.
- Ịkwaga uru n'etiti ọdọ mmiri bụ nke ọha, turnstile na-agụkwa ya. Ịkwụ Ụgwọ ndị nwere Nzuzo kachasị na-anọ n'ime ọdọ mmiri e chebere echebe.

## Gịnị bụ ọdọ mmiri uru?

Zcash na-edobe ego n'ime usoro ndekọ dị iche iche a na-akpọ **ọdọ mmiri uru**. Ọdọ mmiri nke ọ bụla nwere iwu cryptographic nke ya na njirimara Nzuzo nke ya. Usoro iwu na-enyocha uru ole dị n'ọdọ mmiri nke ọ bụla ma nyochaa mmegharị ọ bụla n'etiti ha, ka njehie dị n'otu ọdọ mmiri ghara imepụta mkpụrụ ego n'ọzọ.

| Ọdọ mmiri | Nzuzo | Ihe ndị ọzọ |
| --- | --- | --- |
| Oha | Ọ dịghị | Ọ bụ nke ọha, ka nke Bitcoin. Adreesị akpa ego na-amalite na `t`. |
| Sprout | Nke e chebere echebe | Ọdọ mmiri mbụ, malitere 28 Ọktoba 2016. |
| Sapling | Nke e chebere echebe | E webatara ya na 28 Ọktoba 2018. Adreesị akpa ego na-amalite na `zs`. |
| Orchard | Nke e chebere echebe | Malitere ọrụ na 31 Mee 2022 na NU5. Ọ bụ nke imefu naanị kemgbe Ironwood. |
| Ironwood | Nke e chebere echebe | Malitere ọrụ na 28 Julaị 2026 na NU6.3. Ọ bụ ebe uru ọhụrụ nke e chebere echebe na-abanye. |

Ọ naghị abụkarị gị onwe gị na-ahọrọ ọdọ mmiri. **Adreesị jikọtara ọnụ** (`u1...`) na-ejikọta ọtụtụ ndị nnata, e-akpa ego gị ahọrọkwa ọdọ mmiri kwesịrị ekwesị maka ịkwụ ụgwọ nke ọ bụla.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Fig 1: Ọdọ mmiri atọ e chebere echebe (Sprout, Sapling na Orchard) ruo 29 Ọktoba 2025, tupu Ironwood amalite ọrụ

## Ọdọ mmiri ndị ahụ

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood malitere ọrụ na 28 Julaị 2026 na block 3,428,143 dịka akụkụ nke network upgrade NU6.3.

Ọ dị n'ihi na a chọpụtara adịghị ike n'ime usoro imepụta proof nke Orchard na Mee 2026. Enweghị ihe akaebe na e jiri ya mee ihe n'ụzọ ọjọọ, mana ntụpọ ahụ pụtara na proof ndị ahụ naanị ha enweghị ike igosi na mkpokọta ego e chebere echebe ziri ezi. Kama idozi ya n'otu ebe, network ahụ mepụtara ọdọ mmiri ọhụrụ nwere circuit edoziri ma bufee uru gafee turnstile nke na-agụ mkpụrụ ego niile n'ihu ọha. Ndekọ ego ahụ na-eweghachite nkwa na ego niile e chebere echebe nwere nkwado zuru ezu.

Ironwood na-eji ụdị Action nke Orchard na proof Halo 2 ọzọ, ya mere ọ na-arụkwa otu aka ahụ n'iji ya eme kwa ụbọchị. Ihe abụọ dị ọhụrụ:

- Azụmahịa na-eji usoro v6.
- Note Ironwood bụ **nke a ga-enwe ike iweghachite site na quantum** n'okpuru [ZIP 2005](https://zips.z.cash/zip-2005): ndekọ mkpụrụ ego dị na on-chain ka ga-enwe ike iweghachite ma ọ bụrụ na kọmputa quantum n'ọdịnihu agbajie cryptography nke taa. Nke a bụ ụzọ mgbake, ọ bụghị iguzogide quantum, ọ naghịkwa emetụta ọdọ mmiri ndị ochie.

Ọ dịghị mkpa ka ị nweta Adreesị akpa ego ọhụrụ. Lee [Ironwood](/zcash-tech/ironwood) maka nkọwa gbasara upgrade ahụ.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Fig 2: Ọdọ mmiri Orchard ruo 29 Ọktoba 2025, tupu Ironwood amalite ọrụ

Orchard malitere ọrụ na 31 Mee 2022 na network upgrade NU5. O webatara protocol nke e chebere echebe[](/zcash-tech/orchard) nke na-enweghị trusted setup, dabere na **Actions** kama iji ntinye na mpụta dị iche iche nke e chebere echebe, ọ ghọkwara ọdọ mmiri bụ isi nke adreesị jikọtara ọnụ na-eji.

Kemgbe Ironwood malitere ọrụ, **Orchard bụ nke imefu naanị**. Uru ọhụrụ enweghị ike ịbanye na ya. A ka nwere ike imefu ego dị na ya, ọ na-abanyekwa na Ironwood site na turnstile. E-akpa ego na-elekọta njem ahụ, ọtụtụ n'ime ha na-ahapụkwa gị ka ị chịkwaa ọsọ ya. Ọnụ ego ọ bụla si na Orchard pụta na-apụta na blockchain, ya mere ụzọ e-akpa ego si kewaa ma hazie oge mmegharị ahụ dị mkpa maka Nzuzo.

Ọ bụrụ na ị nwere ego Orchard, lee [Ironwood](/zcash-tech/ironwood) ka ị mata ihe ịkwaga ego pụtara n'omume.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Fig 3: Ọdọ mmiri Sapling ruo 29 Ọktoba 2025, tupu Ironwood amalite ọrụ

E webatara [Sapling](https://z.cash/upgrade/sapling) na 28 Ọktoba 2018. O mere ka Azụmahia ndị e chebere echebe dị ngwa nke ga-ezuru iji ha eme ihe kwa ụbọchị, ebe Azụmahia Sprout na-ewe ogologo oge ma sie ike imepụta.

Ihe Sapling gbakwunyere:

- Imepụta Azụmahia ndị e chebere echebe ngwa ngwa karịa nke ukwuu.
- Igodo nlele (Viewing Key), ka i wee gosi ọrụ ego na-abata na nke na-apụ n'emeghị ka Igodo ego gị pụta ìhè.
- Igodo dị iche iche na-eme ka hardware wallet nwee ike ịbanye aka na Azụmahia ndị e chebere echebe.

Adreesị Sapling na-amalite na `zs`. Sapling adịghị emetụta ya na Orchard bụzi nke imefu naanị: ọ ka na-anabata ego, e-akpa ego ndị e chebere echebe na-akwado ya.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Fig 4: Ọdọ mmiri Sprout ruo 29 Ọktoba 2025, tupu Ironwood amalite ọrụ

Sprout bụ protocol Nzuzo zero-knowledge mbụ mepere emepe nke permissionless. A malitere ya na 28 Ọktoba 2016, Adreesị akpa ego ya na-amalitekwa na `zc`. Aha ahụ gosiri na ngwa ngwanrọ ahụ ka dị ọhụrụ, na ọ ka na-etolite.

Sprout bụkwa ọdọ mmiri e ji mee ihe n'oge [oge mmalite ịgwụputa](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), nke metụtara etu e si kesaa ZEC n'oge mbụ.

Ka iji ego e chebere echebe na-abawanye, Sprout gosiri na ọ na-adị nwayọ, na o nwekwara oke n'ihe gbasara Nzuzo na ike ịba ụba, nke mere ka e nwee upgrade Sapling. Ọ bụrụ na ị ka nwere ego Sprout, jiri e-akpa ego na-akwado ya bufee ego ahụ n'ọdọ mmiri ọhụrụ.

<h3 id="transparent" class="text-3xl font-bold my-4">Oha</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Fig 5: Ọdọ mmiri Oha ruo 29 Ọktoba 2025, tupu Ironwood amalite ọrụ

Ọdọ mmiri Oha enweghị Nzuzo. Adreesị akpa ego ya na-amalite na `t`, Azụmahia ya na-arụkwa ọrụ ka nke Bitcoin: nkwado maka mbinye aka ọtụtụ, Adreesị akpa ego ọha, onye zitere, onye natara na ego niile na-apụtakwa ìhè na blockchain.

Ọtụtụ exchange etiti na-eji Adreesị akpa ego Oha maka itinye na iwepụ ZEC, ya mere ịkwụ ụgwọ metụtara otu n'ime Adreesị akpa ego ndị ahụ bụ nke ọha n'akụkụ ahụ. Ịmepụta Azụmahia ndị e chebere echebe na-ewe ọtụtụ mgbakọ karịa nke Oha, nke mere ụfọdụ ọrụ ji ahọrọ Adreesị akpa ego Oha.

## Ịkwaga uru n'etiti ọdọ mmiri

| Mmegharị | Aha | Nzuzo |
| --- | --- | --- |
| Site n'ọdọ mmiri e chebere echebe gaa n'ọdọ mmiri e chebere echebe | z to z | Nke nwere Nzuzo kachasị. Onye zitere, onye natara na ego anaghị apụta ìhè. |
| Site n'ọdọ mmiri e chebere echebe gaa n'ọdọ mmiri Oha | Iwepụ ihe mkpuchi | Ego na onye natara Oha na-apụta ìhè na on-chain. |
| Site n'ọdọ mmiri Oha gaa n'ọdọ mmiri e chebere echebe | Ichekwa n'okpuru mkpuchi | Akụkụ Oha na-apụta ìhè, ego a kwagara apụtakwa ìhè. |
| Site n'ọdọ mmiri Oha gaa n'ọdọ mmiri Oha | t to t | Ihe niile pụtara ìhè. |

Maka Nzuzo siri ike, debe ego n'ọdọ mmiri e chebere echebe ma zipụkwa ya site n'ọdọ mmiri e chebere echebe gaa n'ọzọ mgbe ọ bụla i nwere ike.

## Orchard gaa na Ironwood

Orchard emechiela maka ego ọhụrụ a na-etinye, uru dị n'ime ya na-abanyekwa na Ironwood site na turnstile. Ị nwere ike iso mkpokọta ego ahụ na [ironwood.live](https://ironwood.live/).

Ihe nke a pụtara nye gị:

1. **Ọrụ ọhụrụ nke e chebere echebe** na-abanye na Ironwood n'onwe ya. Ọ dịghị ihe ị ga-eme.
2. **Ego Orchard dịbu adị** kwesịrị ịkwaga. E-akpa ego na-akwado Ironwood ga-emere gị nke a, na-emekarị ya n'ọtụtụ usoro.
3. **Sapling emetụtaghị.** Naanị Orchard ka e mechiri.
4. **Turnstile na-agụ ngafe ọ bụla**, nke a na-egosi na e chepụtaghị mkpụrụ ego n'ụzọ ahụ.

> **Otu ihe gbasara Nzuzo ị ga-eburu n'uche.** Turnstile na-ebipụta *ego* gafere n'etiti ọdọ mmiri yana ịdị elu block. Onye zitere na onye natara ka zoro ezo, mana ego pụrụ iche nwere ike jikọta azụ na gị. Ọ bụ ya mere e-akpa ego ji eji ego a na-ejikarị eme ihe kwa ụbọchị kwaga ego n'ọtụtụ usoro kama ịkwaga ngụkọta ego n'otu nnukwu mmegharị a pụrụ ịmata. Hapụ e-akpa ego gị ka ọ hazie ọsọ ya, ma tụlee Tor ma ọ bụ VPN ka Adreesị IP gị ghara ijikọ na ego ị na-akwaga.

Lee [The Turnstile](/zcash-tech/the-turnstile) ka ị mata etu ndekọ ego si arụ ọrụ.

## Mmejọ ndị a na-emekarị

- **Izipụ site na t-address gaa na t-address.** Ihe niile pụtara ìhè. Buru ụzọ chekwaa ego n'okpuru mkpuchi.
- **Iche na Orchard ka na-anabata ego.** Ọ bụ nke imefu naanị kemgbe 28 Julaị 2026. Uru nwere ike ịpụ, ma ọ dịghị ihe ọhụrụ na-abanye.
- **Ịgwakọta Sapling na adreesị jikọtara ọnụ.** Adreesị Sapling na-amalite na `zs`. Adreesị jikọtara ọnụ na-amalite na `u1` ma na-ejikọta ọtụtụ ndị nnata, ya mere ọdọ mmiri ịkwụ ụgwọ gị ga-adaba na-adabere n'ụdị ndị nnata Adreesị akpa ego ahụ nwere.
- **Ịhapụ ego n'ime Sprout.** Bugharịa ya n'ọdọ mmiri ọhụrụ.
- **Ịtụ anya na a gaghị ahụ ịkwaga ego.** Ego gafere turnstile bụ nke ọha, ọ bụ ezie na a naghị ahụ onye zitere na onye natara.
- **Iche na ichekwa n'okpuru mkpuchi nwere Nzuzo zuru oke.** A na-ahụ ihe e mere iji chekwaa ego n'okpuru mkpuchi na on-chain. Ihe na-eme n'ime ọdọ mmiri e chebere echebe emechaa anaghị apụta ìhè.

## Peeji ndị metụtara ya

- [Ironwood](/zcash-tech/ironwood): upgrade nke mepụtara ọdọ mmiri kachasị ọhụrụ
- [The Turnstile](/zcash-tech/the-turnstile): etu e si enyocha uru na-esi n'otu ọdọ mmiri gaa n'ọzọ
- [Wallets](/using-zcash/wallets): e-akpa ego ndị na-akwado ọdọ mmiri dị iche iche
- [Transactions](/using-zcash/transactions): etu e si ezipu Azụmahia ndị e chebere echebe
- [Ịzụta ZEC](/using-zcash/buying-zec): inweta ZEC tupu iji ya n'ọdọ mmiri
- [zk-SNARKs](/zcash-tech/zk-snarks): cryptography dị n'azụ ọdọ mmiri ndị e chebere echebe
- [Zcash Ntụnye](/start-here/what-is-zec-and-zcash): nkọwa ndabere banyere Nzuzo nke Zcash
