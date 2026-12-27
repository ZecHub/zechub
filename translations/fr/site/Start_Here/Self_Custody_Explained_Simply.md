<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Self_Custody_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# L’autogarde, expliquée simplement

## En bref

- L’**autogarde** signifie que vous détenez les clés de votre ZEC, sans exchange ni entreprise intermédiaire.
- Votre **phrase de récupération**, généralement composée de 24 mots, *est* votre portefeuille. Votre téléphone n’est qu’une fenêtre sur celui-ci.
- Notez deux éléments : la **phrase de récupération** et la **hauteur de naissance** du portefeuille. Conservez-les tous deux hors ligne.
- Personne ne peut réinitialiser votre phrase de récupération. Si vous la perdez et perdez aussi l’appareil, les fonds sont perdus. Si quelqu’un d’autre la récupère, les fonds lui appartiennent.
- L’autogarde ne rend pas, à elle seule, ZEC confidentiel. Choisissez un portefeuille qui **prend en charge les ZEC protégés**.

---

## À qui s’adresse cette page

- À toute personne qui retire des ZEC d’un exchange pour la première fois
- Aux nouveaux utilisateurs de portefeuille qui viennent de recevoir 24 mots et à qui l’on a dit de « les sauvegarder »
- À toute personne qui hésite entre un portefeuille sur téléphone, un portefeuille matériel et laisser ses fonds sur un exchange

<br/>

## À qui appartiennent les clés ?

Début 2019, 115 000 personnes ont découvert que leurs cryptomonnaies ne leur appartenaient pas vraiment.

Gerald Cotten, le fondateur de QuadrigaCX, était décédé en Inde. Selon les informations rapportées, il était la seule personne à pouvoir accéder aux portefeuilles froids de l’exchange. Lorsque les clients ont voulu retirer leur argent, un problème s’est posé : personne d’autre ne pouvait y accéder.

Environ 250 millions de dollars canadiens étaient dus. On a finalement découvert que les portefeuilles étaient vides, les fonds ayant déjà été retirés plusieurs mois avant sa mort.

Le plus troublant n’était pas seulement la faillite d’un exchange. Des milliers de personnes avaient confié à quelqu’un d’autre les clés de leur argent.

Zcash a passé dix ans à faire en sorte que personne ne puisse voir votre argent. Tout cela ne sert à rien si quelqu’un d’autre le contrôle.

<br/>

## Ce que signifie l’autogarde

Lorsque vos ZEC se trouvent sur un exchange, celui-ci détient les clés. Vous avez un solde de compte et une promesse. Si l’exchange bloque les retraits, se fait pirater ou ferme, votre accès dépend de lui.

Avec l’autogarde, les clés se trouvent dans un portefeuille que vous contrôlez. Personne ne peut bloquer vos fonds ni empêcher un paiement.

C’est aussi important pour la confidentialité. Les soldes sur les exchanges sont généralement transparents et liés à votre identité : la confidentialité protégée ne commence donc qu’une fois vos ZEC dans un portefeuille protégé que vous contrôlez. Consultez [Les Zcash protégés, expliqués simplement](/start-here/shielded-zcash-explained-simply).

La contrepartie, c’est la responsabilité. Sans entreprise intermédiaire, il n’y a pas de bouton « mot de passe oublié ».

<br/>

## Choisissez votre compromis

Chaque façon de détenir des ZEC peut échouer. Sachez comment chacune peut échouer avant de faire votre choix.

| Option | Avantages | Inconvénients |
|---|---|---|
| **Exchange** (custodial) | Achat et vente faciles. Réinitialisation du mot de passe et assistance | Ce n’est pas de l’autogarde. L’exchange peut bloquer les fonds, les perdre ou en faire mauvais usage. Les fonds sont généralement transparents et liés à votre identité |
| **Hot wallet** (phone or computer app) | Gratuit et rapide à configurer. Pratique pour les paiements protégés du quotidien | Sa sécurité dépend de celle de l’appareil. Un logiciel malveillant, un vol ou la perte d’un téléphone sans sauvegarde peut vous faire tout perdre |
| **Hardware wallet** (cold) | Les clés ne touchent jamais un appareil connecté à Internet. Pratique pour des économies plus importantes | Payant. La configuration comporte des étapes supplémentaires. De nombreux modèles ne prennent en charge que les ZEC transparents |

