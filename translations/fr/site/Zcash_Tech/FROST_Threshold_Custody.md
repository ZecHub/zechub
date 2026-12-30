<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST et garde à seuil pour les ZEC protégées

FROST La garde à seuil revient souvent dans les conversations de Zcash, mais le concept n’est pas toujours expliqué en termes simples. Cette page présente ce que cela signifie, dans quels cas vous en avez réellement besoin, les compromis à faire et les outils qui la prennent en charge aujourd’hui. Pour en savoir plus sur la cryptographie sous-jacente, consultez la [FROST page technique](/zcash-tech/frost).

## Quand devriez-vous utiliser la garde à seuil ?

La garde à seuil est pertinente lorsque **la perte d’une seule clé ou d’une seule personne ne devrait pas entraîner la perte des fonds**.

| Situation | Pourquoi la garde à seuil est utile |
|-----------|----------------------------|
| **Trésorerie d’une DAO ou d’une équipe** | Aucun administrateur ne peut retirer les fonds unilatéralement ; un consensus est nécessaire |
| **Exchange ou dépositaire** | Le risque lié aux clés est réparti entre plusieurs zones de sécurité ou employés |
| **Stockage à froid personnel (avec des proches de confiance)** | Configuration 2 sur 3 entre vous et deux proches : si vous décédez ou perdez l’accès, les fonds ne sont pas perdus |
| **Séquestre** | L’acheteur, le vendeur et l’arbitre détiennent chacun une part ; les fonds sont débloqués lorsque deux d’entre eux sont d’accord |
| **Versement de subventions importantes** | À la manière de ZCG : plusieurs signataires indépendants doivent donner leur accord avant le versement |
| **Gestion des clés des développeurs** | Prévenir les menaces internes : aucun ingénieur ne peut à lui seul retirer les fonds d’un protocole |

Vous n’avez probablement **pas** besoin d’une garde à seuil pour un portefeuille personnel que vous contrôlez seul, pour de petites sommes ou dans les situations où la coordination supplémentaire l’emporte sur la réduction du risque.

## Qu’est-ce que FROST en termes simples ?

Imaginez que trois associés détiennent chacun une partie d’une clé. Pour dépenser les fonds de leur portefeuille partagé, deux d’entre eux doivent se mettre d’accord et cosigner. La transaction obtenue est identique à un envoi ordinaire effectué par une seule personne : aucun observateur ne peut savoir, à partir de la blockchain, que plusieurs personnes ont participé.

FROST (**Signatures à seuil Schnorr flexibles et optimisées en nombre de tours**) est le protocole cryptographique qui rend cela possible pour les transactions protégées Zcash. Il a été créé par Chelsea Komlo (Université de Waterloo / Zcash Foundation) et Ian Goldberg.

Les principales propriétés :

- **À seuil** : seuls t signataires sur n doivent participer (p. ex. 2 sur 3, 3 sur 5).
- **Protégé** : fonctionne dans le pool de confidentialité Orchard ; les montants, l’expéditeur et le destinataire restent privés.
- **Indiscernable** : la signature finale ressemble à n’importe quelle autre transaction protégée de Zcash.
- **Non dépositaire** : aucune partie ne détient jamais la clé complète, pas même le coordinateur.

## En quoi cela diffère des signatures multiples transparentes

Zcash prend en charge depuis longtemps les signatures multiples transparentes : plusieurs clés sont nécessaires pour dépenser depuis une adresse t. Mais les signatures multiples transparentes ont un coût important en matière de confidentialité : **la structure multisignature, toutes les clés publiques et tous les signataires sont visibles sur la blockchain**.

FROST résout ce problème en fonctionnant dans le pool protégé :

<div className="hidden md:block">

| | Signatures multiples transparentes | Seuil FROST (protégé) |
|--|---------------------|--------------------------|
| Pool | Transparent (public) | Orchard (protégé) |
| Signataires visibles on-chain | Oui — toutes les clés publiques sont exposées | Non — indiscernable d’une dépense avec un seul signataire |
| Montants visibles | Oui | Non |
| Coordination nécessaire | Script on-chain | Échange de messages hors chaîne |
| Confidentialité | Aucune | Confidentialité totale grâce à la protection |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pool**

