# Zero to Zero Knowledge: Hash ƒe dɔwɔna

**Ŋutinya ƒoƒo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Ŋutinya ƒoƒo sia ɖe nɔnɔme sue siwo wɔa dɔ le ɣaɣla-hehenɔnɔ ƒe mɔzɔzɔwo te ŋu. Ɖoɖo 1 nye hash ƒe dɔwɔna, kɔklɔe aɖe le nyatakakawo ƒe ŋutinyawo me, si gaɖoɖowo ƒe ɖoɖonu (blockchain) zãna be woatsɔ gaɖoɖowo ade ɖe wo nɔewo ŋu, awɔ adzɔgbeɖeɖe ɖe nyatakakawo ŋu eye woakpɔ taƒowo. Ŋutinya siwo kplɔe ɖo le ŋutinya ƒoƒo sia me zãa nɔnɔme siwo míeɖe eme le afisia.

## Nu si hash ƒe dɔwɔna wɔna

Hash ƒe dɔwɔna xɔa nu si woɖo ɖe eme si ƒe didime bubu o, eye wòtsɔa nu si ƒe didime ɖoɖo ma ko le eme.

| Nyateƒe | Gɔmeɖeɖe |
|---|---|
| Nyagblɔɖi | Nu si woɖo ɖe eme be woaɖo hash |
| Hash ƒe dɔwɔna | Mɔ si zãa nu si woɖo ɖe eme |
| Hash ƒe asixɔxɔ (digest) | Nu si ƒe didime ɖoɖo ma ko le eme |

