# Signature à froid protégée

> **Idée clé :** un portefeuille compagnon voit ce dont il a besoin pour créer et surveiller une transaction protégée. Seul le portefeuille matériel détient le pouvoir d’approuver une dépense. C’est tout l’intérêt de la signature à froid protégée.

## En bref

- La signature à froid conserve la clé de dépense sur un portefeuille matériel et permet à un portefeuille compagnon en ligne de s’occuper de tout le reste.
- Le portefeuille compagnon détient une clé pour lecture seule (UFVK). Il peut voir votre activité protégée et préparer des transactions, mais il ne peut pas signer une dépense.
- Les transactions circulent entre les deux sous la forme d’un PCZT (Partially Created Zcash Transaction). L’appareil le vérifie, le signe et le renvoie.
- Aujourd’hui, la signature à froid protégée fonctionne avec Ledger, Keystone et Hito, et tous trois s’adaptent à Ironwood.

## État selon l’appareil

| Appareil | Compagnon | Lien vers le compagnon | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop ; l’ancienne application Zondax est en cours de retrait | USB ou Bluetooth | Ironwood uniquement |
| Keystone 3 Pro | Zodl, Vizor, Noir | Codes QR (isolé du réseau) | Micrologiciel 3.0.2 ou version ultérieure |
| Hito | Le portefeuille Android de Hito | Codes QR et Bluetooth | En développement |

## Pourquoi le travail est réparti

Une transaction protégée est plus complexe qu’une transaction transparente. Elle implique des notes, des nullifiers, des preuves à divulgation nulle de connaissance et des signatures. Un portefeuille matériel dispose de peu de mémoire et de puissance de calcul ; il ne devrait donc pas tout faire. La signature à froid répartit le travail en fonction de ce qui doit être fiable :

| Étape | Rôle | Où elle s’exécute |
|---|---|---|
| Construction | Choisit les notes à dépenser, définit les entrées, les sorties et les frais, puis dérive les nullifiers | Portefeuille compagnon |
| Génération de preuve | Génère la preuve à divulgation nulle de connaissance (Halo 2 pour Orchard et Ironwood, Groth16 pour Sapling) | Portefeuille compagnon |
| Signature | Produit la signature qui autorise la dépense | Portefeuille matériel |

La génération de preuve et la signature sont deux choses différentes. Une preuve montre que la transaction respecte les règles du protocole. Une signature montre que le propriétaire approuve ce transfert précis. La génération de preuve est coûteuse et ne nécessite aucune autorité secrète. La signature est peu coûteuse et nécessite la clé de dépense ; c’est pourquoi elle doit être effectuée sur l’appareil.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Clés : ce que le compagnon peut et ne peut pas détenir

Chaque pool protégé dérive ses clés sous forme d’arbre à partir d’une racine unique. Le pouvoir de dépenser et la capacité de consulter sont deux branches distinctes, et la dérivation ne fonctionne que dans un sens : une clé pour lecture seule ne peut pas être reconvertie en clé de dépense.

- **Clé de dépense.** Autorise les dépenses. Avec la signature à froid, elle reste dans le portefeuille matériel et n’est jamais exportée.
- **Clé complète pour lecture seule (FVK), partagée sous forme d’Unified Full Viewing Key (UFVK).** Dérivée de la clé de dépense. Elle permet aux logiciels de détecter et de déchiffrer l’activité protégée du portefeuille, y compris les paiements sortants, et de calculer les soldes. Elle ne peut pas autoriser une dépense.
- **Adresses diversifiées.** De nombreuses adresses impossibles à relier partagent une même clé pour lecture seule ; en générer davantage n’augmente donc pas le travail d’analyse.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Key derivation in Sapling and Orchard: a spending key branches into a spend-authorizing key and a full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash sépare déjà les deux au niveau du protocole ; les fabricants de portefeuilles matériels s’appuient donc sur la structure existante au lieu d’en inventer une nouvelle.

> **Mise en garde concernant la confidentialité.** Un portefeuille compagnon qui détient l’UFVK ne peut pas voler vos fonds, mais il peut voir toute votre activité protégée. Il possède le pouvoir de consulter, et pas seulement l’accès à des « informations publiques ». Installez des logiciels compagnons auxquels vous faites confiance.