Signatures multiples transparentes : Transparent (public)

Seuil FROST (protégé) : Orchard (protégé)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Signataires visibles on-chain**

Signatures multiples transparentes : Oui — toutes les clés publiques sont exposées

Seuil FROST (protégé) : Non — indiscernable d’une dépense avec un seul signataire

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Montants visibles**

Signatures multiples transparentes : Oui

Seuil FROST (protégé) : Non

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coordination nécessaire**

Signatures multiples transparentes : Script on-chain

Seuil FROST (protégé) : Échange de messages hors chaîne

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Confidentialité**

Signatures multiples transparentes : Aucune

Seuil FROST (protégé) : Confidentialité totale grâce à la protection

</div>

</div>

## Fonctionnement d’une session de signature

1. **Configuration (une fois) :** Les n participants exécutent une cérémonie de génération distribuée des clés (DKG). Chacun obtient un fragment privé ; une clé publique partagée est dérivée. Aucune partie ne connaît la clé privée complète.

2. **Coordination des signataires :** Lorsqu’une dépense est nécessaire, un coordinateur (qui peut être l’un des signataires) recueille les engagements des t participants disposés à signer.

3. **Tour 1 :** Chaque signataire participant génère un nonce et diffuse un engagement (public et non sensible).

4. **Tour 2 :** Chaque signataire participant calcule sa signature partielle à l’aide de son fragment privé et la diffuse.

5. **Agrégation :** Le coordinateur combine les t signatures partielles en une seule signature Schnorr finale, indiscernable on-chain d’une signature produite par une seule partie.

6. **Diffusion :** La transaction est diffusée normalement sur le réseau Zcash.

Si un signataire transmet une signature partielle invalide, le protocole l’identifie et interrompt la procédure (il est exclu des sessions ultérieures). La coordination se déroule hors chaîne : la blockchain ne voit que la transaction finale.

## Choisir votre seuil

| Configuration | Résilience | Risque |
|-------|-----------|------|
| 1 sur 1 | Aucune résilience — point de défaillance unique | Perte de la clé = perte définitive |
| 2 sur 2 | Les deux signataires doivent être présents — aucune tolérance aux pannes | Indisponibilité d’un signataire = fonds bloqués |
| 2 sur 3 | Un fragment peut être perdu ou indisponible | Marge de sécurité inférieure à celle d’une configuration 3 sur 5 |
| 3 sur 5 | Deux fragments peuvent être perdus ; sécurité élevée | Coordination plus complexe |
| 3 sur 7 | Niveau institutionnel ; tolère deux défaillances | Coût de coordination élevé |

Pour la plupart des équipes, un bon point de départ pratique est une configuration **2 sur 3** (résiliente, coordination minimale) ou **3 sur 5** (institutionnelle, sécurité renforcée).

## Compromis et limites

- **Coordination supplémentaire.** Les signataires doivent être en ligne simultanément (ou presque) pour terminer un tour de signature. Si vos t signataires se trouvent dans différents fuseaux horaires ou disposent de connexions peu fiables, les dépenses nécessitent une coordination dont vous n’auriez pas besoin avec un portefeuille individuel.
- **Impossible de signer si le quorum n’est pas disponible.** Si un nombre suffisant de détenteurs de clés est indisponible (maladie, déplacement, absence de réponse), les fonds ne peuvent temporairement pas être dépensés. Choisissez soigneusement votre seuil et le nombre de parts : une configuration 2 sur 3 est plus résiliente qu’une configuration 2 sur 2.
- **Cérémonie de génération des clés.** La mise en place de FROST nécessite une cérémonie de génération distribuée des clés (DKG), à laquelle les n participants doivent prendre part en ligne en même temps. Cet événement n’a lieu qu’une seule fois, mais il faut procéder avec soin : si les participants sont compromis pendant la DKG, la sécurité est affaiblie.
- **Les outils sont encore en développement.** FROST pour les Zcash protégées est relativement récent. FROST est une norme publiée ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), juin 2024), mais les intégrations dans les portefeuilles sont limitées. Attendez-vous à quelques imperfections par rapport à un portefeuille standard à clé unique.
- **Complexité de la récupération.** La perte d’un fragment n’est pas une catastrophe (c’est tout l’intérêt du seuil), mais les plans de récupération doivent être documentés à l’avance. Qui détient les sauvegardes ? Que se passe-t-il si deux fragments sont perdus en même temps ?

