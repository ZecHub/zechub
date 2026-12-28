# ZAP1 Yarjejeniyar Tabbatarwa

ZAP1 yana ba manhaja damar tabbatar da cewa wani abu ya faru, kamar tura sabuntawa, biyan kudi ko canja wuri, ba tare da wallafa cikakkun bayanai ba. Ana yin hash na abubuwan da suka faru a cikin bishiyar Merkle, sannan sai an rubuta tushen bishiyar kawai a Zcash, a cikin sakon sirri mai kariya ta sirri (shielded memo). Duk wanda ke da proof zai iya tantance shi ta hanyar chain. Bayanan abubuwan da suka faru suna zama sirri.

> **Matsayi:** ZAP1 wani aiki ne na ɓangare na uku mai buɗaɗɗen lambar tushe, ba ƙa'idar Zcash da aka amince da ita ba. Daftarin ZIP, [PR #1243](https://github.com/zcash/zips/pull/1243), yana nan a buɗe don bitar sa a watan Nuwamba 2026.

## Yadda yake aiki

1. **Yi rajistar nau'ikan abubuwan da suka faru.** Mai gudanarwa yana bayyana abubuwan da suka shafe shi (tura sabuntawa, biyan kudi, canja wuri) sannan ya aika da su zuwa ga nasa manhajar ZAP1.
2. **Yi hash na kowane abu da ya faru.** Kowane abu da ya faru yana zama ganye, ana yin hash ɗinsa da BLAKE2b-256 mai keɓance yankin aiki, sannan a ƙara ganyen a bishiyar Merkle.
3. **Kafance tushen bishiyar.** Idan an kai ƙayyadadden adadi, ana rikitsa tushen bishiyar a matsayin sakon sirri na `ZAP1:09` sannan a aika shi cikin mu'amalar kudi ta Orchard mai kariya ta sirri.
4. **Tantancewa.** Duk mai hash na ganye zai iya bin hanyar daga ganyen zuwa tushen bishiyar, sannan zuwa wurin kafa ta a kan blockchain, ba tare da amincewa da mai gudanarwa ba.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Kowane mai gudanarwa yana tafiyar da nasa manhajar, tare da nasa makullai, bishiya da wuraren kafawa. Babu abin da ake rabawa tsakanin masu gudanarwa.

## Muhimman siffofi

- **Ba ya dogara da manhaja ta musamman:** kowane mai gudanarwa na Zcash zai iya bayyana nasa nau'ikan abubuwan da suka faru da zaren keɓancewa.
- **Yana kare sirrin kudi:** Ana fara yin hash na bayanan abubuwan da suka faru, don haka hash kawai ne ke isa ga chain.
- **Ana iya tantancewa da kansa:** Tantance proof yana buƙatar tarin bayanan proof da damar shiga chain kawai, ba wani abu daga wurin mai gudanarwa ba.
- **Yana kan hanyar zuwa ZIP 302:** sakon sirri na `ZAP1:09` na yanzu tsari ne na wucin gadi. Manufar da aka bayyana ita ce a yi rajistar wannan tabbaci a matsayin nau'in bayanai na [ZIP 302](https://zips.z.cash/zip-0302) da zarar an kammala wannan ZIP.

## Abubuwan da ake da su

| Sashe | Cikakkun bayanai |
|---|---|
| Aiwatarwa ta misali | Rust, an ba da lasisin MIT |
| SDK na tantancewa | Kundin Rust a crates.io, tare da ginin WASM |
| SDK na JavaScript | An wallafa shi a npm |
| Mai fassara sakon sirri | Yana gano ZAP1, ZIP 302 TVLV, rubutu, bayanan binary da sakonnin sirri marasa komai |
| Kayan gwajin bin ƙa'ida | Gwaje-gwajen API 29 da gwaje-gwajen yarjejeniya 14 |
| Kafawa tsakanin ɓangarori da yawa | Tsarin sa hannun ƙayyadadden adadi na 2-cikin-3 na FROST don watsa wuraren kafawa |

A watan Maris 2026, aikin ya nuna cewa akwai wuraren kafawa 4 a mainnet waɗanda suka ƙunshi ganye 14. Waɗannan ƙididdiga na wannan ranar ne. Ku duba ma'ajiyar aikin don samun ƙididdiga na yanzu.

## Kayan aiki

- [Lambar tushe](https://github.com/Frontier-Compute/zap1)
- [Ƙayyadaddun yarjejeniya](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Jagorar mai gudanarwa](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [SDK na tantancewa (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [Mai fassara sakon sirri (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [ZIP daftari, PR #1243](https://github.com/zcash/zips/pull/1243)
