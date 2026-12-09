<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Sync ni ẹ̀rọ ìṣiṣẹ́pọ̀ ti Àpò Owó (wallet) Zingo, tí Zingo Labs kọ́, tí a sì tẹ̀jáde rẹ̀ gẹ́gẹ́ bí crate pepper-sync Rust. Ó ń rí àwọn owó àti àwọn Ìṣípò Owó (transaction) rẹ tí a dáàbò bò (shielded) nípa ṣíṣàyẹ̀wò àwọn Búlọ́ọ̀kù (block), ṣùgbọ́n kì í ka chain láti ìbẹ̀rẹ̀ dé òpin. Ó ń ṣàyẹ̀wò ní ìtòlẹ́sẹẹsẹ pàtàkì, nítorí náà ohun tí ó ṣe pàtàkì fún ìná ni a kọ́kọ́ ṣe.

<FaqGlance items='[{"label":"Ṣíṣàyẹ̀wò","text":"Kì í ṣe ìlà tààrà: àwọn ìwọ̀n Búlọ́ọ̀kù ní ipò pàtàkì, èyí tí ó ga jù ló kọ́kọ́"},{"label":"Náínì kí ìṣiṣẹ́pọ̀ tó parí","text":"Bẹ́ẹ̀ ni, fún àwọn Ẹyọ-owó (note) tí a ti ṣàyẹ̀wò tẹ́lẹ̀"},{"label":"Dúró àti tẹ̀síwájú","text":"Bẹ́ẹ̀ ni. A lè dá ìṣiṣẹ́pọ̀ dúró fún ìgbà díẹ̀, tẹ̀síwájú, tàbí dá a dúró pátápátá"},{"label":"Crate","text":"pepper-sync lórí docs.rs, MIT ìwé àṣẹ","href":"https://docs.rs/pepper-sync"}]'" />

> **Ní kúkúrú:** Pepper Sync ń ṣàyẹ̀wò àwọn Búlọ́ọ̀kù tí ó ṣe pàtàkì kọ́kọ́, ó ń jẹ́ kí o lè ná àwọn Ẹyọ-owó tí ó ti rí tẹ́lẹ̀, a sì lè dá a dúró fún ìgbà díẹ̀ kí a tún tẹ̀síwájú. Ìwé àlàyé crate kò fi kálámù ìyára kankan, bẹ́ẹ̀ ni ojú-ìwé yìí kò fi. A ṣe ìjẹ́rìí ìkẹyìn ní November 2026.

## Bí ó ṣe ń ṣiṣẹ́

Àpò Owó ní láti ṣàyẹ̀wò gbogbo Búlọ́ọ̀kù fún àwọn Ìsanwó (payment) sí àwọn Àdírẹ́sì Kírípítò (address) rẹ̀. Pepper Sync ṣe ìyẹn ní ìgbésẹ̀ mẹ́fà, gẹ́gẹ́ bí ìwé àlàyé crate ṣe ṣàlàyé wọn:

