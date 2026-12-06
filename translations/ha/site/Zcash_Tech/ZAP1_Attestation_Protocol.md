# ZAP1 Yarjejeniyar Shaida

ZAP1 wata yarjejeniya ce ta tabbatarwa mai buɗaɗɗen tushe don Zcash. Tana rubuta tsararrun abubuwan da suka faru a tsawon rayuwa zuwa bishiyar Merkle ta BLAKE2b, sannan ta kafa tushen bishiyar a kan blockchain ta hanyar Orchard sakonnin sirri masu kariya ta sirri. Ana iya tantance proof a fili. Bayanan abubuwan da suka faru suna nan a sirrance.

## Yadda take aiki

Masu gudanarwa suna yin rajistar nau'ikan abubuwan da suka faru (tura sabbin sigogi, biyan kudi, canja wurare, da sauransu) sannan su aika da su zuwa wani misali na ZAP1. Kowane abu yana samar da hash na ganye ta amfani da BLAKE2b-256 mai raba yankunan aiki. Ganyayyaki suna taruwa a cikin bishiyar Merkle. Idan an kai ga ƙayyadadden adadi, ana rikoda tushen bishiyar a matsayin sakon sirri na ZAP1:09, sannan a ɗora shi zuwa Zcash cikin mu'amalar kudi mai kariya ta sirri.

Duk wanda ke da hash na ganye zai iya tantance cikakkiyar hanyar daga ganye zuwa tushe har zuwa maƙallin ɗorawa a kan blockchain, ba tare da amincewa da mai gudanarwa ba.

## Muhimman fasaloli

- **Mai zaman kansa daga manhaja**: duk wani mai gudanarwa na Zcash na iya ayyana nasa nau'ikan abubuwan da suka faru da jimlolin keɓancewa
- **Mai kiyaye sirri**: Ana yin hash na bayanan abubuwan da suka faru kafin ɗorawa. Hash kawai ake saka wa a kan blockchain.
- **Mai zaman kansa wajen tantancewa**: Tantancewa na buƙatar kunshin shaida da damar shiga chain kawai. Ba a buƙatar amincewa da mai gudanarwa.
- **Mai dacewa da ZIP 302**: ZAP1 na matsowa zuwa ga wani partType na ZIP 302 don bayanan shaida

## Abin da ake da shi

- Aiwatarwa ta misali (Rust, mai lasisin MIT)
- SDK na tantancewa a crates.io (Rust + WASM mai girman 83KB)
- SDK na JavaScript a npm
- Mai tantance saƙonnin sirri na gama-gari (yana gane ZAP1, ZIP 302 TVLV, saƙonni, bayanan binary, da saƙonnin sirri marasa komai)
- Kayan gwajin daidaituwa mai gwaje-gwajen API 29 da gwaje-gwajen yarjejeniya 14
- Tsarin sa hannun bakin ƙofa na FROST 2-of-3 don watsa ɗorawa ta ɓangarori da yawa
- Daftarin PR na ZIP #1243 da ake nazari
- Ɗorawa 4 a mainnet masu ganyayyaki 14, zuwa Maris 2026

## Tsarin gine-gine

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Kowane mai gudanarwa yana tafiyar da nasa misalin na ZAP1 da nasa maɓallai, bishiyar Merkle, da ɗorawa. Babu wani yanayi da ake rabawa tsakanin masu gudanarwa.

## Inda za a ƙara koyo

- Lambar tushe: [github.com/Frontier-Compute/zap1](https://github.com/Frontier-Compute/zap1)
- SDK na tantancewa: [crates.io/crates/zap1-verify](https://crates.io/crates/zap1-verify)
- Mai tantance sakonnin sirri: [crates.io/crates/zcash-memo-decode](https://crates.io/crates/zcash-memo-decode)
- Ƙayyadadden yarjejeniya: [ONCHAIN_PROTOCOL.md](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- Daftarin ZIP: [PR #1243](https://github.com/zcash/zips/pull/1243)
- API mai aiki: [pay.frontiercompute.io/protocol/info](https://pay.frontiercompute.io/protocol/info)
- Jagorar mai gudanarwa: [OPERATOR_GUIDE.md](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
