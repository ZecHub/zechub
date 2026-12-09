# Zero to Zero Knowledge: Muhallin Gudanarwa Mai Amintacce (Trusted Execution Environments, TEEs)

**Jeri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Muhallin Gudanarwa Mai Amintacce (Trusted Execution Environment, TEE) wani yanki ne mai kariya a cikin na'ura mai sarrafawa, inda lamba za ta iya aiki da bayanan da sauran sassan na'urar, har da mai ita da tsarin aiki, ba za su iya karantawa ba. Wasu sarkokin tubalan suna amfani da TEEs don samun sirrin kudi. Zcash ba ya yin haka: yana dogara ne da zero-knowledge proofs. Wannan shafi yana bayyana yadda TEEs ke aiki, inda sarkokin tubalan ke amfani da su, da irin sauye-sauyen da hakan ke kawowa.

## Dalilin da ya sa ake haɗa sarkokin tubalan da TEEs

Fasahohin biyu suna da ƙarfi a fannoni dabam-dabam:

| | Sarkar tubalan | TEE |
|---|---|---|
| Samuwa da ci gaba da adana yanayi | E | A'a: enclave ba ya adana yanayinsa |
| Tabbatar da dukkan yanayin a fili | E | A'a |
| Lissafi mai yawa na sirri | Iyakantacce | E |

Tsarin da ya haɗa su zai iya gudanar da lissafi na sirri a cikin enclaves, yayin da chain ke adana yanayin da tarihin jama'a.

## Yadda TEE ke aiki

- **Enclave.** Ana rufaffen bayanai da lamba a cikin enclave yayin da suke cikin ƙwaƙwalwa, kuma ana warware ɓoyewarsu ne kawai a cikin na'ura mai sarrafawa.
- **Tabbatarwa daga nesa.** Enclave na iya tabbatar wa wani ɓangare na nesa cewa ainihin ingantaccen kayan aiki mai tsaro ne, cewa manhajar da ake tsammani tana gudana, kuma ba a yi masa katsalandan ba. Tabbatarwar tana dogara ne da private keys da kayan aikin ke riƙe, waɗanda ba za a iya karantawa daga waje ba.
- **Rufe bayanai don adanawa.** Saboda enclave ba shi da wurin adana bayanai na dindindin, yana ɓoye bayanai da maɓallin da aka samo daga CPU kafin ya adana su a wajensa. Tsarin guda ɗaya ne kawai zai iya warware wannan ɓoyewar.

## Misalai a sarkokin tubalan

**Secret Network** sarkar SDK ce ta Cosmos, wadda validators ɗinta ke gudanar da enclaves na SGX na Intel. Ana sarrafa mu'amalar kudi a cikin enclaves, kuma ana warware ɓoyewar bayanai a wurin ne kawai, don haka kwangiloli za su iya aiki da bayanan shigarwa, na fitarwa da yanayi da aka ɓoye. Ana riƙe seed na rufaffen bayanai na yarjejeniyar nodes a cikin TEE na kowane validator, kuma kwangiloli suna amfani da maɓallan ɓoye na musamman.

**Oasis Network** na samar da kwangiloli masu sirri ta hanyar ParaTime na Sapphire. Bayanai da aka ɓoye suna shiga TEE tare da kwangilar, ana warware ɓoyewarsu kuma a sarrafa su a wurin, sannan a sake ɓoye su kafin su fita.

## TEEs da maɓallan validators

Dole ne validators na proof-of-stake su ɓoye maɓallan sa hannunsu, su kasance a kan layi, kuma su guji sa hannu kan saƙonni masu saɓani, wanda zai iya jawo hukuncin rage kuɗinsu. TEE na iya riƙe waɗannan maɓallan kuma ya yi amfani da su ba tare da bayyana su a rubuce a fili ba. Wannan yana ɗaya daga cikin dalilan da ya sa ake samun TEEs a cikin tsare-tsaren proof-of-stake.

## Iyakoki da haɗari

Sirrin kudi da ya dogara da TEE yana dogara da amincewa da kamfanin da ya ƙera guntu da kayan aikin. An gwada wannan amincewa:

- **Hare-haren gefen hanya da na zahiri.** Masu bincike sun sha fitar da bayanan sirri daga TEEs. A watan Oktoba na 2025, harin *TEE.Fail* ya nuna cewa, ta amfani da wata na'ura ta musamman da aka saka tsakanin na'ura mai sarrafawa da ƙwaƙwalwar DDR5, maharin da ke da damar taɓa na'urar zai iya fitar da maɓallai daga SGX da TDX na Intel da kuma AMD SEV-SNP. Maɓallan tabbatarwa da aka fitar za su iya ba maharin damar yin kamar shi ingantaccen kayan aiki mai tsaro ne. Duba [rahoton The Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Matsayar kamfanonin ƙera kayan aiki.** Intel da AMD sun ce hare-haren zahiri ba sa cikin abin da waɗannan kayayyakin ke karewa daga gare shi. Masu binciken sun ce ba su sami wata shaida ta amfani da harin a aikace ba.
- **Ma'anar hakan.** TEE ya fi ƙarfi wajen karewa daga maharan daga nesa. Mai gudanar da node da ke da damar taɓa na'urar wata irin barazana ce dabam.

## Kwatantawa da Zcash

| | Sirrin kudi bisa TEE | Zcash Rukunin ZEC masu kariya ta sirri |
|---|---|---|
| Inda sirrin kudi ya samo asali | Keɓewar kayan aiki | Zero-knowledge proofs |
| Abin da dole ne ku amince da shi | Kamfanin ƙera guntu, tabbatarwa da tsaron zahiri na nodes | Ilimin lissafi na ɓoyewa da aiwatar da ƙa'idar |
| Bayanan da validators za su iya gani | Ana warware ɓoyewarsu a cikin enclaves | Babu: validators suna duba proofs kawai |
| Idan kayan aikin ya lalace | Za a iya bayyana bayanai | Bai shafi wannan ba |

A cikin Zcash, ana watsa mu'amalolin kudi masu kariya ta sirri kuma ana bincikarsu a fili, kuma proof ba ya bayyana komai fiye da ingancin mu'amalar. Zcash Shielded Assets suna bin wannan tsarin.

## Zcash da proof of stake

Binciken Zcash kan proof of stake ya samar da [Crosslink](/zcash-tech/crosslink-protocol), wata yarjejeniya ta haɗaka da aka gabatar wadda ke ƙara wani matakin tabbaci na proof-of-stake ga sarkar proof-of-work ta Zcash. Duba wannan shafin don ƙarin bayani kan tsarin da matsayinsa.

## Karin karatu

- [Crosslink Protocol](/zcash-tech/crosslink-protocol)
- [The Hacker News: Harin gefen hanya na TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakken jerin
