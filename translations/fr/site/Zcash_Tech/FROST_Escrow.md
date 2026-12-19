<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# FROST Séquestre 2 sur 3

Un séquestre permet à deux personnes qui ne se font pas confiance de conclure une transaction : l’argent de l’acheteur est bloqué jusqu’à la finalisation de l’accord, et un tiers neutre règle les litiges. Avec [FROST](FROST.md), cela fonctionne sur Zcash comme une transaction protégée ordinaire.

## Mise en place

L’acheteur, le vendeur et un arbitre créent un groupe FROST avec un seuil de 2 sur 3. Chacun détient une part de la clé d’autorisation de dépense ; personne ne détient la clé entière. L’adresse du groupe est une adresse protégée ordinaire, et les nouveaux fonds qui y sont envoyés arrivent dans le pool [Ironwood](Ironwood.md), actif depuis NU6.3. Le pool Orchard n’accepte plus de nouvelles valeurs ([ZIP 258](https://zips.z.cash/zip-0258)). L’acheteur effectue le paiement à cette adresse depuis un portefeuille prenant en charge Ironwood.

FROST ne divise que la clé d’autorisation de dépense ([ZIP 312](https://zips.z.cash/zip-0312)). Les autres éléments de clé associés à l’adresse, `nk` et `rivk`, ne sont pas divisés. [ZIP 2005](https://zips.z.cash/zip-2005) prévoit que le groupe se mette d’accord en privé sur un secret `sk` et dérive ces éléments à partir de celui-ci, ce qui préserve également la voie de récupération quantique de Ironwood. Ainsi, chaque membre, y compris l’arbitre, détient la clé complète pour lecture seule du séquestre.

Utilisez un nouveau groupe et une nouvelle adresse pour chaque accord, afin qu’une part et sa clé pour lecture seule ne révèlent ni ne déplacent jamais que les fonds d’un seul accord.

## Trois façons d’effectuer le paiement

| Cas | Qui signe | Résultat |
|---|---|---|
| L’accord se déroule bien | acheteur + vendeur | le vendeur est payé ; l’arbitre n’a pas besoin de signer |
| Litige, le vendeur n’a pas livré | acheteur + arbitre | l’acheteur est remboursé |
| Litige, livraison prouvée | vendeur + arbitre | le vendeur est payé |

Aucune partie ne peut déplacer les fonds seule, pas même l’arbitre.

## Ce que voit chaque partie

- **Acheteur et vendeur :** grâce à la clé complète pour lecture seule du séquestre, le dépôt, tout mémo qui l’accompagne, le solde et le paiement. Ainsi que la transaction (PCZT) qu’on leur demande de signer.
- **Arbitre :** la même chose. Sa clé pour lecture seule lui montre le dépôt, tout mémo, le solde et le paiement, même en l’absence de litige. En cas de litige, il voit aussi les éléments de preuve que les parties choisissent de lui envoyer. Il ne voit rien des autres fonds des parties, car l’adresse du séquestre est nouvelle et ne sert qu’à un seul accord.
- **La chaîne :** un dépôt protégé et un paiement protégé. Une signature FROST est vérifiée comme une signature ordinaire d’autorisation de dépense par un seul signataire ; la chaîne ne révèle donc ni l’existence d’un séquestre ni celle d’un litige. Si l’acheteur paie avec des fonds Orchard, le montant transféré vers Ironwood est public ([ZIP 318](https://zips.z.cash/zip-0318), projet ; [ZecHub : Ironwood](Ironwood.md)).

## Quand l’arbitre signe

Uniquement après un litige, et seulement pour le paiement qu’il a décidé d’effectuer. Avant de libérer sa part, un signataire prudent vérifie la transaction elle-même, et pas seulement le hachage qu’on lui demande de signer :

1. Il recalcule le sighash à partir de PCZT et ne signe que ce hachage. ZIP 312 exige que les signataires vérifient que le hachage correspond à la transaction.
2. L’adresse convenue reçoit exactement le montant convenu.
3. Les frais correspondent aux frais conventionnels [ZIP 317](https://zips.z.cash/zip-0317) pour cette transaction.
4. Chaque note dépensée appartient à l’adresse du séquestre.
5. Il n’y a aucune autre sortie, à l’exception de la monnaie rendue à l’adresse du séquestre.
6. La transaction comporte une hauteur d’expiration, afin qu’une transaction signée qui n’est jamais minée cesse d’être valide.

Il refuse tout le reste. Zcash Foundation`frost-client` ne montre au signataire que le message encodé en hexadécimal à approuver ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)) ; ces vérifications nécessitent donc un outil qui lit PCZT.

En option, l’arbitre peut signer sa décision (qui est payé, combien et pourquoi) et ne l’envoyer qu’à l’acheteur et au vendeur. Si le mémo du paiement contient le hachage de la décision, la partie gagnante peut ensuite relier la décision à la transaction. La publication de la décision n’est pas l’option par défaut, car une décision publique révélerait qu’il y a eu un litige.

## Limites à connaître

- **Collusion :** deux signataires peuvent envoyer les fonds où ils le souhaitent. L’arbitre et l’une des parties peuvent léser l’autre. Choisissez un arbitre qui aurait quelque chose à perdre et limitez la valeur des accords en fonction de la confiance que vous lui accordez.
- **Génération des clés :** utilisez la génération distribuée de clés (DKG) lorsque c’est possible. Avec un tiers de confiance, celui-ci voit toutes les parts.
- **Disponibilité :** si deux parties disparaissent, les fonds sont bloqués. Les notes protégées n’ont pas de scripts ; il n’existe donc aucun remboursement à échéance, comme « après le bloc N, l’acheteur peut dépenser seul ». La hauteur d’expiration d’une transaction ([ZIP 203](https://zips.z.cash/zip-0203)) rend seulement invalide une transaction non minée après cette hauteur ; elle ne renvoie jamais les fonds. Le délai de verrouillage n’est pas utile non plus : il ne s’applique que par l’intermédiaire des numéros de séquence des entrées transparentes ; une transaction sans entrée transparente est donc définitive, quelle que soit sa durée de verrouillage (voir `IsFinalTx` dans [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) et `Transaction::lock_time` dans [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Sauvegardes :** chaque partie sauvegarde sa part de clé, le paquet de clés publiques du groupe et les éléments de la clé pour lecture seule : `sk` selon ZIP 2005, ou au minimum la clé complète pour lecture seule (`ak`, `nk`, `rivk`). Le paquet de clés publiques ne contient que la clé du groupe et les parts de vérification des signataires. `nk` et `rivk` ne peuvent pas être reconstitués à partir de ce paquet ; sans eux, personne ne peut trouver ni dépenser les notes du séquestre. La clé complète pour lecture seule suffit aujourd’hui à trouver et dépenser les notes, mais elle ne préserve pas la voie de récupération quantique de ZIP 2005, qui nécessite `sk` (ou `qsk`). Lorsque la clé pour lecture seule provient de `zcash-sign` (comme dans la démo predgeAI ci-dessous), elle ne peut pas être recalculée à partir de la clé du groupe ; sauvegardez-la donc. La réparation des parts est une fonctionnalité des bibliothèques Zcash FoundationFROST, et non des outils en ligne de commande : `frost-core` possède un [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) grâce auquel deux signataires aident un troisième à reconstituer une part perdue, et la suite de chiffrement RedPallas dans `reddsa`, utilisée par les outils, expose cette fonctionnalité ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` et `zcash-sign` ne proposent aucune commande à cet effet. La perte de deux parts entraîne la perte des fonds.

## Implémentations

- **[Zcash Foundation FROST outils](https://github.com/ZcashFoundation/frost-tools)** (MIT ou Apache-2.0) : outils de démonstration en ligne de commande : `frost-client` pour générer les clés et signer, `frostd` pour relayer les messages entre les participants et `zcash-sign` pour ajouter une signature FROST à un Orchard ou Ironwood PCZT. La signature Ironwood (v6) a été ajoutée dans [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). Sur un réseau où NU7 est actif, comme le testnet actuel, `zcash-sign` de `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) ne peut pas signer : ses dépendances épinglées ne connaissent pas l’identifiant de branche de consensus NU7 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). La démo predgeAI ci-dessous signe sur le testnet avec ce commit et un [local patch](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) qui la fait passer à la révision librustzcash utilisée par `zcash-devtool` (`eb38d7a`). Seul `sign` fonctionne dans cette version ; ses clés proviennent donc toujours de la version non modifiée `zcash-sign`. Remarque : la génération actuelle des clés de `zcash-sign` ne produit pas de clés ZIP 2005 (`use_qsk`) ; les notes reçues avec ces clés perdent donc la voie de récupération quantique : la clé pour lecture seule est générée avec le constructeur Orchard[`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed` de ](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) (voir [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT) : un prototype de signataire FROST 2 sur 3 pour Ironwood, avec des clés ZIP 2005 et un cosignataire qui vérifie PCZT lui-même. Il comprend une [draft QR protocol spec](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (commencée dans [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) et des [tamper cases](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (ajoutés dans [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)) : un format provisoire que d’autres cosignataires peuvent adopter pour vérifier qu’ils refusent les PCZT falsifiés. Pour l’instant, seuls les cas propres à frost-zec ont été intégrés. Prototype : les parts de clés et `sk` sont stockés sans chiffrement ; n’y conservez donc que de petites sommes. Divulgation : frost-zec est écrit et maintenu par Khadim (OpenPGP-Wallet). Predge, qui exécute la démo predgeAI ci-dessous, n’en est pas l’auteur ; celui-ci a indiqué Predge comme responsable de maintenance des cas de falsification ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), et Predge prépare un cas pour ce projet.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT) : une démo sur testnet avec tiers de confiance pour ce séquestre 2 sur 3, avec des décisions signées de l’arbitre et un transport de messages simulé. La démo est exécutée par Predge, qui joue le rôle d’arbitre. À ne pas utiliser avec des fonds réels.

## Pour en savoir plus

- [ZecHub : FROST](FROST.md)
- [ZecHub : FROST et garde par seuil](FROST_Threshold_Custody.md)
- [ZecHub : Ironwood](Ironwood.md)
- [ZIP 312 : FROST pour les signatures multiples d’autorisation de dépense](https://zips.z.cash/zip-0312)
- [ZIP 2005 : Ironwood recouvrabilité quantique](https://zips.z.cash/zip-2005) (section « Utilisation avec FROST »)
- [Zcash Foundation FROST livre : Zcash détails techniques](https://frost.zfnd.org/zcash/technical-details.html) (dérivation des clés et sauvegardes)
