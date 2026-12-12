<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>


# Transactions

ZEC est un actif numérique largement utilisé pour les paiements. Il offre de solides fonctionnalités de confidentialité qui le rendent adapté à diverses transactions, comme payer des proches, effectuer des achats ou faire des dons. Pour optimiser la confidentialité et la sécurité, il est essentiel de comprendre le fonctionnement des différents types de transactions au sein de Zcash.

## En bref

- Zcash prend en charge deux types de transaction : les transactions **protégées**, qui gardent les détails privés, et les transactions **transparentes**, qui les enregistrent publiquement.
- Les adresses protégées commencent par `u` ou `z`. Les adresses transparentes commencent par `t` et fonctionnent un peu comme une adresse Bitcoin.
- Vous choisissez le type de chaque paiement. La confidentialité est une option que Zcash vous offre, et non un paramètre décidé par quelqu’un d’autre.
- Le retrait depuis un exchange est l’étape où les gens perdent le plus souvent leur confidentialité. Si l’exchange ne prend en charge que les retraits transparents, protégez vous-même les fonds après leur arrivée.
- Les frais suivent [ZIP 317](https://zips.z.cash/zip-0317) et augmentent en fonction de la taille de la transaction. Les transactions envoyées depuis des portefeuilles qui utilisent encore les anciens frais fixes peuvent être retardées.
- La plupart des transactions Zcash ont une hauteur d’expiration inférieure à [ZIP 203](https://zips.z.cash/zip-0203). Si une transaction expire avant d’être minée, elle ne peut plus être confirmée après cette hauteur d’expiration et peut devoir être renvoyée.

## Quatre types de paiement

Chaque Zcash payment appartient à l’un des quatre types. Ce que les personnes qui observent la chaîne peuvent voir dépend du type que vous envoyez.

| Type | Parcours | Données visibles on-chain |
| --- | --- | --- |
| Protégée | Protégée vers protégée | Aucun détail sur l’expéditeur, le destinataire ou le montant |
| Protection | Transparente vers protégée | Expéditeur et montant |
| Déprotection | Protégée vers transparente | Destinataire et montant |
| Transparente | Transparente vers transparente | Expéditeur, destinataire et montant |

Le montant est visible chaque fois que des fonds passent entre les côtés transparent et protégé, car le réseau doit comptabiliser la valeur qui entre dans le pool protégé ou en sort. Les mémos n’existent que dans les paiements qui arrivent à une adresse protégée, et ils sont chiffrés.

## Transactions protégées

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash expliquées : transactions protégées Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Une transaction protégée transfère ZEC entre des adresses protégées. Les adresses protégées commencent par `u` (unifiées) ou `z` (Sapling). Lorsque vous envoyez des transactions protégées, vous et les personnes avec qui vous effectuez des transactions pouvez préserver un niveau de confidentialité impossible à atteindre sur les réseaux de paiement où tout est public par défaut.

Le plus simple est d’envoyer une transaction protégée avec un portefeuille qui prend en charge les pools protégés que vous prévoyez d’utiliser. Avant de compter sur un portefeuille pour préserver votre confidentialité, vérifiez qu’il prend en charge l’envoi et la réception de transactions protégées, ainsi que le pool que vous prévoyez d’utiliser. Lorsque vous retirez ZEC d’un exchange, vérifiez si celui-ci prend en charge les retraits protégés ou transparents. S’il ne prend en charge que les retraits transparents, transférez les fonds vers un portefeuille compatible avec les adresses protégées après leur arrivée.

L’utilisation de transactions protégées pour envoyer et recevoir des fonds est le meilleur moyen de préserver votre confidentialité et de réduire le risque de divulgation de données de paiement.

## Transactions transparentes

Les transactions transparentes fonctionnent comme les transactions Bitcoin. Leurs détails sont visibles publiquement sur la blockchain, notamment les adresses transparentes et les montants transparents. Évitez les transactions transparentes lorsque la confidentialité est prioritaire.

Les adresses transparentes restent utiles dans certaines situations, surtout lorsqu’un exchange ou un service ne prend pas en charge les adresses protégées. Si vous recevez ZEC sur une adresse transparente, pensez à le protéger avant d’effectuer d’autres paiements.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Découvrez les portefeuilles protégés Zcash !"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Une comparaison simple

Une transaction transparente est comme une carte postale. Le facteur la livre, mais toute personne qui la manipule en chemin peut lire le message, voir qui l’a envoyée et qui la reçoit.

Une transaction protégée est comme une enveloppe scellée. Le service postal confirme toujours qu’une véritable lettre, affranchie avec un véritable timbre, a circulé dans le système, et personne ne peut en falsifier une ni envoyer deux fois la même lettre. Le contenu de l’enveloppe reste entre l’expéditeur et le destinataire.

L’essentiel, c’est que Zcash vous laisse choisir le type à envoyer, pour chaque paiement.

## Envoyer un paiement protégé

Les écrans varient selon le portefeuille, mais les étapes sont les mêmes :

1. **Vérifiez que votre portefeuille est synchronisé** et à jour.
2. **Collez ou scannez l’adresse du destinataire.** Une adresse unifiée ou protégée préserve la confidentialité du paiement. Une adresse transparente entraîne un paiement de déprotection.
3. **Saisissez le montant** et, si vous le souhaitez, un mémo chiffré.
4. **Vérifiez les frais.** Le portefeuille les calcule pour vous.
5. **Envoyez le paiement**, puis suivez son statut jusqu’à la confirmation de la transaction.

Pour un premier paiement, envoyez un petit montant et confirmez sa réception avant d’en envoyer davantage.

## Frais Zcash

Laissez votre portefeuille calculer les frais du réseau et vérifiez-les avant d’envoyer le paiement. Les frais sont payés en ZEC : **1 ZEC = 100 000 000 zatoshis**. Leur montant en dollars américains dépend également du taux de change de ZEC.

### Pourquoi deux paiements peuvent avoir des frais différents

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcule les frais conventionnels à partir des **actions logiques**, plutôt que sous forme d’un pourcentage du montant envoyé :

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Les actions logiques mesurent les composants d’une transaction. Par exemple, une transaction utilisant uniquement Orchard dépend du nombre de ses actions Orchard ; une transaction utilisant uniquement Sapling dépend du plus élevé entre le nombre de dépenses et celui de sorties. Les contributions de différents pools s’additionnent. Les composants transparents sont calculés en fonction de leur taille. Consultez ZIP 317 pour connaître la formule complète, y compris Ironwood et les anciens Sprout.

Dépenser de nombreuses petites notes reçues ou utiliser plusieurs pools peut donc coûter plus cher qu’un paiement plus simple de même valeur. Le nombre de destinataires ne suffit pas à calculer les frais : la monnaie rendue et le remplissage comptent aussi.

Ces exemples partent d’un nombre d’actions logiques déjà calculé :

| Actions logiques | À 5 000 zatoshis par action | À 1 000 zatoshis par action |
| --- | --- | --- |
| 2 | 10 000 zatoshis / 0,0001 ZEC | 2 000 zatoshis / 0,00002 ZEC |
| 3 | 15 000 zatoshis / 0,00015 ZEC | 3 000 zatoshis / 0,00003 ZEC |
| 10 | 50 000 zatoshis / 0,0005 ZEC | 10 000 zatoshis / 0,0001 ZEC |

### Quel frais marginal s’applique

**Vérifié le 19 novembre 2026 :** sur Mainnet, la révision 2 de ZIP 317 ([ZIP 2009](https://zips.z.cash/zip-2009)) s’applique à partir du bloc **3 590 000**, miné le 19 novembre 2026. Le frais marginal est désormais de **1 000 zatoshis** par action logique ; une transaction minimale coûte donc 2 000 zatoshis (0,00002 ZEC) au lieu de 10 000 (0,0001 ZEC). Sur Testnet, ce frais s’applique depuis le bloc 4 465 026, la hauteur d’activation de Testnet NU7.

Pour les portefeuilles, la hauteur à prendre en compte est celle du bloc dans lequel la transaction devrait être minée ; les nœuds utilisent la hauteur du bloc suivant. Les nœuds ont d’abord appliqué la nouvelle politique de relais, comme l’exige ZIP 2009 : le mempool de Zebra accepte 1 000 zatoshis par action à partir de [v6.4.0](https://github.com/ZcashFoundation/zebra/releases/tag/v6.4.0), et à partir de [v7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) son RPC `getstandardfee` indique 1 000 dès que le bloc suivant atteint la hauteur 3 590 000. [v7.2.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.2.0) (1er décembre 2026) abaisse encore le seuil du mempool de Zebra, à 400 zatoshis par action logique avec un minimum de 800 par transaction, mais son `getstandardfee` recommande toujours 1 000 ; les portefeuilles devraient donc continuer à payer 1 000. Le `getstandardfee` de Zakura recommande au moins 1 000 à partir de [v1.8.4](https://github.com/zakura-core/zakura/releases/tag/v1.8.4). lightwalletd [v0.6.1](https://github.com/zcash/lightwalletd/releases/tag/v0.6.1) transmet la valeur du serveur dorsal aux portefeuilles légers au moyen d’un nouvel appel `GetStandardFee`.

Les portefeuilles adoptent ces changements selon leur propre calendrier de versions. [Zkool 6.37.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.37.0) suit ZIP 2009, avec une option de remplacement dans ses paramètres. Un portefeuille qui paie encore 5 000 zatoshis par action paie trop, mais ses transactions sont toujours relayées. Tant que tous les portefeuilles n’auront pas adopté le nouveau frais, celui-ci peut donner une indication du logiciel utilisé pour créer une transaction. Mettez donc votre portefeuille à jour au lieu de définir le frais manuellement.

### Si l’estimation semble incorrecte

Vérifiez que votre portefeuille est à jour et synchronisé. Comparez séparément ses frais réseau et les frais de retrait facturés par le service d’envoi : le montant indiqué par un service ne correspond pas à la formule de ZIP 317. Pour un paiement en attente, suivez les [étapes de dépannage ci-dessous](#troubleshooting-stuck-transactions) avant de le renvoyer.

ZIP 317 est une politique des portefeuilles et des nœuds, et non une règle de consensus qui impose exactement ces frais. Payer les frais conventionnels améliore la compatibilité du relais, mais ne garantit pas un délai de confirmation.

## Résoudre les problèmes de transactions bloquées

Une transaction Zcash n’est pas définitive simplement parce qu’elle apparaît dans votre portefeuille. Pour un usage courant, elle le devient après avoir été minée dans un bloc et avoir reçu suffisamment de confirmations selon votre situation. Les exchanges et les services peuvent exiger plus de confirmations que le nombre affiché par défaut par un portefeuille.

L’expiration dépend d’une **hauteur de bloc**, et non d’un compte à rebours fixe. Pour un paiement ordinaire dont la hauteur d’expiration est différente de zéro, cette hauteur est celle du dernier bloc dans lequel il peut être miné. Par exemple, un paiement qui expire à la hauteur 3539 peut être inclus dans le bloc 3539 ; le bloc 3540 arrive trop tard. Une hauteur d’expiration de 0 signifie qu’un paiement ordinaire n’expire pas. Consultez [ZIP 203](https://zips.z.cash/zip-0203).

Les valeurs par défaut ne sont pas des échéances universelles. ZIP 203 prévoyait 40 blocs après Blossom, soit environ 50 minutes avec un intervalle cible de 75 secondes. Depuis l’activation de NU7 le 6 novembre 2026 (bloc 3 543 405), l’intervalle cible est de 25 secondes et ZIP 218 recommande une valeur par défaut de 120 blocs, soit toujours environ 50 minutes ([ZIP 218](https://zips.z.cash/zip-0218)). Les paramètres et les implémentations des portefeuilles peuvent varier, tout comme les intervalles réels entre les blocs. Vérifiez la hauteur d’expiration de la transaction concernée au lieu de décider quand la renvoyer en fonction du temps écoulé.

L’expiration n’annule pas un paiement déjà miné et ne crée pas de transaction de remboursement. Si la transaction d’origine a expiré sans être minée, elle n’a jamais été réglée on-chain. Votre portefeuille devra peut-être se synchroniser avant d’afficher à nouveau les fonds correspondants comme disponibles.

Suivez cet arbre de décision avant de renvoyer un paiement :

1. **Votre portefeuille affiche-t-il un identifiant de transaction ?**
   - Sinon, le portefeuille n’a peut-être pas encore créé ou diffusé la transaction. Vérifiez l’état de synchronisation, la connexion Internet, la version du portefeuille et tout message d’erreur.
   - Si oui, copiez l’identifiant de transaction et continuez.
2. **La transaction est-elle confirmée dans un bloc ?**
   - Si oui, attendez le nombre de confirmations exigé par votre portefeuille, exchange, commerçant ou service.
   - Sinon, continuez.
3. **La hauteur d’expiration non nulle de la transaction non minée est-elle dépassée ?**
   - Si non, ne renvoyez pas encore manuellement le même paiement. La transaction d’origine peut toujours être confirmée.
   - Si oui, laissez le portefeuille se synchroniser et vérifiez que la transaction d’origine n’a pas été minée à cette hauteur ou avant. Suivez ensuite les indications du portefeuille pour créer une transaction de remplacement si nécessaire.
4. **La transaction apparaît-elle sur un serveur ou explorateur, mais pas sur un autre ?**
   - Considérez cela comme un problème de visibilité sur le réseau, et non comme une preuve que la transaction a échoué. Les vues du mempool peuvent différer d’un nœud à l’autre.
   - Attendez, synchronisez à nouveau votre portefeuille ou passez à un autre serveur fiable si votre portefeuille le permet.
5. **La transaction a-t-elle disparu après avoir été déclarée confirmée ?**
   - Une réorganisation temporaire de la chaîne peut supprimer une transaction de la meilleure chaîne.
   - Attendez quelques blocs supplémentaires. Si la transaction réapparaît, continuez d’attendre les confirmations. Si elle ne réapparaît pas et finit par expirer, créez une nouvelle transaction.
6. **Le portefeuille vous demande-t-il de renvoyer le paiement ?**
   - Suivez les indications actuelles du portefeuille uniquement après avoir vérifié que la transaction précédente a expiré, échoué ou n’est plus valide.
   - Si vous avez un doute, contactez l’assistance avant de renvoyer le paiement.

## En attente, expirées, abandonnées et réorganisées

- **En attente** signifie que la transaction a été créée ou diffusée, mais qu’elle n’a pas encore été minée dans un bloc.
- **Expirée** signifie que la hauteur d’expiration de la transaction est dépassée. Avec ZIP 203, une transaction ayant une hauteur d’expiration ne peut pas être minée après cette hauteur.
- **Abandonnée** signifie qu’un ou plusieurs nœuds ne conservent plus la transaction dans leur mempool. Cela peut être dû à l’expiration, à des frais trop bas, à la politique du mempool, à un redémarrage ou à des différences de relais.
- **Réorganisée** signifie qu’un bloc contenant précédemment la transaction ne fait plus partie de la meilleure chaîne. La transaction pourra être minée à nouveau plus tard ou redevenir en attente si elle est toujours valide.

## Quand ne pas renvoyer un paiement

Ne renvoyez pas immédiatement un paiement simplement parce qu’une transaction est en attente, lente ou absente d’un explorateur. Un renvoi prématuré peut prêter à confusion et, selon la façon dont le portefeuille prépare le nouveau paiement, risque d’entraîner un double paiement.

Attendez ou demandez de l’aide d’abord dans les cas suivants :

- La transaction a un identifiant et n’a pas expiré.
- Un serveur l’affiche, mais pas un autre.
- Elle a été minée récemment, mais a perdu des confirmations après une possible réorganisation.
- Le service destinataire n’a pas fini de compter les confirmations.
- Votre portefeuille est encore en cours de synchronisation.

En général, il est plus sûr de renvoyer un paiement uniquement lorsque le portefeuille indique clairement que la transaction a expiré ou échoué, ou lorsque l’assistance confirme que la transaction d’origine ne peut pas être confirmée.

## Vérifications qui préservent la confidentialité

Vous pouvez vérifier le statut général d’une transaction sans divulguer plus d’informations que nécessaire :

- Vérifiez que votre portefeuille est entièrement synchronisé.
- Vérifiez que l’application du portefeuille est à jour.
- Vérifiez que la transaction a un identifiant.
- Vérifiez si la transaction est confirmée, en attente, expirée ou échouée.
- Vérifiez la hauteur actuelle du bloc et comparez-la à la hauteur d’expiration de la transaction si votre portefeuille l’affiche.
- Pour les transactions transparentes, un explorateur de blocs peut afficher la transaction publique, les adresses, les montants et les confirmations.
- Pour les transactions protégées, un explorateur de blocs peut indiquer qu’une transaction existe, mais il ne peut pas afficher les détails protégés de l’expéditeur, du destinataire, du montant ou du mémo.

## Informations à ne pas partager publiquement

Ne publiez jamais ces informations dans une discussion publique, sur les réseaux sociaux ou dans un outil de suivi des problèmes :

- Phrase de récupération
- Clé de dépense, clé privée ou sauvegarde du portefeuille
- Full Viewing Key
- Captures d’écran affichant des soldes, des adresses complètes, des mémos, des codes QR ou des détails de compte d’exchange
- Documents d’identité ou dossiers de récupération de compte

Un identifiant de transaction est public sur la chaîne, mais il peut tout de même relier votre demande d’assistance à votre identité. Si la confidentialité est importante, communiquez-le uniquement à un canal d’assistance fiable.

## Informations utiles pour les équipes d’assistance

Lorsque vous demandez de l’aide à l’assistance d’un portefeuille, d’un exchange ou d’un service, ne communiquez que les informations utiles :

- Nom du portefeuille ou du service
- Version de l’application et système d’exploitation
- Indiquez si la transaction est protégée, transparente ou entre des adresses protégées et transparentes
- Identifiant de transaction, si vous acceptez de le communiquer
- Heure approximative de l’envoi
- Indiquez si le portefeuille est entièrement synchronisé
- Statut exact affiché par le portefeuille
- Message d’erreur exact, après suppression des données privées
- Capture d’écran où les soldes, adresses, mémos et détails de compte sont masqués

Les équipes d’assistance n’ont pas besoin de votre phrase de récupération, clé de dépense, clé privée ou clé complète pour lecture seule.

## Erreurs courantes

- **Supposer que tout portefeuille répertoriant ZEC peut l’envoyer de manière privée.** Plusieurs portefeuilles multidevises ne prennent en charge que le côté transparent de Zcash. Vérifiez les pools pris en charge par le portefeuille avant de compter sur lui pour préserver votre confidentialité. La page [Portefeuilles](https://zechub.wiki/using-zcash/wallets) les répertorie pour chaque option.
- **Retirer des fonds vers une adresse transparente et les y laisser.** Le retrait lui-même est public, et tous les mouvements ultérieurs depuis cette adresse le sont aussi. Protégez les fonds dès leur arrivée.
- **Considérer la confidentialité comme un paramètre que vous activez une fois pour toutes.** Chaque transaction est un choix distinct. Envoyer un paiement protégé aujourd’hui n’annule pas un paiement transparent effectué la semaine dernière.
- **Réutiliser une adresse transparente pour tout.** Comme les opérations transparentes restent visibles en permanence, la réutilisation d’une seule adresse finit par relier des paiements qui n’avaient aucune raison d’être associés.
- **Envoyer un paiement avec des frais par défaut obsolètes.** Les portefeuilles qui n’ont pas adopté ZIP 317 peuvent encore appliquer les anciens frais fixes, ce qui peut laisser une transaction sans confirmation.
- **Renvoyer un paiement avant l’expiration.** Une transaction en attente peut encore être confirmée jusqu’à son expiration. Vérifiez son statut d’expiration avant de créer un autre paiement.

## Remarque

Veuillez noter que le moyen le plus sûr d’utiliser ZEC consiste à privilégier les transactions protégées chaque fois que l’expéditeur, le destinataire, le portefeuille et le service les prennent tous en charge. Certains portefeuilles et exchanges prennent en charge les [adresses unifiées](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), qui peuvent réunir plusieurs types de destinataire Zcash dans une seule adresse.

## Ressources

- [ZIP 203 : expiration des transactions](https://zips.z.cash/zip-0203)
- [ZIP 317 : mécanisme de frais de transfert proportionnels](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Pages connexes

- [Portefeuilles](/using-zcash/wallets) - quels portefeuilles prennent en charge l’envoi de transactions protégées, et lesquels ne prennent en charge que les transactions transparentes
- [Divulgation des paiements](/zcash-tech/payment-disclosures) - comment un expéditeur peut prouver certains détails d’un paiement protégé
- [Pools protégés](/using-zcash/shielded-pools) - Sapling et Orchard, les pools qui contiennent vos fonds protégés
- [Mémos](/using-zcash/memos) - messages chiffrés pouvant accompagner une transaction protégée
- [Adresses d’exchange transparentes](/using-zcash/transparent-exchange-addresses) - les adresses TEX et les raisons pour lesquelles les exchanges les utilisent
- [Exchanges dépositaires](/using-zcash/custodial-exchanges) - exchanges prenant en charge les retraits protégés

## ZEC vers le convertisseur ZAT
