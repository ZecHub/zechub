<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>


# Transactions

ZEC est un actif numérique largement utilisé pour les paiements, qui offre de solides fonctionnalités de confidentialité adaptées à divers types de transactions, comme payer des amis, effectuer des achats ou faire des dons. Pour maximiser la confidentialité et la sécurité, il est essentiel de comprendre le fonctionnement des différents types de transactions au sein de Zcash.

## En bref

- Zcash prend en charge deux types de transaction : les transactions **protégées**, qui gardent les détails privés, et les transactions **transparentes**, qui les enregistrent publiquement.
- Les adresses protégées commencent par `u` ou `z`. Les adresses transparentes commencent par `t` et fonctionnent à peu près comme une adresse Bitcoin.
- Vous choisissez le type de chaque paiement. La confidentialité est une option que Zcash vous offre, et non un paramètre décidé par quelqu’un d’autre.
- Les retraits depuis un exchange sont l’endroit le plus courant où les gens perdent leur confidentialité. Si l’exchange ne prend en charge que les retraits transparents, protégez vous-même les fonds dès leur arrivée.
- Les frais suivent [ZIP 317](https://zips.z.cash/zip-0317) et augmentent avec la taille de la transaction. Les portefeuilles qui envoient encore l’ancien frais fixe peuvent voir leurs transactions retardées.
- La plupart des transactions Zcash ont une hauteur d’expiration inférieure à [ZIP 203](https://zips.z.cash/zip-0203). Si une transaction expire avant d’être minée, elle ne peut plus être confirmée après cette hauteur d’expiration et devra peut-être être renvoyée.

## Quatre types de paiement

Chaque Zcash payment appartient à l’un des quatre types. Ce que peut voir toute personne observant la chaîne dépend du type que vous envoyez.

| Type | Parcours | Visible on-chain |
| --- | --- | --- |
| Protégé | De protégé à protégé | Rien sur l’expéditeur, le destinataire ou le montant |
| Protection | De transparent à protégé | L’expéditeur et le montant |
| Déprotection | De protégé à transparent | Le destinataire et le montant |
| Transparent | De transparent à transparent | L’expéditeur, le destinataire et le montant |

Le montant est visible chaque fois que les fonds passent entre les côtés transparent et protégé, car le réseau doit comptabiliser la valeur qui entre dans le pool protégé ou en sort. Les mémos n’existent que dans les paiements qui atteignent une adresse protégée, et ils sont chiffrés.

## Transactions protégées

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash expliqué : transactions protégées Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Une transaction protégée déplace des ZEC entre des adresses protégées. Les adresses protégées commencent par `u` (unifiées) ou `z` (Sapling). Lorsque vous envoyez des transactions protégées, vous et les personnes avec qui vous effectuez des transactions pouvez préserver un niveau de confidentialité impossible à obtenir sur les réseaux de paiement publics par défaut.

Il est plus facile d’envoyer une transaction protégée avec un portefeuille qui prend en charge les pools protégés que vous comptez utiliser. Avant de vous fier à un portefeuille pour protéger votre confidentialité, vérifiez qu’il prend en charge l’envoi protégé, la réception protégée et le pool que vous comptez utiliser. Lorsque vous retirez des ZEC depuis un exchange, vérifiez si celui-ci prend en charge les retraits protégés ou transparents. S’il ne prend en charge que les retraits transparents, transférez les fonds vers un portefeuille compatible avec les transactions protégées dès leur arrivée.

Utiliser des transactions protégées pour envoyer et recevoir des fonds est le meilleur moyen de préserver votre confidentialité et de réduire le risque de divulgation de données de paiement.

## Transactions transparentes

Les transactions transparentes fonctionnent de manière similaire aux transactions Bitcoin. Leurs détails sont visibles publiquement sur la blockchain, notamment les adresses et les valeurs transparentes. Évitez les transactions transparentes lorsque la confidentialité est une priorité.

Les adresses transparentes restent utiles dans certaines situations, notamment lorsqu’un exchange ou un service ne prend pas en charge les adresses protégées. Si vous recevez des ZEC sur une adresse transparente, envisagez de les protéger avant d’effectuer d’autres paiements.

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

## Une façon simple de se représenter les choses

Une transaction transparente est comme une carte postale. Le facteur la livre, mais toute personne qui la manipule en chemin peut lire le message, voir qui l’a envoyée et qui la reçoit.

Une transaction protégée est comme une enveloppe scellée. Le service postal confirme toujours qu’une vraie lettre affranchie a bien circulé dans le système, et personne ne peut en falsifier une ni envoyer deux fois la même lettre. Le contenu de l’enveloppe reste entre l’expéditeur et le destinataire.

L’essentiel, c’est que Zcash vous laisse choisir le type de transaction à envoyer, paiement par paiement.

## Envoyer un paiement protégé

Les écrans varient selon le portefeuille, mais les étapes restent les mêmes :

1. **Vérifiez que votre portefeuille est synchronisé** et à jour.
2. **Collez ou scannez l’adresse du destinataire.** Une adresse unifiée ou protégée garde le paiement privé. Une adresse transparente en fait un paiement de déprotection.
3. **Saisissez le montant** et, si vous le souhaitez, un mémo chiffré.
4. **Vérifiez les frais.** Le portefeuille les choisit pour vous.
5. **Envoyez**, puis suivez le statut jusqu’à la confirmation de la transaction.

Pour un premier paiement, envoyez un petit montant et vérifiez qu’il est bien arrivé avant d’en envoyer davantage.

## Frais Zcash

Laissez votre portefeuille calculer les frais du réseau et vérifiez-les avant l’envoi. Les frais sont payés en ZEC : **1 ZEC = 100,000,000 zatoshis**. Leur montant en dollars américains dépend également du taux de change de ZEC.

### Pourquoi deux paiements peuvent avoir des frais différents

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcule les frais conventionnels à partir des **actions logiques**, plutôt qu’en fonction d’un pourcentage du montant envoyé :

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Les actions logiques mesurent les composants d’une transaction. Par exemple, une transaction composée uniquement de Orchard utilise son nombre d’actions Orchard ; une transaction composée uniquement de Sapling utilise le plus élevé entre le nombre de dépenses et celui des sorties. Les contributions des différents pools s’additionnent. Les composants transparents sont calculés en fonction de leur taille. Consultez ZIP 317 pour connaître la formule complète, y compris Ironwood et les anciens Sprout.

Dépenser de nombreuses petites notes reçues ou utiliser plusieurs pools peut donc coûter plus cher qu’un paiement plus simple de même valeur. Le nombre de destinataires ne suffit pas à calculer les frais : la monnaie rendue et le remplissage comptent aussi.

Ces exemples partent d’un nombre d’actions logiques déjà calculé :

| Actions logiques | À 5,000 zatoshis par action | À 1,000 zatoshis par action |
| --- | --- | --- |
| 2 | 10,000 zatoshis / 0.0001 ZEC | 2,000 zatoshis / 0.00002 ZEC |
| 3 | 15,000 zatoshis / 0.00015 ZEC | 3,000 zatoshis / 0.00003 ZEC |
| 10 | 50,000 zatoshis / 0.0005 ZEC | 10,000 zatoshis / 0.0001 ZEC |

### Quel frais marginal s’applique

**Vérifié le 11 novembre 2026 :** ZIP 317 répertorie la révision 2 et [ZIP 2009](https://zips.z.cash/zip-2009) comme proposées. Avant la révision 2, le frais marginal est de 5,000 zatoshis. La révision 2 fixe ce montant à 1,000, soit un minimum de 2,000 zatoshis au lieu de 10,000.

La proposition indique la hauteur **3,590,000** sur le Mainnet, prévue aux alentours du 19 novembre 2026, et la hauteur **4,465,026** sur le Testnet. Une estimation calendaire n’est pas la condition d’activation. Pour les portefeuilles, la hauteur pertinente est celle du bloc dans lequel la transaction devrait être minée ; les nœuds utilisent la hauteur du bloc suivant. Consultez à nouveau les spécifications liées et les consignes de mise à jour de votre portefeuille à mesure que le déploiement évolue.

Ne forcez pas manuellement le frais inférieur au seul motif qu’une proposition ou une version logicielle le mentionne. ZIP 2009 exige que les nœuds déploient la nouvelle politique de relais avant que les portefeuilles adoptent ce frais ; les nœuds utilisant les anciens paramètres peuvent refuser de relayer la transaction à frais réduits. Le Testnet et le Mainnet ont aussi des hauteurs d’activation différentes.

### Si l’estimation semble incorrecte

Vérifiez que votre portefeuille est à jour et synchronisé. Comparez séparément ses frais réseau et les frais de retrait du service d’envoi : le montant annoncé par un service ne correspond pas à la formule de ZIP 317. Pour un paiement en attente, suivez les [étapes de dépannage ci-dessous](#troubleshooting-stuck-transactions) avant de le renvoyer.

ZIP 317 est une politique de portefeuille et de nœud, et non une règle de consensus qui impose exactement ces frais. Payer le frais conventionnel améliore la compatibilité du relais ; cela ne garantit pas un délai de confirmation.

## Résoudre les problèmes de transactions bloquées

Une transaction Zcash n’est pas définitive simplement parce qu’elle apparaît dans votre portefeuille. Elle le devient pour un usage courant une fois minée dans un bloc et suffisamment confirmée pour votre situation. Les exchanges et les services peuvent exiger davantage de confirmations que le nombre affiché par défaut dans un portefeuille.

L’expiration correspond à une **hauteur de bloc**, et non à un compte à rebours fixe. Pour un paiement ordinaire dont la hauteur d’expiration est non nulle, cette hauteur est le dernier bloc dans lequel il peut être miné. Par exemple, un paiement expirant à la hauteur 3539 peut être inclus dans le bloc 3539 ; le bloc 3540 arrive trop tard. Une hauteur d’expiration de 0 signifie qu’un paiement ordinaire n’expire pas. Consultez [ZIP 203](https://zips.z.cash/zip-0203).

Les valeurs par défaut ne sont pas des échéances universelles. ZIP 203 fixait l’expiration à 40 blocs après Blossom, soit environ 50 minutes avec un intervalle cible de 75 secondes. Depuis l’activation de NU7, le 6 novembre 2026 (bloc 3,543,405), l’intervalle cible est de 25 secondes et ZIP 218 recommande une valeur par défaut de 120 blocs, soit toujours environ 50 minutes ([ZIP 218](https://zips.z.cash/zip-0218)). Les paramètres des portefeuilles et les implémentations peuvent différer, et les intervalles réels entre les blocs varient. Vérifiez la hauteur d’expiration de la transaction concernée au lieu de programmer le renvoi selon une durée.

L’expiration n’annule pas un paiement déjà miné et ne crée pas de transaction de remboursement. Si la transaction d’origine a expiré sans être minée, elle n’a jamais été réglée on-chain. Votre portefeuille devra peut-être se synchroniser avant d’afficher à nouveau les fonds associés comme dépensables.

Suivez cet arbre de décision avant de renvoyer une transaction :

1. **Votre portefeuille affiche-t-il un identifiant de transaction ?**
   - Si non, le portefeuille n’a peut-être pas encore créé ou diffusé la transaction. Vérifiez l’état de synchronisation, la connexion Internet, la version du portefeuille et tout message d’erreur.
   - Si oui, copiez l’identifiant de transaction et poursuivez.
2. **La transaction est-elle confirmée dans un bloc ?**
   - Si oui, attendez le nombre de confirmations exigé par votre portefeuille, exchange, commerçant ou service.
   - Si non, poursuivez.
3. **La transaction non minée a-t-elle dépassé sa hauteur d’expiration non nulle ?**
   - Si non, ne renvoyez pas manuellement le même paiement pour le moment. La transaction d’origine peut encore être confirmée.
   - Si oui, laissez le portefeuille se synchroniser et vérifiez que la transaction d’origine n’a pas été minée à cette hauteur ou avant. Suivez ensuite les indications du portefeuille pour créer une transaction de remplacement si nécessaire.
4. **La transaction apparaît-elle sur un serveur ou explorateur, mais pas sur un autre ?**
   - Considérez cela comme un problème de visibilité du réseau, et non comme une preuve que la transaction a échoué. Les différents nœuds peuvent avoir des vues différentes de leur pool de mémoire.
   - Attendez, resynchronisez votre portefeuille ou passez à un autre serveur de confiance si votre portefeuille le permet.
5. **La transaction a-t-elle disparu après avoir été confirmée ?**
   - Une réorganisation courte de la chaîne peut temporairement retirer une transaction de la meilleure chaîne.
   - Attendez que d’autres blocs soient minés. Si la transaction réapparaît, continuez d’attendre les confirmations. Si elle ne réapparaît pas et finit par expirer, créez une nouvelle transaction.
6. **Le portefeuille vous demande-t-il de renvoyer la transaction ?**
   - Suivez les consignes actuelles du portefeuille uniquement après avoir vérifié que la transaction précédente a expiré, échoué ou n’est plus valide.
   - En cas de doute, contactez le service d’assistance avant de la renvoyer.

## En attente, expirées, abandonnées et réorganisées

- **En attente** signifie que la transaction a été créée ou diffusée, mais qu’elle n’a pas encore été minée dans un bloc.
- **Expirée** signifie que la hauteur d’expiration de la transaction est dépassée. Selon ZIP 203, une transaction ayant une hauteur d’expiration ne peut pas être minée après cette hauteur.
- **Abandonnée** signifie qu’un ou plusieurs nœuds ne conservent plus la transaction dans leur pool de mémoire. Cela peut être dû à l’expiration, à des frais trop bas, à la politique du pool de mémoire, au comportement après redémarrage ou à des différences de relais.
- **Réorganisée** signifie qu’un bloc qui contenait auparavant la transaction ne fait plus partie de la meilleure chaîne. La transaction peut être minée de nouveau plus tard ou revenir à l’état d’attente si elle est toujours valide.

## Quand ne pas renvoyer une transaction

Ne renvoyez pas immédiatement une transaction simplement parce qu’elle est en attente, lente ou absente d’un explorateur. Un renvoi prématuré peut prêter à confusion et, selon la façon dont le portefeuille prépare le nouveau paiement, vous pourriez payer deux fois.

Attendez ou demandez de l’aide avant de renvoyer une transaction dans les cas suivants :

- La transaction a un identifiant et n’a pas expiré.
- Un serveur l’affiche, mais pas un autre.
- Elle a été minée récemment, mais a perdu des confirmations après une possible réorganisation.
- Le service destinataire n’a pas fini de comptabiliser les confirmations.
- Votre portefeuille est encore en cours de synchronisation.

Il est généralement plus sûr de renvoyer une transaction uniquement lorsque le portefeuille la marque clairement comme expirée ou échouée, ou lorsque le service d’assistance confirme que la transaction d’origine ne peut plus être confirmée.

## Vérifications respectueuses de la confidentialité

Vous pouvez vérifier l’état général d’une transaction sans divulguer plus d’informations que nécessaire :

- Vérifiez que votre portefeuille est entièrement synchronisé.
- Vérifiez que l’application du portefeuille est à jour.
- Vérifiez que la transaction possède un identifiant.
- Vérifiez si la transaction est confirmée, en attente, expirée ou échouée.
- Vérifiez la hauteur de bloc actuelle et comparez-la à la hauteur d’expiration de la transaction si votre portefeuille l’affiche.
- Pour les transactions transparentes, un explorateur de blocs peut afficher la transaction publique, les adresses, les valeurs et les confirmations.
- Pour les transactions protégées, un explorateur de blocs peut indiquer qu’une transaction existe, mais ne peut pas révéler l’expéditeur, le destinataire, le montant ou les détails du mémo protégés.

## Informations à ne pas partager publiquement

Ne publiez jamais les informations suivantes dans un chat public, sur les réseaux sociaux ou dans un système de suivi des problèmes :

- Phrase de récupération ou phrase mnémonique
- Clé de dépense, clé privée ou sauvegarde du portefeuille
- Full Viewing Key
- Captures d’écran montrant des soldes, des adresses complètes, des mémos, des codes QR ou des détails de compte d’exchange
- Documents d’identité ou dossiers de récupération de compte

Un identifiant de transaction est public sur la chaîne, mais il peut tout de même relier votre demande d’assistance à votre identité. Si la confidentialité compte pour vous, partagez-le uniquement avec un service d’assistance de confiance.

## Informations nécessaires aux équipes d’assistance

Lorsque vous demandez de l’aide au service d’assistance d’un portefeuille, d’un exchange ou d’un autre service, ne partagez que le minimum d’informations utiles :

- Nom du portefeuille ou du service
- Version de l’application et système d’exploitation
- Indiquez si la transaction est protégée, transparente ou entre des adresses protégées et transparentes
- Identifiant de transaction, si vous acceptez de le partager
- Heure approximative de l’envoi
- Indiquez si le portefeuille est entièrement synchronisé
- État actuel affiché par le portefeuille
- Message d’erreur exact, après suppression des données privées
- Capture d’écran où les soldes, adresses, mémos et détails du compte sont masqués

Les équipes d’assistance n’ont pas besoin de votre phrase de récupération, clé de dépense, clé privée ou clé complète pour lecture seule.

## Erreurs fréquentes

- **Supposer que tout portefeuille répertoriant ZEC peut l’envoyer de manière privée.** Certains portefeuilles multi-cryptomonnaies ne prennent en charge que le côté transparent de Zcash. Vérifiez les pools pris en charge par le portefeuille avant de vous y fier pour protéger votre confidentialité. La page [Portefeuilles](https://zechub.wiki/using-zcash/wallets) répertorie ces informations pour chaque option.
- **Retirer des fonds vers une adresse transparente et les y laisser.** Le retrait lui-même est public, et chaque mouvement ultérieur depuis cette adresse le reste aussi. Protégez les fonds dès leur arrivée.
- **Considérer la confidentialité comme un paramètre qu’on active une fois pour toutes.** Chaque transaction est un choix distinct. Envoyer des fonds de manière protégée aujourd’hui n’annule pas un paiement transparent effectué la semaine dernière.
- **Réutiliser une adresse transparente pour tout.** Comme les activités transparentes sont visibles de façon permanente, la réutilisation d’une seule adresse finit par relier des paiements qui n’avaient aucune raison d’être associés.
- **Envoyer une transaction avec des frais par défaut obsolètes.** Les portefeuilles qui n’ont pas adopté ZIP 317 peuvent encore envoyer l’ancien frais fixe, et la transaction risque alors de rester sans confirmation.
- **Renvoyer la transaction avant son expiration.** Une transaction en attente peut encore être confirmée jusqu’à son expiration. Vérifiez son état d’expiration avant de créer un autre paiement.

## Remarque

Veuillez noter que la façon la plus sûre d’utiliser ZEC est d’utiliser des transactions protégées chaque fois que l’expéditeur, le destinataire, le portefeuille et le service les prennent tous en charge. Certains portefeuilles et exchanges prennent en charge les [adresses unifiées](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), qui peuvent regrouper plusieurs types de récepteur Zcash dans une même adresse.

## Ressources

- [ZIP 203 : expiration des transactions](https://zips.z.cash/zip-0203)
- [ZIP 317 : mécanisme de frais de transfert proportionnels](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Pages associées

- [Portefeuilles](/using-zcash/wallets) - portefeuilles prenant en charge l’envoi protégé et portefeuilles transparents uniquement
- [Divulgations de paiement](/zcash-tech/payment-disclosures) - comment un expéditeur peut prouver certains détails d’un paiement protégé
- [Pools protégés](/using-zcash/shielded-pools) - Sapling et Orchard, les pools qui contiennent vos fonds protégés
- [Mémos](/using-zcash/memos) - messages chiffrés pouvant accompagner une transaction protégée
- [Adresses transparentes d’exchange](/using-zcash/transparent-exchange-addresses) - les adresses TEX et pourquoi les exchanges les utilisent
- [Exchanges dépositaires](/using-zcash/custodial-exchanges) - exchanges prenant en charge les retraits protégés

## Convertisseur ZEC en ZAT
