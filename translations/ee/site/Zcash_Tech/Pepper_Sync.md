<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Sync nye ŋutinya ƒe engine si le Zingo gakotoku [wallet] me, eye Zingo Labs wòe wɔ, eye wò ɖe eŋu abe pepper-sync Rust crate ene. Wòe kpɔ wò ga ɣaɣla [shielded] kple gaɖoɖo [transaction]wo le gaɖoɖowo ƒuƒoƒe [block]wo me, gake melea ɖoɖonu [chain] la tso gɔmedzedze va se ɖe nuwuwu o. Wòe scan ɖoɖo si le ŋgɔ nu, eye esia ta nu siwo wòele be wòatsɔ awɔ fexexe la, wòe wɔ wo gbã.

<FaqGlance items='[{"label":"Scanning","text":"Non-linear: block ranges carry a priority, highest first"},{"label":"Spend before sync","text":"Yes, for notes that have already been scanned"},{"label":"Pause and resume","text":"Yes. Sync can be paused, resumed or stopped"},{"label":"Crate","text":"pepper-sync on docs.rs, MIT license","href":"https://docs.rs/pepper-sync"}]' />

> **Le nya kpui me:** Pepper Sync scan gaɖoɖowo ƒuƒoƒe [block] siwo hiã la gbã, eye wòna be nàtsɔ didienu [note] siwo wòkpɔ xoxo awɔ fexexe, eye wòate ŋu azu ɖe ŋu eye wòagbugbɔ adze egɔme. Crate ƒe ŋutinyawo meɖe speed ƒe nɔnɔmeŋu o, eye axa sia hã meɖe eŋu o. Wòe ɖo kpe ɖe eŋu le November 2026.

## Aleke wòzãna

Gakotoku la ele be wòakpɔ gaɖoɖowo ƒuƒoƒe ɖesiaɖe me be fexexe le gaɖoƒe ƒe dzesi [address] siwo nye tɔe la. Pepper Sync wɔe le afɔ 6 me, abe ale si crate ƒe ŋutinyawo gblɔ ene:

1. **Ɖo ranges la.** Gakotoku la kplɔ gaɖoɖowo ƒuƒoƒe ƒe ranges. Esi wòadze egɔme la, range ɖeka le tso gaɖoɖowo ƒuƒoƒe ƒe teƒe si wòkpɔ mlɔetɔ kple esi wòatsɔ kpe ɖe eŋu ɖeka va se ɖe ɖoɖonu ƒe teƒe si wòle fifia; eya wòe ma eye wòe ƒo rangewo ƒu.
2. **Kpɔ ɖoɖonu ƒe ƒuƒoƒe ƒe gɔmegbegbɔwo.** Engine la gagbugbɔ kpɔ gaɖoɖowo ƒuƒoƒe 10 siwo le esi wòscan mlɔetɔ la megbe. Ne ɖoɖo meɖo te o la, wòekpɔ gaɖoɖowo ƒuƒoƒe siwo le ŋgɔ, eye wòeɖe gakotoku ƒe nyawo siwo mele ɖoɖonu la me azɔ o la ɖa.
3. **Tia le priority nu.** Wòeɖo rangewo ɖe ɖoɖo si nye ɖoɖonu ƒe ta, verify, didienu si wòkpɔ, historic, scanned. Range si le priority ƒe dzi wu la, wòe scan ena gbã.
4. **Xɔ eye wòɖe nuwo ɖa.** Loader la tsɔ compact blocks ɖo ɖoɖo me le batchwo me, eye output budget la ɖo ŋusẽ ɖe wo ŋu, ale be memory zãzã le ɖoɖo ɖeka me. Worker threadwo wòeɖe didienuwo ɖa le trial-decrypt me, eye wòe wɔ gaɖoɖo le ɖoɖo me le ŋgɔ.
5. **Scan le shardwo me.** Server la ƒe subtree nyawo wòena be gakotoku la ƒe didienu ƒuƒoƒewo nàdze egɔme. Wòeɖo scan la ɖe shardwo nu, ale be output siwo wòɖe ɖa la ate ŋu azu nu si wòate ŋu atsɔ awɔ fexexe kaba.
6. **Kpɔ fexexe siwo wòwɔ.** Gaɣaɣla ɖeɖe dzesi [nullifier] kple outpoint mapwo wòeɖe fia ne wòtsɔ wò didienuwo wɔ fexexe. Ne wòkpɔ ɖeka la, gaɖoɖowo ƒuƒoƒe siwo le eŋu la wòetia wo ɖe found-note priority me.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Simplified flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Show the detailed flow</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Detailed flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Sync si wòzãna tsã la, si wòeɖo ɖoɖo ƒe nuwo nu la, le abe nuŋlɔɖi xoxo si wòele be nàxlẽ tso axa gbãtɔ dzi hafi wòate ŋu agblɔ nya aɖe le eŋu ene. Pepper Sync wòeɖo ta le axawo siwo wòxlẽ xoxo, wòe xlẽ nuŋlɔɖi ƒe akpa siwo wòeɖo ɖe ŋgɔ be wòanya nu siwo wòate ŋu atsɔ awɔ fexexe, eye wòena be nàwɔ wo hafi wòava se ɖe axa mamlɛa dzi.

