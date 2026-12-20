# Signature hors ligne avec portefeuille protégé

> **Idée clé :** un portefeuille compagnon voit ce dont il a besoin pour construire et surveiller une transaction protégée. Seul le portefeuille matériel détient le pouvoir d’autoriser une dépense. C’est tout l’intérêt de la signature hors ligne avec portefeuille protégé.

## En bref

- La signature hors ligne garde la clé de dépense dans un portefeuille matériel et laisse le portefeuille compagnon en ligne faire tout le reste.
- Le compagnon détient une clé pour lecture seule (UFVK). Il peut voir vos transactions protégées et préparer des transactions, mais il ne peut pas signer une dépense.
- Les transactions circulent entre les deux sous la forme d’un PCZT (transaction Zcash partiellement créée). L’appareil le vérifie, le signe et le renvoie.
- Aujourd’hui, la signature hors ligne avec portefeuille protégé fonctionne avec Ledger, Keystone et Hito, et les trois s’adaptent à Ironwood.

## État des appareils

| Appareil | Compagnon | Connexion au compagnon | Ironwood |
|---|---|---|---|
| Ledger | Wallet Desktop de Ledger ; l’ancienne application Zondax est en cours de retrait | USB ou Bluetooth | Ironwood uniquement |
| Keystone 3 Pro | Zodl, Vizor, Noir | Codes QR (isolé du réseau) | Micrologiciel 3.0.2 ou plus récent |
| Hito | Le propre portefeuille Android de Hito | Codes QR et Bluetooth | En développement |

## Pourquoi le travail est réparti

Une transaction protégée est plus lourde qu’une transaction transparente. Elle implique des notes, des nullifiers, des preuves à divulgation nulle de connaissance et des signatures. Un portefeuille matériel a peu de mémoire et de puissance de calcul ; il ne devrait donc pas tout faire. La signature hors ligne répartit le travail selon le niveau de confiance nécessaire :

| Étape | Fonction | Où elle s’exécute |
|---|---|---|
| Construction | Choisit les notes à dépenser, définit les entrées, les sorties et les frais, puis dérive les nullifiers | Portefeuille compagnon |
| Génération de preuves | Génère la preuve à divulgation nulle de connaissance (Halo 2 pour Orchard et Ironwood, Groth16 pour Sapling) | Portefeuille compagnon |
| Signature | Produit la signature qui autorise la dépense | Portefeuille matériel |

La génération de preuves et la signature sont deux choses différentes. Une preuve démontre que la transaction respecte les règles du protocole. Une signature démontre que le propriétaire approuve ce transfert précis. La génération de preuves est coûteuse et ne nécessite aucun pouvoir secret. La signature est peu coûteuse et requiert la clé de dépense, c’est pourquoi elle doit avoir lieu sur l’appareil.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Clés : ce que le compagnon peut ou ne peut pas détenir

Chaque pool protégé dérive ses clés sous forme d’arborescence à partir d’une racine unique. Le pouvoir de dépense et la capacité de consulter les données constituent deux branches distinctes, et la dérivation ne fonctionne que dans un sens : une clé pour lecture seule ne peut pas être reconvertie en clé de dépense.

- **Clé de dépense.** Autorise les dépenses. Avec la signature hors ligne, elle reste dans le portefeuille matériel et n’en est jamais exportée.
- **Clé complète pour lecture seule (FVK), partagée sous forme d’Full Viewing Key unifiée (UFVK).** Dérivée de la clé de dépense. Elle permet aux logiciels de détecter et de déchiffrer les transactions protégées du portefeuille, y compris les paiements sortants, et de calculer les soldes. Elle ne peut pas autoriser une dépense.
- **Adresses diversifiées.** De nombreuses adresses impossibles à relier partagent une même clé pour lecture seule ; en générer davantage n’augmente donc pas le travail d’analyse.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Dérivation des clés dans Sapling et Orchard : une clé de dépense se divise en une clé qui autorise les dépenses et une clé complète pour lecture seule" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash sépare déjà les deux au niveau du protocole ; les fabricants de portefeuilles matériels s’appuient donc sur la structure existante au lieu d’inventer la leur.

> **Réserve concernant la confidentialité.** Un portefeuille compagnon qui détient l’UFVK ne peut pas voler vos fonds, mais il peut voir toutes vos transactions protégées. Il détient le pouvoir de consultation, et pas seulement des « informations publiques ». Installez des logiciels compagnons auxquels vous faites confiance.

## Isolation des clés

