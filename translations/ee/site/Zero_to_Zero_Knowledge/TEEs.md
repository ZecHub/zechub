# Zero to Zero Knowledge: Dɔwɔwɔ ƒe Mɔ̃ɖoɖo Ɖeɖe (TEEs)

**Ƒoƒo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Dɔwɔwɔ ƒe Mɔ̃ɖoɖo Ɖeɖe (TEE) nye processor ƒe teƒe si woɖe ɖevi, afi si code ate ŋu awɔ dɔ le data si ame bubu le mɔ̃a me, kpe ɖe eƒe aɖaŋuɖola kple operating system ŋu, mate ŋu axlẽ o. Gaɖoɖowo ƒe ɖoɖonu ƒoƒowo zãa TEEs be woanya ɣaɣla. Zcash mewɔe o: efia ɖaseɖigbalɛwo siwo le zero-knowledge. Axadzraƒe sia ɖe alɔe le ale si TEEs wɔa dɔ, afi si gaɖoɖowo ƒe ɖoɖonu zãa wo, kple nu siwo wòle be nàbu ɖoɖe ŋu la me.

## Nu ka ta wotsɔa gaɖoɖowo ƒe ɖoɖonu kple TEEs ƒoa ƒu

Mɔ̃ɖoɖo eve siawo ƒe ŋusẽwo le ɖekɔ:

| | Gaɖoɖowo ƒe ɖoɖonu | TEE |
|---|---|---|
| Teƒe si míate ŋu akpɔ kple state si nɔa anyi | Ee | Ao: enclave meɖoa state aɖeke ɖe eya ŋutɔ ƒe ŋu o |
| State blibo la ƒe ŋuɖoɖo si ame sia ame ate ŋu akpɔ | Ee | Ao |
| Dɔwɔwɔ vevie si ŋu ɣaɣla le | Ɖeɖe | Ee |

Mɔ̃ɖoɖo si ƒoa wo dome ate ŋu awɔ dɔwɔwɔ ɣaɣla le enclave me, eye ɖoɖonu la dzra state kple nuŋɔŋlɔ si ame sia ame ate ŋu akpɔ la ɖo.

## Ale si TEE wɔa dɔ

- **Enclave.** Wotsɔ ɣaɣlaŋlɔŋlɔ wɔa code kple data le enclave me, eye wogbɔna wo ɖe nu ɖe processor la me ko.
- **Dukɔ bubu me ƒe ŋuɖoɖo.** Enclave ate ŋu aɖe ɖase na ame si le dukɔ bubu me be enye hardware si le dedie, be application si wodi la le dɔ wɔm, eye womeɖo asi le eŋu o. Ŋuɖoɖo la ƒoa ɖe privet key siwo hardware la le asi, siwo womate ŋu axlẽ le eƒe go bubu o.
- **Data ƒe dzraɖoɖo.** Esia ta be enclave mele storage si nɔa anyi ɖe edzi o, wotsɔ key si woɖo ɖe CPU la ŋu wɔa ɣaɣlaŋlɔŋlɔ na data hafi woatsɔ adzra ɖe eƒe go bubu. System ma ke ko ate ŋu agblɔe ɖe eme.

## Gaɖoɖowo ƒe ɖoɖonu me kpɔɖeŋuwo

**Secret Network** nye Cosmos SDK ɖoɖonu si eƒe validators wɔ dɔ le Intel SGX enclaves me. Woaɖoa gaɖoɖowo ɖe dɔ le enclave me, eye wogblɔa data ɖe eme le afi ma ko, ale be contracts ate ŋu awɔ dɔ le inputs, outputs kple state siwo woɣaɣla ŋu. Wotsɔ gbegbɔgblɔ ɖi ƒe ɣaɣlaŋlɔŋlɔ seed dzra ɖe validator ɖesiaɖe ƒe TEE me, eye contracts zãa ɣaɣlaŋlɔŋlɔ keys siwo le wo ŋutɔ.

