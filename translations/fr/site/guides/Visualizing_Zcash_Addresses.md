[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Visualisation des adresses Zcash

## En bref

- Le préfixe indique le type d’adresse : `t1` est transparent, `zs` est Sapling et `u1` est unifié.
- Une adresse unifiée (UA) contient un ou plusieurs récepteurs. Plus elle contient de récepteurs, plus l’adresse est longue et le code QR dense.
- Les cinq adresses unifiées présentées ici semblent sans lien, mais elles utilisent différentes combinaisons des mêmes trois récepteurs.
- Vous ne pouvez pas savoir quels récepteurs contient une adresse `u1` en la regardant. Un logiciel doit la décoder.
- Il n’existe pas d’adresse Ironwood distincte. Les portefeuilles envoient maintenant les paiements destinés à un récepteur Orchard vers le pool Ironwood, et les adresses unifiées existantes restent fonctionnelles.
- Les adresses présentées ici sont des exemples. N’y envoyez pas de ZEC.

## Explication principale

Zcash prend en charge les transactions [transaction](/using-zcash/transactions) transparentes, protégées et mixtes. Une transaction entièrement protégée au sein d’un même pool masque l’expéditeur, le destinataire et le montant. Les transactions impliquant des adresses transparentes révèlent une partie ou la totalité de ces informations, et le transfert de fonds entre des pools protégés révèle le montant.

Une adresse unifiée, définie dans [ZIP 316](https://zips.z.cash/zip-0316), peut contenir des récepteurs transparents et protégés. Un récepteur est la partie d’une adresse qui indique à un portefeuille comment vous payer au moyen d’un protocole précis.

### Trois principaux types d’adresses

#### Transparent

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 caractères :

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 caractères :

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### Unifiée, avec les trois récepteurs

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 caractères :

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

Un code QR a besoin de davantage de modules (les petits carrés) pour stocker une adresse plus longue. À taille d’impression égale, chaque carré est plus petit.

Orchard et Ironwood n’ont pas de formats d’adresse propres. Un récepteur Orchard se trouve toujours dans une adresse unifiée, et les paiements qui lui sont destinés arrivent maintenant dans le pool Ironwood.

### Les mêmes récepteurs en différentes combinaisons

Un portefeuille peut choisir quels récepteurs inclure. Les quatre adresses ci-dessous réutilisent des récepteurs de l’adresse de 213 caractères présentée plus haut.

#### Transparent et Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 caractères :

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### Transparent et Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 caractères :

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling et Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 caractères :

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Orchard uniquement

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 caractères :

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### Comparaison des sept adresses

| Type d’adresse | Transparent | Sapling | Orchard | Caractères |
|---|---|---|---|---|
| Transparente | Oui | Non | Non | 35 |
| Sapling | Non | Oui | Non | 78 |
| Unifiée | Oui | Oui | Oui | 213 |
| Unifiée | Oui | Oui | Non | 141 |
| Unifiée | Oui | Non | Oui | 141 |
| Unifiée | Non | Oui | Oui | 178 |
| Unifiée | Non | Non | Oui | 106 |

Deux des adresses unifiées ont la même longueur, car les récepteurs Sapling et Orchard ont la même taille : 43 octets chacun. Un récepteur transparent occupe 20 octets.

Les adresses autonomes correspondent aussi. Décodez l’adresse de 213 caractères et vous trouverez les mêmes récepteurs transparents et Sapling que ceux encodés dans les adresses `t1` et `zs1`.

### Où le paiement arrive depuis Ironwood

Le portefeuille de l’expéditeur utilise le meilleur récepteur qu’il prend en charge : Orchard en premier, puis Sapling, puis le récepteur transparent. Deux mises à niveau en 2026 ont modifié le pool où les fonds arrivent :

| Récepteur | Où arrive un nouveau paiement |
|---|---|
| Orchard | Dans le pool Ironwood, depuis NU6.3, le 28 juillet 2026 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Dans le pool Sapling, mais uniquement à partir de fonds qui s’y trouvent déjà, depuis NU8, le 17 décembre 2026 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| Transparent | Dans le pool transparent, où le paiement est public |

[Ironwood](/zcash-tech/ironwood) est actuellement le principal pool protégé. Le format des adresses n’a pas changé ([ZIP 229](https://zips.z.cash/zip-0229)), donc les exemples de cette page, créés avant la mise à niveau, restent valides.

- **Si votre adresse unifiée contient un récepteur Orchard,** vous pouvez continuer à l’utiliser. Maintenez votre portefeuille à jour afin qu’il puisse détecter les paiements qui arrivent dans Ironwood.
- **Si elle ne contient que des récepteurs transparents et Sapling,** elle ne peut pas recevoir un paiement protégé à partir de fonds Ironwood. Obtenez une nouvelle adresse contenant un récepteur Orchard depuis un portefeuille à jour. ZIP 219 recommande également aux portefeuilles d’exclure les récepteurs Sapling des nouvelles adresses unifiées.

L’ancien pool Orchard ne permet que les dépenses. Si votre portefeuille y affiche encore des fonds, utilisez son option de migration pour les transférer vers Ironwood. Le montant transféré est public.

### Pourquoi des adresses similaires semblent si différentes

Avant qu’une adresse unifiée soit écrite sous forme de texte, son contenu passe par une étape de brouillage appelée F4Jumble. Une petite modification du contenu change toute la chaîne de caractères. C’est pourquoi les cinq exemples ne se ressemblent pas après `u1`, bien qu’ils partagent des récepteurs.

Le brouillage ne masque rien. Tout le monde peut décoder une adresse unifiée et lire ses récepteurs. Si vous donnez à deux personnes des adresses qui partagent un récepteur, elles peuvent les comparer et découvrir qu’elles vous appartiennent toutes les deux. Demandez à votre portefeuille de générer une nouvelle adresse avec de nouveaux récepteurs pour chaque personne.

Pour les étapes de décodage, consultez [Validation des adresses unifiées (ZIP 316)](/zcash-tech/unified-addresses).

## Visuel / Analogie

Imaginez un porte-clés contenant jusqu’à trois clés, scellé dans une boîte opaque. Vous pouvez deviner combien de clés la boîte contient en observant sa taille, mais vous ne pouvez pas voir lesquelles. Deux boîtes peuvent sembler complètement différentes tout en contenant une copie de la même clé.

La boîte représente l’adresse unifiée, et les clés représentent ses récepteurs.

## Erreurs fréquentes

- **Évaluer la confidentialité à partir du préfixe `u1`.** L’adresse peut inclure un récepteur transparent, et un paiement à ce récepteur est public.
- **Croire que des chaînes de caractères différentes signifient des portefeuilles différents.** Des adresses unifiées qui semblent sans lien peuvent contenir les mêmes récepteurs.
- **Chercher une adresse Ironwood.** Ironwood utilise le récepteur Orchard dans une adresse unifiée. Une adresse `u1` a le même aspect qu’avant la mise à niveau.

## Ressources

- [ZIP 316 : Adresses unifiées et clés pour lecture seule unifiées](https://zips.z.cash/zip-0316)
- [ZIP 229 : Format de transaction version 6](https://zips.z.cash/zip-0229), sur Ironwood et les formats d’adresse
- [ZIP 326 : Conséquences de NU6.3 pour les portefeuilles](https://zips.z.cash/zip-0326) (version préliminaire)
- [ZIP 219 : Désactivation de l’ajout de nouvelles valeurs au pool de valeurs de chaîne Sapling](https://zips.z.cash/zip-0219) (version préliminaire, actif sur Mainnet depuis NU8)
- [Orchard Notes de conception : clés et adresses](https://zcash.github.io/orchard/design/keys.html)
- [Confidentialité des transactions](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e), par Hanh Huynh Huu, 2022

## Pages associées

- [Adresses unifiées](/using-zcash/unified-addresses) : comment utiliser une adresse unifiée au quotidien.
- [Adresses unifiées (technique)](/zcash-tech/unified-addresses) : comment le format est encodé et vérifié.
- [Zcash Adresses](/zero-to-zero-knowledge/zcash-addresses) : une introduction aux types d’adresses pour les débutants.
- [Ironwood](/zcash-tech/ironwood) : le principal pool protégé actuel et les raisons de sa création.
- [Pools protégés](/using-zcash/shielded-pools) : l’utilité de chaque pool et son état actuel.
- [Orchard](/zcash-tech/orchard) : le protocole derrière le récepteur Orchard.
