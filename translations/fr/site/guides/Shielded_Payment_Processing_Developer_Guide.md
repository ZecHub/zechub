<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Traitement fiable des paiements protégés en Zcash payment : guide de mise en œuvre pour les développeurs

## En bref

- Attribuez à chaque facture sa propre adresse compatible uniquement avec Orchard, issue d’un même compte, et associez les paiements à cette adresse. Ne les associez pas à partir des mémos.
- Conservez les montants sous forme de nombres entiers de zatoshis. Recalculez le statut d’une facture à partir de ses paiements lors de chaque synchronisation, au lieu de le définir manuellement.
- Interrogez régulièrement `z_listtransactions` de Zallet, et non `z_listunspent`, et ne tenez compte de son résultat que lorsque le portefeuille indique être synchronisé.
- Attendez environ 30 confirmations (12,5 minutes) pour les commandes ordinaires, soit le même délai qu’utilisaient les portefeuilles avant l’accélération des blocs. Vérifiez les hachages des blocs contenant des paiements récents auprès de votre propre nœud afin qu’une réorganisation ne laisse pas comptabilisé un paiement qui ne figure plus sur la chaîne.
- Prévoyez les paiements partiels, en double, tardifs ou abandonnés. Un paiement protégé ne comporte pas d’adresse d’expéditeur : pour effectuer un remboursement, vous devez donc demander une adresse au client.
- Zallet ne peut pas encore importer de clé pour lecture seule Orchard. [Configurer un compte de réception](#set-up-a-receiving-account) explique quoi faire à la place.

Ce guide porte sur la partie d’une boutique ou d’une application qui transforme « un client a envoyé des ZEC » en « cette commande est payée » : factures, détection, confirmations, réorganisations et situations délicates créées par de vrais clients. Il s’adresse aux développeurs qui exploitent leur propre nœud [Zebra](/zcash-tech/zebra-full-node) et leur propre portefeuille [Zallet](/zcash-tech/zallet). Si vous préférez ne rien exploiter de tout cela, l’Zcashextension de [BTCPay Server](/guides/btcpayserver-zcash-plugin) ou l’un des [prestataires de traitement des paiements](/using-zcash/payment-processors) s’en charge pour vous.

Chaque règle ci-dessous s’accompagne de code fonctionnel provenant d’un petit moteur de paiement Node.js. Il n’a aucune dépendance et comprend une suite de tests qui reproduit tous les scénarios de cette page : [code et tests associés](https://github.com/pearl-max468/zec-shielded-payments-example).

[Détecter les paiements protégés](/zcash-tech/detecting-shielded-payments) explique comment un portefeuille trouve des paiements sur une chaîne où rien ne peut être indexé par adresse, ainsi que le coût de cette opération. Cette page prend le relais.

## Ce que vous allez construire

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Trois règles structurent cette conception :

1. **Une adresse par facture.** Un paiement envoyé à l’adresse d’une facture appartient à cette facture. Pas d’analyse des mémos, pas d’association fondée sur les montants.
2. **Le statut est calculé, jamais attribué.** Chaque synchronisation recalcule chaque facture ouverte à partir des paiements qui y sont enregistrés. Exécutez deux fois la même synchronisation, ou rejouez-la après une panne : vous obtenez le même résultat.
3. **Votre nœud détermine ce qui figure sur la chaîne.** Le portefeuille vous indique les paiements qu’il a trouvés. Votre propre nœud Zebra vous indique si les blocs qui les contiennent font toujours partie de la chaîne.

## Avant de commencer

- **Versions.** Tout ce qui suit a été vérifié avec Zallet v0.1.0-beta.5 (17 décembre 2026) et Zebra v8.0.1. La version bêta 5 de Zallet nécessite `zebrad` 8.0.0 ou une version ultérieure, et non les versions candidates de 8.0.0, qui n’activent pas NU8 sur le réseau principal. Compilez `zebrad` avec la fonctionnalité `indexer`, définissez `indexer_listen_addr` et exécutez-le sur la même machine que Zallet, comme l’explique le [livre de Zallet](https://zcash.github.io/zallet/). Le backend de chaîne Zallet ne fonctionne que sur Linux.
- **Zallet est en version bêta.** Les noms et les champs RPC changent d’une version à l’autre. Avant de vous fier à un nom de champ figurant sur cette page, exécutez `zallet rpc help` sur votre propre binaire, comme le recommande l’[aide-mémoire de Zallet](/using-zcash/zallet-quick-reference-guide).
- **Maintenez Zebra à jour.** Les versions de Zebra s’arrêtent automatiquement à une hauteur prédéfinie afin que personne n’utilise des règles de consensus obsolètes. Selon les notes de version de v8.0.1, la série 8.0.x émet un avertissement après le bloc 3 752 931 et s’arrête après le bloc 3 777 123, vers le 12 janvier 2027. Un serveur de paiement dont le nœud est arrêté ne voit plus les paiements : configurez donc une alerte sur la hauteur du nœud.
- **Gardez tous les ports privés.** Les interfaces JSON-RPC de Zallet et de Zebra utilisent HTTP en clair avec une authentification Basic. Le port d’indexation de Zebra (`indexer_listen_addr`), par lequel Zallet lit l’état de la chaîne, n’a aucune authentification. Liez-les tous à `127.0.0.1`. Zallet refuse une valeur `bind` qui n’est pas une adresse de bouclage, sauf si vous définissez `allow_insecure_remote_bind`. Créez des identifiants Zallet avec `zallet add-rpc-user <name>`.
- **Activez l’interface JSON-RPC de Zebra.** Elle reste désactivée tant que vous ne définissez pas `listen_addr` ; la valeur suggérée est `127.0.0.1:8232` sur le réseau principal. Par défaut, Zebra écrit un fichier témoin pour l’authentification, mais vous pouvez aussi définir `rpc_user` et `rpc_password`. Zallet s’en sert pour accéder au mempool et envoyer des transactions ; votre service l’utilise pour obtenir les hachages des blocs.

## Configurer un compte de réception

Le serveur de paiement doit pouvoir voir les paiements entrants et fournir des adresses. Il ne doit pas pouvoir dépenser les fonds. La façon d’y parvenir dépend d’une fonctionnalité qui manque actuellement à Zallet.

**Zallet ne peut pas encore importer de clé pour lecture seule Orchard.** Dans la version v0.1.0-beta.5, `z_importviewingkey` n’accepte que les clés pour lecture seule complètes étendues Sapling (`zxviews…`). Une clé pour lecture seule unifiée, complète ou entrante, échoue avec le message « Invalid viewing key ». Un compte de consultation limité à Sapling ne peut pas voir les paiements Orchard ou Ironwood. Depuis NU8, aucune nouvelle valeur ne peut entrer dans le pool Sapling : seuls les clients qui détiennent encore des fonds Sapling pourraient donc payer une adresse Sapling. Un compte limité à Sapling manquerait presque tous les paiements. La [page de Zallet](/zcash-tech/zallet) indique que les clés pour lecture seule unifiées peuvent être importées, mais le code source de la version bêta 5 ne le permet pas.

Il reste donc deux configurations possibles.

### Option 1 : un Zallet verrouillé avec son propre compte de réception

Zallet chiffre toujours les phrases mnémoniques et les clés de dépense à l’aide d’une identité [`age`](https://age-encryption.org), qui peut elle-même être protégée par une phrase secrète. Un Zallet dont l’identité n’est jamais déverrouillée démarre tout de même, analyse les blocs et le mempool et répond à tous les appels utilisés dans ce guide : `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` et `getwalletstatus`. L’analyse ne nécessite que les clés pour lecture seule, que Zallet conserve sans chiffrement dans `wallet.db`. Tout appel permettant de dépenser des fonds, comme `z_sendmany` ou `z_sendfromaccount`, échoue avec l’erreur -13, « Wallet is locked ».

Effectuez la configuration avant que le serveur ne reçoive du trafic :

1. Zallet étant arrêté, créez une identité protégée par une phrase secrète et une phrase mnémonique. Choisissez une longue phrase secrète et ne la stockez pas sur le serveur.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Sauvegardez la phrase mnémonique. Zallet ne l’affiche jamais : exportez-la, déchiffrez l’exportation avec l’outil `age`, notez les mots hors ligne et ne conservez aucune copie déchiffrée. Confirmez ensuite la sauvegarde, toujours avec Zallet arrêté. Tant que vous ne l’avez pas fait, `z_getnewaccount` et `z_getaddressforaccount` refusent tous deux de fonctionner et renvoient l’erreur -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Démarrez Zallet et laissez-le se synchroniser. Déverrouillez-le pendant une minute, créez un compte de réception réservé aux paiements des clients, puis verrouillez-le à nouveau. `@-` permet à `zallet rpc` de demander la phrase secrète sans l’afficher, afin qu’elle ne figure pas dans l’historique de votre shell.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Par la suite, ne déverrouillez jamais ce portefeuille sur le serveur de paiement. Il redémarre à l’état verrouillé, car Zallet ne demande jamais la phrase secrète au démarrage.

Pour déplacer les fonds, signez ailleurs :

- Restaurez la phrase mnémonique dans un portefeuille sur une autre machine et transférez tous les fonds vers un stockage à froid, ou
- Construisez la transaction sur le serveur avec `pczt_create` et `pczt_prove`, qui ne nécessitent aucune clé. Signez-la avec `pczt_sign` dans un portefeuille qui détient la phrase de récupération. Exécutez `pczt_extract` sur le serveur pour que son portefeuille enregistre la dépense, puis diffusez la transaction avec `sendrawtransaction` de Zebra.

Transférez régulièrement les fonds afin de laisser peu d’argent sur le compte de réception. Ces transferts n’effacent aucune des données dont vous dépendez : `z_listtransactions` répertorie toujours les paiements déjà dépensés.

Sachez ce qu’un serveur compromis exposerait avec cette configuration :

- Tous les paiements que le compte a reçus et recevra, car les clés pour lecture seule et l’historique sont conservés sans chiffrement dans `wallet.db`.
- La phrase mnémonique chiffrée. Les fonds ne restent en sécurité que tant que la phrase secrète l’est aussi.

### Option 2 : un outil d’analyse acceptant une clé pour lecture seule unifiée

Si aucun élément permettant de dépenser les fonds ne doit se trouver sur le serveur, même chiffré, utilisez un outil d’analyse qui accepte une clé pour lecture seule unifiée. L’Zcashextension [BTCPay Server](/guides/btcpayserver-zcash-plugin) le fait avec un backend Zkool et une UFVK. Le moteur de ce guide n’a besoin que de trois appels au portefeuille, `addressForIndex`, `status` et `listReceived` : vous pouvez donc remplacer l’adaptateur Zallet par un autre outil d’analyse et conserver tout le reste. Lorsque Zallet pourra importer des clés pour lecture seule unifiées, un compte créé à partir d’une clé pour lecture seule entrante deviendra la configuration la plus simple.

Quel que soit l’outil qui analyse la chaîne pour vous, il doit comprendre Ironwood. Les notes Ironwood utilisent un premier octet de texte en clair différent de celui des notes Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)) : l’outil d’analyse doit donc connaître Ironwood pour les lire. Vérifiez ce point avant de vous fier à un tel outil. [Clés pour lecture seule](/zcash-tech/viewing-keys) indique que Zkool a ajouté la prise en charge de Ironwood dans la version 6.24.0. La clé elle-même convient : une clé pour lecture seule créée avant NU6.3 trouve toujours les paiements Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Créer une facture

### Fixer le montant en zatoshis

Convertissez le prix en ZEC une seule fois, lors de la création de la facture, et stockez-le sous forme d’un nombre entier de zatoshis (1 ZEC = 100 000 000 zatoshis). N’additionnez et ne comparez jamais des montants en ZEC sous forme de nombres à virgule flottante : dans JavaScript `0.1 + 0.2 !== 0.3`.

Donnez à la facture une courte durée de validité, de 15 minutes par défaut, pour éviter que le taux de change annoncé ne varie trop. Un portefeuille qui paie une demande ZIP 321 ajoute les frais de réseau au montant : la totalité du montant arrive donc. Un exchange qui déduit ses frais de retrait du montant enverra trop peu, et la facture apparaîtra comme `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Fournir une adresse neuve

Un même compte peut générer un nombre pratiquement illimité d’adresses diversifiées. Sans la clé pour lecture seule, personne ne peut savoir qu’elles appartiennent au même portefeuille, et leur analyse coûte autant que celle d’une seule adresse. Utilisez l’emplacement correspondant au numéro de facture, un indice de diversification, pour dériver une nouvelle adresse pour chaque facture :

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Ne demandez que `["orchard"]` :

- **Les paiements Ironwood arrivent sur les récepteurs Orchard.** Il n’existe pas de type de récepteur Ironwood distinct. Un récepteur appartient au protocole Orchard, et non à un pool ; depuis NU6.3, le portefeuille expéditeur doit envoyer le paiement vers le pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling est fermé aux nouveaux fonds.** Depuis l’activation de [NU8](/zcash-tech/nu8) en décembre 2026, le pool Sapling n’accepte plus de nouvelle valeur et les portefeuilles ne devraient pas créer d’adresses unifiées contenant un récepteur Sapling ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Un récepteur transparent rendrait le paiement public.** Laisser `receiver_types` vide en ajoute également un, ce qui soumet Zallet à une limite d’écart pour les adresses transparentes qui finit par empêcher la création de nouvelles adresses.

Demander deux fois le même indice avec les mêmes types de récepteurs renvoie la même adresse. Vous pouvez donc réessayer cet appel sans risque. Stockez l’indice avec la facture et ne l’attribuez jamais à deux factures.

N’associez pas les paiements à partir de la chaîne de caractères exacte que vous avez affichée. `z_listtransactions` indique l’adresse que le portefeuille a enregistrée pour chaque note, et rien ne garantit qu’il s’agisse de la même chaîne. Associez-les plutôt à la valeur `orchard` que `z_listunifiedreceivers` renvoie pour l’adresse, c’est-à-dire une adresse unifiée ne contenant que ce récepteur :

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Un double-clic sur le bouton « Payer » ne doit pas créer deux factures. Rendez l’identifiant de commande unique dans la base de données et renvoyez la facture existante si elle est déjà présente.

### Définir une expiration en temps et en blocs

Enregistrez deux valeurs d’expiration :

- `expires_at` : l’heure réelle, pour votre page de paiement.
- `expiry_height` : la hauteur actuelle augmentée de la durée de validité divisée par 25 secondes. Vous obtenez ainsi une échéance fondée sur la chaîne si votre backend était indisponible lorsque le client a payé.

Un paiement est pris en compte pour la facture si vous l’avez vu avant `expires_at`, ou s’il a été miné à une hauteur inférieure ou égale à `expiry_height`. La section [Cas limites](#edge-cases) explique pourquoi les deux sont nécessaires.

### Afficher une demande de paiement

Placez l’adresse et le montant dans une URI [ZIP 321](https://zips.z.cash/zip-0321) et affichez-la sous forme de code QR et de lien. Le portefeuille du client remplira ainsi tous les champs et il n’aura plus qu’à confirmer. [URI de demande de paiement](/using-zcash/payment-request-uris) présente le format destiné aux utilisateurs.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Écrivez le montant en ZEC décimal ordinaire, avec au plus 8 chiffres après la virgule. Si vous ajoutez un mémo, encodez-le en base64url sans remplissage et limitez-le à 512 octets. Un mémo associé à une adresse transparente rend l’URI entière invalide. Le code associé construit les URI de cette manière et les vérifie à l’aide des exemples figurant dans ZIP 321.

Vous n’avez pas besoin de mémo. L’adresse identifie déjà la facture, et le portefeuille du client contrôle le mémo : vous ne pouvez donc pas vous y fier. Si vous en souhaitez un pour les propres archives du client, limitez-le à une référence de commande et n’y mettez jamais de données personnelles.

## Détecter les paiements

### Interroger à intervalles rapprochés

Zallet dispose d’un paramètre `external.notify`, équivalent à `walletnotify`, mais il n’est pas encore implémenté : Zallet affiche un avertissement indiquant que cette option n’est pas utilisée. Il n’existe pas non plus d’API d’abonnement : effectuez donc des interrogations régulières. Zallet vérifie lui-même le mempool du nœud chaque seconde ; une interrogation toutes les 5 à 10 secondes suffit donc largement. Veillez à ce que deux interrogations ne se chevauchent jamais dans un même processus.

### Lire `z_listtransactions`, pas `z_listunspent`

`z_listunspent` semble être l’appel évident, mais, dans la version beta.5, ce n’est pas le bon choix pour la détection :

- Il ne répertorie jamais les paiements présents dans le mempool, même si `minconf` vaut 0.
- Il masque les notes de 1 000 zatoshis ou moins, soit les frais marginaux prévus par ZIP 317 depuis que ZIP 2009 les a réduits de 5 000.
- Un paiement disparaît de sa liste dès que vous créez une transaction qui le dépense : transférer tous vos fonds efface donc votre historique de paiements.
- Son filtre `addresses` ne trouve rien dès que vous lui transmettez plus d’une adresse.

`z_listtransactions` (signalé comme expérimental dans le code source) répertorie les transactions minées et non minées, avec l’adresse et la valeur en zatoshis de chaque sortie. Omettez `end_height`, car Zallet n’inclut les transactions non minées que lorsqu’il est absent. Ne conservez ensuite que les sorties correspondant à de véritables paiements de clients :

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

Les vérifications `from_account` et `is_change` excluent également vos propres opérations de gestion de la comptabilité. Si un compte détient encore des fonds Orchard datant d’avant NU6.3, leur passage par [le sas comptable](/zcash-tech/the-turnstile) peut produire des transactions qui ressemblent au paiement d’un client effectué à partir de fonds Orchard ([ZIP 318](https://zips.z.cash/zip-0318)). La différence tient à la destination des fonds : les sorties de migration vont vers vos destinataires internes de monnaie rendue, dont vous ne communiquez jamais les adresses. Classez donc les paiements selon le destinataire qui les a reçus, jamais selon l’apparence de la transaction. Un compte destinataire créé après NU6.3 ne détient jamais de fonds Orchard et ne rencontre donc jamais ce cas.

Enregistrez chaque paiement sous la clé `(txid, pool, output_index)`. Cette clé rend le rapprochement idempotent : les nouvelles analyses, les lignes répétées et les synchronisations rejouées ne peuvent jamais comptabiliser deux fois une même sortie. Une transaction qui règle la même facture au moyen de deux sorties produit deux lignes, qui comptent toutes les deux.

### Ne rapprocher les paiements qu’avec un portefeuille synchronisé

Pendant que Zallet rattrape son retard ou se remet d’une réorganisation, il maintient un verrou de synchronisation. `getwalletstatus` le signale :

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

Ici, `locked` signifie « non synchronisé », et non « portefeuille chiffré ». Ignorez toute la synchronisation lorsque :

- `locked` est vrai, ou que `wallet_tip` ou `fully_synced_height` est absent.
- `fully_synced_height` a plus de quelques blocs de retard sur votre nœud.
- Votre nœud ne possède pas `wallet_tip.blockhash` à cette hauteur, ce qui signifie que le portefeuille se trouve sur une branche abandonnée par le nœud.

Ne laissez jamais une facture expirer lors d’une synchronisation que vous avez ignorée. Un paiement que vous n’avez pas encore détecté pourrait se trouver dans un bloc que le portefeuille n’a pas encore atteint.

## Choisir un nombre de confirmations

[ZIP 218](https://zips.z.cash/zip-0218) a réduit l’intervalle entre les blocs à 25 secondes lors de l’activation de NU7 en novembre 2026. Des blocs plus rapides signifient qu’un plus grand nombre d’entre eux deviennent obsolètes. ZIP 218 estime le taux théorique de blocs obsolètes à environ 3,3 %, contre un taux observé de 0,4 % avant NU7 ; un essai sur un réseau de développement de 99 nœuds a mesuré 4,9 %. Un paiement ayant une seule confirmation risque donc davantage d’être annulé qu’auparavant.

Il n’existe pas de nombre officiel de confirmations pour les commerçants. Voici les recommandations les plus proches :

- [ZIP 315](https://zips.z.cash/zip-0315) suggère d’attendre 10 confirmations avant qu’un portefeuille considère comme dépensables les fonds reçus d’un tiers. Ce chiffre date d’avant les blocs de 25 secondes, lorsque 10 blocs prenaient 12,5 minutes.
- ZIP 218 explique comment le transposer. Selon les modèles fondés sur la puissance de hachage, obtenir la même protection contre une annulation demande désormais un peu plus d’un tiers du temps initial. Selon les modèles économiques, cela demande à peu près autant de temps. Attendre les 12,5 minutes d’autrefois représente environ 30 blocs.
- [ZIP 203](https://zips.z.cash/zip-0203) : « Les interfaces utilisateur et les services ne doivent jamais se fier aux transactions sans confirmation dans Zcash. »

| Confirmations | Temps avec des blocs de 25 secondes | Utilisation raisonnable |
|:--|:--|:--|
| 0 (détecté, non miné) | Quelques secondes | Afficher « paiement reçu, en cours de confirmation ». Ne livrez jamais sur cette base |
| 10 | Environ 4 minutes | Petits montants, pour lesquels une annulation rare constitue une perte acceptable |
| 30 | 12,5 minutes | Commandes ordinaires : la même attente que pour 10 blocs avant NU7 |
| 60 ou plus | 25 minutes ou plus | Livraisons de grande valeur ou irréversibles |

La [page NU7](/zcash-tech/nu7) souligne le même principe : choisissez ce nombre en fonction du délai et du niveau de sécurité dont vous avez besoin, et non par habitude. Quel que soit votre choix, comptez les confirmations jusqu’à `fully_synced_height`, et non jusqu’au sommet de la chaîne de votre nœud, afin de ne jamais créditer des blocs que le portefeuille n’a pas encore analysés.

## Gérer les réorganisations

Une réorganisation remplace les blocs les plus récents par un ensemble différent. Un paiement présent dans un bloc remplacé réapparaît soit dans un nouveau bloc, ce qui est courant, soit disparaît parce qu’une transaction conflictuelle l’a emporté, ce qui est rare.

Zallet gère la partie concernant le portefeuille. À chaque changement du sommet de la chaîne, il trouve le point de divergence, revient en arrière et relance l’analyse. Les transactions situées après le point de retour sont marquées comme non minées plutôt que supprimées ; elles restent répertoriées par `mined_height: null` jusqu’à ce qu’elles soient de nouveau minées ou qu’elles expirent.

La profondeur possible d’une réorganisation détermine la durée pendant laquelle vous devez continuer à surveiller les paiements. Zebra conserve jusqu’à 1 000 blocs sur lesquels il peut revenir, soit environ 7 heures, conformément à une règle locale du nœud. En cas de forte charge, il peut n’en conserver que 100. ZIP 218 indique que les implémentations devraient pouvoir revenir sur au moins 600 blocs. Rien ne garantit encore la finalité sur le réseau principal : Crosslink ne fonctionne que sur le Feature Net de Shielded Labs.

Votre service doit tout de même effectuer ses propres vérifications, puisqu’il enregistre ce que le portefeuille lui a indiqué. Le moteur enregistre le hachage du bloc de chaque paiement miné et effectue deux vérifications peu coûteuses à chaque synchronisation :

1. Le sommet de la chaîne relevé lors de la dernière synchronisation se trouve-t-il toujours sur la chaîne à la même hauteur ? Si oui, rien n’a changé en dessous et aucun paiement enregistré n’a pu être écarté par une réorganisation. Cette vérification ne coûte qu’un appel RPC.
2. Sinon, comparez le hachage du bloc enregistré pour chaque paiement récent avec celui que votre nœud indique à cette hauteur. Tout paiement dont le bloc a disparu redevient non miné, et le décompte de ses confirmations recommence.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` ne fournit aucun hachage de bloc : récupérez-les donc depuis Zebra avec `getblockhash <height>`.

Si une réorganisation fait disparaître un paiement associé à une facture que vous avez déjà marquée comme réglée, déclenchez une alerte plutôt que de modifier discrètement son statut. Avec 30 confirmations, cela ne devrait pratiquement jamais arriver, mais si les marchandises ont été expédiées, quelqu’un doit en être informé.

## Cas Edge

| Ce qui se passe | Ce que fait le moteur | Ce que vous faites |
|:--|:--|:--|
| Le client paie le montant exact | `confirming`, puis `paid` après le nombre de confirmations requis | Livrez |
| Le client paie une partie du montant | `underpaid`, en attendant le solde jusqu’à l’expiration | Affichez le solde restant et conservez la même adresse |
| Le paiement est partiel, puis la facture expire | `expired`, avec le montant partiel indiqué comme `refund_due` | Remboursez le client ou demandez-lui de régler une nouvelle facture |
| Le client paie deux fois ou paie trop | `paid`, avec l’excédent indiqué comme `refund_due` | Remboursez la différence |
| Le paiement arrive après l’expiration | Non crédité. Enregistré comme `refund_due` | Remboursez le client ou acceptez manuellement le paiement |
| Le paiement est détecté avant l’expiration, mais miné après | Comptabilisé : il a été détecté à temps | Rien |
| Votre service était indisponible au moment du paiement | Comptabilisé s’il a été miné avant `expiry_height` | Rien |
| La transaction n’est jamais minée (elle a expiré ou une transaction conflictuelle l’a emporté) | Le paiement cesse d’être comptabilisé lorsque Zallet signale `expired_unmined`, ou après 240 blocs sans être miné, avec un événement `payment.stuck` | Examinez la situation. S’il est miné plus tard, il sera de nouveau comptabilisé |
| Plusieurs sorties règlent une même facture dans une transaction | Leurs montants sont additionnés | Rien |
| Sorties de monnaie rendue ou de migration par le sas comptable | Ignorées | Rien |
| Une réorganisation annule un paiement considéré comme réglé | Retour à `confirming` ou `awaiting_payment`, avec un événement `payment_reversed` | Enquêtez avant toute autre livraison |

Quelques précisions sur les cas les moins évidents :

- **Transactions qui ne sont jamais minées.** Une transaction non minée cesse d’être valide à sa hauteur d’expiration. Avec NU7, ZIP 218 recommande aux portefeuilles de porter l’écart d’expiration par défaut de 40 à 120 blocs, soit toujours environ 50 minutes ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet continue de répertorier une transaction non minée jusqu’à ce que cette hauteur soit dépassée, puis définit `expired_unmined`. Une hauteur d’expiration de 0 signifie que la transaction n’expire jamais ; Zallet ne la signale donc jamais. Fixez votre propre échéance pour les paiements non minés : le moteur cesse d’en comptabiliser un après 240 blocs et émet `payment.stuck` pour qu’une personne l’examine.
- **Lignes manquantes.** Zallet ne supprime pas les transactions non minées : un paiement absent d’une liste constitue donc une anomalie, généralement due à une ligne passée d’une page à une autre pendant l’arrivée de nouvelles transactions. Le moteur attend une deuxième absence avant de cesser de comptabiliser un paiement, ce qui convient aussi aux outils d’analyse qui suppriment effectivement des lignes.
- **Échéances fondées sur le temps.** Pour déterminer si un paiement est en avance ou en retard, utilisez à la fois votre horloge et la chaîne, jamais votre seule horloge. Un serveur qui était indisponible ne doit pas rejeter un client qui a payé à temps.

### Remboursements

Un paiement protégé ne révèle pas sa provenance : vous ne pouvez donc pas renvoyer les fonds à leur source. Demandez une adresse de remboursement lorsqu’un remboursement est nécessaire, ou recueillez-en une à titre facultatif lors du passage en caisse. Certains portefeuilles placent une adresse de réponse dans le mémo, mais aucune norme ne le garantit, et c’est l’expéditeur qui en contrôle le contenu. Avant d’envoyer des fonds à une adresse de remboursement, faites-la confirmer par le client au moyen de votre propre système de comptes.

## Informer votre boutique

N’appelez pas l’API de votre boutique depuis la synchronisation. Écrivez les événements dans une table d’envoi au cours de la même transaction que le changement de statut, puis transmettez-les séparément :

- **Livraison au moins une fois.** Si votre processus s’arrête entre un envoi réussi et le marquage de l’événement comme livré, l’événement est renvoyé. Les destinataires doivent ignorer tout identifiant d’événement qu’ils ont déjà traité.
- **Nouvelles tentatives avec temporisation croissante.** Une boutique indisponible pendant une heure ne doit pas perdre de paiements.
- **Signature de chaque requête.** Calculez un HMAC à partir de l’horodatage et du corps exact de la requête, et faites rejeter les horodatages anciens par le destinataire. Cela bloque les webhooks falsifiés et rejoués.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Le moteur émet `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` et `payment.stuck`. Chacun contient les montants de la facture sous forme de chaînes de caractères représentant des zatoshis.

## Gérer les clés pour lecture seule et les fichiers du portefeuille

Une clé pour lecture seule ne permet pas de déplacer des fonds, mais elle révèle durablement tout ce qu’un compte reçoit. Traitez-la comme une donnée client.

- **Utilisez la clé la moins étendue possible.** Une Incoming Viewing Key (UIVK) permet de voir les paiements reçus à vos adresses. Une Full Viewing Key (UFVK) révèle aussi votre monnaie rendue et tout ce que vous envoyez ([ZIP 316](https://zips.z.cash/zip-0316)). Pour détecter les paiements, il suffit de voir ceux qui arrivent. [Clés pour lecture seule](/zcash-tech/viewing-keys) explique ce que chaque clé révèle.
- **Protégez `wallet.db`.** Zallet y conserve les clés pour lecture seule, les adresses et l’historique des transactions sans chiffrement. Limitez les droits d’accès au fichier, chiffrez le disque et sauvegardez-le avec `zallet backup` plutôt qu’en copiant le fichier pendant que Zallet fonctionne. Chiffrez également les sauvegardes.
- **Gardez les clés à l’écart de tout le reste.** N’envoyez jamais de clé pour lecture seule au navigateur et ne la laissez figurer ni dans les journaux, ni dans les outils de suivi des erreurs, ni dans les données d’analyse, ni dans les demandes d’assistance. Les enregistrements de paiement méritent la même attention : une adresse associée à un identifiant de commande révèle exactement qui a payé quoi.
- **Délimitez les comptes délibérément.** Toute personne possédant la clé pour lecture seule d’un compte voit chaque paiement reçu à chacune de ses adresses. Si un auditeur ou un partenaire ne doit voir qu’une seule boutique, attribuez à celle-ci son propre compte. [Détecter les paiements protégés](/zcash-tech/detecting-shielded-payments) explique le coût de chaque approche.
- **Prévoyez le cas d’une fuite.** Une clé pour lecture seule ne peut pas être révoquée. Si elle fuit, créez un nouveau compte, émettez les nouvelles factures depuis ce compte et transférez-y tous les fonds de l’ancien. Tout ce que l’ancien compte a reçu restera visible pour quiconque possède la clé.
- **Sachez qui d’autre la possède.** Un prestataire de paiement hébergé qui détient votre clé pour lecture seule voit lui aussi vos paiements. C’est le prix à payer pour ne pas exploiter votre propre nœud.

## Liste de contrôle pour la production

- [ ] Zebra et Zallet dans des versions prises en charge, avec une alerte avant la hauteur de bloc à laquelle Zebra s’arrête faute de prise en charge
- [ ] RPC accessible uniquement depuis localhost ou un réseau privé, avec les identifiants fournis par `zallet add-rpc-user`
- [ ] Une adresse exclusivement Orchard par facture, avec l’index enregistré et des identifiants de commande uniques
- [ ] Montants enregistrés partout en zatoshis entiers, y compris dans les webhooks
- [ ] Détection via `z_listtransactions`, sous réserve de `getwalletstatus`
- [ ] Nombre de confirmations choisi selon la valeur de la commande. Aucune expédition sans confirmation
- [ ] Hashs des blocs enregistrés et vérifiés auprès de votre propre nœud
- [ ] Procédure de remboursement pour les paiements partiels, doubles, tardifs ou arrivés après expiration
- [ ] Webhooks signés, renvoyés en cas d’échec et dédupliqués par identifiant d’événement
- [ ] Clés de dépense conservées hors du serveur de paiement, et base de données du portefeuille et sauvegardes protégées
- [ ] Délai limite pour les paiements qui restent non minés
- [ ] Alertes en cas de synchronisation interrompue pendant plus de quelques minutes, de nœud arrêté ou en retard, de `payment_reversed`, de `payment.stuck` ou de remboursements à effectuer
- [ ] Un paiement de test sur le réseau de test, puis un petit paiement sur le réseau principal, avant d’accepter de véritables commandes

## Testez le système

Le code d’accompagnement fonctionne sur Node.js 24 sans dépendances : `npm test`. Sa suite de tests utilise une chaîne simulée capable de miner des blocs et de subir des réorganisations, ainsi qu’un portefeuille simulé qui y lit les données comme le ferait Zallet. Elle rejoue chaque ligne du tableau des cas particuliers, ainsi que des réorganisations peu profondes et profondes, un portefeuille en retard ou situé sur une autre branche, des listes de transactions intermittentes, des paiements qui restent non minés, des lignes RPC en double, des validations de commande simultanées et des tentatives répétées d’envoi de webhooks. Pour vérifier les tests eux-mêmes, chaque mécanisme de protection du moteur a été désactivé à tour de rôle, et chacune de ces modifications a fait échouer au moins un test.

L’adaptateur Zallet est testé avec un serveur HTTP local qui renvoie des réponses conformes aux formats figurant dans le code source de Zallet v0.1.0-beta.5. Cela vérifie l’analyse et le filtrage des réponses, mais pas le fonctionnement avec un portefeuille réel. Avant la mise en production, exécutez le service avec Zallet sur le réseau de test et envoyez-lui de vrais paiements : un paiement intégral, un paiement partiel, un paiement double et un paiement tardif.

## Pages connexes

- [Détection des paiements protégés](/zcash-tech/detecting-shielded-payments) : fonctionnement du déchiffrement à l’essai, coût de l’analyse et choix d’une architecture de comptes
- [Zallet](/zcash-tech/zallet) et l’[Zalletaide-mémoire](/using-zcash/zallet-quick-reference-guide)
- [Guide de migration : de zcashd vers Zebrad et Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Clés pour lecture seule](/zcash-tech/viewing-keys)
- [URI de demande de paiement](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [le sas comptable](/zcash-tech/the-turnstile) et [NU8](/zcash-tech/nu8)
- [BTCPay Server Zcashextension](/guides/btcpayserver-zcash-plugin) et [prestataires de traitement des paiements](/using-zcash/payment-processors), si vous préférez ne pas développer ce système vous-même

## Références

- [ZIP 203 : expiration des transactions](https://zips.z.cash/zip-0203)
- [ZIP 218 : intervalle cible de 25 secondes entre les blocs](https://zips.z.cash/zip-0218)
- [ZIP 219 : désactivation de l’ajout de nouvelle valeur au pool de valeur de la chaîne Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315 : bonnes pratiques pour les implémentations de portefeuilles](https://zips.z.cash/zip-0315)
- [ZIP 302 : format normalisé du champ mémo](https://zips.z.cash/zip-0302)
- [ZIP 316 : adresses unifiées et clés unifiées pour lecture seule](https://zips.z.cash/zip-0316)
- [ZIP 317 : mécanisme de frais de transfert proportionnels](https://zips.z.cash/zip-0317)
- [ZIP 318 : migration de Orchard vers Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321 : URI de demande de paiement](https://zips.z.cash/zip-0321)
- [ZIP 326 : conséquences de NU6.3 pour les portefeuilles](https://zips.z.cash/zip-0326)
- [ZIP 2005 : récupération quantique de Ironwood](https://zips.z.cash/zip-2005)
- [Zalletcode source](https://github.com/zcash/zallet) et [Zalletdocumentation](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
