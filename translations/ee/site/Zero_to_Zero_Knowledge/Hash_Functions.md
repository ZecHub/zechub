# Zero to Zero Knowledge: Hash Ƒe Dɔwɔna

**Series:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Series sia ɖe ɣaɣla-nɔnɔ ƒe ɖoɖoawo ƒe gɔmedzedze dzi. Ɖoɖo 1 nye hash ƒe dɔwɔna, cryptography ƒe dɔwɔnu vevi si blockchain wɔna za tsɔa gaɖoɖowo ƒuƒoƒewo ƒo ɖe ɖoɖo me, ɖea adzɔgbeɖeɖe na nyawo eye wòtsɔa kpewo do. Nyatakakawo siwo le series sia me va yi la wɔa dɔ le nɔnɔme siwo wogblɔ le afisia la dzi.

## Nu si hash ƒe dɔwɔna wɔna

Hash ƒe dɔwɔna xɔa nu si me kpɔkpɔ bɔbɔe o, eye wòtsɔa eƒe ɖoɖo si me kpɔkpɔ ɖo la na.

| Nyagbe | Gɔmeɖeɖe |
|---|---|
| Nyagbe | Nu si wole hash wɔm na |
| Hash ƒe dɔwɔna | Ɗoɖo si wɔa dɔ le nu si wòxɔ la dzi |
| Hash ƒe nɔnɔme (digest) | Ɖoɖo si me kpɔkpɔ ɖo |

Trɔ akpa ɖeka ko le nu si wòxɔ la me, eye ɖoɖo la trɔ bliboa. Àte ŋu aɖo go esia kple [hash dɔwɔnu si le internet dzi](https://cryptii.com/pipes/hash-function): ŋlɔ nyagbe aɖe ɖe eme eye lé ɖoɖo siwo wòwɔ kple algorithms vovovowo ƒe ɖoɖowo ɖe ɖe.

## Cryptographic hash ƒe dɔwɔna ƒe nɔnɔme

| Nɔnɔme | Gɔmeɖeɖe |
|---|---|
| Ɖoɖoɖoɖo | Nu si wòxɔ la nyo ko la, ɖoɖo la nye ɖeka |
| Pre-image resistant (one-way) | Ne wòkpɔ hash ƒe nɔnɔme la, menyo be nàdi nu si wɔe la o |
| Second pre-image resistant | Ne wòkpɔ nu ɖeka la, menyo be nàdi nu bubu si kple eƒe hash sɔ la o |
| Collision resistant | Menyo be nàdi nu eve siwo gbɔna vovo, gake woƒe hash sɔ la o |

Wotsɔ nɔnɔme siawo léa hash ƒe dɔwɔna nyateƒeawo ɖe asi. Ne dɔwɔna la bu nɔnɔme ɖeka le eƒe dɔwɔwɔ me la, ele be womaŋlɔe na dedie o.

## Hash ƒe dɔwɔna siwo wosaa zã

| Dɔwɔna | Nyatakaka |
|---|---|
| SHA-256 (SHA-2 family) | Bitcoin zãa; wowɔ dɔ le eŋu le teƒe geɖewo |
| SHA-3 (Keccak) | NIST ƒe se yeye si wodo ɖe dɔ me, si wòwɔ vovo tso SHA-2 ŋu |
| BLAKE2b | Ɖoɖo bɔbɔe eye dedie. Zcash zãa, abe [ZIP 32](https://zips.z.cash/zip-0032) kpe ƒe wɔwɔ kple [ZIP 244](https://zips.z.cash/zip-0244) gaɖoɖowo ƒe dzesiwo ene. Kpɔ [blake2.net](https://www.blake2.net) |
| MD5 | **Wòbu.** Collision siwo nàte ŋu awɔ le nuwuwu me li, eyata ele be maŋazãe na dedie o. Wòganye checksum bɔbɔe si me dedienɔnɔ menɔ o la ko |

## Teƒe siwo hash ƒe dɔwɔna zãna

### Ɖoɖo nyateƒe me kpɔkpɔ

Checksum na wòate ŋu akpɔe be woɖe file la asi le eŋu alo wògbã o. Ne èɖe wallet software ɖa la, ne èlé hash si wogblɔ la kple hash si le wò file la me ɖe ɖe la, èkpɔa be wo sɔ alo womɛ sɔ o.

### Merkle ƒuƒowo

Merkle (hash) ƒuƒo la dzraa ɖoɖo ƒuƒo ƒe akpa ɖe ɖe ƒe hash ɖe ƒuƒo ƒe ƒe, eye dzraa ŋgɔgbe ɖe ɖe ƒe hash ɖe eƒe viwo ƒe ƒe. Agbagba la nye adzɔgbeɖeɖe kpui na nu blibo la: wòate ŋu aɖe ɖase le akpa ɖe ɖe la ƒe ƒuƒo me kple hash ƒe mɔ kpui. Merkle ƒuƒowo na dzɔlawo le mɔ dzi ate ŋu akpɔe be nyatakaka siwo woxɔ la trɔ o.

### Zcash didienu adzɔgbeɖeɖe ƒuƒo

Ɖoɖo ɣaɣla siwo le gaƒuƒoƒowo me la ɖoa woƒe didienu adzɔgbeɖeɖewo ɖe Merkle ƒuƒo me. Nu si ƒoa ga la ɖea ɖase, kple zero-knowledge ɖaseɖigbalɛ, be eƒe didienu nye ƒuƒo la ƒe akpa ɖeka, gake wòfia akpa si wònye la me o. Wotu ƒuƒo la tso hash siwo wɔe be woate ŋu akpɔe bɔbɔe le ɖaseɖigbalɛwo me: Pedersen hashes le Sapling me kple Sinsemilla le Orchard me. Ɖoɖo ɣaɣla tso adzɔgbeɖeɖewo kple ɖaseɖigbalɛ la me; ƒuƒo lae nye nu si wotsɔa léa ɖaseɖigbalɛ la ɖe eme.

### Gaɖoɖowo ƒe hashwo

Bitcoin ƒe ɖoɖonuwo me la, gaɖoɖo ƒe header ɖe ɖe me la, hash si tso gaɖoɖo si do ŋgɔ, Merkle gaɖoɖowo ƒe gaɖoɖowo ƒuƒo la ƒe agbagba, ɣeyiɣi ƒe dzesi, be ɖoɖo wɔwɔ ƒe nɔnɔme kple nonce li. Wotsɔ double SHA-256 wɔa hash na header la. Ne wòtrɔ gaɖoɖo si do ŋgɔ aɖe la, hash siwo katã le eƒe megbe la katã trɔa, si wòna ɖoɖonu la ɖe asi be wòatrɔ o le dɔwɔwɔ me.

### Dɔwɔwɔ ƒe ɖaseɖigbalɛ: Equihash

Zcash ƒe nukuku zãa Equihash, dɔwɔwɔ-ƒe-ɖaseɖigbalɛ algorithm si me dziƒoɖoɖo zãna, si wotu ɖe generalized birthday problem dzi. Kpɔ [Equihash](/zcash-tech/equihash) be nàse nu si puzzle la wɔna kple ale si Zcash zãa la gɔme. Kpɔ [Equihash: Dɔwɔwɔ-ƒe-ɖaseɖigbalɛ si wotsɔ generalized birthday problem wɔ](https://eprint.iacr.org/2015/946).

## Nuxlɔ̃ame bubuwo

- [Hash ƒe dɔwɔna (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): series blibo la
