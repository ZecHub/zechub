[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namada Usoro

Namada bụ blockchain (usoro ndekọ dijitalụ kesara) Layer 1 e wuru maka Nzuzo (privacy) n'etiti chain, n’agbanyeghị ụdị akụ. Enwere ike ibufe akụ ọ bụla ruru Namada, ma ọ̀ bụ nke a pụrụ ịkekọrịta n’ụzọ hà nhata ma ọ bụ na ọ bụghị, site n’otu pool (ebe a na-achịkọta akụ) nke e chebere echebe (shielded) nke na-eji ụdị imewe Sapling nke Zcash emelitere.

> **Ọnọdụ.** Netwọk bụ isi (mainnet) nke Namada malitere n’ọnwa Disemba 2024. Njikọ aka ya na Zcash a kọwara n’okpuru malitere dị ka atụmatụ e mere na 2023. A ka na-akọwapụta nkesa token n’efu (airdrop) nke e chebere echebe ZEC–NAM n’ime mkparịta ụka Zcash Community Forum na 2025 na 2026, e kwadokwala na bridge (njikọ n’etiti netwọk) Zcash–Namada amalitela ịrụ ọrụ. Lelee [ọgbakọ](https://forum.zcashcommunity.com) na [namada.net](https://namada.net/blog) tupu ị dabere n’ihe ọ bụla n’ime ha.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Otu Nzuzo ya si arụ ọrụ

Namada na-eji **Multi-Asset Shielded Pool (MASP)**, ụdị sekit Sapling Zcash emelitere. Akụ niile a na-akwado, gụnyere NFT ndị e si ETH-bridge bịa, ATOM na NAM, na-ekerịta otu set e chebere echebe, ya mere mbufe e chebere echebe na-adị ka otu ụdị n’agbanyeghị ihe ọ na-ebufe.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **Otu set a na-ekerịta.** E kewaghị Nzuzo n’etiti akụ dị iche iche. Token (ihe nnọchianya dijitalụ) nke olu azụmahịa ya dị nta na-enweta otu nchebe ahụ nke nke a na-eji nke ukwuu na-enweta, ndị ọrụ ka ukwuu na-emekwa ka set ahụ ka mma maka mmadụ niile.
- **zk-SNARKs maka token niile.** Namada na-ebufe token ndị sitere n’ime netwọk na ndị si n’èzí, nke a pụrụ ịkekọrịta n’ụzọ hà nhata na ndị a na-apụghị ịkekọrịta otú ahụ, na nzuzo site na zk-SNARKs, dịka Zcash si eme maka ZEC.
- **Ụgwọ ọrụ maka set e chebere echebe.** Sekit MASP emelitere gụnyere Convert Circuit nke na-enye ndị mmadụ ụgwọ ọrụ maka idebe akụ e chebere echebe. Namada na-ewere set e chebere echebe dị ka akụ ọha mmadụ nke na-abụghị nke naanị otu onye nwe, nke uru ya na-abawanye mgbe ndị ọzọ sonyere, ụgwọ ọrụ ahụ akwụkwa ụgwọ maka Nzuzo dịka otu n’ime uru ya.

Gụkwuo n’ime Namada[mmalite gbasara protocol](https://namada.net/blog/what-is-namada) ya.

## Ijikọ na chain ndị ọzọ

- **IBC.** Namada na-ejikọ na chain ọ bụla na-eme mmechi ngwa ngwa ma na-akwado protocol Inter-Blockchain Communication.
- **Bridge Ethereum.** Bridge ụzọ abụọ na-enweghị ntụkwasị obi achọrọ bụ akụkụ nke protocol ahụ n’onwe ya, ọ bụghị usoro dị iche. Ndị na-akwado Namada na-arụ ya n’akụkụ sọftụwia bụ isi ma na-arụ ọrụ dị ka ndị na-ebufe ozi maka mbufe na-abanye na Namada. Mbufe gaa Ethereum na-eji ndị na-ebufe ozi si n’èzí, ndị na-enweghị ọrụ ịkwado ma ọ bụ ichekwa bridge ahụ.
- **Nchekwa.** Bridge ahụ na-amanye njikwa oke mbufe na njikọ ọ bụla, a na-ewerekwa mbufe Ethereum nwere mmejọ dị ka mmebi iwu nke nwere ike ime ka e bepụ akụkụ ego e tinyere n’ọrụ.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## Ọsọ na ụgwọ

Namada na-ejikọta imepụta proof ngwa ngwa na consensus (nkwekọrịta n’etiti ndị na-akwado netwọk) Byzantine Fault Tolerant (BFT) nke oge a. Proof ndị dị ọnụ ala na-eme ka ọ dị ngwa inyocha mbufe e chebere echebe, consensus BFT na-emekwa ka mkpebi bụrụ nke ikpeazụ: ozugbo e kwadoro Azụmahia (transaction), a pụghị ịtụgharị ya, nke na-ewepụ ihe ize ndụ nke imefu otu ego ugboro abụọ ma ọ bụ ịlaghachi azụ. Ihe oru ngo ahụ kwuru bụ na nke a na-eweta ugwo dị ala na nkwenye ngwa ngwa.

## Namada na Zcash

N’ime [RFC maka njikọ aka atụmatụ](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash) ya, ndị otu Namada tụrụ aro ihe atọ ga-adị n’etiti akụ, chain na obodo abụọ ahụ:

1. **Pool ikike inye onyinye** iji kwado ọrụ ga-abara ma Zcash ma Namada uru.
2. **Nkesa NAM n’efu** nye ndị ji ZEC.
3. **Bridge nwere obere ntụkwasị obi achọrọ** n’etiti Zcash na Namada. Ndị ji ZEC (Zolders) ga-enwe ike iji ZEC na Namada wee si na ya nweta ohere n’ebe gburugburu Cosmos na Ethereum sara mbara dị.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

Mkparịta ụka na-aga n’ihu na [Zcash Community Forum](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## Njikọ

- [Namada webụsaịtị](https://namada.net/)
- [Namada blọgụ](https://namada.net/blog)
- [Namada akwụkwọ ntuziaka](https://docs.namada.net/)
- [Vidio gọọmentị: njikọ aka atụmatụ Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)
