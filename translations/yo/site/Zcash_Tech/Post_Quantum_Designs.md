<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Àwọn Àpẹrẹ Lẹ́yìn-Quantum (Post-Quantum Designs)

## Ní Kúkúrú

- Ojú-òpó [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) jẹ́ ibi ìpamọ́ ìwádìí gbogbogbòò fún àwọn àpẹrẹ olùdíje tí yóò jẹ́ kí àwọn ìlànà Tí a dáàbò bò Zcash ní ààbò lẹ́yìn-quantum.
- Ó ṣe àkọsílẹ̀ àti àfiwé àwọn ètò proof àti àwọn ọ̀nà commitment (pẹ̀lú iṣẹ́ tó ní í ṣe pẹ̀lú Ragu àti Project Tachyon).
- Àwọn olùdíje tó ṣáájú ni **Kishu** tó dá lórí lattice àti **Hinoki** àti **Tanuki** tó dá lórí hash. Hinoki ní àpẹẹrẹ àkọ́kọ́; àwọn yòókù sì jẹ́ àwòṣe iṣẹ́ lọ́wọ́lọ́wọ́.
- Kò tíì sí ìpinnu ìfọwọ́sí. Ìyípadà èyíkéyìí yóò nílò Ìfohùnṣọ̀kan àwùjọ, ZIP kan, àti Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì kan.
- Iṣẹ́ yìí ń ṣàfikún sí àwọn ìgbésẹ̀ tó ti ń lọ lọ́wọ́: àwọn Ẹyọ-owó tí a lè gba padà nígbà quantum ní Ironwood (ZIP 2005) àti àwọn àmì-ìfọwọ́sí Gbangba tó jẹ́ ti lẹ́yìn-quantum nípasẹ̀ Bonsai (NU8).

## Kí ni ó jẹ́

[Post-Quantum Zcash](https://zcash.github.io/pqzcash/) bẹ̀rẹ̀ gẹ́gẹ́ bí àkọsílẹ̀ àbá kan láti ọ̀dọ̀ Daira-Emma Hopwood, ó sì ti di ibi ìpamọ́ ìwádìí tí àwọn ètò oríṣiríṣi ń ṣe àjọpín sí. Ìwé àkọ́kọ́ ni ìwé tí a tẹ̀ jáde láti inú ibi ìpamọ́ kóòdù náà. Àwọn àwòṣe, dátà àti àkọsílẹ̀ ìrànlọ́wọ́ wà lẹ́gbẹ̀ẹ́ rẹ̀.

Ojú-òpó náà sọ ní kedere pé ìwádìí àti ìṣàyẹ̀wò ni. Kì í ṣe gbogbo olùdíje ló ṣeé lò ní ti gidi, àwọn àǹfààní àti àléébù sì lè yí padà bí ìmọ̀ nípa àwọn àìlera discrete-logarithm ṣe ń gbòòrò sí i. Ètò láti fi ìjẹ́rìí fọ́ọ̀mùlà sí àwọn ẹ̀sùn nípa àwọn àpẹrẹ náà wà fún ìfikún lọ́jọ́ iwájú.

Ibi ìpamọ́ orísun: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Àwọn olùdíje tó ṣáájú

Àwọn àyípadà ètò proof mẹ́ta ni a ṣe àfihàn lọ́wọ́lọ́wọ́:

- **Kishu** — èyí tó dá lórí lattice
- **Hinoki** — èyí tó dá lórí hash (àpẹẹrẹ ìmúlò wà)
- **Tanuki** — èyí tó dá lórí hash (àwòṣe iṣẹ́ nìkan ni ó wà)

Ìwé náà tún ṣe àgbéyẹ̀wò àwọn ọ̀nà commitment tó yẹ fún àwọn ìkọ́lé bíi Ragu (ètò proof-carrying-data tó ní ìbáṣepọ̀ pẹ̀lú Project Tachyon), ó sì ń fi àwọn àṣàyàn tó dá lórí lattice àti hash wé ìpìlẹ̀ pre-quantum lọ́wọ́lọ́wọ́.

## Bí ó ṣe bá ètò-ọ̀nà mu

Ìyípadà Zcash sí ààbò lẹ́yìn-quantum máa wá ní àwọn ìpele:

1. **Tó ti ń ṣiṣẹ́** — Ironwood (NU6.3) mú àwọn Ẹyọ-owó tí a lè gba padà nígbà quantum wá (ZIP 2005). Èyí fún àwọn tó ní Ẹyọ-owó nínú Púùlù Ironwood ní ọ̀nà láti gba wọn padà bí àwọn ìròyìn ìpìlẹ̀ elliptic-curve bá di aláìléwu. Èyí jẹ́ agbára láti gba padà, kì í ṣe ààbò lẹ́yìn-quantum ní kíkún.
2. **Láìpẹ́** — Bonsai pèsè àwọn àmì-ìfọwọ́sí lẹ́yìn-quantum (tí ó dá lórí hash) fún àwọn Àdírẹ́sì Gbangba, èyí tí a fojú sí fún NU8.
3. **Ní àkókò tó gùn** — Àwọn ìkọ́lé Tí a dáàbò bò lẹ́yìn-quantum ní kíkún (proof, àmì-ìfọwọ́sí àti commitment tó lè kojú àwọn ọ̀tá quantum). Àwọn àpẹrẹ tí a ṣe àkọsílẹ̀ ní Post-Quantum Zcash dáhùn sí ìpele yìí.

Àwọn iṣẹ́ tó jọra tún ní Project Tachyon (Ìmúgbòòrò Agbára Nẹ́tíwọ́ọ̀kì pẹ̀lú Àṣírí lẹ́yìn-quantum gẹ́gẹ́ bí àbájáde àfikún) àti Epoch (ìwádìí kírípítógírà lẹ́yìn-quantum tó ní ìdánilójú gíga ní Shielded Labs).

## Àwọn ojú-ewé tó jọra

- [Ààbò Lẹ́yìn-Quantum ní Zcash](/zcash-tech/post-quantum-security)
- [Ṣé Zcash jẹ́ Lẹ́yìn-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Àwọn ìjápọ̀ òde

- [Ìwé Post-Quantum Zcash](https://zcash.github.io/pqzcash/)
- [Ibi ìpamọ́ kóòdù pqzcash](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (agbára láti gba padà nígbà quantum)
- [Bonsai](https://bonsai.zakura.com/)
- [Project Tachyon](https://tachyon.z.cash/)