## Isolation des clés

L’isolation des clés signifie que les clés pouvant autoriser une dépense ne quittent jamais le portefeuille matériel. Si l’ordinateur ou le téléphone qui exécute le portefeuille compagnon est compromis, un attaquant peut être en mesure d’observer vos activités ou de modifier une transaction non signée avant qu’elle ne soit signée, mais il ne peut pas extraire la clé de dépense de l’appareil. C’est pourquoi l’appareil doit vous montrer ce qu’il s’apprête à signer et le vérifier lui-même, au lieu de signer tout ce que le compagnon lui envoie.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Key isolation: the companion wallet prepares the transaction, and only the hardware wallet can sign it" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT : le format de transfert

PCZT signifie Partially Created Zcash Transaction. Il s’agit d’un conteneur standard qui transporte une transaction entre les participants chargés de la construire, afin qu’un ordinateur puissant puisse assembler et prouver la transaction, tandis qu’un appareil aux ressources limitées se contente de la vérifier et de la signer.

| # | Rôle | Fonction |
|---|---|---|
| 1 | Créateur | Commence le PCZT avec des données globales telles que la version de la transaction, l’identifiant de la branche consensus et les indicateurs de pool |
| 2 | Constructeur | Ajoute les entrées et sorties prévues dans les pools transparent, Sapling, Orchard ou Ironwood |
| 3 | Finaliseur des entrées-sorties | Déclare que les entrées et les sorties sont complètes, calcule les données de signature d’engagement et signe les dépenses fictives lorsque nécessaire |
| 4 | Metteur à jour | Ajoute le contexte nécessaire aux rôles ultérieurs, par exemple les clés pour lecture seule, les ancres et les témoins Merkle |
| 5 | Générateur de preuve et signataire | Génèrent la preuve et les signatures. Dans les versions actuelles de PCZT, ces deux rôles sont indépendants et peuvent s’exécuter à la suite ou en parallèle |
| 6 | Combinateur | Fusionne les PCZT lorsque différents appareils travaillent sur la même transaction |
| 7 | Finaliseur de dépense et extracteur | Vérifie que tous les éléments requis sont présents, supprime les données intermédiaires et produit la transaction finale prête à être diffusée |

Un signataire ne peut pas accepter un bloc de données arbitraire et le signer. Il lui faut suffisamment de données pour confirmer que ce qu’il signe correspond à ce que vous souhaitez approuver, notamment les montants et les adresses des destinataires, tout en respectant des limites strictes de mémoire et de taille du micrologiciel. Déléguer la génération de preuve signifie également que le générateur voit les valeurs des notes, les destinataires et les engagements, même s’il n’acquiert jamais le pouvoir de dépenser.

Deux propositions visent à répondre à la même contrainte de différentes manières : une subvention de recherche consacrée à un pipeline de génération de preuve à temps constant pour les portefeuilles matériels open source ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) et le projet proposé [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), un signataire open source isolé du réseau qui transmet un PCZT à travers une séparation réseau. Il s’agit de propositions, et non de produits commercialisés.