1. **Ṣètò àwọn ìwọ̀n.** Àpò Owó ń tọpinpin àwọn ìwọ̀n Búlọ́ọ̀kù. Ó bẹ̀rẹ̀ pẹ̀lú ìwọ̀n kan láti ibi-ìga tí ó kẹ́yìn rẹ̀ + 1 títí dé ibi-ìga chain, ó sì ń pín àwọn ìwọ̀n, ó sì ń dà wọ́n pọ̀ bí ó ṣe ń lọ.
2. **Ṣàyẹ̀wò fún àtúnṣètò.** Ẹ̀rọ náà tún ṣe ìjẹ́rìí àwọn Búlọ́ọ̀kù 10 àkọ́kọ́ lẹ́yìn ìga tí a ṣàyẹ̀wò kẹ́yìn. Bí ìsopọ̀ bá kùnà, ó ń ṣàyẹ̀wò àwọn Búlọ́ọ̀kù tí ó ti wà ṣáájú, ó sì ń yọ àwọn dátà Àpò Owó tí kò sí lórí chain mọ́.
3. **Yan nípa ipò pàtàkì.** A ń tò àwọn ìwọ̀n ní ìtòlẹ́sẹẹsẹ: orí chain, ìjẹ́rìí, Ẹyọ-owó tí a rí, ìtàn, tí a ti ṣàyẹ̀wò. A sì ń ṣàyẹ̀wò ìwọ̀n tí ó ní ipò pàtàkì jù lọ nígbà gbogbo.
4. **Mú wá kí o sì tú ìkọ̀kọ̀.** Ẹ̀rọ ìkójọ ń gbé àwọn Búlọ́ọ̀kù tí a kó pọ̀ jáde ní àwọn ìṣù tí ìwọ̀n àbájáde fi ààlà sí, èyí tí ó ń jẹ́ kí lílo ìrántí dúró ṣinṣin. Àwọn okùn iṣẹ́ ń gbìyànjú láti tú àwọn Ẹyọ-owó, wọ́n sì ń kọ́ àwọn Ìṣípò Owó ní àkókò kan náà.
5. **Ṣàyẹ̀wò nípa shard.** Dátà subtree láti ọ̀dọ̀ ẹ̀rọ ìsìn (server) ń gbin àwọn igi Ẹyọ-owó ti Àpò Owó. A ń ṣètò ṣíṣàyẹ̀wò nípa shard, nítorí náà àwọn àbájáde tí a ti tú lè di èyí tí a lè ná kíákíá.
6. **Ṣàwárí àwọn ìná.** Àwọn àwòrán nullifier àti outpoint ń fi hàn nígbà tí a bá ti ná àwọn Ẹyọ-owó rẹ. Nígbà tí a bá rí ọ̀kan, àwọn Búlọ́ọ̀kù tí ó yí i ká gòkè lọ sí ipò pàtàkì Ẹyọ-owó-tí-a-rí.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Ìṣàn tí a ṣe rọrùn ti Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Fi ìṣàn kíkún hàn</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Ìṣàn kíkún ti Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Ìṣiṣẹ́pọ̀ àtijọ́, tí ó jẹ́ ìlà tààrà, dà bí kíkà ìwé gígùn láti ojú-ìwé kìíní kí o tó lè sọ ohunkóhun nípa rẹ̀. Pepper Sync ń tọpinpin àwọn ojú-ìwé tí a ti kà, ó ń ka àwọn orí tí ó pinnu ohun tí o lè ná kọ́kọ́, ó sì ń jẹ́ kí o ṣiṣẹ́ lórí wọn kí ojú-ìwé tí ó kẹ́yìn tó dé.

## Àwọn ètò

- **Ipele iṣẹ́.** Low, Medium, High tàbí Maximum. Ó ń ṣètò iye àwọn àbájáde tí a ń kó wọlé lẹ́sẹ̀ẹ̀kan àti bí àwòrán nullifier ṣe lè tóbi tó. Ní Low àti Medium, àwòrán náà kì í gba orí chain nìkan.
- **Àwárí Àdírẹ́sì Kírípítò Gbangba (transparent).** Ààlà àlàfo àti àwọn ìwọ̀n Àdírẹ́sì Kírípítò (òde, inú, àti ìdápadà tàbí àìpẹ́) ń ṣàkóso bí ẹ̀rọ ṣe ń wá àwọn Àdírẹ́sì Kírípítò Gbangba tó.

## Àṣírí (privacy)

Ìtú-ìkọ̀kọ̀ ìdánwò ń ṣẹlẹ̀ lórí ẹ̀rọ rẹ, nítorí náà àwọn kọ́kọ́rọ́ rẹ wà lọ́dọ̀ rẹ. Ṣíṣiṣẹ́pọ̀ ṣì ń bá ẹ̀rọ ìsìn Àpò Owó fúyẹ́wọ́ (light wallet) sọ̀rọ̀, tí ó lè rí àdírẹ́sì IP rẹ àti àkókò ìgbòkègbodò rẹ bí ó tilẹ̀ jẹ́ pé kò lè ka àwọn iye tàbí àwọn Ọ̀rọ̀ Ìfiránṣẹ́ (memo) tí a dáàbò bò. [Àwọn nódù (node) Lightwallet](/zcash-tech/lightwallet-nodes) ṣàlàyé èyí àti bí a ṣe lè dín in kù.

## Àwọn ìbéèrè tí ó wọ́pọ̀

<FaqItem q="Ṣé mo lè ná kí ìṣiṣẹ́pọ̀ tó parí?">

Bẹ́ẹ̀ ni, fún àwọn Ẹyọ-owó tí a ti ṣàyẹ̀wò tẹ́lẹ̀. Àwọn owó tí ó wà ní àwọn ìwọ̀n tí a ṣì ń dúró láti ṣàyẹ̀wò kò tíì sí lárọ̀ọ́wọ́tó.

