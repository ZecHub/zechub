<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Transactions

ZEC est un actif numérique largement utilisé pour les paiements. Il offre de solides fonctionnalités de confidentialité qui le rendent adapté à divers types de transactions, comme payer des amis, faire des achats ou faire un don. Pour optimiser la confidentialité et la sécurité, il est essentiel de comprendre le fonctionnement des différents types de transactions au sein de Zcash.

## En bref

- Zcash prend en charge deux types de transaction : **protégées**, qui préservent la confidentialité des détails, et **transparentes**, qui les enregistrent publiquement.
- Les adresses protégées commencent par `u` ou `z`. Les adresses transparentes commencent par `t` et fonctionnent un peu comme une adresse Bitcoin.
- C’est vous qui choisissez pour chaque paiement. La confidentialité est une option que Zcash vous offre, et non un paramètre décidé par quelqu’un d’autre.
- Les retraits depuis un exchange sont l’un des cas les plus fréquents où les gens perdent leur confidentialité. Si l’exchange ne prend en charge que les retraits transparents, protégez vous-même les fonds une fois reçus.
- Les frais suivent [ZIP 317](https://zips.z.cash/zip-0317) et augmentent avec la taille de la transaction. Les portefeuilles qui appliquent encore l’ancien tarif fixe peuvent voir leurs transactions retardées.
- La plupart des transactions Zcash ont une hauteur d’expiration inférieure à [ZIP 203](https://zips.z.cash/zip-0203). Si une transaction expire avant d’être minée, elle ne peut plus être confirmée après cette hauteur d’expiration et devra peut-être être renvoyée.

## Quatre types de paiement

Chaque transaction Zcash payment appartient à l’un des quatre types suivants. Ce que peut voir toute personne qui observe la chaîne dépend du type de transaction que vous envoyez.

| Type | Trajet | Éléments visibles on-chain |
| --- | --- | --- |
| Protégée | Protégée vers protégée | Rien sur l’expéditeur, le destinataire ou le montant |
| Protection | Transparente vers protégée | Expéditeur et montant |
| Déprotection | Protégée vers transparente | Destinataire et montant |
| Transparente | Transparente vers transparente | Expéditeur, destinataire et montant |

Le montant est visible dès que les fonds passent entre les côtés transparent et protégé, car le réseau doit comptabiliser la valeur qui entre dans le pool protégé ou en sort. Les mémos n’existent que pour les paiements qui atteignent une adresse protégée, et ils sont chiffrés.

## Transactions protégées

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Une transaction protégée transfère des ZEC entre des adresses protégées. Les adresses protégées commencent par `u` (unifiée) ou `z` (Sapling). Lorsque vous envoyez des transactions protégées, vous et les personnes avec lesquelles vous effectuez des transactions pouvez bénéficier d’un niveau de confidentialité impossible à obtenir sur les réseaux de paiement où tout est public par défaut.

Le moyen le plus simple d’envoyer une transaction protégée consiste à utiliser un portefeuille compatible avec les pools protégés que vous comptez utiliser. Avant de faire confiance à un portefeuille pour préserver votre confidentialité, vérifiez qu’il prend en charge l’envoi et la réception de paiements protégés, ainsi que le pool que vous comptez utiliser. Lorsque vous retirez des ZEC depuis un exchange, vérifiez si celui-ci prend en charge les retraits protégés ou transparents. S’il ne prend en charge que les retraits transparents, transférez les fonds vers un portefeuille compatible avec les adresses protégées une fois qu’ils sont reçus.

Utiliser des transactions protégées pour envoyer et recevoir des fonds est le meilleur moyen de préserver votre confidentialité et de réduire le risque de divulgation de données de paiement.

## Transactions transparentes

Les transactions transparentes fonctionnent comme les transactions Bitcoin. Les détails des transactions sont visibles publiquement sur la blockchain, y compris les adresses et les montants transparents. Évitez les transactions transparentes si la confidentialité est une priorité.

Les adresses transparentes restent utiles dans certaines situations, notamment lorsqu’un exchange ou un service ne prend pas en charge les adresses protégées. Si vous recevez des ZEC sur une adresse transparente, envisagez de les protéger avant d’effectuer d’autres paiements.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Une façon simple de se représenter les choses

Une transaction transparente, c’est comme une carte postale. Le facteur la distribue, mais toute personne qui la manipule en chemin peut lire le message, voir qui l’a envoyée et qui la reçoit.

Une transaction protégée, c’est comme une enveloppe scellée. Le service postal confirme toujours qu’une véritable lettre, affranchie avec un véritable timbre, est passée par le système, et personne ne peut en falsifier une ni envoyer deux fois la même lettre. Le contenu de l’enveloppe reste entre l’expéditeur et le destinataire.

L’essentiel, c’est que Zcash vous laisse choisir le type de transaction à envoyer pour chaque paiement.

## Envoyer un paiement protégé

Les écrans varient selon le portefeuille, mais les étapes sont les mêmes :

1. **Vérifiez que votre portefeuille est synchronisé** et à jour.
2. **Collez ou scannez l’adresse du destinataire.** Une adresse unifiée ou protégée préserve la confidentialité du paiement. Une adresse transparente en fait un paiement de déprotection.
3. **Saisissez le montant** et, si vous le souhaitez, un mémo chiffré.
4. **Vérifiez les frais.** Le portefeuille les calcule pour vous.
5. **Envoyez le paiement**, puis suivez son état jusqu’à la confirmation de la transaction.

Pour un premier paiement, envoyez un petit montant et vérifiez qu’il est bien arrivé avant d’en envoyer davantage.

## Frais Zcash

Laissez votre portefeuille calculer les frais du réseau et vérifiez-les avant l’envoi. Les frais sont payés en ZEC : **1 ZEC = 100 000 000 zatoshis**. Le montant des frais en dollars américains dépend également du taux de change de ZEC.

### Pourquoi deux paiements peuvent avoir des frais différents

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcule les frais conventionnels à partir des **actions logiques**, et non sous la forme d’un pourcentage du montant envoyé :

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Les actions logiques mesurent les composants d’une transaction. Par exemple, une transaction ne comprenant que Orchard utilise le nombre de ses actions Orchard ; une transaction ne comprenant que Sapling utilise le plus grand de ses nombres d’actions de dépense et de sortie. Les contributions des différents pools sont additionnées. Les composants transparents sont calculés en fonction de leur taille. Consultez ZIP 317 pour connaître la formule complète, y compris Ironwood et les anciens Sprout.

Dépenser de nombreuses petites notes reçues ou utiliser plusieurs pools peut donc coûter plus cher qu’un paiement plus simple de même valeur. Le nombre de destinataires ne suffit pas à calculer les frais : la monnaie rendue et le remplissage des transactions comptent aussi.

Ces exemples partent d’un nombre d’actions logiques déjà calculé :

| Actions logiques | À 5 000 zatoshis par action | À 1 000 zatoshis par action |
| --- | --- | --- |
| 2 | 10 000 zatoshis / 0,0001 ZEC | 2 000 zatoshis / 0,00002 ZEC |
| 3 | 15 000 zatoshis / 0,00015 ZEC | 3 000 zatoshis / 0,00003 ZEC |
| 10 | 50 000 zatoshis / 0,0005 ZEC | 10 000 zatoshis / 0,0001 ZEC |

### Quel tarif marginal s’applique

**Vérifié le 11 novembre 2026 :** ZIP 317 indique que la révision 2 et [ZIP 2009](https://zips.z.cash/zip-2009) sont proposées. Avant la révision 2, les frais marginaux sont de 5 000 zatoshis. La révision 2 prévoit 1 000 zatoshis, soit un minimum de 2 000 zatoshis au lieu de 10 000.

La proposition fixe la hauteur du Mainnet à **3 590 000**, attendue aux alentours du 19 novembre 2026, et celle du Testnet à **4 465 026**. Une estimation fondée sur le calendrier ne constitue pas la condition d’activation. Pour les portefeuilles, la hauteur pertinente est celle du bloc dans lequel la transaction devrait être minée ; les nœuds utilisent la hauteur du bloc suivant. Vérifiez à nouveau les spécifications liées et les consignes de mise à jour de votre portefeuille à mesure que le déploiement évolue.

Ne forcez pas manuellement l’application des frais les plus bas simplement parce qu’une proposition ou une version logicielle les mentionne. ZIP 2009 exige que les nœuds déploient la nouvelle politique de relais avant que les portefeuilles n’adoptent ces frais ; les nœuds qui utilisent les anciens paramètres peuvent refuser de relayer la transaction aux frais les plus bas. Les hauteurs d’activation du Testnet et du Mainnet sont également différentes.

### Si l’estimation semble incorrecte

Vérifiez que votre portefeuille est à jour et synchronisé. Comparez séparément ses frais de réseau aux frais de retrait du service d’envoi : le montant indiqué par un service ne correspond pas à la formule ZIP 317. Pour un paiement en attente, suivez les [étapes de dépannage ci-dessous](#troubleshooting-stuck-transactions) avant de le renvoyer.

ZIP 317 est une politique de portefeuille et de nœud, et non une règle de consensus exigeant précisément ces frais. Payer les frais conventionnels améliore la compatibilité avec le relais ; cela ne garantit pas un délai de confirmation.

## Dépannage des transactions bloquées

Une transaction Zcash n’est pas définitive simplement parce qu’elle apparaît dans votre portefeuille. Elle le devient pour un usage courant une fois minée dans un bloc et après avoir reçu suffisamment de confirmations pour votre situation. Les exchanges et les services peuvent exiger davantage de confirmations que le nombre affiché par défaut par un portefeuille.

L’expiration est une **hauteur de bloc**, et non un compte à rebours fixe. Pour un paiement ordinaire dont la hauteur d’expiration est non nulle, cette hauteur correspond au dernier bloc dans lequel il peut être miné. Par exemple, un paiement qui expire à la hauteur 3539 peut être inclus dans le bloc 3539 ; le bloc 3540 arrive trop tard. Une hauteur d’expiration de 0 signifie qu’un paiement ordinaire n’expire pas. Consultez [ZIP 203](https://zips.z.cash/zip-0203).

Les valeurs par défaut ne sont pas des échéances universelles. ZIP 203 prévoyait une expiration 40 blocs après Blossom, soit environ 50 minutes avec un intervalle cible de 75 secondes. Depuis l’activation de NU7 le 6 novembre 2026 (bloc 3 543 405), l’intervalle cible est de 25 secondes et ZIP 218 recommande une valeur par défaut de 120 blocs, ce qui représente toujours environ 50 minutes ([ZIP 218](https://zips.z.cash/zip-0218)). Les paramètres des portefeuilles et leur implémentation peuvent varier, tout comme les intervalles réels entre les blocs. Vérifiez la hauteur d’expiration de la transaction concernée au lieu de programmer un nouvel envoi en fonction du temps écoulé.

L’expiration n’annule pas un paiement déjà miné et ne crée pas de transaction de remboursement. Si la transaction d’origine a expiré sans être minée, elle n’a jamais été réglée on-chain. Votre portefeuille devra peut-être se synchroniser avant d’afficher à nouveau les fonds associés comme disponibles.

Suivez cet arbre de décision avant de renvoyer le paiement :

1. **Votre portefeuille affiche-t-il un identifiant de transaction ?**
   - Si ce n’est pas le cas, le portefeuille n’a peut-être pas encore créé ou diffusé la transaction. Vérifiez l’état de la synchronisation, la connexion Internet, la version du portefeuille et tout message d’erreur affiché par celui-ci.
   - Si c’est le cas, copiez l’identifiant de transaction et poursuivez.
2. **La transaction est-elle confirmée dans un bloc ?**
   - Si c’est le cas, attendez le nombre de confirmations exigé par votre portefeuille, votre exchange, le commerçant ou le service.
   - Si ce n’est pas le cas, poursuivez.
3. **La transaction non minée a-t-elle dépassé sa hauteur d’expiration non nulle ?**
   - Si ce n’est pas le cas, ne renvoyez pas encore manuellement le même paiement. La transaction d’origine peut toujours être confirmée.
   - Si c’est le cas, laissez le portefeuille se synchroniser et vérifiez que la transaction d’origine n’a pas été minée à cette hauteur ou avant. Suivez ensuite les instructions du portefeuille pour créer une transaction de remplacement si nécessaire.
4. **La transaction apparaît-elle sur un serveur ou un explorateur, mais pas sur un autre ?**
   - Considérez cela comme un problème de visibilité sur le réseau, et non comme une preuve que la transaction a échoué. Les vues du mempool peuvent différer d’un nœud à l’autre.
   - Attendez, synchronisez à nouveau votre portefeuille ou passez à un autre serveur de confiance si votre portefeuille le permet.
5. **La transaction a-t-elle disparu après avoir été confirmée ?**
   - Une réorganisation temporaire de la chaîne peut retirer provisoirement une transaction de la meilleure chaîne.
   - Attendez la production d’autres blocs. Si la transaction réapparaît, continuez à attendre les confirmations. Si elle ne réapparaît pas et finit par expirer, créez une nouvelle transaction.
6. **Le portefeuille vous demande-t-il de renvoyer la transaction ?**
   - Suivez les instructions actuelles du portefeuille seulement après avoir vérifié que la transaction précédente a expiré, échoué ou n’est plus valide.
   - Si vous avez un doute, contactez le service d’assistance avant de renvoyer le paiement.

## En attente, expirée, abandonnée ou réorganisée

- **En attente** signifie que la transaction a été créée ou diffusée, mais qu’elle n’a pas encore été minée dans un bloc.
- **Expirée** signifie que la hauteur d’expiration de la transaction a été dépassée. Selon ZIP 203, une transaction dotée d’une hauteur d’expiration ne peut pas être minée après cette hauteur.
- **Abandonnée** signifie qu’un ou plusieurs nœuds ne conservent plus la transaction dans leur mempool. Cela peut être dû à l’expiration, à des frais trop bas, à la politique du mempool, au comportement après un redémarrage ou à des différences de relais.
- **Réorganisée** signifie qu’un bloc qui contenait auparavant la transaction ne fait plus partie de la meilleure chaîne. La transaction peut être minée de nouveau plus tard, ou repasser en attente si elle est toujours valide.

## Quand ne pas renvoyer le paiement

Ne renvoyez pas immédiatement un paiement simplement parce qu’une transaction est en attente, lente ou absente d’un explorateur. Un renvoi prématuré peut créer de la confusion et, selon la manière dont le portefeuille construit le nouveau paiement, risque d’entraîner un double paiement.

Attendez ou demandez de l’aide avant de renvoyer le paiement si :

- La transaction a un identifiant et n’a pas expiré.
- Elle apparaît sur un serveur, mais pas sur un autre.
- Elle a été minée récemment, mais a perdu des confirmations après une possible réorganisation.
- Le service destinataire n’a pas fini de compter les confirmations.
- Votre portefeuille est encore en cours de synchronisation.

Il est généralement plus sûr de renvoyer le paiement uniquement lorsque le portefeuille indique clairement que la transaction a expiré ou échoué, ou lorsque le service d’assistance confirme que la transaction d’origine ne peut pas être confirmée.

## Vérifications respectueuses de la confidentialité

Vous pouvez vérifier l’état de base d’une transaction sans divulguer plus d’informations que nécessaire :

- Vérifiez que votre portefeuille est entièrement synchronisé.
- Vérifiez que l’application de votre portefeuille est à jour.
- Vérifiez que la transaction a un identifiant.
- Vérifiez si la transaction est confirmée, en attente, expirée ou en échec.
- Vérifiez la hauteur de bloc actuelle et comparez-la à la hauteur d’expiration de la transaction si votre portefeuille l’affiche.
- Pour les transactions transparentes, un explorateur de blocs peut afficher la transaction publique, les adresses, les montants et les confirmations.
- Pour les transactions protégées, un explorateur de blocs peut indiquer qu’une transaction existe, mais il ne peut pas révéler l’expéditeur, le destinataire, le montant ou les détails du mémo protégés.

## Informations à ne pas partager publiquement

Ne publiez jamais les informations suivantes dans une conversation publique, sur les réseaux sociaux ou dans un outil de suivi des problèmes :

- Phrase de récupération
- Clé de dépense, clé privée ou sauvegarde du portefeuille
- Full Viewing Key
- Captures d’écran affichant les soldes, les adresses complètes, les mémos, les codes QR ou les détails de votre compte d’exchange
- Documents d’identité ou dossiers de récupération de compte

Un identifiant de transaction est public sur la chaîne, mais il peut tout de même relier votre demande d’assistance à votre identité. Si la confidentialité vous importe, ne le communiquez qu’à un service d’assistance de confiance.

## Informations utiles pour les équipes d’assistance

Lorsque vous demandez de l’aide au service d’assistance d’un portefeuille, d’un exchange ou d’un autre service, ne communiquez que les informations strictement nécessaires :

- Nom du portefeuille ou du service
- Version de l’application et système d’exploitation
- Indiquez si la transaction est protégée, transparente ou entre des adresses protégées et transparentes
- Identifiant de transaction, si vous acceptez de le communiquer
- Heure approximative de l’envoi
- Indiquez si le portefeuille est entièrement synchronisé
- État actuel affiché par le portefeuille
- Message d’erreur exact, après suppression des données privées
- Capture d’écran où les soldes, les adresses, les mémos et les détails du compte sont masqués

Les équipes d’assistance n’ont pas besoin de votre phrase de récupération, de votre clé de dépense, de votre clé privée ni de votre Full Viewing Key.

## Erreurs fréquentes

- **Supposer que tout portefeuille qui référence ZEC peut l’envoyer de manière privée.** Plusieurs portefeuilles multi-cryptomonnaies ne prennent en charge que le côté transparent de Zcash. Vérifiez quels pools le portefeuille prend en charge avant de lui faire confiance pour préserver votre confidentialité. La page [Portefeuilles](https://zechub.wiki/using-zcash/wallets) répertorie ces informations pour chaque option.
- **Retirer des fonds vers une adresse transparente et les y laisser.** Le retrait lui-même est public, et tous les mouvements ultérieurs depuis cette adresse le restent aussi. Protégez les fonds une fois reçus.
- **Considérer la confidentialité comme un paramètre à activer une fois pour toutes.** Chaque transaction est un choix distinct. Envoyer une transaction protégée aujourd’hui n’annule pas un paiement transparent effectué la semaine dernière.
- **Réutiliser une adresse transparente pour toutes les transactions.** Comme l’activité transparente est visible en permanence, une adresse réutilisée finit par relier entre eux des paiements qui n’avaient aucune raison de l’être.
- **Envoyer un paiement avec des frais par défaut obsolètes.** Les portefeuilles qui n’ont pas adopté ZIP 317 peuvent encore appliquer l’ancien tarif fixe, ce qui peut laisser une transaction en attente de confirmation.
- **Renvoyer le paiement avant son expiration.** Une transaction en attente peut encore être confirmée tant qu’elle n’a pas expiré. Vérifiez son état d’expiration avant de créer un autre paiement.

## À noter

Veuillez noter que le moyen le plus sûr d’utiliser ZEC consiste à effectuer des transactions protégées dès lors que l’expéditeur, le destinataire, le portefeuille et le service les prennent tous en charge. Certains portefeuilles et exchanges prennent en charge les [adresses unifiées](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), qui peuvent regrouper plusieurs types de récepteur Zcash au sein d’une même adresse.

## Ressources

- [ZIP 203 : expiration des transactions](https://zips.z.cash/zip-0203)
- [ZIP 317 : mécanisme de frais de transfert proportionnels](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Pages connexes

- [Portefeuilles](/using-zcash/wallets) - portefeuilles prenant en charge l’envoi protégé et portefeuilles transparents uniquement
- [Divulgations de paiement](/zcash-tech/payment-disclosures) - comment un expéditeur peut prouver certains détails d’un paiement protégé
- [Pools protégés](/using-zcash/shielded-pools) - Sapling et Orchard, les pools qui contiennent vos fonds protégés
- [Mémos](/using-zcash/memos) - messages chiffrés pouvant accompagner une transaction protégée
- [Adresses transparentes des exchanges](/using-zcash/transparent-exchange-addresses) - les adresses TEX et les raisons pour lesquelles les exchanges les utilisent
- [Exchanges dépositaires](/using-zcash/custodial-exchanges) - exchanges prenant en charge les retraits protégés

## Convertisseur de ZEC en ZAT
