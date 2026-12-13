# Signature à froid protégée

> **Idée clé :** un portefeuille compagnon voit ce dont il a besoin pour construire et suivre une transaction protégée. Seul le portefeuille matériel détient l’autorité nécessaire pour approuver une dépense. C’est tout l’intérêt de la signature à froid protégée.

## En bref

- La signature à froid conserve la clé de dépense sur un portefeuille matériel et permet à un portefeuille compagnon connecté de gérer tout le reste.
- Le compagnon détient une clé pour lecture seule (UFVK). Il peut voir vos activités protégées et préparer des transactions, mais il ne peut pas signer une dépense.
- Les transactions circulent entre les deux sous la forme d’un PCZT (Partially Created Zcash Transaction). L’appareil le vérifie, le signe et le renvoie.
- Aujourd’hui, la signature à froid protégée fonctionne avec Ledger, Keystone et Hito, et les trois s’adaptent à Ironwood.

## État des lieux par appareil

| Appareil | Compagnon | Lien avec le compagnon | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop ; l’ancienne application Zondax est en cours de retrait | USB ou Bluetooth | Ironwood uniquement |
| Keystone 3 Pro | Zodl, Vizor, Noir | Codes QR (isolé du réseau) | Micrologiciel 3.0.2 ou ultérieur |
| Hito | Le portefeuille Android propre à Hito | Codes QR et Bluetooth | En développement |

## Pourquoi le travail est réparti

Une transaction protégée est plus complexe qu’une transaction transparente. Elle fait intervenir des notes, des nullifiers, des preuves à divulgation nulle de connaissance et des signatures. La mémoire et la puissance de calcul d’un portefeuille matériel étant limitées, il ne devrait pas tout faire. La signature à froid répartit le travail selon les éléments auxquels il faut faire confiance :

| Étape | Fonction | Où elle s’exécute |
|---|---|---|
| Construction | Sélectionne les notes à dépenser, définit les entrées, les sorties et les frais, calcule les nullifiers | Portefeuille compagnon |
| Génération de preuves | Génère la preuve à divulgation nulle de connaissance (Halo 2 pour Orchard et Ironwood, Groth16 pour Sapling) | Portefeuille compagnon |
| Signature | Produit la signature qui autorise la dépense | Portefeuille matériel |

La génération de preuves et la signature sont deux opérations différentes. Une preuve démontre que la transaction respecte les règles du protocole. Une signature montre que le propriétaire approuve ce transfert précis. La génération de preuves est coûteuse et ne nécessite aucune autorité secrète. La signature est peu coûteuse et nécessite la clé de dépense, c’est pourquoi elle doit être effectuée sur l’appareil.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Clés : ce que le compagnon peut ou ne peut pas détenir

Chaque pool protégé dérive ses clés comme un arbre à partir d’une racine unique. L’autorité de dépense et la capacité de consultation sont deux branches distinctes, et la dérivation ne se fait que dans un sens : une clé pour lecture seule ne peut pas être reconvertie en clé de dépense.

- **Clé de dépense.** Autorise les dépenses. Avec la signature à froid, elle reste dans le portefeuille matériel et n’est jamais exportée.
- **Clé pour lecture seule complète (FVK), partagée sous forme d’une Full Viewing Key unifiée (UFVK).** Dérivée de la clé de dépense. Elle permet au logiciel de détecter et de déchiffrer les activités protégées du portefeuille, y compris les paiements sortants, et de calculer les soldes. Elle ne peut pas autoriser de dépense.
- **Adresses diversifiées.** De nombreuses adresses impossibles à relier partagent une même clé pour lecture seule ; en générer davantage n’augmente donc pas le travail d’analyse.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Dérivation de clés dans Sapling et Orchard : une clé de dépense se divise en une clé qui autorise les dépenses et une clé pour lecture seule complète" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash sépare déjà les deux au niveau du protocole. Les fabricants de portefeuilles matériels peuvent donc s’appuyer sur la structure existante au lieu d’en inventer une nouvelle.

> **Précaution relative à la confidentialité.** Un portefeuille compagnon qui détient l’UFVK ne peut pas voler vos fonds, mais il peut voir toutes vos activités protégées. Il dispose d’une autorité de consultation, et pas seulement d’« informations publiques ». Installez un logiciel compagnon auquel vous faites confiance.

## Isolation des clés