Avec l’autogarde, les défaillances les plus courantes sont la perte de la phrase de récupération, son vol et un site d’hameçonnage qui vous demande de « vérifier » vos mots. Tout ce qui suit vise à éviter ces trois situations.

<br/>

## Votre phrase de récupération est votre portefeuille

Lorsque vous créez un portefeuille, celui-ci vous présente une **phrase de récupération**, également appelée phrase de restauration. Dans la plupart des portefeuilles Zcash, elle compte 24 mots, et certains en utilisent 12. Toutes les clés et adresses de votre portefeuille sont dérivées de ces mots.

C’est pourquoi votre téléphone n’est pas vraiment le portefeuille. Si le téléphone tombe en panne, vous installez un portefeuille sur un nouvel appareil, saisissez les mêmes mots et vos fonds réapparaissent. Si quelqu’un d’autre saisit vos mots, il récupère vos fonds.

Pour comprendre comment ces mots deviennent des clés, lisez [Les phrases de récupération mnémoniques](/zero-to-zero-knowledge/mnemonic-seed-phrases).

<br/>

## Éléments à noter

| À noter | Pourquoi |
|---|---|
| **Phrase de récupération**, dans l’ordre et avec l’orthographe exacte | Restaure vos fonds dans tout portefeuille compatible |
| **Hauteur de naissance**, la hauteur du bloc auquel le portefeuille a été créé | Indique au portefeuille restauré à partir de quel point commencer l’analyse. Sans cette information, la restauration peut prendre beaucoup plus de temps |
| **Nom de l’application de portefeuille utilisée** | Vous aide si vous devez effectuer la restauration dans la même application ou si le portefeuille nécessite une procédure spéciale de récupération |

Les portefeuilles Zcash doivent analyser la blockchain pour retrouver vos paiements protégés, d’où l’importance de la hauteur de naissance. De nombreux portefeuilles l’affichent à côté de la phrase de récupération. Si vous ne l’avez pas, une estimation antérieure est plus lente, mais plus sûre qu’une estimation trop tardive.

<br/>

## Comment créer une sauvegarde

**À faire :**

- Écrivez-la à la main sur du papier ou gravez-la sur du métal.
- Conservez des copies dans **deux endroits sûrs distincts**, afin qu’un incendie, une inondation ou un déménagement ne puisse pas les détruire toutes les deux.
- Vérifiez chaque mot lorsque le portefeuille vous demande de les confirmer.
- Si vous souhaitez tester votre sauvegarde, restaurez-la sur un appareil auquel vous faites déjà confiance, et seulement lorsque le portefeuille contient une petite somme.

**À ne pas faire :**

- N’en prenez pas de photo ou de capture d’écran.
- Ne la sauvegardez pas dans des notes en ligne, des courriels, des applications de messagerie ou un document sur votre ordinateur.
- Ne la saisissez sur aucun site Web ni dans aucun formulaire ou « outil de validation de portefeuille ».
- Ne la communiquez à personne. Le véritable personnel d’assistance, les modérateurs et les développeurs ne vous la demanderont **jamais**. Toute demande de phrase de récupération est une arnaque.
- Ne négligez pas la hauteur de naissance. La restauration fonctionnera quand même, mais pourra prendre beaucoup plus de temps.

<br/>

## Quels portefeuilles protégés fonctionnent avec un portefeuille matériel ?

