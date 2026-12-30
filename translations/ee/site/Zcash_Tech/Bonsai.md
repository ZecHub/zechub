<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Bonsai, woɖe eme bɔbɔe

## TL;DR

- **Bonsai** nye asidede agbalẽ te ƒe mɔ yeye si wòɖo be woatsɔ ana Zcash nuwo ƒe ʋuʋuɖi ƒe gaɖoƒe ƒe dzesiwo, siwo nye Zcash ƒe ƒe nu siwo le klẽ me eye wòwɔa dɔ abe Bitcoin ene.
- Wotsɔ SHA-2 hash ƒe dɔwɔnuwo ko tu esi. Nyadzɔdzɔŋutɔwo menya quantum mɔ aɖeke si ate ŋu akpɔ hash nyui ƒe ŋusẽ ɖe edzi le ɣeyiɣi kpui me o.
- Le Ledger Nano S Plus dzi la, etsɔa sekunde 24 ƒe nɔnɔme atsɔ asidede agbalẽ te, eye asidede agbalẽ te ɖeka siaa xɔa byte 7,812.
- Zakura ƒe dɔwɔla ƒomea ɖe eme le December 3, 2026, eye wòdi be woatsɔe ade dɔ me le kwasiɖa aɖewo me. Womeɖo ɣeyiɣi aɖeke ɖo na wòwɔwɔ haɖe o.
- ZEC ɣaɣla ŋuti ŋuɖoɖo le mɔ bubu dzi: Ironwood gaƒuƒoƒo la wɔa didienu siwo ate ŋu azɔ yi post-quantum protocol si gbɔna me.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Ame kae sia na

- Ame yeye siwo kpɔ "quantum-safe Zcash" le nyadzɔdzɔwo me eye wodi nya si le eme la ƒe kpukpui
- Ame sia ame si dzraa ZEC ɖe nuwo ƒe ʋuʋuɖi ƒe gaɖoƒe ƒe dzesiwo alo asikplɔwo dzra mɔ me
- Ŋɔŋlɔla kple moderator siwo hiã axa ɖeka si woate ŋu aɖo link na

<br/>

## Agɔ si ƒe keyhole le klẽ me

Crypto fexexe sia fexexe xɔa digital asidede agbalẽ te. Edea dzesi be ga la ƒe tɔe la ɖe asi na fexexe la.

Nuwo ƒe ʋuʋuɖi ƒe Zcash gaɖoƒe ƒe dzesi ɖea wò public key ƒe hash ɖe eme. Public key la ŋutɔ le ɣaɣla me va se ɖe esime wòaxɔ ga tso gaɖoƒe la me. Le ɣeyiɣi ma me la, wotsɔe ɖoa gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu me be ame sia ame nakpɔe.

Nuwo ƒe ʋuʋuɖi ƒe asidede agbalẽ tewo zãa elliptic-curve ƒe matematika fifia. Kɔmputa si gbɔna la, ɣeyiɣi si wòaxɔ la susɔ wu eŋu be wòagbugbɔ tso public key me ayi private key me. Quantum kɔmputa gã aɖe ate ŋu awɔe kabakaba wu kple mɔ si woyɔna be Shor's algorithm. Kɔmputa ma tɔgbe mele anyi fifia o. Ne wòva va la, gaɖoƒe ƒe dzesi siwo ɖe public key woƒe ʋuʋuɖi afia xoxo la azu nu gbãtɔ si woaɖu.

<br/>

## Blender si zãa mɔ ɖeka ko

Bonsai zãa hash ƒe dɔwɔnu abe eƒe nu si wotu ɖe dzi ɖeka ene. Hash wɔa dɔ abe blender ene. Wotsɔ kutsetsewo dea eme, eye smoothie nɔa anyi le sekunde ɖeka me. Ame aɖeke mate ŋu atrɔ smoothie la awɔe kutsetse siwo wotsɔ de eme la o.

