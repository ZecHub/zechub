<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Orchard

> Orchard est le protocole de paiement protégé que NU5 a introduit au bloc 1,687,104 (31 mai 2022 UTC). Le pool Orchard était le principal pool protégé de Zcash jusqu’à ce que NU6.3 (Ironwood) le rende dédié uniquement aux dépenses le 28 juillet 2026.

Ce que vous allez retenir : comment une transaction Orchard est construite, ce qui a changé par rapport à Sapling, et pourquoi « Orchard » désigne désormais à la fois un protocole toujours utilisé et un pool dont les fonds ne peuvent que sortir.

Orchard est le troisième protocole protégé de Zcash, après [Sprout](../zcash-tech/sprout) et [Sapling](../zcash-tech/sapling). Il est défini dans [ZIP 224](https://zips.z.cash/zip-0224) et, en détail, dans la [Zcash spécification du protocole](https://zips.z.cash/protocol/protocol.pdf). Il a été activé avec [NU5](../zcash-tech/nu5), en même temps que le format de transaction version 5 ([ZIP 225](https://zips.z.cash/zip-0225)) et les adresses unifiées ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 attribue Ying Tong Lai comme auteur initial, avec Daira-Emma Hopwood, Jack Grigg, Sean Bowe et Kris Nuttycombe comme responsables. L’implémentation de référence est la crate [`orchard`](https://github.com/zcash/orchard) Rust, et ses preuves sont produites avec [Halo](../zcash-tech/halo) 2.

Pourquoi cela compte. ZIP 224 donne deux raisons pour lesquelles Zcash avait besoin d’un nouveau protocole protégé. Les preuves de Sprout et Sapling reposent sur des paramètres issus de cérémonies de configuration de confiance, et toute personne connaissant le secret de ces paramètres pourrait produire de fausses preuves et contrefaire des ZEC. Aucun des deux protocoles ne fonctionne non plus avec les méthodes efficaces connues de construction de preuves récursives, que Zcash souhaitait utiliser plus tard pour la mise à l’échelle. Orchard répond aux deux problèmes : Halo 2 ne nécessite aucune configuration de confiance, et les courbes de Orchard ont été choisies afin que la récursivité soit possible dans une future mise à niveau. De plus, une transaction Orchard révèle moins de choses sur sa propre structure qu’une transaction Sapling. Le pool Orchard n’accepte plus de nouveaux dépôts, mais le protocole continue : le pool [Ironwood](../zcash-tech/ironwood) l’exécute avec un circuit corrigé.

## En bref

- Orchard a été activé avec NU5 au bloc 1,687,104 (31 mai 2022 UTC). ZIP 224 répertorie ses changements par rapport à Sapling.
- Une transaction Orchard contient un ensemble d’**actions**. Chaque action dépense une note et crée une note, et chaque côté peut être un leurre de valeur nulle. Une preuve Halo 2 couvre l’ensemble du lot.
- Il remplace les preuves Groth16 et les courbes BLS12-381/Jubjub de Sapling par Halo 2 et le cycle de courbes Pallas/Vesta, de sorte qu’aucune configuration de confiance n’est nécessaire.
- Il n’existe pas d’adresse Orchard autonome. Les récepteurs Orchard se trouvent dans les adresses unifiées (`u1…`).
- Depuis NU6.3 (28 juillet 2026), le pool Orchard est dédié uniquement aux dépenses. Le protocole Orchard continue dans le pool Ironwood, et un portefeuille actuel qui paie un récepteur Orchard envoie les fonds dans Ironwood.

## Analogie visuelle

Une transaction Sapling est comme un bureau de poste doté de deux guichets, l’un pour les colis sortants et l’autre pour les colis entrants. Personne ne peut regarder à l’intérieur des colis, mais toute personne dans la file peut compter combien de personnes ont utilisé chaque guichet. Orchard remplace les guichets par une rangée de cabines identiques. Dans chaque cabine, vous remettez un colis scellé et en recevez un autre, et certains colis sont volontairement vides. Depuis l’extérieur, vous pouvez compter les cabines, mais vous ne pouvez pas savoir combien de colis étaient réels.

## Le protocole et le pool

Depuis NU6.3, les ZIP utilisent ce nom pour deux choses différentes ([ZIP 229](https://zips.z.cash/zip-0229)) :

| Terme | Signification |
|---|---|
| Orchard protocol | La conception cryptographique : les courbes Pallas et Vesta, le hachage Sinsemilla, le circuit Action, ainsi que le fonctionnement des notes, des engagements de note, des nullifiers, des clés et du chiffrement des notes |
| Orchard pool | Le pool de valeur créé par NU5, avec son propre arbre d’engagements de note, ses ancres et son solde de pool de valeur de la chaîne. Dédié uniquement aux dépenses depuis NU6.3 |
| Ironwood pool | Un second pool du protocole Orchard, créé par NU6.3, avec son propre arbre et son propre solde |

Cette page porte sur le protocole. Pour l’état du pool et le passage à Ironwood, consultez [Ironwood](../zcash-tech/ironwood) et [Pools protégés](../using-zcash/shielded-pools).

## Comment fonctionne Orchard

Les transactions Orchard sont construites à partir de **descriptions d’action**. Chaque action associe une dépense à une sortie : elle consomme une note et en crée une. Chaque moitié peut être un leurre, une note de valeur nulle qui ne fait que remplir l’emplacement. Toutes les actions d’une transaction constituent ensemble son lot Orchard.

Sapling fonctionne différemment. Il possède des descriptions Spend et Output séparées, de sorte que tout le monde peut compter les dépenses et les sorties d’une transaction. Les [Orchard notes de conception](https://zcash.github.io/orchard/design/actions.html) expliquent ce compromis. Les Sprout de JoinSplits masquaient une partie de la structure d’une transaction, mais étaient volumineux. La séparation de Sapling rendait la création des sorties beaucoup moins coûteuse, mais révélait la structure ; son constructeur de transactions complète donc les transactions jusqu’à au moins une dépense et deux sorties. Les actions rétablissent la dissimulation de la structure tout en équilibrant la valeur avec des engagements de valeur de type Sapling. Un portefeuille remplit les moitiés inutilisées avec des leurres et peut ajouter des actions leurres entières, de sorte que le nombre d’actions ne révèle pas combien de dépenses et de sorties réelles comporte une transaction.

Un lot Orchard contient **une preuve Halo 2 couvrant chaque action du lot**, et les nœuds la vérifient avec la clé de vérification Orchard. Entre autres choses, la preuve montre que chaque note réelle dépensée se trouve dans l’arbre d’engagements de note. Le chemin Merkle qui le prouve est une entrée privée de la preuve et n’est jamais publié. Chaque action d’un lot utilise la même **ancre**, une racine de l’arbre d’engagements de note Orchard provenant d’un bloc antérieur.

Chaque action place les champs suivants on-chain ([ZIP 225](https://zips.z.cash/zip-0225)) :

| Champ | Taille | Rôle |
|---|---|---|
| Value commitment (`cv`) | 32 octets | Engage la valeur de la note dépensée moins la valeur de la nouvelle note, afin que le lot puisse être équilibré sans révéler les montants |
| Nullifier (`nf`) | 32 octets | Marque la note dépensée comme utilisée, sans révéler de quelle note il s’agissait |
| Randomized verification key (`rk`) | 32 octets | La clé utilisée pour vérifier la signature d’autorisation de dépense de l’action |
| Note commitment (`cmx`) | 32 octets | Engagement envers la nouvelle note, ajouté à l’arbre d’engagements de note |
| Ephemeral key | 32 octets | Une clé publique Pallas à usage unique utilisée pour chiffrer la nouvelle note |
| Note ciphertext (`encCiphertext`) | 580 octets | La nouvelle note et son champ mémo, chiffrés pour le destinataire |
| Outgoing ciphertext (`outCiphertext`) | 80 octets | Permet à l’expéditeur de déchiffrer ultérieurement ce qu’il a envoyé, avec sa [clé pour lecture seule sortante](../zcash-tech/outgoing-view-keys) |

En dehors des actions, le lot comporte un octet d’indicateurs qui active ou désactive les dépenses et les sorties pour l’ensemble du lot, la valeur nette entrant dans le pool ou en sortant (`valueBalanceOrchard`), l’ancre, la preuve, une signature d’autorisation de dépense de 64 octets par action et une signature de liaison qui relie les engagements de valeur à `valueBalanceOrchard`. Chaque action occupe 820 octets, et la preuve occupe 2,720 octets plus 2,272 octets par action. ZIP 225 et la section Action Descriptions de la spécification du protocole présentent la structure exacte.

## Ce qui a changé depuis Sapling

ZIP 224 décrit Orchard comme suivant de près la conception de Sapling, avec les différences suivantes :

| | Sapling | Orchard |
|---|---|---|
| Système de preuve | Groth16, avec des paramètres issus d’une cérémonie multipartite | Halo 2 avec une arithmétisation de type PLONK, sans configuration de confiance |
| Courbes | BLS12-381, avec Jubjub intégrée | Pallas et Vesta, qui forment un cycle |
| Éléments de transaction | Descriptions Spend et Output séparées | Actions, chacune comprenant une dépense et une sortie |
| Preuves | Une par dépense et une par sortie | Une par lot |
| Hachage pour les engagements de note et l’arbre | Hachage Pedersen Bowe–Hopwood | Sinsemilla |
| Fonction de nullifier | BLAKE2s | Poseidon, plus un point de courbe |
| Signatures | RedJubjub | RedPallas |
| Diversificateurs | Seuls certains diversificateurs donnent une adresse valide | Chaque diversificateur donne une adresse valide |
| Format d’adresse | Adresses `zs…` Sapling | Aucune chaîne d’adresse autonome ; les récepteurs Orchard se trouvent dans les adresses unifiées (`u1…`) |
| Dérivation de clé ZIP 32 | Renforcée et non renforcée | Renforcée uniquement |

Quelques-uns de ces éléments nécessitent une explication :

- **Pallas et Vesta.** Le nombre de points sur chaque courbe est égal à la taille du corps de base de l’autre courbe, ce qui fait de cette paire un cycle. Pallas est la « courbe d’application » utilisée par les clés, notes et signatures de Orchard. Vesta est la « courbe de circuit » sur laquelle les preuves Halo 2 sont calculées. ZIP 224 n’utilise que la moitié du cycle. Le cycle complet, comme la prise en charge des preuves récursives par Halo 2, a été réservé à de futures mises à niveau, et les preuves Orchard ne sont pas récursives.
- **Sinsemilla.** Un hachage conçu pour être peu coûteux dans les circuits Halo 2. Orchard l’utilise pour les engagements de note, pour la clé pour lecture seule entrante et pour l’arbre d’engagements de note.
- **Un hachage de groupe infaillible.** Sapling dérivait les points d’adresse avec un hachage qui pouvait échouer, raison pour laquelle seuls certains diversificateurs fonctionnaient. Orchard hache sur la courbe avec la méthode « SWU simplifiée », qui réussit toujours ; chaque diversificateur produit donc une adresse valide.

## Clés et adresses

L’arbre de clés de Orchard ressemble beaucoup à celui de Sapling, avec les simplifications énumérées dans ZIP 224 et les [Orchard notes de conception sur les clés](https://zcash.github.io/orchard/design/keys.html) :

- Une clé de dépense fournit une **clé d’autorisation de dépense** (pour signer), une **clé de dérivation de nullifier** (`nk`) et un aléateur nommé `rivk`. La **Full Viewing Key** est composée de la clé de validation de dépense `ak`, de `nk` et de `rivk`.
- La **Incoming Viewing Key** est un engagement Sinsemilla envers `ak` et `nk`, et la **clé pour lecture seule sortante** est dérivée de la Full Viewing Key plutôt que placée à ses côtés.
- Le secret de nullifier supplémentaire de Sapling, `nsk`, a disparu. C’était une protection au cas où le schéma de signature serait un jour compromis, mais les concepteurs observent que les preuves Sapling devaient être produites sur le même appareil qui crée la transaction, et non sur un appareil compact tel qu’un portefeuille matériel ; en pratique, `nsk` était donc conservé avec une sécurité à peu près équivalente à celle d’une Full Viewing Key.
- Chaque diversificateur produit une adresse valide ; un compte peut donc distribuer autant d’[adresses diversifiées](../zcash-tech/detecting-shielded-payments) impossibles à relier qu’il le souhaite.

ZIP 224 ne définit aucun encodage Bech32 pour une adresse Orchard unique, une Incoming Viewing Key ou une Full Viewing Key. Elles n’apparaissent qu’à l’intérieur des encodages unifiés de ZIP 316, où le récepteur Orchard a le code de type `0x03`. Les clés de dépense Orchard font exception et possèdent leur propre encodage Bech32m. Pour voir comment les éléments d’une adresse unifiée s’assemblent, consultez [Visualisation des adresses Zcash](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) dérive les clés Orchard à partir d’une graine uniquement avec des étapes renforcées, le long du chemin `m_Orchard / 32' / coin_type' / account'`. Le type de monnaie est celui enregistré dans SLIP 44, soit 133 pour Zcash ; chaque testnet utilise 1. ZIP 32 définit aussi une clé interne pour chaque compte, afin que la monnaie soit rendue à une adresse que le portefeuille ne communique jamais.

## Notes, nullifiers et arbre d’engagements

Une note Orchard enregistre l’adresse du destinataire, la valeur, une valeur appelée rho, de l’aléa et l’aléa de son engagement. Comme pour les notes Sapling après [ZIP 212](https://zips.z.cash/zip-0212), l’aléa est dérivé d’une graine aléatoire.

Rho est défini comme le nullifier de la note dépensée dans la même action. Les nullifiers ne se répètent jamais, chaque nouvelle note reçoit donc un rho unique. Cela fonctionne parce que chaque sortie partage son action avec une dépense, même lorsque cette dépense est un leurre. Les [Orchard notes de conception sur les nullifiers](https://zcash.github.io/orchard/design/nullifiers.html) comptent la résistance aux attaques qui feraient accepter des notes impossibles à dépenser parmi les propriétés visées par cette conception.

Le nullifier est calculé à partir de `nk`, rho, l’aléa de la note et son engagement, au moyen du hachage Poseidon et d’un point de courbe fixe. Sans `nk`, personne ne peut relier un nullifier à la note qu’il dépense. Puisque `nk` fait partie de la Full Viewing Key mais pas de la Incoming Viewing Key, une Incoming Viewing Key peut voir arriver des paiements mais ne peut pas déterminer quand ils sont dépensés.

Orchard conserve la structure d’arbre de Sapling : un arbre global d’engagements de note de profondeur fixe 32, auquel les engagements sont ajoutés dans l’ordre des blocs. Une ancre valide est la racine de l’arbre à la limite d’un bloc. La différence est que l’arbre est haché avec Sinsemilla ([Orchard notes de conception sur l’arbre d’engagements](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Le sas comptable à la frontière du pool

La valeur entre dans le pool Orchard ou en sort uniquement par le champ `valueBalanceOrchard`. Associé à la règle de consensus selon laquelle le solde d’aucun pool ne peut devenir négatif ([ZIP 209](https://zips.z.cash/zip-0209)), cela forme un sas comptable. ZIP 224 en décrit l’effet : un bug de contrefaçon dans Orchard reste confiné au pool Orchard, et un bug de contrefaçon dans un pool plus ancien ne peut pas gonfler Orchard. Le prix à payer est que l’envoi de valeur depuis Orchard vers tout ce qui n’est pas Orchard révèle le montant sur la chaîne, et ZIP 224 demande aux portefeuilles de l’indiquer clairement à leurs utilisateurs. Consultez [Le sas comptable](../zcash-tech/the-turnstile) pour savoir comment les soldes des pools sont vérifiés.

## Orchard aujourd’hui

Le circuit Orchard a été corrigé par [NU6.2](../zcash-tech/nu6-2) en juin 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). Avec NU6.3, au bloc 3 428 143 le 28 juillet 2026, le pool Orchard est devenu accessible uniquement en dépense ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)) :

- Aucune transaction ne peut augmenter le solde du pool Orchard.
- Chaque action du pool Orchard doit envoyer sa sortie au même destinataire que la note qu’elle dépense. Vous pouvez déplacer ou rééquilibrer vos propres fonds, mais vous ne pouvez pas payer quelqu’un d’autre à l’intérieur du pool.
- Les transactions Coinbase ne peuvent pas contenir d’actions du pool Orchard.

Le pool [Ironwood](../zcash-tech/ironwood) utilise le protocole Orchard avec le circuit corrigé, les transactions de version 6 et des notes récupérables face à l’informatique quantique ([ZIP 2005](https://zips.z.cash/zip-2005)). Les adresses unifiées continuent de fonctionner : un destinataire appartient au protocole Orchard, non à un pool, et la même clé entrante pour lecture seule trouve des notes dans les deux pools. Un portefeuille compatible avec NU6.3 envoie tout paiement destiné à un destinataire Orchard dans le pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

Il n’existe aucune preuve publique que le bug du circuit a été utilisé pour créer ZEC, mais cela ne peut pas être prouvé depuis l’intérieur du pool Orchard. C’est pourquoi la valeur Orchard sort désormais par [le sas comptable](../zcash-tech/the-turnstile), où son total est compté.

## Ce que Orchard ne fait pas

- **Récursion.** Halo 2 et le cycle Pallas/Vesta prennent en charge les preuves récursives, mais Orchard ne les utilise pas. ZIP 224 a délibérément laissé la récursion pour plus tard, plutôt que de déployer toute une conception de mise à l’échelle dans une seule mise à niveau.
- **Autres actifs.** Les [Zcash actifs protégés](../zcash-tech/zcash-shielded-assets) sont spécifiés sous le nom de OrchardZSA, une extension du protocole Orchard ([ZIP 226](https://zips.z.cash/zip-0226) et ZIP 227), dont les notes stockent également une base d’actif. Les deux ZIP sont encore des brouillons, et les notes Orchard ordinaires ne transportent que ZEC.
- **Masquage des passages entre pools.** Déplacer de la valeur de Orchard vers Ironwood, Sapling ou une adresse transparente révèle le montant, comme décrit ci-dessus.

## Erreurs fréquentes

- **« Orchard a disparu. »** Le pool Orchard est accessible uniquement en dépense, mais le protocole Orchard continue de fonctionner dans le pool Ironwood.
- **« Chaque action possède sa propre preuve. »** Une seule preuve Halo 2 couvre l’ensemble du bundle.
- **« Quatre actions signifient quatre paiements. »** Les bundles sont complétés par des dépenses et des sorties factices, de sorte que leur nombre ne révèle pas combien sont réelles.
- **« Orchard possède son propre format d’adresse. »** Ce n’est pas le cas. Les destinataires Orchard n’apparaissent qu’à l’intérieur d’adresses unifiées.
- **« L’absence de configuration de confiance signifie l’absence de bugs. »** Halo 2 supprime la cérémonie, mais une preuve n’est fiable que dans la mesure où le circuit sous-jacent l’est. La vulnérabilité de 2026 se trouvait dans l’implémentation du circuit Orchard.
- **« Payer mon ancienne adresse unifiée place des fonds dans le pool fermé. »** Un portefeuille actuel envoie un paiement destiné à un destinataire Orchard dans le pool Ironwood.

## Glossaire

| Terme | Signification en langage clair |
|---|---|
| Action | Une dépense et une sortie traitées comme une unité unique ; chaque côté peut être factice |
| Bundle | Toutes les actions Orchard d’une transaction, avec une preuve et une signature de liaison |
| Dummy note | Une note de valeur nulle qui remplit une moitié d’action afin que la forme réelle de la transaction reste cachée |
| Nullifier | Une étiquette unique publiée lorsqu’une note est dépensée, afin que la même note ne puisse pas être dépensée deux fois |
| Anchor | Une racine de l’arbre des engagements de notes à laquelle la preuve d’un bundle fait référence |
| Pallas and Vesta | La paire de courbes derrière Orchard : Pallas pour les clés et les notes, Vesta pour les preuves |
| Sinsemilla | Une fonction de hachage peu coûteuse à calculer dans les circuits Halo 2 |
| Spend-only | Un pool dont les fonds peuvent sortir, mais dans lequel ils ne peuvent pas entrer |

## FAQ

Les utilisateurs peuvent-ils toujours payer mon adresse unifiée ? Oui. Les destinataires appartiennent au protocole Orchard, donc un portefeuille compatible avec NU6.3 envoie un paiement destiné à votre destinataire Orchard dans le pool Ironwood, et votre portefeuille le trouve avec la même clé entrante pour lecture seule. Gardez votre portefeuille à jour.

La confidentialité est-elle affectée lorsque des fonds quittent Orchard ? Chaque sortie de Orchard révèle son montant sur la chaîne, quel que soit l’endroit où vont les fonds. Ce montant public est ce que compte le sas comptable. Les portefeuilles qui suivent [ZIP 318](https://zips.z.cash/zip-0318) répartissent une migration en notes de dénominations fixes et les transfèrent dans des transactions distinctes au fil du temps, ce qui rend un solde entier plus difficile à repérer. L’expéditeur et le destinataire restent cachés. Consultez [Le sas comptable](../zcash-tech/the-turnstile) et [Clés pour lecture seule](../zcash-tech/viewing-keys).

Pourquoi Orchard n’a-t-il pas besoin d’une configuration de confiance ? Groth16, qu’utilise Sapling, requiert une chaîne de référence structurée : un ensemble de paramètres contenant un secret caché, qu’une cérémonie doit détruire. Halo 2 n’en utilise pas, il n’existe donc aucun secret de ce type.

Orchard est-il la même chose que Halo 2 ? Non. Orchard est le protocole protégé : notes, clés, adresses et règles permettant de les dépenser. Halo 2 est le système de génération de preuves que Orchard utilise pour montrer qu’une transaction respecte ces règles.

Orchard a-t-il remplacé Sapling ? Pas complètement. Sapling est un pool distinct qui fonctionne toujours et accepte encore des fonds. ZIP 224 demandait aux portefeuilles de déplacer les fonds de leurs utilisateurs vers Orchard ; depuis NU6.3, ce rôle revient à Ironwood.

## Testez votre compréhension

Un explorateur de blocs affiche une transaction dont le bundle Orchard comporte quatre actions. L’expéditeur a-t-il payé quatre personnes ?

<details>
<summary>Réponse</summary>

Pas nécessairement. Chaque action associe une dépense potentiellement factice à une sortie potentiellement factice, et les portefeuilles complètent les bundles avec des notes factices. Quatre actions pourraient correspondre à un seul paiement accompagné de monnaie rendue, le reste servant de remplissage. Une seule preuve Halo 2 couvre les quatre actions, et les montants ainsi que les destinataires restent chiffrés.
</details>

### Ressources

- [ZIP 224 : Orchard protocole protégé](https://zips.z.cash/zip-0224)
- [ZIP 225 : Format de transaction version 5](https://zips.z.cash/zip-0225)
- [ZIP 316 : Adresses unifiées et clés unifiées pour lecture seule](https://zips.z.cash/zip-0316)
- [ZIP 32 : Portefeuilles déterministes hiérarchiques protégés](https://zips.z.cash/zip-0032)
- [ZIP 229 : Format de transaction version 6](https://zips.z.cash/zip-0229), qui définit le « protocole Orchard », le « pool Orchard » et le « pool Ironwood »
- [ZIP 2006 : Restriction des transferts vers le pool Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326 : Conséquences de NU6.3 pour les portefeuilles](https://zips.z.cash/zip-0326)
- [Zcash Spécification du protocole](https://zips.z.cash/protocol/protocol.pdf)
- [Le livre Orchard (notes de conception)](https://zcash.github.io/orchard/)
- [Le livre Halo 2](https://zcash.github.io/halo2/)

### Voir aussi

- [Pools protégés](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Le sas comptable](../zcash-tech/the-turnstile)
- [Clés pour lecture seule](../zcash-tech/viewing-keys)
- [Visualiser les adresses Zcash](../guides/visualizing-zcash-addresses)

---

## Pages connexes

- [Sapling](./Sapling.md) — le protocole protégé sur lequel Orchard a été modélisé
- [NU5](./NU5.md) — la mise à niveau qui a activé Orchard
- [Halo](./Halo.md) — le système de génération de preuves derrière les preuves Orchard
- [Ironwood](./Ironwood.md) — le pool qui exécute désormais le protocole Orchard
- [Détecter les paiements protégés](./Detecting_Shielded_Payments.md) — déchiffrement par essai et adresses diversifiées en pratique
