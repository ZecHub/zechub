<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Ƙwarewar Wakilai: Ilimin Zcash na Yanzu ga Wakilan Rubuta Lamba na AI

[zcash-skills](https://github.com/zcashlabs/zcash-skills) tarin ƙwarewar wakilai ne na buɗaɗɗen tushe da [Zcash Labs](/zcash-organizations/zcash-labs) suka wallafa. Ƙwarewa fayil ne na `SKILL.md` da wakilin rubuta lamba na AI ke karantawa kafin ya fara aiki, tare da ƙarin bayanan tunani kusa da shi. An samar da wannan tarin ne saboda yawancin samfura sun koyi tsohon Zcash: a cikin kalmominsa, “…`zcashd` ya tsufa, an rufe pool na Orchard a NU6.3 saboda Ironwood, kuma tarin kayan aikin haɓakawa ya ƙunshi Zakura + lightwalletd/Zaino + ɗakunan karatu na `librustzcash`/`zakura-*`.”

Wannan shafi yana taƙaita abin da ƙwarewar ta ƙunsa, yadda ake girka ta da kuma irin amincewar da ya dace a ba ta. Yana bin ma'ajiyar lambar kamar yadda take a ƙarshen Nuwamba 2026 (an tabbatar da ƙwarewar ta ƙarshe a 26 Nuwamba 2026). [README](https://github.com/zcashlabs/zcash-skills#readme) na aikin shi ne tushen bayani.

## A taƙaice

- **Ƙwarewa 14 a rukuni biyu.** Takwas na gaba ɗaya (wallets, biyan kuɗi, light clients, dokokin yarjejeniya, node na Zakura, SDK na zcash.js, ƙaura ta Sprout, da mai zaɓar wanda ya dace) da shida don aiki a cikin tarin Regtest na [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Ku girka babban fayil ɗin gaba ɗaya.** Ƙwarewar suna da alaƙa da juna, don haka kwafe wasu kaɗan kawai yana lalata hanyar zaɓe.
- **Ana tattara bayanai a tebur guda.** Da'awoyin da suka danganci sigar ko kwanan wata suna cikin [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), kuma na'urar dubawa tare da aikin dare suna nuna rubutun ƙwarewa da bai dace da teburin ba.
- **Ku duba kwanakin kafin ku dogara da su.** Ma'ajiyar ƙwarewar ta tabbatar da bayananta na ƙarshe a 26 Nuwamba 2026, kuma yanzu tana rubuta daidai cewa NU7 yana aiki. An kunna NU7 a Mainnet a tubalin bayanai na 3,543,405 a 6 Nuwamba 2026 (duba [NU7](/zcash-tech/nu7)). Alamar hotuna da sigogin kunshe-kunshe na iya canzawa; ku sake duba duk abin da ya shafi tsawo ko siga.
- **An ba da lasisi na MIT.** Reshen tsoho shi ne `add-initial-skills`, ba `main` ba.

## Ƙwarewar

| Ƙwarewa | Abin da ta ƙunsa |
|:--|:--|
| `zcash` | Mafarin aiki idan aiki ya shafi wallet, biyan kuɗi, light-client, node ko iyakokin yarjejeniya, ko kuma ba a san wane ɓangare ne ke da alhakin ba |
| `zcash-wallet` | Asusu, seed, maɓallai, viewing keys, Unified Addresses, zaɓen mai karɓa da buƙatun biyan kuɗi na ZIP 321 |
| `zcash-payments` | Gina, sa hannu, aikawa, sake gwadawa da bin diddigin biyan kuɗi: zaɓen shigarwa, kudin sarrafa mu'amalar na ZIP 317, sakonnin sirri, ƙarewar lokaci, tabbatarwa |
| `zcash-light-client` | Daidaita compact-block, birthdays, gano Kimar kudi ta sirri, bishiyoyin commitment, reorgs da dawo da wallet ta amfani da lightwalletd ko Zaino |
| `zcash-protocol` | Dokokin yarjejeniya, kunna sabunta dokokin Zcash, tsarin mu'amalar kudi (v5/v6), tabbatar da proof da tantance node |
| `zcashjs` | SDK na [`@zcashlabs/zcash.js`](/guides/zcash-js) a kan Node.js da cikin burauzori: tambayoyin chain, wallets na cikin na'ura, aikawa, kare kuɗi, sa hannun PCZT |
| `zakura` | Gudanarwa ko haɗa full node na [Zakura](/zcash-tech/zakura-node): yanayin dacewa da zcashd, rage bayanan da ake adanawa da hotunan ajiyar bayanai, Regtest, tarin P2P v2 na gwaji |
| `sprout-rescue` | Matsar da tsoffin kuɗaɗen Sprout ta amfani da kayan aikin ƙaura na zcashd (`z_setmigration`, `z_getmigrationstatus`) da sakamakon fallasa bayanai ga jama'a (duba [Sprout](/zcash-tech/sprout)) |
| `ths` da ƙwarewar `ths-*` biyar | Canje-canje a cikin ma'ajiyar Thus Spoke Zakura: na'urar ƙaddamarwa ta `ths`, uwar garken wallet, shafin takaitaccen bayanai, tabbatarwar Docker kai tsaye da fitar da sabbin sigogi |

An rubuta ƙwarewar `zcash-*` don aiki da kowace node ko ɗakin karatu da wani aiki ke amfani da shi. Ƙwarewar `ths-*` tana bayyana ma'ajiya guda, kuma aikin yana umurta wakilai su tabbatar da halayensu ta amfani da `AGENTS.md` da lambar tushe na ma'ajiyar kanta.

Kowace ƙwarewa tana bayyana dokokin da wakili kan yi kuskure a kansu. Ga wasu misalai daga ƙwarewar gaba ɗaya: ku adana adadi a matsayin zatoshis na lamba cikakkiya, sannan ku tsara ZEC don nunawa kawai; ku ɗauki aikawar da lokacinta ya ƙare a matsayin sakamakon da ba a sani ba wanda ya kamata a daidaita, ba a matsayin gazawa da za a sake gwadawa kai tsaye ba; buƙatar ZIP 321 mai ƙunshe da siga ta `req-` da ba a sani ba ba ta da inganci gaba ɗaya; kudin sarrafa mu'amalar na yau da kullum na ZIP 317 ƙa'idar wallet ce, ba dokar yarjejeniya ba.

## Girkawa

Ku kwafi ma'ajiyar lambar sannan ku kwafe babban fayil ɗin `skills/` gaba ɗaya zuwa babban fayil ɗin ƙwarewar wakilinku. README yana nuna wurare biyu:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Idan wakili yana karanta URL maimakon haka, ku nuna masa [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Wannan fayil ɗin tushe yana tura zuwa ga ƙwarewar ɗaiɗaiku; wurin shiga ne, ba ƙwarewa da kanta ba. Ana iya duba wannan tarin ƙwarewar a [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Don gwada ƙwarewar a kan tarin aiki na gaske, ku gudanar da [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), muhallin Regtest na ɗan lokaci (node, uwar garken light wallet, shafin takaitaccen bayanai, gidan rabon kudin gwaji da wallet na haɓakawa) wanda aka tsara wasu ƙwarewa a kansa. Jagorar ZecHub ta [Thus Spoke Zakura a kan Akash](/guides/thus-spoke-zakura-akash) tana nuna hanya ɗaya ta ɗaukar nauyinsa.

## Yadda ake sabunta bayanai

Ana adana da'awoyin da kan tsufa, kamar tsawon lokacin sabuntawa, branch IDs, alamun hotuna da sigogin kunshe-kunshe a tebur guda, `docs/versioned-facts.md`, kowacce da ƙima, ranar …an tabbatar da ita… da tushe. `python3 docs/check-facts.py` yana nuna duk rubutun ƙwarewa da ya saɓa wa teburin, sannan `--upstream` yana kwatanta teburin da tushen bayanan sama da aka ambata a ciki. Aikin duba bambance-bambance na dare yana faduwa idan aka samu ɗaya daga cikin irin waɗannan rashin daidaito. Tun daga 5 Nuwamba 2026, na'urar dubawa tana karɓar tushen GitHub ne kawai daga ƙungiyoyin Zcash na hukuma.

Wannan yana gano rubutun ƙwarewa da ya saɓa wa teburin, amma ba ya gano teburin da ya tsufa idan aka kwatanta da network. Ma'ajiyar ƙwarewar ta tabbatar da bayananta na ƙarshe a 26 Nuwamba 2026 kuma yanzu tana rubuta cewa NU7 yana aiki a Mainnet. Tsoffin hotunan teburin har yanzu sun bayyana NU7 a matsayin daftari kuma sun kulle hoton node na Thus Spoke Zakura a `zakuracore/zakura:1.7.0` (tun daga lokacin Zakura ya fitar da sigar 1.8.x). Ku duba duk abin da ya shafi tsawo, siga ko sabuntawa a shafukan [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) da [Sabunta Dokokin Network](/start-here/network-upgrades) ko ZIPs kafin ku ɗauki mataki.

## Kimantawa

Ma'ajiyar lambar tana ƙunshe da [kimantawar wakilai](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) dabam da na'urar duba bayanai. Akwai ayyukan binciken tushe uku a kan Thus Spoke Zakura, kowanne yana da ƙa'idojin bita huɗu, da buƙatun zaɓen ƙwarewa guda goma sha bakwai (goma waɗanda ya kamata su zaɓi wata ƙwarewa ta musamman da bakwai da bai kamata su zaɓa ba). Ana gudanar da kowane aiki sau biyu a kan tushe guda da aka kulle, sau ɗaya tare da ƙwarewar da ake tantancewa, sau ɗaya ba tare da ita ba, a sabbin zaman `codex exec` masu karantawa kawai da saitunan samfurin iri ɗaya. README ya kira wannan “…gwajin cire ɗora ƙwarewa a bayyane, ba gwajin kiran ƙwarewa ta atomatik ba…”: yana auna ko ƙwarewar tana taimakawa idan an ɗora ta, ba ko wakili zai gano ta da kansa ba.

## Iyakoki

- **Jagora ce, ba takamaiman ƙa'ida ba.** [ƙa'idar yarjejeniya](https://zips.z.cash/protocol/protocol.pdf) da [ZIPs](https://zips.z.cash) su ne tushen hukuma. Tushen `SKILL.md` da kansa yana gargaɗin wakilai cewa daftarin ZIP, ƙa'idar wallet da dokar yarjejeniya kowacce tana da nauyin iko dabam.
- **Hoto ne na wani lokaci.** Ku karanta ranakun …an tabbatar da su… a teburin bayanai. Ƙwarewar da ta dace da wata siga na iya zama ba daidai ba bayan sabunta dokokin network na gaba.
- **An takaita ta da gangan.** Ƙwarewa shida cikin goma sha huɗu sun keɓanta ga Thus Spoke Zakura. Ayyukan da aka gina bisa Zebra, Zallet ko SDKs na wayar hannu suna samun ƙwarewar gaba ɗaya kawai.

## Tarihi

An fara samar da ƙwarewar `zcash-*` da `ths-*` daga [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills), sannan aka sabunta ta bisa tushen lambar Thus Spoke Zakura na yanzu. Zcash Labs ya ƙirƙiri ma'ajiyar lambar a 30 Satumba 2026, ya ƙara ƙwarewar `zcashjs` da `sprout-rescue` a Oktoba, kuma yana da buƙatar haɗa lambar da aka buɗe don ƙwarewar mai binciken ShieldedScan.

## Shafuka Masu Alaƙa

- [Zcash Labs](/zcash-organizations/zcash-labs): ƙungiyar da ke bayan ƙwarewar, zcash.js da Thus Spoke Zakura.
- [Zcash Jagorar Mai Haɓaka JS](/guides/zcash-js): SDK ɗin da ƙwarewar `zcashjs` ta ƙunsa.
- [Thus Spoke Zakura a kan Akash](/guides/thus-spoke-zakura-akash): ɗaukar nauyin tarin Regtest da ƙwarewar `ths-*` ta bayyana.
- [Zakura Node](/zcash-tech/zakura-node): full node ɗin da ƙwarewar `zakura` ta ƙunsa.
- [Albarkatun Masu Haɓaka](/start-here/developer-resources): taswirar kayan aikin masu haɓaka na Zcash baki ɗaya.

## Albarkatu

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (ma'ajiyar lambar)
- [Shafin jerin ƙwarewa](https://zcashlabs.github.io/zcash-skills/)
- [Teburin bayanai masu sigogi](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Kimantawar wakilai](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**An sabunta ta ƙarshe:** Nuwamba 2026