**Oasis Network** naa smart contracts siwo ɣaɣla to eƒe Sapphire ParaTime dzi. Woahe data si woɣaɣla vaa TEE la me kple contract la, woɖea ɣaɣlaŋlɔŋlɔ ɖe eme eye woaɖoe le afi ma, eye wogblɔna ɣaɣlaŋlɔŋlɔ ɖe edzi hafi wòado go.

## TEEs kple validator ƒe keys

Proof-of-stake validators ele be woatsɔ signing keys wo ɣaɣla, woanɔ online, eye womagasɔ nya siwo woɖe ɖi o, elabena esia ate ŋu ana woaɖe ga le wo si. TEE ate ŋu atsɔ keys ma wo adzra eye azã wo, ne woŋlɔ wo ɖe plaintext me o; esia nye nu si ta wòle be TEEs le proof-of-stake mɔ̃ɖoɖowo me.

## Ɖeɖeɖe kple ŋusẽvɔ̃

ɣaɣla si ɖo TEE ŋu la ɖoa eya hã ɖe chip vendor kple hardware la ŋu. Woɖo nyatakakawo ɖe ŋuɖoɖo sia ŋu:

- **Side channels kple dzɔdzɔmeŋu attack.** Researcherwo ƒe esi woɖe nyawo siwo ɣaɣla le TEEs me zi geɖe. Le October 2025 me, *TEE.Fail* attack la ɖe fia be, ne wotsɔ mɔ̃nu si wòwɔ ɖe eŋu ɖo processor la kple DDR5 memory dome, ame si le physical access si ate ŋu aɖe keys le Intel SGX kple TDX kple AMD SEV-SNP me. Attestation keys si woɖe la ate ŋu ana attacker la adze abe hardware si le dedie ene. Ɛkpɔ [The Hacker News ƒe nyaŋɔŋlɔ](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Vendor ƒe nya.** Intel kple AMD gblɔ be physical attacks menye nu si dɔwɔƒe siawo wɔa kpɔna o. Researcherwo gblɔ be womekpɔ ɖase aɖeke be wozãe le goƒe o.
- **Nu si esia fia.** TEE ƒe ŋusẽ wu le attacker siwo tso remote ŋu. Node operator si le physical access ɖe mɔ̃a ŋu la nye ŋusẽvɔ̃ bubu.

## Ɖeɖeɖe kple Zcash

| | ɣaɣla si ɖo TEE ŋu | Zcash ƒe ɣaɣla gaƒuƒoƒowo |
|---|---|---|
| Afi si ɣaɣla tso | Hardware ƒe ɖeɖeɖe | Zero-knowledge ɖaseɖigbalɛwo |
| Nu si wòle be nàxɔ ɖe dzi | Chip vendor, attestation kple nodes la ƒe physical dedie | Cryptography kple protocol la ƒe mɔ̃ɖoɖo |
| Data si le validatorwo ŋu | Wogblɔa ɖe eme le enclaves me | Meli o: validators kpɔa ɖaseɖigbalɛwo ko |
| Ne hardware la gbã | Data ate ŋu adze eme | Mele eŋu o |

Le Zcash me, wodoa gaɖoɖo siwo ɣaɣla ɖe go eye wole wo kpɔm le ame sia ame ƒe ŋkume, eye ɖaseɖigbalɛ la meɖea naneke ɖe go tso nu si wòle be wòanɔe ko ŋu o. Zcash Shielded Assets zãa mɔ̃ ma ke.

## Zcash kple proof of stake

Zcash ƒe research le proof of stake ŋu va de [Crosslink](/zcash-tech/crosslink-protocol), hybrid protocol si woɖo ɖi, si tsɔ proof-of-stake finality layer kpe ɖe Zcash ƒe proof-of-work ɖoɖonu ŋu. Ɛkpɔ axadzraƒe ma le mɔ̃ɖoɖo la kple eƒe nyateƒe ƒe nɔnɔme ŋu.

## Nuxlɔ̃ame bubu

- [Crosslink Protocol](/zcash-tech/crosslink-protocol)
- [The Hacker News: TEE.Fail ƒe side-channel attack](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): Ƒoƒo blibo la