</FaqItem>

<FaqItem q="Kí ni yóò ṣẹlẹ̀ bí mo bá pa áàpù mọ́ tàbí tí ìsopọ̀ mi bá já?">

Ìṣiṣẹ́pọ̀ kì í bẹ̀rẹ̀ padà láti ìbẹ̀rẹ̀. A lè dá ẹ̀rọ náà dúró fún ìgbà díẹ̀ kí a sì tẹ̀síwájú, Àpò Owó sì ń tọpinpin àwọn ìwọ̀n Búlọ́ọ̀kù tí ó ti ṣàyẹ̀wò.

</FaqItem>

<FaqItem q="Báwo ni ìṣiṣẹ́pọ̀ àkọ́kọ́ ṣe máa gbà tó?">

Ó sinmi lórí ẹ̀rọ rẹ, ìsopọ̀ rẹ, ẹ̀rọ ìsìn àti ọjọ́ orí Àpò Owó. Ìwé àlàyé crate kò fi kálámù ìṣàn iṣẹ́ kankan, ojú-ìwé yìí sì kò ní ìwọ̀n ìdánwò, nítorí náà kò sí nọ́mbà kan tí a lè fa.

</FaqItem>

<FaqItem q="Ṣé Pepper Sync jẹ́ Àpò Owó?">

Rárá. Òun ni ẹ̀rọ tí ó wà nínú Zingo. O ṣe ìgbékalẹ̀ Zingo, Pepper Sync sì ń ṣiṣẹ́ nísàlẹ̀ rẹ̀.

</FaqItem>

<FaqItem q="Ṣé ṣíṣàyẹ̀wò kíákíá ń yí ohun tí ẹ̀rọ ìsìn lè rí padà?">

Rárá. Pepper Sync ń yí ìtòlẹ́sẹẹsẹ tí a fi ń ṣàyẹ̀wò àwọn Búlọ́ọ̀kù padà, kì í ṣe ohun tí ẹ̀rọ ìsìn ń kọ́ nípa ìsopọ̀ rẹ.

</FaqItem>

## Bí a ṣe bẹ̀rẹ̀

1. Gba Zingo láti àwọn ikanni ìjẹ́rìí [Zingo Labs](https://github.com/zingolabs).
2. Ṣíṣe Àpò Owó tàbí mú ọ̀kan padà wá láti inú Ọ̀rọ̀ Ìmúpadàbọ̀ (seed phrase) rẹ. Zingo Labs ní [Zingo 2.0 fídíò](https://www.youtube.com/watch?v=FREwMzf_LlM) kan.
3. Jẹ́ kí ìṣiṣẹ́pọ̀ àkọ́kọ́ ṣiṣẹ́. O lè wò ó nínú áàpù, gẹ́gẹ́ bí ó ti wà nínú [Zingo Labs pósítì](https://x.com/ZingoLabs/status/1961871338441724191) yìí.
4. Fi ránṣẹ́ kí o sì gba ZEC tí a dáàbò bò nígbà tí a bá ti ṣàyẹ̀wò àwọn Ẹyọ-owó rẹ.

## Àwọn ojú-ìwé tí ó ní ìbáṣepọ̀

- [Zcash Ìṣiṣẹ́pọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing): bí ìṣiṣẹ́pọ̀ Àpò Owó ṣe ń ṣiṣẹ́ káàkiri ètò Zcash
- [Àwọn nódù Lightwallet](/zcash-tech/lightwallet-nodes): àwọn ẹ̀rọ ìsìn tí Àpò Owó fúyẹ́wọ́ bí Zingo ń ṣiṣẹ́pọ̀ mọ́
- [Zaino](/zcash-tech/zaino): ẹ̀rọ ìtọ́ka (indexer) tí ẹgbẹ́ Zingo ṣe
- [Àwọn Àpò Owó](/using-zcash/wallets): ìtọ́kasí àwọn Àpò Owó Zcash

## Ìkẹ́kọ̀ọ́ síwájú

- [ìwé àlàyé crate pepper-sync](https://docs.rs/pepper-sync)
- [Zingo Labs àwọn ibi ìpamọ́ kóòdù](https://github.com/zingolabs)
- [Zingo Labs lórí X](https://twitter.com/ZingoLabs)
- [Zcash Fóòrùm Àwùjọ](https://forum.zcashcommunity.com/)