Wosusu hash ƒe asidede agbalẽ tewo ŋuti nyawo ŋutɔ le ɣeyiɣi didi me. Le August 2024 me la, NIST, U.S. ƒe standard ƒe dɔwɔnuŋutɔ, ɖe ɖeka si woyɔna be SLH-DSA (FIPS 205) ƒe asi. Esi wòle design ƒome si woyɔna be SPHINCS me la, eye Bonsai hã nye ƒome ma tɔ. Eme la, Bonsai ƒe asidede agbalẽ te nye hash ƒe ati suewo ƒuƒoƒo, esia wòle ŋkɔ la me.

<br/>

## Ati sue, akɔta sesẽ

Le asikplɔwo dzra mɔ dzi la, SLH-DSA ƒe ŋgɔgbe siaa ƒe ɖoɖo le vivi alo wɔa dɔ ɖi. Zakura ɖoɖo la ƒe nɔnɔewo ɖo ɖe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu ƒe dɔwɔwɔ nu: ɖoɖo si ƒe ŋusẽ nye bit 160, si anɔ dedie le ƒe geɖe me, asidede agbalẽ te suewo, asidede agbalẽ te wɔwɔ si asikplɔwo dzra mɔ ate ŋu awɔ, kple nuɣla sue si ɣaɣla dzesi ŋɔŋlɔla ɖesiaɖe ate ŋu akpɔ.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Asidede agbalẽ te ƒe lolome | byte 7,812 | byte 16,224 |
| Asidede agbalẽ te wɔwɔ le Ledger Nano S Plus dzi (wodze kpɔm 9 le 10 me) | sekunde 24 ƒe nɔnɔme | minute 11 ƒe nɔnɔme |
| ɣaɣla dzesi ŋɔŋlɔla ƒe dɔ si wòle be woawɔ na verify | zi 4 sue wu | si wòle |

### Profile eve, format ɖeka

- Regular nye telefon kple asikplɔwo dzra mɔ ƒe. Key ɖeka ɖoa asidede agbalẽ te million 2.9 ƒe nɔnɔme.
- High-volume nye gatrɔƒe, nukuku ƒe gaƒuƒoƒowo kple server siwo wɔa dɔ geɖe ƒe. Key ɖeka ɖoa asidede agbalẽ te million 462 ƒe nɔnɔme, eye server aɖe tsɔa sekunde 0.14 ƒe nɔnɔme atsɔ wɔa asidede agbalẽ te ɖeka.

Profile eve siaa wɔa asidede agbalẽ te byte 7,812 ƒe lolome si sɔ. Key ɖesiaɖe kple asidede agbalẽ te ƒe budʒet vaa, eye asidede agbalẽ te ɖesiaɖe si le budʒet ma te la tsɔna ŋusẽ bit 160 blibo la. Ame ɖeka ƒe nu la, asidede agbalẽ te million 2.9 ƒe nɔnɔme wu fexexe ƒe xexlẽ si wòawɔ le agbe blibo me.

<br/>

## Nu ka hã le ɣaɣla ZEC ŋuti?

Bonsai ɖoa nuwo ƒe ʋuʋuɖi ƒe gaɖoƒe ƒe dzesiwo ko gbɔ. ZEC ɣaɣla yia mɔ bubu.

[Ironwood](/zcash-tech/ironwood) upgrade la dze dɔ wɔm le July 28, 2026. Ga yeye siwo va ɖe Ironwood gaƒuƒoƒo la me wɔa wo abe quantum-recoverable didienu ene. Ne ele be woaɖe elliptic-curve protocol si le mɔzɔzɔ me fifia ƒe dɔwɔwɔ ɖa la, wòate ŋu atsɔ didienu siawo ayi post-quantum protocol si gbɔna me.

<br/>

## Nu ka ta fifia

