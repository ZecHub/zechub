<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Zingo 2.0 - Pepper Mmekọrịta

Pepper Sync bụ injin mmekọrịta nke obere akpa Zingo, nke Zingo Labs wuru ma bipụta dịka crate pepper-sync Rust. Ọ na-achọta ego nke e chebere echebe (shielded) na Azụmahia gị site n’ịnyocha block, mana ọ naghị agụ chain site na mmalite ruo na ngwụcha. Ọ na-enyocha n’usoro mkpa, nke mere na a na-ebu ụzọ dozie ihe dị mkpa maka imefu ego.

<FaqGlance items='[{"label":"Ịnyocha","text":"Ọ bụghị n’usoro kwụ ọtọ: a na-enye oke block ọkwa mkpa, nke kachasị elu buru ụzọ"},{"label":"Imefu ego tupu mmekọrịta agwụ","text":"Ee, maka note ndị e nyochalarị"},{"label":"Ịkwụsịtụ ma maliteghachi","text":"Ee. Enwere ike ịkwụsịtụ, maliteghachi ma ọ bụ kwụsị Sync"},{"label":"Crate","text":"pepper-sync na docs.rs, MIT ikike iji ya","href":"https://docs.rs/pepper-sync"}]' />

> **Na nkenke:** Pepper Sync na-ebu ụzọ enyocha block ndị dị mkpa, na-enye gị ohere imefu note ndị ọ chọtarala, a pụkwara ịkwụsịtụ ya ma maliteghachi. Akwụkwọ nkọwa crate enyeghị ọnụ ọgụgụ ọsọ, ibe a emekwala otú ahụ. E nyochara nke ikpeazụ na Nọvemba 2026.

## Otú o si arụ ọrụ

Obere akpa ego ga-enyocha block ọ bụla iji chọpụta Kwụọ ụhwọ ezigara na Adreesị akpa ego ya. Pepper Sync na-eme nke a n’usoro nzọụkwụ isii, dị ka akwụkwọ nkọwa crate si kọwaa ha:

1. **Tọọ oke ndị ahụ.** Obere akpa ego na-edekọ oke block. Ọ na-amalite site n’otu oke sitere n’ịdị elu ikpeazụ ya gbakwunyere otu ruo n’ịdị elu chain, ma na-ekewa ma na-ejikọta oke ndị ahụ ka ọ na-aga.
2. **Lelee ma e degharịrị nhazi chain.** Injin ahụ na-enyocha ọzọ block 10 mbụ sochiri ịdị elu ikpeazụ e nyochara. Ọ bụrụ na njikọta ahụ ada, ọ na-enyocha block ndị dịbu n’azụ ma wepụ data obere akpa ego nke na-adịkwaghị na chain.
3. **Họrọ dabere n’ọkwa mkpa.** A na-ahazi oke ndị ahụ dịka: ọnụ chain kacha ọhụrụ, nyochaa, achọtara note, akụkọ ihe mere eme, nyochara. A na-enyocha oke nwere ọkwa mkpa kachasị elu mgbe niile tupu ndị ọzọ.
4. **Nweta ma mepee ihe ezoro ezo.** Onye na-ebu data na-enyefe compact block n’usoro ogbe nke mmefu mmepụta na-amachi, nke na-eme ka ojiji ebe nchekwa kwụsie ike. Eriri ọrụ na-anwale imeghe note ma wuo Azụmahia n’otu oge.
5. **Nyochaa site na shard.** Data subtree sitere na sava na-eme ka osisi note nke obere akpa ego dịrị njikere. A haziri nyocha ahụ site na shard, ka ihe ndị e mepere emepe nwee ike ịdị njikere imefu ngwa ngwa.
6. **Chọpụta mmefu.** Maapụ nullifier na outpoint na-egosi mgbe e mefuru note gị. Mgbe a chọtara otu, a na-ebuli ọkwa mkpa nke block ndị gbara ya gburugburu ka ha bụrụ ndị nwere note a chọtara.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Usoro dị mfe nke Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Gosi usoro zuru ezu</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Usoro zuru ezu nke Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Sync ochie nke na-aga n’usoro kwụ ọtọ yiri ịgụ akwụkwọ ogologo site na peeji mbụ tupu e kwe ka ị kwuo ihe ọ bụla gbasara ya. Pepper Sync na-edekọ peeji ndị a gụworo, na-agụ isiakwụkwọ ndị na-ekpebi ihe ị nwere ike imefu tupu ndị ọzọ, ma na-enye gị ohere ime ihe tupu ị ruo peeji ikpeazụ.