Une proposition de juin 2026 visant à créer une suite de tests d’interopérabilité PCZT commune n’a pas été financée par Zcash Community Grants ; il n’existe donc aujourd’hui aucune suite de tests commune aux différentes implémentations ([forum thread](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Les appareils Ledger sont dotés d’un élément sécurisé qui isole les éléments cryptographiques de l’hôte. Un appareil Ledger nécessite une application pour chaque monnaie, et Zcash en a eu deux.

**Ancienne application : Zondax « Zcash Shielded ».** Créée par Zondax, un développeur tiers, et utilisée avec des portefeuilles compagnons comme Zkool. Ledger a annoncé qu’elle cesserait de la proposer le 5 novembre 2026 et a demandé aux utilisateurs de déplacer leurs fonds avant cette date. Consultez les pages d’assistance de Ledger pour connaître son état actuel.

**Prise en charge native : Ledger Wallet Desktop.** Depuis septembre 2026, Ledger Wallet Desktop prend directement en charge les Zcash protégés, chaque transfert étant approuvé sur l’appareil Ledger. Cette prise en charge concerne uniquement les ZEC détenus dans Ironwood. L’application n’affiche ni ne gère les fonds Orchard ou Sapling. D’après la page d’origine, il faut utiliser Ledger Wallet Desktop 4.21 ou une version ultérieure et l’application pour appareil Zcash 3.9.4 ou une version ultérieure. L’application prend en charge les transferts protégés vers des adresses protégées, la protection, la déprotection et les mémos. Les ZEC protégés ne sont pas encore disponibles dans l’application mobile de Ledger.

**Ce qui quitte l’appareil.** L’application Ledger Zcash peut exporter une clé pour lecture seule, sous forme d’UFVK ou de Orchard FVK. Elle ne dispose d’aucune fonction permettant de renvoyer la clé de dépense. L’ordinateur stocke l’UFVK pour synchroniser le portefeuille et suivre le solde. L’appareil produit la signature autorisant la dépense, et l’hôte ne reçoit que cette signature. L’hôte se charge de la génération de preuve, de la signature d’engagement et de l’assemblage final.

**Compatibilité des comptes.** L’ancienne application utilisait un schéma de dérivation différent pour les comptes protégés ; ses comptes Sapling ne peuvent donc pas être simplement reproduits par la nouvelle application. C’est pourquoi le retrait de l’ancienne application concerne toutes les personnes qui l’ont utilisée.

**Zkool.** Zkool succède à Ywallet, qui ne recevait plus de mises à jour, et s’appuyait sur l’application Zondax pour communiquer avec les appareils Ledger. Les sources que j’ai pu consulter ne précisent pas comment Zkool se connectera aux appareils Ledger une fois l’ancienne application retirée.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone and Hito: what the companion receives and what stays on the device" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone est un portefeuille matériel isolé du réseau : il échange des données avec le compagnon uniquement par codes QR, jamais par câble ou liaison sans fil pendant la signature.

Lorsque vous connectez Keystone à un portefeuille compagnon tel que Zodl (anciennement Zashi), l’UFVK est transférée de Keystone vers l’application. Celle-ci s’en sert pour repérer les transactions protégées entrantes, calculer les soldes et consulter l’activité protégée. La phrase de récupération et les clés de dépense restent dans Keystone, et aucune donnée quittant l’appareil ne suffit à transférer des fonds. C’est pourquoi cette association constitue un stockage à froid protégé.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone sends its viewing key to the companion app as a QR code" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Pour dépenser, le compagnon construit la transaction et affiche un code QR non signé. Keystone le scanne, l’analyse, affiche les détails sur son écran pour que vous puissiez les vérifier, signe la transaction et renvoie le résultat signé sous forme de code QR que l’application peut diffuser.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone spending flow: unsigned QR to the device, signed QR back to the app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Pour Ironwood, le guide de migration de Keystone exige un micrologiciel 3.0.2 ou une version ultérieure sur le Keystone 3 Pro, qui correspond au micrologiciel Cypherpunk. Une fois cette version installée, vous ne pouvez pas revenir au micrologiciel Multi-Coin ou Bitcoin-Only. Le micrologiciel 3.0.2 ajoute la signature PCZT par lots pour Zcash. Le guide mentionne Zodl 3.9.0 ou une version ultérieure, Vizor 0.0.39 ou une version ultérieure et Noir comme compagnons, et précise que les fonds Orchard n’expirent pas et qu’il n’y a pas de date limite pour la migration. Consultez le guide de migration Keystone[Ironwood de ](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito suit un modèle similaire, mais est livré avec son propre portefeuille Android. Lors de l’ajout du compte matériel, l’application reçoit l’UFVK, l’adresse unifiée, l’empreinte de la phrase de récupération ZIP-32 et le réseau. L’empreinte de la phrase de récupération sert uniquement à identifier chaque compte et ne donne aucun pouvoir de dépense. L’application ne reçoit jamais la phrase de récupération ni les clés de dépense.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito onboarding: the Android app receives the viewing key, address, seed fingerprint and network" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

D’après les étapes de développement publiées par Hito, le processus de création du PCZT non signé, de son exportation, de sa signature hors ligne et de la réimportation du PCZT signé est opérationnel, avec le transfert Bluetooth et l’exportation du PCZT signé par code QR BBQr. Le micrologiciel stable et une diffusion plus large étaient encore en cours au moment de la dernière révision de cette page.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito signing flow: the app creates the PCZT, Hito signs offline, the app imports the signed PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ce que Ironwood a changé pour les signataires

Ironwood (NU6.3) a été activé le 28 juillet 2026 au bloc 3 428 143. Il s’agit d’un nouveau pool protégé fondé sur le protocole Orchard, doté de son propre arbre d’engagements, de son ensemble de nullifiers et de son pool de valeur. Orchard est devenu réservé aux dépenses ; les nouveaux fonds protégés sont donc envoyés vers Ironwood. Consultez [Ironwood](/zcash-tech/ironwood) pour en savoir plus.

Pour les portefeuilles matériels, cela signifie que :

- **Les clés pour lecture seule restent utilisables.** [ZIP 326](https://zips.z.cash/zip-0326) associe un récepteur et sa clé entrante pour lecture seule au protocole Orchard plutôt qu’à un seul pool ; la même clé déchiffre donc les notes Orchard et Ironwood. Les portefeuilles et les appareils devaient néanmoins être mis à jour pour prendre en charge le nouveau pool.
- **Une nouvelle version de PCZT.** D’après la page d’origine, Ironwood a ajouté PCZT v2 avec un ensemble Ironwood distinct, des transactions de version 6 et un nouveau sighash. Dans ce sighash, les ancres Orchard et Ironwood sont exclues ; l’appareil doit donc recalculer lui-même le sighash au lieu de faire confiance à ce que le compagnon dit qu’il approuve. Le modèle d’isolation reste inchangé : l’appareil ne renvoie toujours que la signature autorisant la dépense.
- **La migration nécessite de nombreuses signatures.** Le montant transféré entre les pools est public ; les portefeuilles peuvent donc répartir une migration en plusieurs transactions au fil du temps. C’est pourquoi la signature PCZT par lots est importante pour les portefeuilles matériels. Le guide de Keystone décrit l’option « Migrer en préservant la confidentialité » de Zodl, qui répartit le solde en montants standard et étale la diffusion des transactions. Il précise également qu’une migration de la totalité du solde en une seule transaction révèle le montant total.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="How hardware wallet support moved from Sapling to Orchard to Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Questions fréquentes

<FaqItem q="Can the companion wallet spend my funds?">

Non. Il détient une clé pour lecture seule, qui permet de voir l’activité, mais pas de créer la signature autorisant la dépense. Seul le portefeuille matériel le peut.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Oui. Une UFVK expose toute l’activité protégée des pools qu’elle couvre, y compris les paiements sortants. La signature à froid protège vos fonds, mais pas votre confidentialité vis-à-vis de l’application compagnon.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Un attaquant pourrait observer vos activités ou modifier une transaction non signée. L’écran de l’appareil vous protège : vérifiez-y le montant et le destinataire, car l’appareil vérifie et signe la transaction de manière autonome.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

La génération de preuves protégées nécessite davantage de mémoire et de puissance de calcul que n’en possède un appareil de signature. Comme la génération de preuve ne nécessite aucune autorité secrète, le compagnon s’en charge et l’appareil se contente de signer.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Si vous avez utilisé l’ancienne application Zondax « Zcash Shielded », Ledger a indiqué qu’elle cesserait de la proposer le 5 novembre 2026 et a conseillé de déplacer les fonds avant cette date. Ledger Wallet Desktop prend uniquement en charge Ironwood ZEC ; consultez donc les pages d’assistance de Ledger avant de déplacer des fonds Sapling ou Orchard.

</FaqItem>

## Ressources

- [Keystone : guide de migration Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger : comment utiliser votre solde privé ZEC dans Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Une voie à suivre pour Ledger et Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood : portefeuilles et bibliothèques mis à jour (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito demande de subvention pour portefeuille matériel (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Pages connexes

- [Clés pour lecture seule](/zcash-tech/viewing-keys) - ce qu’une clé pour lecture seule peut et ne peut pas faire
- [Ironwood](/zcash-tech/ironwood) - le pool dont l’adoption a changé la prise en charge des portefeuilles matériels
- [Halo](/zcash-tech/halo) - le système de preuve à la base de Orchard et Ironwood
- [Zcash Synchronisation du portefeuille](/zcash-tech/zcash-wallet-syncing) - comment un portefeuille compagnon retrouve vos notes
