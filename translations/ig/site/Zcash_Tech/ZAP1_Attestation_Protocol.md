# ZAP1 Usoro Nkwenye

ZAP1 na-eme ka ngwa nwee ike igosi na ihe mere, dị ka mwepụta, ịkwụ ụgwọ ma ọ bụ mbufe, n’ebughị nkọwa ya n’ihu ọha. A na-eme hash nke ihe omume ndị ahụ n’ime osisi Merkle, ma ọ bụ naanị mgbọrọgwụ osisi ahụ ka a na-ede na Zcash, n’ime memo nke e chebere echebe. Onye ọ bụla ji proof nwere ike iji ya tụlee ihe ahụ na chain. Data ihe omume ahụ na-anọ na nzuzo.

> **Ọnọdụ:** ZAP1 bụ ọrụ mepere emepe nke ndị ọzọ mepụtara, ọ bụghị ụkpụrụ Zcash a nabatara. Ihe odide mbụ ZIP ya, [PR #1243](https://github.com/zcash/zips/pull/1243), ka na-echere nyocha na Nọvemba 2026.

## Otú o si arụ ọrụ

1. **Debanye aha ụdị ihe omume.** Onye na-arụ ọrụ na-akọwapụta ihe omume ndị ọ chọrọ ilekwasị anya na ha (mwepụta, ịkwụ ụgwọ, mbufe), ma ziga ha n’ime ihe atụ ZAP1 nke ya.
2. **Mee hash nke ihe omume ọ bụla.** Ihe omume ọ bụla na-aghọ akwụkwọ, nke a na-eji BLAKE2b-256 nwere nkewa ngalaba eme hash, a na-agbakwụnyekwa akwụkwọ ndị ahụ na osisi Merkle.
3. **Debe mgbọrọgwụ ahụ.** Mgbe ọnụ ọgụgụ a chọrọ ruru, a na-etinye mgbọrọgwụ ahụ n’ime memo `ZAP1:09` ma ziga ya n’ime Azụmahia Orchard nke e chebere echebe.
4. **Nyochaa.** Onye ọ bụla nwere hash akwụkwọ nwere ike soro ụzọ ahụ site n’akwụkwọ ruo na mgbọrọgwụ, ruo n’ihe ndekọ dị na chain, n’atụghịkwasị onye na-arụ ọrụ obi.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Onye na-arụ ọrụ ọ bụla na-eji ihe atụ nke ya, ya na igodo, osisi na ihe ndekọ nke ya. Ọ dịghị ihe a na-ekekọrịta n’etiti ndị na-arụ ọrụ.

## Njirimara ndị bụ isi

- **Nke na-adabereghị n’ụdị ngwa:** onye ọ bụla na-arụ ọrụ Zcash nwere ike ịkọwapụta ụdị ihe omume na eriri nhazi nke ya.
- **Na-echekwa Nzuzo:** a na-ebu ụzọ mee hash nke data ihe omume, ya mere naanị hash ka na-eru na chain.
- **Enwere ike iji aka ya nyochaa:** iji nyochaa proof, a chọrọ naanị ngwugwu proof na ohere ịbanye na chain, ọ dịghị ihe sitere n’aka onye na-arụ ọrụ achọrọ.
- **Na-aga n’ihu n’ebe ZIP 302 nọ:** memo `ZAP1:09` dị ugbu a bụ usoro mgbanwe. Ebumnuche e kwuru bụ idebanye nkwenye ahụ dịka ụdị data [ZIP 302](https://zips.z.cash/zip-0302) ozugbo ZIP ahụ mechara.

## Ihe dị adị

| Akụkụ | Nkọwa |
|---|---|
| Mmejuputa ntụaka | Rust, enyere ikikere MIT |
| SDK nyocha | crate Rust dị na crates.io, nke nwere nrụpụta WASM |
| SDK JavaScript | E bipụtara ya na npm |
| Ihe na-agụ memo | Na-amata memo ZAP1, ZIP 302 TVLV, ederede, data ọnụọgụ abụọ na memo efu |
| Ngwa nnwale nnabata | Nnwale API 29 na nnwale protocol 14 |
| Ịdekọ ndekọ site n’aka ọtụtụ ndị | Nhazi mbinye aka ọnụ ọgụgụ FROST 2-n’ime-3 maka izisa ihe ndekọ |

Dị ka ọ dị na Maachị 2026, ọrụ ahụ depụtara ihe ndekọ mainnet 4 nke kpuchiri akwụkwọ 14. Ọnụọgụ ndị a bụ nke ụbọchị ahụ. Lelee ebe nchekwa ọrụ ahụ maka ọnụọgụ dị ugbu a.

## Akụrụngwa

- [Koodu isi](https://github.com/Frontier-Compute/zap1)
- [Nkọwapụta protocol](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Ntuziaka onye na-arụ ọrụ](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [SDK nyocha (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [Ihe na-agụ memo (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [ZIP ihe odide mbụ, PR #1243](https://github.com/zcash/zips/pull/1243)
