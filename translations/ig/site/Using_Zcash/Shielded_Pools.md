<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Zcash Pool Uru

## Na nkenke

- Zcash nwere **pool uru ise**: Oha, Sprout, Sapling, Orchard na Ironwood.
- **Ironwood** bụ pool nke e chebere echebe [shielded] kachasị ọhụrụ. Ọ malitere ịrụ ọrụ na NU6.3 na 28 Julaị 2026, na block 3,428,143; uru ọhụrụ nke e chebere echebe na-abanye na ya.
- **Orchard** bụ naanị maka imefu: enweghị uru ọhụrụ nwere ike ịbanye na ya, a pụkwara imefu ego dị na ya ma bugharịa ya na Ironwood.
- **Sapling** (Adreesị akpa ego na-amalite na `zs`) ka na-anabata ego, ọtụtụ ndị ka na-akwado ya.
- **Sprout** bụ pool mbụ e chebere echebe, malitere na 2016. E-akpa ego ndị ọhụrụ na-elekwasị anya na Sapling na Ironwood.
- Adreesị Oha (`t...`) na-arụ ọrụ dịka nke Bitcoin: ihe niile bụ nke ọha.
- Ịkwaga uru n'etiti pool bụ ihe ọha na eze na-ahụ, turnstile na-edekọkwa ya. Ịkwụ ụgwọ nzuzo kachasị na-anọ n'ime pool nke e chebere echebe.

## Gịnị bụ pool uru?

Zcash na-edobe ego n'ime usoro ndekọ ego dị iche iche a na-akpọ **pool uru**. Pool ọ bụla nwere iwu nzuzo ya na njirimara Nzuzo ya. Protocol ahụ na-esochi ego ole dị na pool ọ bụla ma na-enyocha mmegharị ọ bụla n'etiti ha, ka njehie dị na pool ọ bụla ghara imepụta mkpụrụ ego n'ime pool ọzọ.

| Pool | Nzuzo | Ihe edeturu |
| --- | --- | --- |
| Oha | Ọ dịghị | Ọha, dịka Bitcoin. Adreesị na-amalite na `t`. |
| Sprout | Nke e chebere echebe | Pool mbụ, malitere na 28 Ọktoba 2016. |
| Sapling | Nke e chebere echebe | E webatara ya na 28 Ọktoba 2018. Adreesị na-amalite na `zs`. |
| Orchard | Nke e chebere echebe | Malitere ịrụ ọrụ na 31 Mee 2022 na NU5. Ọ bụ naanị maka imefu kemgbe Ironwood. |
| Ironwood | Nke e chebere echebe | Malitere ịrụ ọrụ na 28 Julaị 2026 na NU6.3. Ọ bụ ebe uru ọhụrụ nke e chebere echebe na-abanye. |

Ọ naghị adịkarị mkpa ka ị họrọ pool n'onwe gị. **Adreesị akpa ego jikọtara ọnụ** (`u1...`) na-achịkọta ọtụtụ ndị nnata, e-akpa ego gị ahọrọkwa pool kwesịrị ekwesị maka Kwụọ ụhwọ ọ bụla.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Onyonyo 1: Pool atọ nke e chebere echebe (Sprout, Sapling na Orchard) ruo 29 Ọktoba 2025, tupu Ironwood amalite ịrụ ọrụ

## Pool ndị ahụ

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood malitere ịrụ ọrụ na 28 Julaị 2026 na block 3,428,143, dịka akụkụ nke network upgrade NU6.3.

E kere ya n'ihi na a chọpụtara adịghị ike n'usoro imepụta proof nke Orchard na Mee 2026. Enweghị ihe akaebe na e jiri adịghị ike ahụ mee ihe, ma ntụpọ ahụ pụtara na proof ndị ahụ naanị ha enweghị ike igosi na ngụkọta ego e chebere echebe ziri ezi. Kama ịrụzi ya n'ebe ọ dị, netwọkụ ahụ mepụtara pool ọhụrụ nwere circuit e mezieworo, ma bugharịa uru gafee turnstile nke na-edekọ mkpụrụ ego ọ bụla n'ihu ọha. Ndekọ ego a na-eme ka e nwee nkwa na ego niile e chebere echebe nwere nkwado zuru ezu.

Ironwood na-eji ụdị Action nke Orchard na proof Halo 2 eme ihe ọzọ, ya mere ojiji ya kwa ụbọchị bụ otu ihe ahụ. Ihe abụọ dị ọhụrụ bụ:

- Azụmahia na-eji usoro v6.
- Note Ironwood bụ **nke a pụrụ iweghachite site na kọmpụta quantum** n'okpuru [ZIP 2005](https://zips.z.cash/zip-2005): ndekọ mkpụrụ ego dị na blockchain ka nwere ike iweghachite ma ọ bụrụ na kọmpụta quantum ga-eme n'ọdịnihu emebi cryptography nke taa. Nke a bụ ụzọ mgbake, ọ bụghị ihe na-eguzogide quantum, ọ naghịkwa emetụta pool ndị ochie.