Tous les portefeuilles ne peuvent pas contenir des ZEC protégés, et c’est particulièrement important pour les portefeuilles matériels. En décembre 2026, la liste des portefeuilles ZecHub [](/using-zcash/wallets) indique que Trezor et SafePal, ainsi que des applications multidevises telles que Trust Wallet, Exodus et Coinomi, ne prennent en charge que les ZEC transparents. Keystone prend en charge les ZEC protégés lorsqu’il est associé à un portefeuille protégé tel que Zodl, et Ledger les prend en charge avec Ledger Wallet Desktop. La prise en charge évolue : vérifiez donc la ligne **Pools** de la liste des portefeuilles avant de faire votre choix et recherchez **Ironwood**.

Pour les configurations avec portefeuille matériel, consultez [Keystone avec Zodl](/guides/keystone-zashi), [Ledger ZEC protégés](/guides/ledger-shielded-zec) et [La signature à froid protégée](/zcash-tech/shielded-cold-signing).

<br/>

## Ce qu’une sauvegarde ne couvre pas

- **Une clé pour lecture seule n’est pas une sauvegarde.** Elle permet de consulter votre solde et votre historique, mais pas de dépenser. Consultez [Les clés pour lecture seule](/zcash-tech/viewing-keys).
- **Les anciens portefeuilles peuvent nécessiter une procédure spéciale de récupération.** Cela concerne les fichiers `wallet.dat` et les anciennes configurations Sprout ou Sapling. Consultez [Récupérer des fonds](/using-zcash/recovering-funds).

<br/>

## En cas de problème

- **Téléphone perdu ou cassé :** installez un portefeuille sur un nouvel appareil, restaurez-le avec votre phrase de récupération et saisissez la hauteur de naissance. Si quelqu’un a pu accéder à l’ancien téléphone, transférez vos fonds vers un tout nouveau portefeuille avec une nouvelle phrase de récupération.
- **La phrase de récupération a peut-être été vue ou copiée :** considérez-la comme volée. Créez immédiatement un nouveau portefeuille avec une nouvelle phrase de récupération et transférez-y tous vos fonds.
- **Phrase de récupération perdue, téléphone toujours en votre possession :** ouvrez le portefeuille et notez de nouveau la phrase de récupération sans attendre, tant que vous le pouvez. Si l’application ne l’affiche pas, créez un nouveau portefeuille, sauvegardez-le correctement et transférez-y vos fonds.
- **Les deux sont perdus :** personne ne peut récupérer les fonds.

<br/>

## Passez à l’action

1. Choisissez dans la [liste des portefeuilles](/using-zcash/wallets) un portefeuille sans dépositaire qui prend en charge Ironwood.
2. Notez à la main la phrase de récupération et la hauteur de naissance, puis conservez deux copies dans des endroits distincts.
3. Envoyez d’abord une petite somme, puis retirez le reste de vos ZEC de l’exchange vers votre adresse protégée.

<br/>

## Ressources

- [NPR : Mystère autour des cryptomonnaies : les portefeuilles de Quadriga sont vides, le sort de 137 millions de dollars est incertain (mars 2019)](https://www.npr.org/2019/03/06/700651500/crypto-mystery-quadrigas-wallets-are-empty-putting-fate-of-137-million-in-doubt)
- [CBC News : le décès du fondateur de QuadrigaCX et les fonds disparus (février 2019)](https://www.cbc.ca/1.5002955)
- [Wikipédia : QuadrigaCX](https://en.wikipedia.org/wiki/QuadrigaCX)

<br/>

## Pages associées

- [Les Zcash protégés, expliqués simplement](/start-here/shielded-zcash-explained-simply)
- [Portefeuilles](/using-zcash/wallets)
- [Les phrases de récupération mnémoniques](/zero-to-zero-knowledge/mnemonic-seed-phrases)
- [Récupérer des fonds](/using-zcash/recovering-funds)
- [Clés pour lecture seule](/zcash-tech/viewing-keys)
- [La signature à froid protégée](/zcash-tech/shielded-cold-signing)
