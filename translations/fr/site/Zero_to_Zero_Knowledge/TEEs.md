# Zero to Zero Knowledge : environnements d’exécution de confiance (TEE)

**Série :** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Un environnement d’exécution de confiance (TEE) est une zone protégée d’un processeur où le code peut traiter des données que le reste de la machine, y compris son propriétaire et son système d’exploitation, ne peut pas lire. Certaines blockchains utilisent des TEE pour assurer la confidentialité. Zcash n’en utilise pas : il s’appuie sur des preuves à divulgation nulle de connaissance. Cette page explique le fonctionnement des TEE, leur utilisation dans les blockchains et les compromis qu’ils impliquent.

## Pourquoi les blockchains et les TEE sont associés

Ces deux technologies ont des atouts opposés :

| | Blockchain | TEE |
|---|---|---|
| Disponibilité et persistance de l’état | Oui | Non : un enclave ne conserve pas son propre état |
| Vérification publique de l’ensemble de l’état | Oui | Non |
| Calcul intensif et privé | Limitée | Oui |

Une conception qui les combine peut effectuer des calculs privés dans des enclaves, tandis que la chaîne conserve l’état et l’enregistrement public.

## Fonctionnement d’un TEE

- **Enclave.** Le code et les données contenus dans l’enclave sont chiffrés en mémoire et déchiffrés uniquement à l’intérieur du processeur.
- **Attestation à distance.** L’enclave peut prouver à un tiers qu’il s’agit bien d’un matériel sécurisé authentique, que l’application attendue est en cours d’exécution et qu’elle n’a pas été altérée. L’attestation repose sur des clés privées détenues par le matériel, qui ne peuvent pas être lues de l’extérieur.
- **Scellement des données.** Comme une enclave ne dispose pas de stockage persistant, elle chiffre les données avec une clé dérivée du CPU avant de les stocker à l’extérieur. Seul le même système peut les desceller.

## Exemples dans les blockchains

**Secret Network** est une chaîne basée sur le SDK Cosmos dont les validateurs exécutent des enclaves Intel SGX. Les transactions sont traitées dans les enclaves et les données ne sont déchiffrées qu’à l’intérieur de celles-ci, ce qui permet aux contrats de traiter des entrées, des sorties et un état chiffrés. Une graine de chiffrement du consensus est conservée dans le TEE de chaque validateur, et les contrats utilisent des clés de chiffrement uniques.

**Oasis Network** propose des contrats intelligents confidentiels via son ParaTime Sapphire. Les données chiffrées entrent dans le TEE avec le contrat, y sont déchiffrées et traitées, puis sont rechiffrées avant d’en sortir.

## TEE et clés de validation

Les validateurs en preuve d’enjeu doivent garder leurs clés de signature secrètes, rester en ligne et éviter de signer des messages contradictoires, ce qui peut entraîner une pénalité. Un TEE peut détenir et utiliser ces clés sans les exposer en texte clair, ce qui explique en partie la présence des TEE dans les conceptions en preuve d’enjeu.

## Limites et risques

La confidentialité qui repose sur un TEE dépend de la confiance accordée au fabricant de la puce et au matériel. Cette confiance a été mise à l’épreuve :

- **Canaux auxiliaires et attaques physiques.** Des chercheurs ont extrait à plusieurs reprises des secrets de TEE. En octobre 2025, l’attaque *TEE.Fail* a montré qu’avec un dispositif personnalisé placé entre le processeur et la mémoire DDR5, un attaquant ayant un accès physique pouvait extraire des clés de Intel SGX et TDX, ainsi que d’AMD SEV-SNP. Les clés d’attestation extraites peuvent permettre à un attaquant d’usurper l’identité d’un matériel sécurisé authentique. Consultez [le compte rendu de The Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Position des fabricants.** Intel et AMD ont déclaré que les attaques physiques ne font pas partie des menaces contre lesquelles ces produits protègent. Les chercheurs n’ont signalé aucun signe d’utilisation de ces attaques dans la nature.
- **Conséquences.** Un TEE est surtout efficace contre les attaquants à distance. Un opérateur de nœud ayant un accès physique à la machine représente un modèle de menace différent.

## Comparaison avec Zcash

| | Confidentialité basée sur un TEE | Pools protégés de Zcash |
|---|---|---|
| Origine de la confidentialité | Isolation matérielle | Preuves à divulgation nulle de connaissance |
| Ce à quoi vous devez faire confiance | Au fabricant de la puce, à l’attestation et à la sécurité physique des nœuds | À la cryptographie et à l’implémentation du protocole |
| Données visibles par les validateurs | Déchiffrées dans les enclaves | Inaccessibles : les validateurs vérifient uniquement les preuves |
| Conséquences d’une défaillance du matériel | Les données peuvent être exposées | Sans objet |

Dans Zcash, les transactions protégées sont diffusées et vérifiées publiquement, et la preuve ne révèle rien d’autre que leur validité. Les actifs protégés de Zcash suivent le même modèle.

## Zcash et la preuve d’enjeu

Les recherches de Zcash sur la preuve d’enjeu ont donné naissance à [Crosslink](/zcash-tech/crosslink-protocol), un protocole hybride proposé qui ajoute une couche de finalité en preuve d’enjeu à la chaîne de preuve de travail de Zcash. Consultez cette page pour en savoir plus sur la conception et son état d’avancement.

## Pour aller plus loin

- [Crosslink Protocole](/zcash-tech/crosslink-protocol)
- [The Hacker News : attaque par canal auxiliaire TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge) : la série complète