L’isolation des clés signifie que les clés pouvant autoriser une dépense ne quittent jamais le portefeuille matériel. Si l’ordinateur ou le téléphone qui exécute le portefeuille compagnon est compromis, un attaquant peut éventuellement observer vos activités ou modifier une transaction non signée avant sa signature, mais il ne peut pas extraire la clé de dépense de l’appareil. C’est pourquoi l’appareil doit vous montrer ce qu’il s’apprête à signer et le vérifier lui-même, au lieu de signer tout ce que lui envoie le compagnon.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Isolation des clés : le portefeuille compagnon prépare la transaction, et seul le portefeuille matériel peut la signer" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT : le format de transmission

PCZT signifie Partially Created Zcash Transaction. Il s’agit d’un conteneur standard qui transporte une transaction entre les participants qui la construisent. Un ordinateur puissant peut ainsi assembler et prouver la transaction, tandis qu’un appareil aux capacités limitées se contente de la vérifier et de la signer.

| # | Rôle | Fonction |
|---|---|---|
| 1 | Créateur | Démarre le PCZT avec des données globales comme la version de la transaction, l’identifiant de branche du consensus et les indicateurs de pool |
| 2 | Constructeur | Ajoute les entrées et les sorties prévues dans les pools transparent, Sapling, Orchard ou Ironwood |
| 3 | Finaliseur des entrées-sorties | Déclare les entrées et les sorties complètes, calcule les données de signature de liaison et signe les dépenses fictives lorsque nécessaire |
| 4 | Metteur à jour | Ajoute le contexte nécessaire aux rôles suivants, comme les clés pour lecture seule, les ancres et les témoins Merkle |
| 5 | Générateur de preuves et signataire | Génèrent la preuve et les signatures. Dans les versions actuelles de PCZT, ces deux rôles sont indépendants et peuvent s’exécuter à la suite ou en parallèle |
| 6 | Combinateur | Fusionne les PCZT lorsque différents appareils interviennent sur la même transaction |
| 7 | Finaliseur des dépenses et extracteur | Vérifie que tous les éléments nécessaires sont présents, retire les données intermédiaires et produit la transaction finale prête à être diffusée |

Un signataire ne peut pas accepter un bloc de données arbitraire et le signer. Il a besoin de suffisamment d’informations pour confirmer que ce qu’il signe correspond à ce que vous comptez approuver, notamment les montants et les adresses des destinataires, tout en respectant des limites strictes de mémoire et de taille du micrologiciel. Déléguer la génération de preuves signifie également que le générateur de preuves voit les valeurs des notes, les destinataires et les engagements, même s’il n’acquiert jamais l’autorité de dépenser.

Deux propositions visent la même contrainte de deux manières différentes : une subvention de recherche pour une chaîne de génération de preuves à temps constant destinée aux portefeuilles matériels open source ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) et le projet [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), un signataire open source isolé du réseau qui transmet un PCZT à travers une séparation réseau. Il s’agit de propositions, pas de produits commercialisés.

