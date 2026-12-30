<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Clés pour lecture seule

Les adresses protégées vous permettent d’effectuer des transactions tout en révélant le moins possible sur la blockchain Zcash. Que se passe-t-il donc lorsque vous devez *vraiment* montrer à une partie précise ce que vous détenez ou ce que vous avez envoyé ? Une clé pour lecture seule accorde un accès en lecture sans donner la possibilité de dépenser. Les clés pour lecture seule existaient déjà pour Sprout ; Sapling a ajouté des fonctionnalités comme la détection de la dépense d’une note reçue. [ZIP 310](https://zips.z.cash/zip-0310) est un projet informatif qui documente les propriétés de sécurité des clés pour lecture seule de Sapling, et non la mise à niveau qui les a introduites.

Une clé pour lecture seule est l’outil de divulgation sélective : vous choisissez qui voit quoi, sans jamais transmettre le pouvoir de dépenser.

## En bref

- Une clé pour lecture seule donne un accès **en lecture seule** à un compte protégé. Son détenteur peut voir l’activité, mais ne peut jamais dépenser.
- Une clé complète (UFVK) affiche les transactions entrantes et sortantes. Une clé entrante (UIVK) affiche uniquement les transactions entrantes.
- Une clé que vous avez transmise ne peut pas être révoquée. Partagez la clé la plus restreinte qui réponde à la question.
- Vous pouvez exporter et importer des clés avec [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 ou version ultérieure) et utiliser des comptes en lecture seule dans des portefeuilles tels que Zkool. Consultez la page [Portefeuilles](/using-zcash/wallets) pour connaître la prise en charge actuelle.

---

## Pourquoi utiliser une clé pour lecture seule ?

Les écrits de Electric Coin Company sur le sujet présentent les situations les plus courantes, qui le sont toujours aujourd’hui :

- **Un exchange qui surveille les dépôts.** L’exchange charge une clé pour lecture seule entrante sur un nœud de détection connecté à Internet afin de repérer les dépôts de ses clients vers une adresse protégée, tandis que la clé de dépense reste sur un appareil matériel qui n’est jamais connecté au réseau.
- **Un dépositaire qui prouve ses avoirs.** Le dépositaire remet à un auditeur une clé pour lecture seule complète pour chaque adresse protégée. L’auditeur peut vérifier ces soldes et examiner l’activité passée vers et depuis ces adresses, sans pouvoir faire quoi que ce soit d’autre.
- **Une vérification préalable concernant une contrepartie.** Lorsqu’un exchange doit examiner l’historique protégé d’un client dans le cadre d’une vérification préalable renforcée, il peut demander la clé pour lecture seule plutôt que les fonds.

## Ce qu’une clé pour lecture seule révèle ou ne révèle pas

Il existe plusieurs types de clés, et leurs différences déterminent la quantité d’informations que vous divulguez.

| Clé | Préfixe | Autorisations |
|---|---|---|
| Clé unifiée complète pour lecture seule (UFVK) | `uview…` | Affiche les transactions entrantes **et** sortantes pour chaque pool du compte |
| Clé unifiée entrante pour lecture seule (UIVK) | `uivk…` | Affiche uniquement les transactions entrantes pour chaque pool du compte |
| Clé complète étendue pour lecture seule de Sapling | `zxviews…` | Affiche l’activité Sapling entrante et sortante pour les adresses associées à la clé |

Aucune de ces clés ne permet de dépenser. Elles sont toutes permanentes dans le sens qui compte : une clé que vous avez transmise ne peut pas être révoquée, seulement rendue obsolète en transférant les fonds vers un compte dont l’autre partie ne détient pas les clés.

Il est utile de connaître un piège lié à la divulgation avant de partager quoi que ce soit.

**« Entrante » ne signifie pas « restreinte ».** Une clé unifiée entrante pour lecture seule s’applique à l’ensemble du compte, et non à la seule adresse concernée. Exporter une UIVK pour une seule adresse Sapling accorde tout de même une visibilité sur les transactions entrantes dans chaque pool du compte, et divulgue donc plus que ce que laisse entendre l’adresse indiquée. Le livre [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html) le précise explicitement.

## Clés pour lecture seule après Ironwood

NU6.3 a introduit le pool protégé Ironwood et rendu le pool Orchard utilisable uniquement pour les dépenses. Les fonds migrent donc de l’un à l’autre au fil du temps. Consultez [Ironwood](/zcash-tech/ironwood) et [Le sas comptable](/zcash-tech/the-turnstile) pour en savoir plus sur la mise à niveau elle-même.

**Une clé pour lecture seule émise avant Ironwood reste valide après la migration.** ZIP 326 précise qu’un récepteur, ainsi que la clé pour lecture seule entrante qui lui correspond, est associé au *protocole* Orchard plutôt qu’à un pool : la même clé pour lecture seule entrante permet le déchiffrement d’essai des textes chiffrés des notes des pools Orchard et Ironwood. Zallet l’implémente ainsi : les notes Ironwood sont décrites comme ayant la forme Orchard et font l’objet d’un déchiffrement d’essai avec les clés pour lecture seule Orchard du compte, dans le domaine de chiffrement des notes Ironwood.

Trois conséquences pour toute personne qui détient ou émet une clé :

1. **Les soldes passent d’un pool à l’autre, et la personne qui les observe peut le voir.** [ZIP 318](https://zips.z.cash/zip-0318) définit la migration comme une série de petites transactions Orchard vers Ironwood délibérément uniformes, diffusées selon un calendrier aléatoire. Chaque transaction dépense une note Orchard et produit une sortie Ironwood d’une dénomination canonique. Un auditeur qui observe avec une clé pour lecture seule voit les avoirs passer progressivement d’un pool à l’autre, et non en un seul transfert. Un portefeuille peut reconstituer sa propre progression de migration à partir des données de la chaîne à l’aide de ses clés pour lecture seule.
2. **Chaque étape de migration révèle la valeur transférée.** C’est inhérent au passage par un sas comptable et cela permet d’auditer la migration. La division du solde en dénominations canoniques signifie qu’aucune transaction ne révèle la totalité du solde du pool Orchard.
3. **Les comptes créés après Ironwood peuvent dériver leurs clés différemment.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Quantum Recoverability) ajoute un indicateur `use_qsk` qui modifie la dérivation des clés entrantes, sortantes et de diversificateur, de sorte que les clés `use_qsk = true` sont véritablement différentes. Cet indicateur ne détermine pas si une note peut être récupérée avec un ordinateur quantique : toutes les notes du pool Ironwood le peuvent, contrairement aux notes du pool Orchard. Lorsqu’un portefeuille est restauré à partir d’une phrase de récupération, il ne connaît pas la valeur de l’indicateur et doit essayer les deux possibilités. ZIP 326 impose que l’indicateur soit uniforme dans tout le compte et interdit de générer des clés `use_qsk = true` avant l’activation de NU6.3 sur Mainnet. Une clé exportée depuis un compte créé avant Ironwood est donc une clé `use_qsk = false` et reste valide pour ce compte. Ne supposez pas qu’une clé exportée d’un compte décrit un autre compte.

## Clés pour lecture seule et portefeuilles matériels

La signature à froid repose sur la même séparation. Un portefeuille matériel exporte une clé pour lecture seule (une UFVK, ou une FVK Orchard sur Ledger) vers une application compagnon, qui l’utilise pour surveiller le compte et préparer des transactions. La clé de dépense reste sur l’appareil. L’application compagnon peut voir toute votre activité protégée : traitez-la comme tout autre détenteur d’une clé. Consultez [Signature à froid protégée](/zcash-tech/shielded-cold-signing).

## Exporter une clé pour lecture seule

### Zallet

[Zallet](https://github.com/zcash/zallet) est le portefeuille à nœud complet qui a remplacé le portefeuille intégré à zcashd. L’exportation et l’importation de clés pour lecture seule ont été ajoutées dans la version **v0.1.0-beta.2 (28 juillet 2026)**. Vérifiez donc d’abord votre version : les versions antérieures ne disposent pas de ces méthodes. Chaque argument qui suit le nom de la méthode doit être du JSON valide, ce qui signifie que les valeurs de type chaîne conservent leurs propres guillemets doubles. Le guide de référence rapide [Zallet](/using-zcash/zallet-quick-reference-guide) présente les conventions générales des commandes.

Listez le contenu du portefeuille :

```bash
zallet rpc listaddresses
```

Exportez la clé unifiée complète pour lecture seule du compte en indiquant une adresse unifiée :

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Exportez plutôt la clé unifiée entrante pour lecture seule du compte à l’aide de l’argument facultatif `ivk` :

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Si vous indiquez une adresse Sapling, la commande renvoie la clé complète étendue pour lecture seule Sapling du compte (`zxviews…`), conformément à l’ancien comportement de zcashd. Deux limites sont documentées : les adresses Sprout sont rejetées, et il est impossible d’exporter une clé complète étendue pour lecture seule Sapling depuis un compte importé lui-même en lecture seule, car le portefeuille ne peut pas la reconstituer. La forme `ivk` fonctionne bien pour les comptes importés en lecture seule.

### Portefeuilles qui exportent les clés pour lecture seule depuis leur interface

La page [Portefeuilles](/using-zcash/wallets) recense la prise en charge des clés pour lecture seule et le niveau de préparation Ironwood de chaque portefeuille. Au moment de la rédaction, les portefeuilles indiquant à la fois la prise en charge des clés pour lecture seule et **Ironwood : prêt** comprennent ZODL, Zingo!, Zkool, Cake, Zallet, zecd et Nozy. Consultez cette page plutôt que celle-ci avant de vous fier à un portefeuille en particulier, car son niveau de préparation peut changer.

## Importer une clé pour lecture seule en tant que compte consultable uniquement

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) est l’option la plus flexible ici, car il accepte aussi bien les clés unifiées que les anciennes clés. Son fichier README décrit les comptes consultables uniquement créés à partir d’une **clé unifiée pour lecture seule** ou d’une **clé étendue Sapling**, ainsi que les anciennes clés étendues protégées exportées depuis zcashd. Ajoutez un compte, choisissez l’option de consultation uniquement et collez la clé `uview…` ou `zxviews…`. Le compte se synchronise alors et affiche les soldes et l’historique, sans autoriser les dépenses.

La prise en charge du protocole Ironwood et la migration de Orchard vers Ironwood ont été intégrées dans Zkool 6.24.0 (20 juillet 2026). La version 6.26.1 (2 août 2026) a corrigé la détection des transactions Ironwood dans le mempool. Depuis l’activation de NU7 sur Mainnet (bloc 3 543 405), utilisez la version [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 octobre 2026) ou une version ultérieure : c’est la première version Zkool compilée avec la hauteur d’activation de NU7 sur Mainnet ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

La version 6.35.0 accepte également les **clés unifiées entrantes pour lecture seule**. Collez une clé `uivk…` à l’emplacement prévu pour n’importe quelle clé et Zkool crée un compte en lecture seule pour les transactions entrantes : il affiche ce que le compte d’origine reçoit, y compris les mémos, mais rien de ce qu’il envoie ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Une clé entrante ne permet pas de voir les dépenses. Le solde du compte correspond donc au total reçu, et non à ce qu’il en reste, et le compte ne peut pas dépenser. Zkool peut également exporter l’UIVK d’un compte ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Le deuxième argument définit la stratégie de nouvelle analyse : `"whenkeyisnew"` (valeur par défaut), `"yes"` ou `"no"`. Le troisième indique la hauteur de bloc à partir de laquelle relancer l’analyse. Zallet importe la clé en tant que compte consultable uniquement et suit les transactions entrantes et sortantes de ses adresses, sans autoriser les dépenses.

**Zallet importe uniquement les clés complètes étendues pour lecture seule Sapling.** Il n’importe pas de clé unifiée complète pour lecture seule `uview…`, même s’il peut en exporter une. Pour donner un accès en lecture à un compte unifié complet, exportez l’UFVK depuis Zallet et importez-la dans un portefeuille qui accepte les clés unifiées, comme Zkool.

Pour convertir une clé importée en fichier complet d’historique des transactions avec les txids, les frais et les mémos, consultez [Exporter l’historique des transactions depuis un Viewing Key](/guides/viewing-key-transaction-export).

## Ce qui a changé et ce qu’il ne faut plus chercher

Si vous avez suivi une ancienne version de cette page ou l’une de ses traductions, trois options ne fonctionnent plus.

- **`zcash-cli z_exportviewingkey` et `z_importviewingkey`.** zcashd a atteint sa fin de prise en charge le 18 juillet 2026 et ne fonctionne plus. Les méthodes du même nom de Zallet le remplacent ; consultez le [guide de migration](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Le guide de Ywallet.** Ywallet ne reçoit plus de mises à jour et a été remplacé par Zkool, qui accepte la même gamme de clés. La page Portefeuilles indique que Ywallet est **Ironwood : pas prêt**. Orientez plutôt les utilisateurs vers Zkool.
- **zcashblockexplorer.com/vk.** Le service renvoie une erreur HTTP 503 avec un certificat invalide et a été abandonné sans remplacement. Coller une clé pour lecture seule dans un site Web revient à confier tout votre historique de transactions à la personne qui exploite ce site. Cette option a toujours été la moins sûre des trois proposées sur l’ancienne page. Importez plutôt la clé dans un portefeuille que vous gérez.

## Illustration / Analogie

### La fenêtre de l’auditeur

Imaginez qu’un compte protégé soit une salle de coffres dans une banque :

- La **clé de dépense** est la clé de la salle. Son détenteur peut ouvrir les coffres et en retirer le contenu.
- Une **clé pour lecture seule** est la fenêtre de l’auditeur donnant sur la salle. L’auditeur peut observer chaque dépôt et retrait de coffre, lire les étiquettes et tenir un registre, mais la fenêtre n’a pas de poignée. La personne qui regarde à travers ne peut rien déplacer dans la salle.

### Ce que la fenêtre ne peut pas montrer

La fenêtre donne sur la salle, pas sur le monde extérieur. Elle montre l’activité protégée du compte surveillé ; elle ne transforme pas la personne qui observe en observateur de toute la blockchain et ne lui permet pas de relier l’activité du compte à l’historique non protégé de quelqu’un d’autre. Et comme la fenêtre est installée au niveau du compte, donner à quelqu’un un judas pour un seul coffre (une seule adresse) lui donne tout de même accès à la vue des transactions entrantes de toute la salle. C’est précisément la raison d’être de la règle qui consiste à partager la clé la plus restreinte possible.

## Pour aller plus loin

### Déchiffrement d’essai : fonctionnement de la consultation

Chaque transaction protégée chiffre le texte en clair des notes à l’intention du destinataire. Un portefeuille qui détient une clé pour lecture seule effectue un **déchiffrement d’essai** : pour chaque transaction trouvée sur la chaîne, il tente de déchiffrer les textes chiffrés des notes à l’aide de la clé. En cas de réussite, il révèle la valeur de la note, le diversificateur du destinataire et le mémo. Une tentative infructueuse coûte à peu près autant qu’une tentative réussie, car l’étape coûteuse, l’accord de clés, a lieu avant que le portefeuille puisse déterminer si la note lui appartient. Le coût de l’analyse augmente donc avec chaque clé surveillée par le portefeuille (consultez [Détecter les paiements protégés](Detecting_Shielded_Payments.md)). C’est pourquoi la même clé pour lecture seule entrante fonctionne toujours dans les pools Orchard et Ironwood : [ZIP 326](https://zips.z.cash/zip-0326) associe un récepteur au *protocole* Orchard, de sorte que les textes chiffrés des notes Ironwood ont la forme Orchard et font l’objet d’un déchiffrement d’essai avec les clés pour lecture seule Orchard du compte, dans le domaine de chiffrement des notes Ironwood.

### Complète ou entrante : le rôle de la dérivation

Une clé pour lecture seule **complète** peut dériver la capacité de consultation des sorties, ce qui permet à un auditeur de reconstituer la partie *expéditeur* d’un transfert une fois la transaction déchiffrée. Une clé **entrante** s’arrête délibérément avant cette étape : elle détecte et déchiffre les notes entrantes, mais ne peut pas reconstituer les liens avec les sorties. La dérivation entre ces capacités est à sens unique : la clé entrante est dérivée de la clé complète, jamais l’inverse. C’est ce qui fait de la restriction aux transactions entrantes une véritable limitation, et non une simple promesse. L’indicateur `use_qsk` de [ZIP 2005](https://zips.z.cash/zip-2005) modifie la dérivation elle-même. Les clés `use_qsk = true` appartiennent donc à une famille différente, et ne sont pas une variante de l’ancienne.

## Conséquences pratiques

- **Pour les exchanges et les processeurs de paiement :** chargez la clé pour lecture seule entrante du compte (ou son UFVK pour une couverture complète) sur un nœud de détection, puis rapprochez automatiquement les dépôts des clients, comme vous le feriez avec une adresse transparente. La clé de dépense du client ne quitte toutefois jamais le stockage à froid.
- **Pour les auditeurs et la preuve de réserves :** une clé complète pour lecture seule transforme « faites-nous confiance » en « vérifiez » : elle donne accès aux soldes et à l’historique complet des transactions des comptes surveillés, sans aucune possibilité d’y toucher. Associez-la aux [Divulgations de paiements](/zcash-tech/payment-disclosures) pour fournir des preuves ponctuelles concernant un paiement précis.
- **Pour les vérifications préalables :** donnez à une contrepartie la clé du compte concerné par la relation, et non celle de tout votre portefeuille. Si la relation prend fin, changez de compte.
- **Pour le choix des outils :** Zallet exporte des UFVK et importe des clés complètes étendues pour lecture seule Sapling ; Zkool accepte les clés unifiées et anciennes en tant que comptes consultables uniquement. Consultez la page [Portefeuilles](/using-zcash/wallets) pour connaître la matrice de préparation Ironwood actuelle avant d’adopter un portefeuille.
- **Le coût de la divulgation est permanent :** chaque détenteur supplémentaire d’une clé représente une ligne de crédit permanente sur votre confidentialité, que vous ne pouvez pas clôturer. Émettez des clés pour chaque relation, limitez-les à un seul compte et consignez qui détient quoi.

## Erreurs courantes

| Idée reçue | Réalité |
| --- | --- |
| « Une clé pour lecture seule peut dépenser les fonds si elle est divulguée. » | C’est impossible. Les clés pour lecture seule ne donnent aucun pouvoir de dépense ; le pire qu’une divulgation puisse entraîner est la révélation de l’historique. |
| « Je peux révoquer une clé pour lecture seule plus tard. » | C’est impossible. Une clé transmise fonctionne jusqu’à ce que les fonds soient transférés vers un compte dont l’autre partie ne détient pas les clés. |
| « Exporter une UIVK pour une seule adresse ne montre que cette adresse. » | Les clés pour lecture seule s’appliquent à l’ensemble du compte. Une UIVK affiche l’activité entrante de chaque pool du compte. |
| « `zcash-cli z_exportviewingkey` fonctionne toujours. » | Non. zcashd a atteint sa fin de prise en charge le 18 juillet 2026 ; utilisez plutôt Zallet, avec `z_exportviewingkey` / `z_importviewingkey`. |
| « Coller une clé pour lecture seule dans un outil Web est sûr, puisqu’elle ne permet que la lecture. » | La lecture seule signifie tout de même que vous confiez l’intégralité de l’historique des transactions de ce compte à la personne qui exploite le site. Importez la clé dans un portefeuille que vous gérez. |
| « Zallet peut importer toutes les clés pour lecture seule que Zallet peut exporter. » | Non. Zallet importe uniquement les clés complètes étendues pour lecture seule Sapling ; les clés unifiées `uview…` doivent être importées dans des portefeuilles qui acceptent les clés unifiées, comme Zkool. |

## Pages associées

- [Divulgations de paiements](/zcash-tech/payment-disclosures) — prouver certains détails d’un paiement sans accorder un accès continu à un compte
- [Adresses unifiées](/zcash-tech/unified-addresses) — la couche d’adresses qui contient les récepteurs des clés pour lecture seule
- [Ironwood](/zcash-tech/ironwood) — le pool protégé NU6.3 dans lequel Orchard effectue la migration
- [Le sas comptable](/zcash-tech/the-turnstile) — le mécanisme de migration de Orchard vers Ironwood que les personnes qui observent peuvent suivre
- [Signature à froid protégée](/zcash-tech/shielded-cold-signing) — comment les portefeuilles matériels partagent une clé pour lecture seule tout en conservant la clé de dépense
- [Portefeuilles](/using-zcash/wallets) — le répertoire complet des portefeuilles, de la prise en charge des clés pour lecture seule et du niveau de préparation Ironwood
- [Exporter l’historique des transactions depuis un Viewing Key](/guides/viewing-key-transaction-export) — convertir une clé importée en fichier complet d’historique des txids, des frais et des mémos

## Ressources

Utilisez les clés pour lecture seule uniquement lorsque c’est nécessaire et privilégiez la clé la plus restreinte qui réponde à la question posée.

- [Divulgations de paiements](/zcash-tech/payment-disclosures) - prouver certains détails d’un paiement sans accorder un accès continu à un compte
- [ZIP 326 : NU6.3 Conséquences pour les portefeuilles](https://zips.z.cash/zip-0326) — le comportement des clés pour lecture seule dans les pools Orchard et Ironwood
- [ZIP 318 : Migration de Orchard vers Ironwood](https://zips.z.cash/zip-0318) — la manière dont un portefeuille migre ses propres fonds Orchard et ce qu’une clé pour lecture seule peut détecter
- [ZIP 310](https://zips.z.cash/zip-0310) — spécification des clés pour lecture seule
- [Zallet journal des modifications](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — la version qui a ajouté chaque méthode RPC
- [Zkool fichier README](https://github.com/hhanh00/zkool2/blob/main/README.md) — types de comptes et de clés pris en charge
- [ECC, Explication des clés pour lecture seule](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Divulgation sélective et clés pour lecture seule](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Présentation vidéo de Zcash Viewing Key](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