Trɔ nu si woɖo ɖe eme la ƒe nukunu ɖeka ko, eye nu si le eme la atrɔ bliboa. Àte ŋu akpɔ esia le [hash dɔwɔnu si le internet dzi](https://cryptii.com/pipes/hash-function): Ŋlɔ nu biabia aɖe ɖe eme, eye tsɔ dɔwɔna vovovowo ƒe nu siwo wɔna la sɔ ɖe ɖevi.

## Nɔnɔme siwo le hash ƒe dɔwɔna nyatakaka ŋutinunya me

| Nɔnɔme | Gɔmeɖeɖe |
|---|---|
| Dɔwɔna kple ɖoɖo ɖeka | Nu siwo woɖo ɖe eme ɖeka la ɖea nu siwo wɔna ɖeka pɛ le ɣe sia ɣi |
| Ŋgɔgbe-nu si woɖo ɖe eme (mɔ ɖeka) ƒe ŋuʋuʋu | Ne wòkpɔ hash ƒe asixɔxɔ la, menyo be nàte ŋu akpɔ nu si woɖo ɖe eme si wɔe o |
| Ŋgɔgbe-nu si woɖo ɖe eme eve ƒe ŋuʋuʋu | Ne wòkpɔ nu si woɖo ɖe eme ɖeka la, menyo be nàte ŋu akpɔ nu si woɖo ɖe eme bubu si kple eya hash ɖeka o |
| Ɖeɖefia ƒe ŋuʋuʋu | Menyo be nàte ŋu akpɔ nu siwo woɖo ɖe eme eve siwo vovo, eye woƒe hash ɖeka o |

Woɖoa hash ƒe dɔwɔna siwo le nyateƒe me ɖe nɔnɔme siawo ŋu. Ne dɔwɔna aɖe bu nɔnɔme siawo dometɔ ɖeka le dɔwɔwɔ me la, mele be woazãe na dedienɔnɔ o.

## Hash ƒe dɔwɔna siwo le dɔwɔwɔ me

| Dɔwɔna | Ŋuti nyawo |
|---|---|
| SHA-256 (SHA-2 ƒomevi) | Bitcoin zãe; wozãa e le afi geɖe |
| SHA-3 (Keccak) | NIST ƒe se yeyetɔ, woɖɔe le mɔ bubu si me wòvɔ̃ tso SHA-2 ŋu |
| BLAKE2b | Ɖiɖi, eye dedie. Zcash zãe, le kpɔɖeŋu me le [ZIP 32](https://zips.z.cash/zip-0032) taƒoŋkɔwo ƒe ŋuɖoɖo kple [ZIP 244](https://zips.z.cash/zip-0244) gaɖoɖowo ƒe ŋkɔ siwo ɖea wo yome. Kpɔ [blake2.net](https://www.blake2.net) |
| MD5 | **Wògbegblẽ.** Ɖeɖefia siwo ate ŋu awɔ le mɔ xɔasi me li, eya ta mele be woazãe na dedienɔnɔ o. Wòli ɖe ko be woazãe na checksum bɔbɔe si menye dedienɔnɔ o |

## Afisiwo hash ƒe dɔwɔna zãna

### Nu siwo me ŋuʋuʋu wɔwɔ

Checksum na wò ate ŋu aɖo kpe edzi be woɖe faɛl aɖe me o alo wogblẽe o. Ne èɖea gakotoku ƒe software la ɖe ɖeɖe me la, ne ètsɔa hash si wogblɔ la sɔ kple faɛl si nèle si ƒe hash la, èkpɔa ɖeɖefia be woƒe hash ɖeka loo alo o.

### Merkle ƒuƒowo

Merkle (hash) ƒuƒoƒe ɖea data gaɖoɖowo ƒe hash ɖe aƒoƒo ɖe sia ɖe ŋu, eye wòɖea viwo ƒe hash ɖe mɔ sia mɔ ŋu. Eƒe ta nye adzɔgbeɖeɖe kpuie na data bliboa: woate ŋu aɖe fia be aƒoƒo ɖeka nye etɔe kple hash ƒe mɔ kpuie. Merkle ƒuƒowo na habɔbɔviwo le kɔkɔnu dzi ate ŋu akpɔ ɖe edzi be data siwo woxɔna la meʋã o.

### Zcash didienu ƒe adzɔgbeɖeɖe ƒuƒoƒe

Ɖoƒe siwo le ɣaɣla la dea woƒe didienuwo ƒe adzɔgbeɖeɖewo ɖe Merkle ƒuƒoƒe me. Ame si le nu ŋu la ɖea fia, kple zero-knowledge ɖaseɖigbalɛ, be eƒe didienu nye aƒoƒo aɖe le ƒuƒoƒea me, gake meɖea fia o be eya kae. Woda ƒuƒoƒea tso hash siwo woɖɔ be woadze ŋu le ɖaseɖigbalɛwo me: Pedersen hash le Sapling me eye Sinsemilla le Orchard me. Ɖeɖeɣaɣla la tso adzɔgbeɖeɖewo kple ɖaseɖigbalɛ la me; ƒuƒoƒe lae ɖo ɖaseɖigbalɛa ƒe kpɔkpɔ ƒe anyigba.

### Gaɖoɖowo ƒuƒoƒe ƒe hash

Le Bitcoin ƒe ɖoɖonuwo me la, gaɖoɖowo ƒuƒe sia ƒe taŋlɔɖi me hash si nye gaɖoɖo si do ŋgɔ la, Merkle gaɖoɖowo ƒuƒoƒe ƒe gaɖoɖowo ƒe ta, ɣeyiɣi ƒe ŋɔŋlɔɖi, dɔmeɖoɖo ƒe taŋɔŋlɔɖi kple nonce le. Wotsɔ double SHA-256 ɖea taŋlɔɖia hash. Ne woatrɔ gaɖoɖo si do ŋgɔ aɖeke la, hash siwo le eŋgɔ la katã atrɔ, esiae wɔna be ɖoɖonua mele be woatrɔ o le dɔwɔwɔ me.

### Dɔwɔwɔ ƒe ɖaseɖigbalɛ: Equihash

Zcash nukuku zãa Equihash, dɔwɔwɔ ƒe ɖaseɖigbalɛ si yi xɔxɔ ŋu eye wòwɔ ɖe birthday ƒe biabia si wodo ɖe eme la dzi. Kpɔ [Equihash: Dɔwɔwɔ ƒe ɖaseɖigbalɛ si tsi tre ɖe Birthday ƒe Biabia si Wodo ɖe Eme Ŋu](https://eprint.iacr.org/2015/946).

## Nu bubu si wòate ŋu axlẽ

- [Hash ƒe dɔwɔna (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): Ŋutinya ƒoƒo bliboa
