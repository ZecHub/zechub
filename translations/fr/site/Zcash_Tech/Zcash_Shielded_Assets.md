<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>
# Zcash Actifs protégés

## En bref

Zcash Les actifs protégés (ZSA) sont une extension de protocole proposée qui permettrait à des actifs **autres que ZEC** — des stablecoins, des jetons de gouvernance ou tout actif personnalisé — d’exister dans le pool protégé de Zcash, tout en préservant la confidentialité de l’expéditeur, du destinataire et du montant.

- **De quoi s’agit-il :** des actifs personnalisés de type ERC-20, protégés par défaut.
- **Qui les développe :** [QEDIT](https://qed-it.com/), grâce à une subvention de Zcash Foundation, en collaboration avec Electric Coin Company.
- **Comment leur fonctionnement est spécifié :** [ZIP 226](https://zips.z.cash/zip-0226) (transfert et destruction) et [ZIP 227](https://zips.z.cash/zip-0227) (émission).
- **État d’avancement :** pas encore déployés sur le réseau principal. NU7 a été activé le 6 novembre 2026 sans les ZSA : [ZIP 259](https://zips.z.cash/zip-0259), qui répertorie tout ce que NU7 déploie, n’inclut ni ZIP 226 ni ZIP 227. Aucune date d’activation des ZSA n’a été fixée.
- **Frais :** toujours payés en ZEC, quel que soit l’actif transféré.

---

## Explication générale

Zcash Les actifs protégés (ZSA) sont une amélioration proposée du protocole Zcash qui permettrait de créer, transférer et détruire des actifs personnalisés sur la chaîne Zcash.

Si vous connaissez la norme de jetons [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) de la blockchain Ethereum, les ZSA sont à Zcash ce que les jetons ERC-20 sont à Ethereum.

Zcash Les actifs protégés permettraient de créer des jetons personnalisés sur la blockchain Zcash, afin que des jetons autres que [ZEC](/guides/using-zec-privately) puissent bénéficier de l’anonymat et de la confidentialité des transactions protégées sur la blockchain Zcash.

L’une des principales utilisations possibles des ZSA serait d’émettre des stablecoins sur le protocole Zcash. Les stablecoins sont des cryptomonnaies dont la valeur est indexée sur une monnaie fiduciaire, comme le dollar américain ou l’euro. Parmi les stablecoins les plus largement diffusés actuellement, certains sont des jetons ERC-20, comme [USDC](https://www.circle.com/en/usdc) et [Dai](https://docs.makerdao.com/).

Les ZSA pourraient également servir à émettre des jetons de gouvernance. Par exemple, ZecHub (l’éditeur de ce wiki) est une organisation autonome décentralisée (DAO) qui pourrait créer et distribuer à ses membres un ZSA leur permettant de voter sur des propositions et des décisions de gouvernance.

Les ZSA sont développés par [QEDIT](https://qed-it.com/), grâce à une importante subvention de [Zcash Foundation](/zcash-organizations/zcash-foundation) et en collaboration avec [Electric Coin Company](/zcash-organizations/electric-coin-company). Le projet est toujours en cours de développement. Les mises à jour sont publiées sur le forum Zcash, dans le [fil de discussion mensuel précédent](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153) et dans le nouveau fil de discussion [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732). La [demande de subvention pour les ZSA](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/) présentée par QEDIT est disponible sur le site des subventions de Zcash Foundation.

---

## Illustration / analogie

### L’enveloppe scellée

Imaginez qu’une transaction protégée Zcash soit une simple enveloppe scellée déposée dans une boîte aux lettres publique. Tout le monde peut voir qu’une enveloppe a été envoyée. Personne ne peut savoir qui l’a envoyée, qui la récupère ni ce qu’elle contient — et toutes les enveloppes se ressemblent.

Aujourd’hui, une enveloppe sur le réseau Zcash ne peut contenir qu’une seule chose : ZEC.

Les ZSA ne changent pas l’enveloppe. Ils changent **ce qu’elle peut contenir**. Avec les ZSA, cette même enveloppe scellée pourrait contenir un stablecoin, un jeton de gouvernance de DAO ou un point de fidélité d’entreprise — et, vue de l’extérieur, elle ressemblerait toujours à toutes les autres enveloppes du réseau.

Un détail mérite d’être retenu : **l’affranchissement est toujours payé en ZEC**, quel que soit le contenu de l’enveloppe.

### Ce qu’un observateur extérieur peut voir

| Un observateur peut voir… | ERC-20 sur Ethereum | ZSA sur Zcash |
| --- | --- | --- |
| Qui l’a envoyé | Public | Protégé |
| Qui l’a reçu | Public | Protégé |
| Le montant transféré | Public | Protégé |
| Les soldes individuels | Publics | Protégés |
| L’offre totale de l’actif | Publique | **Publique — délibérément** |
| La monnaie utilisée pour payer les frais | ETH | ZEC |

### Pourquoi la ligne sur l’offre n’est pas un défaut

Ce sont les deux dernières lignes du tableau qui rendent les ZSA intéressants.

ZIP 227 maintient délibérément **la transparence de l’émission**, afin que l’offre en circulation de chaque actif puisse être suivie on-chain. Les avoirs individuels et les paiements individuels restent privés ; le nombre total de jetons en circulation ne l’est pas.

Pour un émetteur de stablecoin, cette combinaison est précisément l’objectif, et non un compromis. Les réserves peuvent être vérifiées par rapport à une offre vérifiable publiquement, tandis que les personnes qui utilisent réellement le jeton gardent leurs soldes et leurs paiements privés.

### Un actif, une identité

Chaque actif possède un **identifiant d’actif** unique, dérivé de la clé d’émission de l’émetteur et d’une description textuelle de l’actif. Deux émetteurs différents ne peuvent pas produire le même identifiant, et l’émission ou la modification d’un actif nécessite une autorisation cryptographique de son émetteur. Pour reprendre l’analogie de l’enveloppe : tout le monde peut en envoyer une, mais seul l’émetteur qui possède un actif donné peut en créer davantage.

---

## Pour aller plus loin

### Démo ZSA sur Zebra

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="Démo ZSA sur Zebra" className="w-full aspect-video"></iframe>
</div>

**Lancez la démo vous-même !**

Clonez le dépôt zcash-tx-tool : [https://github.com/QED-it/zcash_tx_tool](https://github.com/QED-it/zcash_tx_tool)

### Propositions d’amélioration Zcash (ZIP)

- [ZIP 226](https://zips.z.cash/zip-0226) : transfert et destruction des actifs protégés Zcash
- [ZIP 227](https://zips.z.cash/zip-0227) : émission des actifs protégés Zcash
- [ZIP 230](https://zips.z.cash/zip-0230) : format de transaction version 6

> **Remarque concernant ZIP 230 :** ZIP 230 a depuis été retiré et ne sera pas déployé. La version 6 du format de transaction est désormais définie par [ZIP 229](https://zips.z.cash/zip-0229). Consultez l’avis en haut de la page [ZIP 230](https://zips.z.cash/zip-0230).

ZIP 226 définit le protocole OrchardZSA, une extension du protocole Orchard qui prend en charge le transfert et la destruction d’actifs personnalisés. ZIP 227 définit la manière dont ces actifs sont créés et ne doit être mis en œuvre qu’avec ZIP 226.

### État d’avancement du projet

D’après le fil de discussion de la subvention [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) :

| Date | Mise à jour |
|---|---|
| 22 décembre 2025 | Zcash Community Grants a approuvé la proposition et demandé des mises à jour mensuelles |
| 2 février 2026 | L’équipe a indiqué que son testnet à nœud unique était complet sur le plan fonctionnel et prenait en charge l’émission, le transfert, la destruction et la finalisation |
| De mars à avril 2026 | L’examen du code des modifications Orchard s’est poursuivi, et les commentaires de la personne chargée de l’examen ECC ont reçu une réponse |

La dernière mise à jour de ce fil de discussion date du 1er avril 2026. Elle ne précise aucune date d’activation et n’indique pas comment OrchardZSA se rapporte à Ironwood. Orchard est en mode dépense uniquement depuis le 28 juillet 2026 ; consultez donc le fil de discussion pour trouver des mises à jour plus récentes avant de vous fier à un quelconque calendrier.

### Proposition de subvention pour les ZSA

La proposition relative aux actifs protégés (ZSA/UDA) a été présentée par l’équipe [QEDIT](https://qed-it.com/) afin de créer des actifs protégés génériques sur la blockchain Zcash. Ceux-ci sont généralement appelés actifs définis par l’utilisateur (UDA) ou actifs protégés Zcash (ZSA).

Avec cette proposition, l’équipe de [QEDIT](https://qed-it.com/) prévoit d’introduire la finance décentralisée dans l’écosystème Zcash et, en même temps, de permettre l’utilisation de la meilleure technologie de confidentialité au sein de l’écosystème de la finance décentralisée existant. Dans un sondage, l’équipe a posé une question et la communauté a répondu que [les actifs protégés génériques (ZSA/UDA) sont la fonctionnalité la plus demandée actuellement](https://twitter.com/BenarrochDaniel/status/1428327864034791429).

Ces propositions sont conformes sur le plan technique à la spécification des propositions d’amélioration [Zcash (ZIP)](https://zips.z.cash/zip-0000) et sont définies dans ZIP 226 et ZIP 227.

1. [ZIP 226](https://zips.z.cash/zip-0226) : transfert et destruction des actifs protégés Zcash
2. [ZIP 227](https://zips.z.cash/zip-0227) : émission des actifs protégés Zcash

---

## Conséquences pratiques

**Si vous détenez ou utilisez ZEC**

- Les ZSA sont définis comme une extension de Orchard (« OrchardZSA ») ; ils utiliseraient donc les mécanismes de protection dont ZEC se sert déjà. Votre portefeuille devra prendre explicitement en charge les ZSA avant de pouvoir en détenir ou en envoyer.
- Vous devrez toujours avoir un peu de ZEC à disposition. Les frais d’émission et de transfert d’un ZSA sont payés en ZEC, et non dans l’actif lui-même.
- Rien ne change pour vos transactions ZEC existantes.

**Si vous êtes un émetteur potentiel — un émetteur de stablecoin, une DAO ou une entreprise**

- L’émission d’un actif nécessite une autorisation cryptographique liée à une clé d’émission ; vous seul pouvez donc créer votre propre actif ou en modifier les attributs.
- L’offre en circulation de votre actif peut être auditée publiquement, contrairement aux soldes et aux transferts de vos utilisateurs. Pour un émetteur réglementé, c’est généralement exactement la combinaison requise.
- Une seule transaction d’émission peut créer plusieurs actifs à la fois.

**Pour l’écosystème**

- Comme les frais de chaque ZSA sont libellés en ZEC, l’activité liée à tout actif émis à l’avenir sur Zcash crée une demande pour ZEC lui-même.

---

## Erreurs fréquentes

| Idée reçue | Ce qu’il en est réellement |
| --- | --- |
| « Les ZSA sont déjà disponibles sur Zcash. » | Ce n’est pas le cas. NU7 a été activé le 6 novembre 2026 sans les ZSA : [ZIP 259](https://zips.z.cash/zip-0259) définit NU7 sans ZIP 226 ni ZIP 227. Les travaux sont toujours en cours d’examen et de test. |
| « Les ZSA apportent les contrats intelligents à Zcash. » | Les ZSA spécifient l’émission, le transfert et la destruction d’actifs. Il ne s’agit pas d’une couche de contrats programmables à usage général. |
| « Vous pouvez payer les frais des ZSA avec le jeton ZSA lui-même. » | Les frais sont payés en ZEC. |
| « Si le jeton est protégé, son offre doit aussi rester secrète. » | ZIP 227 rend délibérément l’émission transparente afin que l’offre de chaque actif puisse être suivie publiquement. Les soldes et les transferts restent privés ; pas l’offre. |
| « ZIP 230 est le format actuel des transactions de version 6. » | ZIP 230 a été retiré. La version 6 est désormais définie par ZIP 229. |

---

## Pages connexes

- [Halo](/zcash-tech/halo) — le système de preuve qui sous-tend Orchard, le protocole étendu par les ZSA
- [Ironwood](/zcash-tech/ironwood) — le pool protégé qui a remplacé Orchard pour les nouveaux fonds en 2026
- [zk-SNARKs](/zcash-tech/zk-snarks) — les preuves à divulgation nulle de connaissance qui permettent de vérifier un transfert protégé sans le révéler
- [Pools protégés](/using-zcash/shielded-pools) — l’endroit où les ZSA coexisteraient avec ZEC
- [Transactions](/using-zcash/transactions) — comment une transaction Zcash est constituée
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) — l’implémentation du nœud utilisée dans la démo ZSA ci-dessus