Ọ dịghị mkpa ka ị nweta Adreesị ọhụrụ. Lee [Ironwood](/zcash-tech/ironwood) maka nkọwa gbasara network upgrade ahụ n'onwe ya.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Onyonyo 2: Pool Orchard ruo 29 Ọktoba 2025, tupu Ironwood amalite ịrụ ọrụ

Orchard malitere ịrụ ọrụ na 31 Mee 2022 na network upgrade NU5. Ọ webatara protocol nke e chebere echebe nke na-enweghị trusted setup, nke dabere na **Actions** kama iji ihe ntinye na ihe mmepụta dị iche iche nke e chebere echebe, wee bụrụ pool bụ isi nke Adreesị akpa ego jikọtara ọnụ na-eji.

Kemgbe Ironwood malitere ịrụ ọrụ, **Orchard bụ naanị maka imefu**. Uru ọhụrụ enweghị ike ịbanye na ya. A ka nwere ike imefu ego dị na ya, ha agafekwa na Ironwood site na turnstile. E-akpa ego na-elekọta ịkwaga ego ahụ, ọtụtụ n'ime ha na-ahapụkwa gị ka ị chịkwaa ọsọ ya. Mmegharị ọ bụla si na Orchard na-egosi ego ole e bugharịrị na blockchain, ya mere otú e-akpa ego si ekewa ya ma họrọ oge ọ ga-eji bugharịa ya dị mkpa maka Nzuzo.

Ọ bụrụ na ị nwere ego Orchard, lee [Ironwood](/zcash-tech/ironwood) ka ịmata ihe ịkwaga ya pụtara n'omume.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Onyonyo 3: Pool Sapling ruo 29 Ọktoba 2025, tupu Ironwood amalite ịrụ ọrụ