L’isolation des clés signifie que les clés pouvant autoriser une dépense ne quittent jamais le portefeuille matériel. Si l’ordinateur ou le téléphone qui exécute le portefeuille compagnon est compromis, un attaquant peut peut-être observer vos activités ou modifier une transaction non signée avant sa signature, mais il ne peut pas extraire la clé de dépense de l’appareil. C’est pourquoi l’appareil doit vous montrer ce qu’il s’apprête à signer et le vérifier lui-même, au lieu de signer tout ce que le compagnon lui envoie.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Isolation des clés : le portefeuille compagnon prépare la transaction, et seul le portefeuille matériel peut la signer" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT : le format de transfert

PCZT signifie transaction Zcash partiellement créée. Il s’agit d’un conteneur standard qui transporte une transaction entre les participants chargés de la construire. Ainsi, un ordinateur puissant peut assembler et prouver la transaction tandis qu’un appareil aux ressources limitées se contente de la vérifier et de la signer.

| # | Rôle | Fonction |
|---|---|---|
| 1 | Créateur | Initialise le PCZT avec des données globales, telles que la version de la transaction, l’identifiant de branche du consensus et les indicateurs du pool |
| 2 | Constructeur | Ajoute les entrées et les sorties prévues dans les pools transparent, Sapling, Orchard ou Ironwood |
| 3 | Finaliseur des entrées-sorties | Déclare les entrées et sorties complètes, calcule les données de signature d’engagement et signe les dépenses factices lorsque nécessaire |
| 4 | Metteur à jour | Ajoute le contexte requis par les rôles suivants, comme les clés pour lecture seule, les ancres et les témoins Merkle |
| 5 | Prouvez et signez | Génèrent la preuve et les signatures. Dans les versions actuelles de PCZT, ces deux rôles sont indépendants et peuvent s’exécuter à la suite ou en parallèle |
| 6 | Combinateur | Fusionne des PCZT lorsque différents appareils travaillent sur la même transaction |
| 7 | Finaliseur des dépenses et extracteur | Vérifie que tous les éléments requis sont présents, supprime les données intermédiaires et produit la transaction finale prête à être diffusée |

Un signataire ne peut pas accepter un bloc de données arbitraire et le signer. Il lui faut suffisamment de données pour confirmer que ce qu’il signe correspond à ce que vous avez l’intention d’approuver, notamment les montants et les adresses des destinataires, tout en respectant des limites strictes de mémoire et de taille du micrologiciel. Déléguer la génération de preuves signifie aussi que le prouveur voit les valeurs des notes, les destinataires et les engagements, même s’il n’obtient jamais le pouvoir de dépenser.