Wotsɔ Bonsai ɖe eme le U.S. National Security Agency ƒe mɔɖeɖe le post-quantum cryptography ƒe tɔtrɔ kaba ŋu ƒe ŋkeke ɖeka megbe. Zakura ɖoe be yetsɔe ade dɔ me le kwasiɖa geɖe me, ale be nuwo ƒe ʋuʋuɖi zãla ate ŋu akpɔ quantum-safe mɔ, zi geɖe va hafi quantum kɔmputa gã aɖe nava.

<br/>

## Vɔ̃ɖi siwo ame wɔna zi geɖe

- **"Bonsai wɔa Zcash katã wòzu post-quantum."** Eɖoa nuwo ƒe ʋuʋuɖi ƒe gaɖoƒe ƒe dzesiwo ko gbɔ. ZEC ɣaɣla ƒe ɖoɖo le mɔ ŋu si yia to Ironwood dzi.
- **"Quantum kɔmputawo ate ŋu afia ga ƒe mɔ le ZEC me fifia."** Kɔmputa si ate ŋu awɔ esia mele anyi haɖe o. Bonsai nye ŋgɔyiyi me ɖoɖo.
- **"Bonsai le dɔ wɔm xoxo."** Wotsɔe ɖe eme le December 3, 2026. Lala le activation date kple gakotoku ƒe kpekpeɖeŋu ŋu.
- **"Esia nye Bonsai ŋutinyagbalẽ si tso Commonware gbɔ."** Ŋutinyagbalẽ si woda le 2026 me si ŋkɔe nye "Bonsai: Scalable Private Payments" kpe ŋkɔ la, eye eŋlɔ ɖoɖo bubu ŋuti.
- **"Asidede agbalẽ te ƒe budʒet fia key siwo le ŋusẽ me kpɔtɔ."** Budʒet la nye ɖoɖo la ƒe akpa. Asidede agbalẽ te ɖesiaɖe si le eme la tsɔna ŋusẽ bit 160.

<br/>

## Zãe le wò ŋutɔ ƒe dɔwɔwɔ me

1. Dzra wò ga si nàzã le ŋkeke siwo gbɔna me ɖe [ɣaɣla](/using-zcash/shielded-pools) me. Ga yeye siwo va ɖe Ironwood gaƒuƒoƒo la me zãa quantum-recoverable format la xoxo.
2. Ne èzãa nuwo ƒe ʋuʋuɖi ƒe gaɖoƒe ƒe dzesiwo la, tia gakotoku si ɖoa wò ga siotrɔ va ɖe gaɖoƒe yeye me le fexexe ɖesiaɖe megbe. Gaɖoƒe ƒe dzesi si mexɔ ga tso eme kpɔ o la ɖoa eƒe public key ɣaɣla me.
3. Ne Bonsai dzɔ la, tɔ wò gakotoku kple asikplɔwo dzra mɔ ƒe firmware, eye dzi ɖe gakotoku la ƒe upgrade ƒe mɔɖoɖowo yome.

<br/>

## Nunyaƒe

- [Zakura: Bonsai, post-quantum asidede agbalẽ te na Zcash nuwo ƒe ʋuʋuɖi](https://bonsai.zakura.com/)
- [CoinDesk: Zcash mɔ̃ ƒe ɖoɖoŋlɔla dzi ɖoa quantum-resistant Bonsai upgrade ƒe mɔ (Dec 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Zcash mɔ̃ ƒe ɖoɖoŋlɔla ɖe Bonsai ɖe ŋgɔ (Dec 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood ƒe agbalẽ: Quantum Recoverability](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (Aug 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Axawo si kpe ɖe esia ŋu

- [Post-Quantum Security le Zcash](/zcash-tech/post-quantum-security)
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura ɣaɣla dzesi ŋɔŋlɔla](/zcash-tech/zakura-node)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Gaƒuƒoƒo ɣaɣla](/using-zcash/shielded-pools)