E webatara [Sapling](https://z.cash/upgrade/sapling) na 28 Ọktoba 2018. O mere ka imepụta Azụmahia nke e chebere echebe dị ngwa nke ga-ezuru maka ojiji nkịtị, ebe Azụmahia Sprout na-ewe oge ma dị arọ imepụta.

Ihe Sapling webatara:

- Imepụta Azụmahia nke e chebere echebe dị ngwa nke ukwuu.
- Viewing key, ka i nwee ike igosi ọrụ ego batara na nke pụtara n'ewepụghị Igodo ego gị.
- Igodo dị iche iche na-eme ka hardware wallet nwee ike ịbanye na Azụmahia nke e chebere echebe.

Adreesị Sapling na-amalite na `zs`. Sapling adịghị emetụta n'ihi na Orchard bụ naanị maka imefu: ọ ka na-anabata ego, e-akpa ego nke e chebere echebe na-akwado ya.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Onyonyo 4: Pool Sprout ruo 29 Ọktoba 2025, tupu Ironwood amalite ịrụ ọrụ

Sprout bụ protocol Nzuzo zero-knowledge mbụ nke mepere emepe, onye ọ bụla nwekwara ike iji ya n'enweghị ikike. A malitere ya na 28 Ọktoba 2016, Adreesị ya na-amalitekwa na `zc`. A họọrọ aha ahụ iji gosi na ngwanro ahụ ka dị ọhụrụ, na ọ ka na-etolite.

Sprout bụkwa pool e ji mee ihe n'oge [oge ịkwụsịtụ ịgwụputa](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), nke metụtara otú e si kesaa ZEC n'oge mbụ.

Ka ojiji nke ihe e chebere echebe na-abawanye, Sprout gosiri na ọ dị nwayọ ma nwee oke n'ihe gbasara Nzuzo na scalability, nke mere ka e nwee network upgrade Sapling. Ọ bụrụ na ị ka nwere ego Sprout, jiri e-akpa ego na-akwado ya bugharịa ya na pool ọhụrụ.

<h3 id="transparent" class="text-3xl font-bold my-4">Oha</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Onyonyo 5: Pool Oha ruo 29 Ọktoba 2025, tupu Ironwood amalite ịrụ ọrụ

Pool Oha abụghị nke Nzuzo. Adreesị ya na-amalite na `t`, Azụmahia ya na-arụkwa ọrụ dịka nke Bitcoin: nkwado ọtụtụ mbinye aka, Adreesị ọha, na onye zitere, onye natara na ego niile a na-ahụ na blockchain.

Ọtụtụ exchange ndị etiti na-eji Adreesị Oha maka itinye na iwepụ ZEC, ya mere Kwụọ ụhwọ metụrụ otu n'ime Adreesị ndị ahụ na-apụta n'ihu ọha n'akụkụ ahụ. Imepụta Azụmahia nke e chebere echebe na-achọ mgbakọ karịa nke Oha, nke mere ụfọdụ ọrụ ji ahọrọ Adreesị Oha.

## Ịkwaga uru n'etiti pool

| Mmegharị | Aha | Nzuzo |
| --- | --- | --- |
| Nke e chebere echebe gaa na nke e chebere echebe | z gaa z | Nke nwere Nzuzo kachasị. Onye zitere, onye natara na ego zoro ezo. |
| Nke e chebere echebe gaa na nke Oha | Iwepụ ihe e chebere echebe | Ego a na Adreesị Oha a na-ahụ na on-chain. |
| Nke Oha gaa na nke e chebere echebe | Ichebe ego | Akụkụ Oha na-apụta n'ihu ọha, ego a bugharịkwara na-apụta. |
| Nke Oha gaa na nke Oha | t gaa t | Ihe niile pụtara n'ihu ọha. |

Maka Nzuzo siri ike, debe ego n'ime pool nke e chebere echebe ma ziga ya site n'otu pool e chebere echebe gaa na nke ọzọ mgbe ọ bụla i nwere ike.

## Orchard gaa na Ironwood

Orchard emechiela maka itinye ego ọhụrụ, uru dịkwa n'ime ya na-aga na Ironwood site na turnstile. Ị nwere ike iso ngụkọta ego ahụ na [ironwood.live](https://ironwood.live/).

Ihe nke a pụtara nye gị:

1. **Ọrụ ọhụrụ nke e chebere echebe** na-abanye na Ironwood na-akpaghị aka. Ọ dịghị ihe ị ga-eme.
2. **Ego Orchard dịbu adị** kwesịrị ịkwaga. E-akpa ego na-akwado Ironwood na-emere gị nke a, ọtụtụ mgbe n'ọtụtụ nkeji.
3. **Sapling anaghị emetụta.** Naanị Orchard ka e mechiri.
4. **Turnstile na-edekọ njem ọ bụla gafere n'etiti pool**, nke na-egosi na e chepụtaghị mkpụrụ ego n'ụzọ ahụ.

> **Otu ihe ị kwesịrị ịma gbasara Nzuzo.** Turnstile na-ebipụta *ego ole* gafere n'etiti pool, tinyere ịdị elu block ahụ. Onye zitere na onye natara ka zoro ezo, ma ego pụrụ iche nwere ike jikọta azụ na gị. Ọ bụ ya mere e-akpa ego ji eji ego e kewara n'ụdị ọkọlọtọ na-akwaga ya n'ọtụtụ nkeji, kama ibugharị ego niile n'otu nnukwu akpa a ga-amata. Hapụ ka e-akpa ego gị họrọ ọsọ ya, tụlekwa iji Tor ma ọ bụ VPN ka e ghara ijikọta Adreesị IP gị na ego ị na-akwagharị.

Lee [The Turnstile](/zcash-tech/the-turnstile) ka ịmata otú usoro ndekọ ego si arụ ọrụ.

## Mmejọ ndị a na-emekarị

- **Izipụ ego site na Adreesị t gaa na Adreesị t.** Ihe niile pụtara n'ihu ọha. Buru ụzọ chebe ego ahụ.
- **Iche na Orchard ka na-anabata ego.** Ọ bụ naanị maka imefu kemgbe 28 Julaị 2026. Uru nwere ike ịpụ na ya, ma ọ dịghị ihe ọhụrụ na-abanye.
- **Ịgwakọta Sapling na Adreesị akpa ego jikọtara ọnụ.** Adreesị Sapling na-amalite na `zs`. Adreesị akpa ego jikọtara ọnụ na-amalite na `u1` ma na-achịkọta ọtụtụ ndị nnata, ya mere pool Kwụọ ụhwọ gị ga-abanye na ya dabere n'ụdị ndị nnata Adreesị ahụ nwere.
- **Ịhapụ ego na Sprout.** Bugharịa ya na pool ọhụrụ.
- **Ịtụ anya na a gaghị ahụ ịkwaga ego.** A na-ahụ ego gafere turnstile, n'agbanyeghị na a naghị ahụ onye zitere na onye natara.
- **Iche na ichebe ego na-enye Nzuzo zuru oke.** A na-ahụ na e chebere ego ahụ na on-chain. A naghị ahụ ihe na-eme mgbe nke ahụ gasịrị n'ime pool e chebere echebe.

## Ibe ndị metụtara ya

- [Ironwood](/zcash-tech/ironwood): network upgrade nke kere pool kachasị ọhụrụ
- [The Turnstile](/zcash-tech/the-turnstile): otú e si enyocha uru na-agafe n'etiti pool
- [Wallets](/using-zcash/wallets): ụdị pool dị iche iche nke e-akpa ego dị iche iche na-akwado
- [Transactions](/using-zcash/transactions): otu esi eziga Azụmahia nke e chebere echebe
- [Ịzụta ZEC](/using-zcash/buying-zec): inweta ZEC tupu iji ya na pool
- [zk-SNARKs](/zcash-tech/zk-snarks): cryptography dị n'azụ pool e chebere echebe
- [Zcash Ihe ndị bụ isi](/start-here/what-is-zec-and-zcash): ihe ndabere gbasara Nzuzo nke Zcash