Deux propositions visent la même contrainte sous des angles différents : une subvention de recherche pour un pipeline de génération de preuves à temps constant destiné aux portefeuilles matériels libres ([subvention #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) et le projet [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), un signataire libre et isolé du réseau qui transfère un PCZT à travers une séparation physique. Il s’agit de propositions, et non de produits commercialisés.

Une proposition de juin 2026 visant à créer une suite commune de tests d’interopérabilité PCZT n’a pas été financée par Zcash Community Grants ; il n’existe donc aujourd’hui aucune suite de tests commune aux différentes implémentations ([discussion sur le forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Les appareils Ledger sont dotés d’un élément sécurisé qui isole les clés de l’hôte. Un appareil Ledger nécessite une application pour chaque monnaie, et Zcash en a eu deux.

**Ancienne application : « Zondax Shielded » de Zcash.** Développée par Zondax, un développeur tiers, et utilisée avec des portefeuilles compagnons tels que Zkool. Ledger a annoncé qu’elle cesserait de la proposer le 5 novembre 2026 et a conseillé aux utilisateurs de transférer leurs fonds avant cette date. Consultez les pages d’assistance de Ledger pour connaître son état actuel.

**Prise en charge native : Wallet Desktop de Ledger.** Depuis septembre 2026, Wallet Desktop de Ledger prend directement en charge les Zcash protégés, chaque transfert étant approuvé sur l’appareil Ledger. Il prend en charge uniquement les ZEC détenus dans Ironwood. Il ne permet ni d’afficher ni de gérer les fonds Orchard ou Sapling. Selon la page d’origine, il nécessite Wallet Desktop 4.21 ou une version plus récente de Ledger et l’application pour appareil Zcash 3.9.4 ou une version plus récente ; il prend en charge les transferts protégés entre adresses protégées, la protection et la déprotection de fonds, ainsi que les mémos. Les ZEC protégés ne sont pas encore pris en charge par l’application mobile de Ledger.

**Ce qui quitte l’appareil.** L’application Ledger Zcash peut exporter une clé pour lecture seule, soit une UFVK, soit une FVK Orchard. Elle ne dispose d’aucune fonction permettant de renvoyer la clé de dépense. L’ordinateur stocke l’UFVK pour synchroniser le portefeuille et suivre le solde. L’appareil produit la signature qui autorise la dépense, et l’hôte ne reçoit que cette signature. L’hôte s’occupe de la génération de preuves, de la signature d’engagement et de l’assemblage final.

**Compatibilité des comptes.** L’ancienne application utilisait un schéma de dérivation différent pour les comptes protégés ; ses comptes Sapling ne peuvent donc pas être simplement reproduits par la nouvelle application. C’est pourquoi le retrait de l’ancienne application est important pour les personnes qui l’utilisaient.

**Zkool.** Zkool succède à Ywallet, qui ne recevait plus de mises à jour, et s’appuyait sur l’application Zondax pour communiquer avec les appareils Ledger. Les sources que j’ai pu consulter n’indiquent pas comment Zkool se connectera aux appareils Ledger une fois l’ancienne application retirée.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone et Hito : ce que reçoit le compagnon et ce qui reste sur l’appareil" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone est un portefeuille matériel isolé du réseau : il échange des données avec le compagnon uniquement par codes QR, jamais par câble ou liaison sans fil pendant la signature.

Lorsque vous connectez Keystone à un portefeuille compagnon comme Zodl (anciennement Zashi), l’UFVK est transférée de Keystone à l’application. Celle-ci l’utilise pour trouver les transactions protégées entrantes, calculer les soldes et consulter les transactions protégées. La phrase de récupération et les clés de dépense restent dans Keystone, et aucune donnée qui quitte l’appareil ne suffit à déplacer les fonds. C’est pourquoi cet appairage constitue un stockage hors ligne protégé.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone envoie sa clé pour lecture seule à l’application compagnon sous forme de code QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Pour effectuer une dépense, le compagnon construit la transaction et affiche un code QR non signé. Keystone le scanne, l’analyse, affiche les détails sur son écran afin que vous puissiez les vérifier, signe la transaction et renvoie le résultat signé sous forme de code QR que l’application peut diffuser.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Flux de dépense Keystone : code QR non signé envoyé à l’appareil, code QR signé renvoyé à l’application" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Pour Ironwood, le guide de migration de Keystone exige que le micrologiciel 3.0.2 ou une version plus récente soit installé sur le Keystone 3 Pro ; il s’agit du micrologiciel Cypherpunk. Une fois que vous l’avez installé, vous ne pouvez pas revenir au micrologiciel Multi-Coin ou Bitcoin-Only. Le micrologiciel 3.0.2 ajoute la signature PCZT par lots pour Zcash. Le guide mentionne Zodl 3.9.0 ou une version ultérieure, Vizor 0.0.39 ou une version ultérieure, ainsi que Noir comme compagnons. Il précise que les fonds Orchard n’expirent pas et qu’il n’y a aucune date limite de migration. Consultez le guide de migration Keystone[Ironwood de ](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito suit un modèle similaire, mais est livré avec son propre portefeuille Android. Lors de la configuration du compte matériel, l’application reçoit l’UFVK, l’adresse unifiée, l’empreinte de la phrase de récupération ZIP-32 et le réseau. L’empreinte sert uniquement à identifier chaque compte et ne permet pas de dépenser. L’application ne reçoit jamais la phrase de récupération ni les clés de dépense.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Configuration initiale de Hito : l’application Android reçoit la clé pour lecture seule, l’adresse, l’empreinte de la phrase de récupération et le réseau" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

D’après les étapes de développement publiées par Hito, le flux de création de la transaction PCZT non signée, de son exportation, de sa signature hors ligne et de la réimportation de la transaction PCZT signée est opérationnel, avec le transport Bluetooth et l’exportation par code QR BBQr de la transaction PCZT signée. Le micrologiciel stable et une diffusion plus large étaient encore en cours lorsque cette page a été vérifiée pour la dernière fois.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Flux de signature de Hito : l’application crée la transaction PCZT, Hito la signe hors ligne, l’application importe la transaction PCZT signée" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ce que Ironwood a changé pour les signataires

Ironwood (NU6.3) a été activé le 28 juillet 2026 au bloc 3 428 143. Il s’agit d’un nouveau pool protégé fondé sur le protocole Orchard, avec son propre arbre d’engagements, son ensemble de nullifiers et son pool de valeurs. Orchard est devenu réservé aux dépenses ; les nouveaux fonds protégés vont donc dans Ironwood. Consultez [Ironwood](/zcash-tech/ironwood) pour en savoir plus.

Pour les portefeuilles matériels, cela signifie :

- **Les clés pour lecture seule restent fonctionnelles.** [ZIP 326](https://zips.z.cash/zip-0326) rattache un destinataire et sa clé entrante pour lecture seule au protocole Orchard plutôt qu’à un pool précis. Une même clé déchiffre donc les notes Orchard et Ironwood. Les portefeuilles et les appareils devaient tout de même être mis à jour pour prendre en charge le nouveau pool.
- **Une nouvelle version de PCZT.** Selon la page d’origine, Ironwood a ajouté PCZT v2 avec un paquet Ironwood distinct, des transactions de version 6 et un nouveau sighash. Dans ce sighash, les ancres Orchard et Ironwood sont exclues ; l’appareil doit donc recalculer le sighash lui-même au lieu de faire confiance au compagnon quant à ce qu’il approuve. Le modèle d’isolation reste inchangé : l’appareil renvoie toujours uniquement la signature qui autorise la dépense.
- **La migration nécessite de nombreuses signatures.** Le montant transféré entre les pools est public ; les portefeuilles peuvent donc répartir une migration sur plusieurs transactions au fil du temps. C’est pourquoi la signature PCZT par lots est importante pour les portefeuilles matériels. Le guide de Keystone décrit l’option « Migrer en toute confidentialité » de Zodl, qui répartit le solde en montants standards et échelonne la diffusion des transactions. Il précise qu’une migration du solde complet en une seule transaction révèle le montant total.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Évolution de la prise en charge par les portefeuilles matériels, de Sapling à Orchard puis à Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Questions fréquentes

<FaqItem q="Le portefeuille compagnon peut-il dépenser mes fonds ?">

Non. Il détient une clé pour lecture seule, qui permet de consulter les transactions, mais pas de créer la signature qui autorise une dépense. Seul le portefeuille matériel le peut.

</FaqItem>

<FaqItem q="Le portefeuille compagnon peut-il voir mon solde et mes transactions ?">

Oui. Une UFVK révèle toutes les transactions protégées des pools qu’elle couvre, y compris les paiements sortants. La signature hors ligne protège vos fonds, mais pas votre confidentialité vis-à-vis de l’application compagnon.

</FaqItem>

<FaqItem q="Que se passe-t-il si mon ordinateur est infecté par un logiciel malveillant ?">

Un attaquant pourrait observer vos activités ou modifier une transaction non signée. La protection vient de l’écran de l’appareil : vérifiez-y le montant et le destinataire, car l’appareil vérifie et signe la transaction lui-même.

</FaqItem>

<FaqItem q="Pourquoi le portefeuille matériel ne peut-il pas tout faire ?">

La génération des preuves protégées nécessite plus de mémoire et de puissance de calcul qu’un appareil de signature n’en possède. Elle ne requiert aucun pouvoir secret ; le compagnon s’en charge donc, et l’appareil se contente de signer.

</FaqItem>

<FaqItem q="Dois-je faire quelque chose concernant le changement d’application Ledger ?">

Si vous avez utilisé l’ancienne application Zondax « Zcash Shielded », Ledger a annoncé qu’elle cesserait de la proposer le 5 novembre 2026 et a conseillé de transférer les fonds avant cette date. Wallet Desktop de Ledger prend uniquement en charge les Ironwood ZEC ; consultez donc les pages d’assistance de Ledger avant de transférer des fonds Sapling ou Orchard.

</FaqItem>

## Ressources

- [Keystone : guide de migration de Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger : comment utiliser votre solde privé ZEC dans Wallet Desktop de Ledger](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Une voie à suivre pour Ledger et Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood : portefeuilles et bibliothèques mis à jour (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito demande de subvention pour portefeuille matériel (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Pages connexes

- [Clés pour lecture seule](/zcash-tech/viewing-keys) - ce qu’une clé pour lecture seule peut ou ne peut pas faire
- [Ironwood](/zcash-tech/ironwood) - le pool dont l’adoption a changé la prise en charge des portefeuilles matériels
- [Halo](/zcash-tech/halo) - le système de preuve derrière Orchard et Ironwood
- [ZcashSynchronisation du portefeuille](/zcash-tech/zcash-wallet-syncing) - comment un portefeuille compagnon trouve vos notes