Une proposition de juin 2026 visant à créer une suite de tests d’interopérabilité partagée pour PCZT n’a pas été financée par Zcash Community Grants. Il n’existe donc aujourd’hui aucune suite de tests commune aux différentes implémentations ([fil de discussion sur le forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Les appareils Ledger sont dotés d’un Secure Element qui isole les éléments de clé de l’hôte. Un appareil Ledger nécessite une application pour chaque cryptomonnaie, et Zcash en a proposé deux.

**Ancienne application : Zondax « Zcash Shielded ».** Développée par Zondax, un développeur tiers, elle était utilisée avec des portefeuilles compagnons tels que Zkool. Ledger a annoncé qu’elle cesserait de la proposer le 5 novembre 2026 et a demandé aux utilisateurs de transférer leurs fonds avant cette date. Consultez les pages d’assistance de Ledger pour connaître son état actuel.

**Prise en charge native : Ledger Wallet Desktop.** Depuis septembre 2026, Ledger Wallet Desktop prend directement en charge les Zcash protégés, chaque transfert étant approuvé sur l’appareil Ledger. Cette prise en charge concerne uniquement les ZEC détenus dans Ironwood. L’application n’affiche ni ne gère les fonds Orchard ou Sapling. Selon la page d’origine, elle nécessite Ledger Wallet Desktop 4.21 ou une version ultérieure et l’application pour appareil Zcash 3.9.4 ou une version ultérieure. Elle prend en charge les transferts protégés à protégés, la protection, la déprotection et les mémos. Les ZEC protégés ne sont pas encore pris en charge dans l’application mobile de Ledger.

**Données qui quittent l’appareil.** L’application Ledger Zcash peut exporter une clé pour lecture seule, soit une UFVK, soit une Orchard FVK. Elle ne dispose d’aucune fonction permettant de renvoyer la clé de dépense. L’ordinateur conserve l’UFVK pour synchroniser le portefeuille et suivre son solde. L’appareil produit la signature autorisant la dépense, et l’hôte ne reçoit que cette signature. L’hôte gère la génération de preuves, la signature de liaison et l’assemblage final.

**Compatibilité des comptes.** L’ancienne application utilisait un schéma de dérivation différent pour les comptes protégés ; ses comptes Sapling ne peuvent donc pas être recréés tels quels dans la nouvelle application. C’est pourquoi le retrait de l’ancienne application concerne tous ceux qui l’ont utilisée.

**Zkool.** Zkool succède à Ywallet, qui ne recevait plus de mises à jour, et s’appuyait sur l’application Zondax pour communiquer avec les appareils Ledger. Les sources que j’ai pu consulter ne précisent pas comment Zkool se connectera aux appareils Ledger une fois l’ancienne application retirée.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone et Hito : ce que le compagnon reçoit et ce qui reste sur l’appareil" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone est un portefeuille matériel isolé du réseau : pendant la signature, il échange des données avec le compagnon uniquement par codes QR, jamais par câble ou liaison sans fil.

Lorsque vous connectez Keystone à un portefeuille compagnon tel que Zodl (anciennement Zashi), l’UFVK est transférée de Keystone vers l’application. Celle-ci l’utilise pour trouver les transactions protégées entrantes, calculer les soldes et consulter les activités protégées. La graine et les clés de dépense restent dans Keystone, et aucune donnée quittant l’appareil ne suffit pour déplacer les fonds. C’est pourquoi cette association constitue un stockage à froid protégé.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone envoie sa clé pour lecture seule à l’application compagnon sous forme de code QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Pour dépenser, le compagnon construit la transaction et affiche un code QR non signé. Keystone le scanne, l’analyse, affiche les détails sur son écran pour que vous puissiez les vérifier, signe la transaction et renvoie le résultat signé sous forme de code QR que l’application pourra diffuser.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Flux de dépense avec Keystone : le code QR non signé est envoyé à l’appareil, puis le code QR signé revient à l’application" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Pour Ironwood, le guide de migration de Keystone exige le micrologiciel 3.0.2 ou une version ultérieure sur le Keystone 3 Pro, qui correspond au micrologiciel Cypherpunk. Une fois ce micrologiciel installé, vous ne pouvez pas revenir au micrologiciel Multi-Coin ou Bitcoin-Only. Le micrologiciel 3.0.2 ajoute la signature par lot des PCZT pour Zcash. Le guide cite Zodl 3.9.0 ou une version ultérieure, Vizor 0.0.39 ou une version ultérieure, ainsi que Noir parmi les compagnons. Il précise que les fonds Orchard n’expirent pas et qu’il n’y a pas de date limite de migration. Consultez le [Ironwoodguide de migration](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07) de Keystone.

## Hito

Hito suit un modèle similaire, mais est livré avec son propre portefeuille Android. Lors de la configuration du compte matériel, l’application reçoit l’UFVK, l’adresse unifiée, l’empreinte de graine ZIP-32 et le réseau. L’empreinte de graine permet uniquement d’identifier les comptes et ne confère aucune capacité de dépense. L’application ne reçoit jamais la graine ni les clés de dépense.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Configuration de Hito : l’application Android reçoit la clé pour lecture seule, l’adresse, l’empreinte de graine et le réseau" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Selon les étapes de développement publiées par Hito, le flux de création de la transaction PCZT non signée, de son exportation, de sa signature hors ligne et de la réimportation de la transaction PCZT signée est opérationnel. Il prend en charge le transport Bluetooth et l’exportation par code QR BBQr de la transaction PCZT signée. Lors de la dernière révision de cette page, le micrologiciel stable et une diffusion plus large étaient encore en cours de préparation.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Flux de signature avec Hito : l’application crée le PCZT, Hito le signe hors ligne, puis l’application importe le PCZT signé" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ce que Ironwood a changé pour les signataires

Ironwood (NU6.3) a été activé le 28 juillet 2026 au bloc 3 428 143. Il s’agit d’un nouveau pool protégé fondé sur le protocole Orchard, doté de son propre arbre d’engagements, de son ensemble de nullifiers et de son pool de valeur. Orchard est devenu réservé aux dépenses ; les nouveaux fonds protégés sont donc envoyés vers Ironwood. Consultez [Ironwood](/zcash-tech/ironwood) pour en savoir plus.

Pour les portefeuilles matériels, cela signifie que :

- **Les clés pour lecture seule restent fonctionnelles.** [ZIP 326](https://zips.z.cash/zip-0326) associe un récepteur et sa clé pour lecture seule entrante au protocole Orchard plutôt qu’à un pool particulier. La même clé déchiffre donc les notes Orchard et Ironwood. Les portefeuilles et les appareils devaient tout de même être mis à jour pour gérer le nouveau pool.
- **Une nouvelle version de PCZT.** Selon la page d’origine, Ironwood a ajouté PCZT v2 avec un lot Ironwood distinct, des transactions de version 6 et un nouveau sighash. Dans ce sighash, les ancres Orchard et Ironwood sont exclues ; l’appareil doit donc recalculer lui-même le sighash au lieu de faire confiance au compagnon lorsqu’il indique ce qu’il approuve. Le modèle d’isolation reste inchangé : l’appareil ne renvoie toujours que la signature autorisant la dépense.
- **La migration nécessite de nombreuses signatures.** Le montant transféré entre les pools est public ; les portefeuilles peuvent donc répartir une migration sur plusieurs transactions au fil du temps. C’est pourquoi la signature par lot des PCZT est importante pour les portefeuilles matériels. Le guide de Keystone décrit l’option « Migrer en protégeant la confidentialité » de Zodl, qui répartit le solde en montants standards et échelonne les diffusions. Il précise qu’une migration de la totalité du solde en une seule transaction révèle le montant total.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Évolution de la prise en charge des portefeuilles matériels, de Sapling à Orchard puis à Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Questions fréquentes

<FaqItem q="Le portefeuille compagnon peut-il dépenser mes fonds ?">

Non. Il détient une clé pour lecture seule, qui permet de voir les activités, mais pas de créer la signature autorisant une dépense. Seul le portefeuille matériel le peut.

</FaqItem>

<FaqItem q="Le portefeuille compagnon peut-il voir mon solde et mes transactions ?">

Oui. Une UFVK révèle toutes les activités protégées des pools qu’elle couvre, y compris les paiements sortants. La signature à froid protège vos fonds, mais pas votre confidentialité vis-à-vis de l’application compagnon.

</FaqItem>

<FaqItem q="Que se passe-t-il si mon ordinateur est infecté par un logiciel malveillant ?">

Un attaquant pourrait observer vos activités ou modifier une transaction non signée. La protection réside dans l’écran de l’appareil : vérifiez-y le montant et le destinataire, car l’appareil vérifie et signe la transaction lui-même.

</FaqItem>

<FaqItem q="Pourquoi le portefeuille matériel ne peut-il pas tout faire ?">

La génération de preuves protégées nécessite plus de mémoire et de puissance de calcul que n’en possède un appareil de signature. Elle ne nécessitant aucune autorité secrète, le compagnon s’en charge et l’appareil se contente de signer.

</FaqItem>

<FaqItem q="Dois-je faire quelque chose concernant le changement d’application Ledger ?">

Si vous avez utilisé l’ancienne application Zondax « Zcash Shielded », Ledger a annoncé qu’elle cesserait de la proposer le 5 novembre 2026 et a conseillé aux utilisateurs de transférer leurs fonds avant cette date. Ledger Wallet Desktop ne prend en charge que les Ironwood ZEC. Consultez donc les pages d’assistance de Ledger avant de transférer des fonds Sapling ou Orchard.

</FaqItem>

## Ressources

- [Keystone : Zcash Ironwoodguide de migration](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger : comment utiliser votre solde privé ZEC dans Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Une voie à suivre pour Ledger et Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood : portefeuilles et bibliothèques mis à jour (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito demande de subvention pour les portefeuilles matériels (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Pages connexes

- [Clés pour lecture seule](/zcash-tech/viewing-keys) - ce qu’une clé pour lecture seule peut ou ne peut pas faire
- [Ironwood](/zcash-tech/ironwood) - le pool dont l’adoption a modifié la prise en charge des portefeuilles matériels
- [Halo](/zcash-tech/halo) - le système de preuve à l’origine de Orchard et Ironwood
- [ZcashSynchronisation des portefeuilles](/zcash-tech/zcash-wallet-syncing) - comment un portefeuille compagnon trouve vos notes