## Settings

- **Dɔwɔwɔ ƒe dzidzeme.** Low, Medium, High alo Maximum. Esia ɖo gaɖoɖowo ƒuƒoƒe ƒe output siwo wòaxɔ ɖe ɖoɖo ɖeka me ƒe xexlẽme, kple ale si gaɣaɣla ɖeɖe dzesi map la ate ŋu awɔ. Le Low kple Medium la, map la ɖo ɖe ɖoɖonu ƒe ta ko.
- **Kpɔ transparent gaɖoƒe ƒe dzesiwo.** Gap limit kple gaɖoƒe ƒe dzesi ƒe akpa (external, internal, kple refund alo ephemeral) wòeɖo teƒe si engine la wòakpɔ transparent gaɖoƒe ƒe dzesiwo va se ɖe.

## ɣaɣla

Trial decryption wòele wò mɔ̃ dzi, ale be wò keywo anɔ gbɔwò. Ne wòle sync wɔm la, wòegblɔ nya kple light wallet server, si ate ŋu akpɔ wò IP address kple teƒe si wòle wò dɔ wɔm ƒe ɣeyiɣi, gake mate ŋu axlẽ ga siwo ɣaɣla alo nya kpui [memo]wo o. [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) ɖe esia kple ale si nàte ŋu aɖe eŋu le eme la me.

## Nyabiase siwo wòbia zi geɖe

<FaqItem q="Can I spend before the sync finishes?">

Ɛ̃, ne nye didienu siwo wòscan xoxo ko la. Gakɔwo le range siwo mele scan ge la me la, wòmele be nàzã wo fifia o.

</FaqItem>

<FaqItem q="What happens if I close the app or lose my connection?">

Sync megadze egɔme tso gɔmedzedze o. Engine la ate ŋu azu ɖe ŋu eye wòagbugbɔ adze egɔme, eye gakotoku la kplɔ gaɖoɖowo ƒuƒoƒe range siwo wòscan xoxo.

</FaqItem>

<FaqItem q="How long does the first sync take?">

Esia dze wò device, wò connection, server la kple gakotoku la ƒe xɔxɔ ƒe ŋkeke ŋu. Crate ƒe ŋutinyawo meɖe throughput ƒe nɔnɔmeŋu o, eye axa sia mele benchmark aɖeke o, eya ta xexlẽme aɖeke mele be míagblɔ o.

</FaqItem>

<FaqItem q="Is Pepper Sync a wallet?">

Ao. Eyae nye engine si le Zingo me. Wòe install Zingo, eye Pepper Sync wòzã le eme.

</FaqItem>

<FaqItem q="Does faster scanning change what the server can see?">

Ao. Pepper Sync trɔ ɖoɖo si wòscan gaɖoɖowo ƒuƒoƒe la, gake metrɔ nu si server la nya tso wò connection ŋu o.

</FaqItem>

## Dze egɔme

1. Xɔ Zingo tso [Zingo Labs](https://github.com/zingolabs) ƒe official channels.
2. Wɔ gakotoku yeye alo trɔ wò gakotoku xoxo tso wò gadzraɖoɖi nya [seed phrase]wo me. Zingo Labs le [Zingo 2.0 video](https://www.youtube.com/watch?v=FREwMzf_LlM).
3. Ɖe sync gbãtɔ la nawɔ dɔ. Àte ŋu akpɔe le app la me, abe ale si wònɔ le [Zingo Labs post](https://x.com/ZingoLabs/status/1961871338441724191) sia me ene.
4. Dɔ fexexe eye nàxɔ fexexe siwo ɣaɣla tsi ŋu le ZEC eye wòscan wò didienuwo vɔ.

## Axa siwo sɔ kple esia

- [Zcash Gakotoku ƒe Sync Wɔwɔ](/zcash-tech/zcash-wallet-syncing): ale si gakotoku ƒe sync wɔwɔ zɔna le Zcash ecosystem la me
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): server si light wallet abe Zingo ene wòeɖo eɖokui ɖe wo ŋu be wòawɔ sync
- [Zaino](/zcash-tech/zaino): indexer si Zingo ƒe team la wòwɔ
- [Gakotoku](/using-zcash/wallets): Zcash gakotokuwo ƒe directory

## Nuxlẽ bubu

- [pepper-sync crate ƒe ŋutinyawo](https://docs.rs/pepper-sync)
- [Zingo Labs code repositorywo](https://github.com/zingolabs)
- [Zingo Labs le X](https://twitter.com/ZingoLabs)
- [Zcash Community Forum](https://forum.zcashcommunity.com/)