## Qui utilise FROST ?

<div className="hidden md:block">

| Projet | Description | Utilité |
| --- | --- | --- |
| **[ZF FROST bibliothèques](https://frost.zfnd.org)** | Rust implémentations de [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) maintenues par la Zcash Foundation et documentées dans le livre ZF FROST. | Implémentation de référence pour le développement et les tests |
| **[Zkool](https://hhanh00.github.io/zkool2)** | Comptes protégés à signatures multiples basés sur FROST, avec génération distribuée des clés et sans coordinateur centralisé. La relève maintenue de Ywallet. Consultez le [Zkool guide des signatures multiples](/guides/zkool-multisig). | Expérimenter les signatures multiples avec un portefeuille |
| **[Ywallet démo FROST](/guides/ywallet-frost-demo)** | Une première intégration de FROST. Ywallet n’est plus maintenu et ne sera pas mis à jour pour Ironwood. | Pour se documenter uniquement |
| **Coinbase (hors de Zcash)** | Une implémentation FROST en production pour leurs systèmes de signature à seuil, pour Bitcoin, dont l’étape de prétraitement a été supprimée et où le rôle d’agrégateur est partagé entre tous les participants. | La preuve que ce modèle fonctionne à l’échelle de la production |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[ZF FROST bibliothèques](https://frost.zfnd.org)**

Rust implémentations de [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) maintenues par la Zcash Foundation et documentées dans le livre ZF FROST.

*Implémentation de référence pour le développement et les tests.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

Comptes protégés à signatures multiples basés sur FROST, avec génération distribuée des clés et sans coordinateur centralisé. La relève maintenue de Ywallet. Consultez le [Zkool guide des signatures multiples](/guides/zkool-multisig).

*Expérimenter les signatures multiples avec un portefeuille.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Ywallet démo FROST](/guides/ywallet-frost-demo)**

Une première intégration de FROST. Ywallet n’est plus maintenu et ne sera pas mis à jour pour Ironwood.

*Pour se documenter uniquement.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (hors de Zcash)**

Une implémentation FROST en production pour leurs systèmes de signature à seuil, pour Bitcoin, dont l’étape de prétraitement a été supprimée et où le rôle d’agrégateur est partagé entre tous les participants.

*La preuve que ce modèle fonctionne à l’échelle de la production.*

</div>

</div>

## Pages connexes

- [FROST, analyse technique approfondie](/zcash-tech/frost) : le protocole lui-même (DKG, tours de signature, preuves de sécurité).
- [Ywallet FROST guide de la démo](/guides/ywallet-frost-demo) : pour se documenter uniquement, Ywallet n’est plus maintenu.
- [Viewing Keys](/zcash-tech/viewing-keys) : accès en lecture seule aux adresses protégées, complémentaire à la garde à seuil.
- [Zcash actifs protégés](/zcash-tech/zcash-shielded-assets) : FROST constitue également une infrastructure de clés pour l’émission de ZSA.

## Ressources

- [FROST article de recherche (Komlo et Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591 : le protocole FROST (IETF, juin 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Zcash Foundation implémentation FROST](https://frost.zfnd.org)
- [Chelsea Komlo — Que sont les signatures à seuil ? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Signatures numériques à seuil](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Signatures à seuil asynchrones robustes Schnorr (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