## Ntọala

- **Ọkwa arụmọrụ.** Dị ala, Medium, Dị elu ma ọ bụ Kachasị elu. Ọ na-ekpebi ọnụọgụ ihe mmepụta a na-ebunye n’otu oge na oke uto maapụ nullifier. N’ọkwa Dị ala na Medium, maapụ ahụ na-edebe naanị ọnụ chain kacha ọhụrụ.
- **Ịchọpụta Adreesị oha.** Oke oghere na ngalaba Adreesị (nke mpụga, nke ime, na nke nkwụghachi ego ma ọ bụ nke nwa oge) na-ekpebi ebe injin ahụ ga-achọ Adreesị oha.

## Nzuzo

A na-anwale imeghe ihe ezoro ezo na ngwaọrụ gị, ya mere igodo gị na-anọnyere gị. Mmekọrịta ka na-achọ nkwukọrịta na sava obere akpa ego dị fechaa, nke nwere ike ịhụ Adreesị IP gị na oge ihe omume gị, n’agbanyeghị na ọ pụghị ịgụ ego e chebere echebe ma ọ bụ memo. [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) na-akọwa nke a na otu ị ga-esi belata ya.

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Enwere m ike imefu ego tupu mmekọrịta agwụ?">

Ee, maka note ndị e nyochalarị. Ego dị n’oke ndị ka na-eche ka e nyochaa ha adịbeghị njikere iji.

</FaqItem>

<FaqItem q="Gịnị ga-eme ma m mechie ngwa ahụ ma ọ bụ kwụsị inwe njikọ?">

Mmekọrịta agaghị amalitekwa ọzọ site na mmalite. Enwere ike ịkwụsịtụ injin ahụ ma maliteghachi ya, obere akpa ego ahụ na-edekọkwa oke block ndị o nyochalarị.

</FaqItem>

<FaqItem q="Ogologo oge ole ka mmekọrịta nke mbụ na-ewe?">

Ọ dabere na ngwaọrụ gị, njikọ gị, sava ahụ na afọ obere akpa ego ahụ. Akwụkwọ nkọwa crate enyeghị ọnụ ọgụgụ ọsọ nhazi, ibe a enweghịkwa ule ọsọ, ya mere ọnụọgụ a ga-ehota adịghị.

</FaqItem>

<FaqItem q="Pepper Sync ọ bụ obere akpa ego?">

Mba. Ọ bụ injin dị n’ime Zingo. Ị na-etinye Zingo, Pepper Sync na-arụkwa ọrụ n’okpuru ya.

</FaqItem>

<FaqItem q="Ịnyocha ngwa ngwa hà na-agbanwe ihe sava nwere ike ịhụ?">

Mba. Pepper Sync na-agbanwe usoro e si enyocha block, ọ bụghị ihe sava na-amụta gbasara njikọ gị.

</FaqItem>

## Otu esi amalite

1. Nweta Zingo site na ọwa gọọmentị [Zingo Labs](https://github.com/zingolabs).
2. Mepụta e-akpa ego ma ọ bụ weghachite nke gị site na iji Mkpuru mgbake. Zingo Labs nwere vidiyo [Zingo 2.0](https://www.youtube.com/watch?v=FREwMzf_LlM).
3. Hapụ ka mmekọrịta mbụ na-agba ọsọ. Ị nwere ike ile ya na ngwa ahụ, dịka ọ dị na mbipụta [Zingo Labs a](https://x.com/ZingoLabs/status/1961871338441724191).
4. Zipu ma nata ZEC nke e chebere echebe ozugbo enyochachara note gị.

## Ibe ndị metụtara ya

- [Zcash Mmekọrịta obere akpa ego](/zcash-tech/zcash-wallet-syncing): otu mmekọrịta obere akpa ego si arụ ọrụ n’ofe gburugburu Zcash
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): sava obere akpa ego dị fechaa dịka Zingo na-ejikọta na ha maka mmekọrịta
- [Zaino](/zcash-tech/zaino): ngwa ndekọ aha nke ndị otu Zingo mepụtara
- [Obere akpa ego](/using-zcash/wallets): ndekọ obere akpa ego Zcash

## Ịmụtakwu ihe

- [Akwụkwọ nkọwa crate pepper-sync](https://docs.rs/pepper-sync)
- [Zingo Labs Ebe nchekwa koodu](https://github.com/zingolabs)
- [Zingo Labs na X](https://twitter.com/ZingoLabs)
- [Zcash Ụlọ Ọgbakọ Obodo](https://forum.zcashcommunity.com/)
