<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, expliqué simplement

*De nouvelles serrures pour la maison Zcash*

> **État au 11 décembre 2026 :** NU8 est toujours à l’état de brouillon. [ZIP 280](https://zips.z.cash/zip-0280) a le statut de brouillon. Il fixe l’activation sur Testnet au bloc 4 726 000 et laisse ouverte la hauteur d’activation sur Mainnet. Les détails peuvent changer avant le déploiement de la mise à niveau.

## En bref

- NU8 est la prochaine Zcash [mise à niveau du réseau](/start-here/network-upgrades). Elle vise à préparer Zcash aux ordinateurs quantiques.
- Le ZEC transparent adopte un nouveau type d’adresse. Les pièces envoyées à cette adresse ne peuvent être dépensées qu’avec **Bonsai**, une signature fondée sur des fonctions de hachage.
- Le pool **Sapling** devient accessible uniquement pour les sorties. Vous pouvez toujours dépenser et déplacer les pièces Sapling, mais il n’est plus possible d’y ajouter de nouvelles pièces.
- Les transactions adoptent un nouveau format, **v7**. Les anciens formats restent utilisables.
- Les blocs restent à 25 secondes. Aucune date d’activation sur Mainnet n’a encore été fixée.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, and draft specifications with no Mainnet date as of December 11, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## À qui s’adresse cette page

- Aux personnes qui découvrent le sujet, ont vu « NU8 » ou « Zcash résistant aux attaques quantiques » dans les actualités et veulent en savoir plus rapidement
- À toute personne qui détient des ZEC sur une adresse transparente, une adresse Sapling ou un portefeuille matériel
- Aux rédacteurs et modérateurs qui ont besoin d’une page à partager

<br/>

## La maison Zcash

Imaginez Zcash comme une maison avec trois portes.

- **La vitrine en verre** représente le côté transparent. Les adresses transparentes (`t`) fonctionnent comme celles de Bitcoin, et tout le monde peut en voir le contenu. Selon les estimations de la presse, environ 7,45 millions de ZEC s’y trouvent, dont les clés publiques sont déjà exposées ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **La porte de côté** est [Sapling](/zcash-tech/sapling), l’ancien pool protégé.
- **Le coffre-fort** est [Ironwood](/zcash-tech/ironwood), le nouveau pool protégé. Ses notes peuvent être transférées vers un futur protocole post-quantique.

Un grand ordinateur quantique pourrait un jour forcer les anciennes serrures, car elles reposent sur les mathématiques des courbes elliptiques. Une telle machine n’existe pas aujourd’hui. Les développeurs de Zcash préfèrent changer les serrures tôt, avant que quiconque n’essaie d’ouvrir la porte.

<br/>

## Ce que change NU8

### Une nouvelle serrure pour la vitrine

Aujourd’hui, une pièce transparente est dépensée au moyen d’une signature ECDSA. Un ordinateur quantique pourrait la falsifier. NU8 ajoute un nouveau type d’adresse dont les pièces sont dépensées avec **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai repose uniquement sur des fonctions de hachage, et les chercheurs ne connaissent aucune attaque quantique rapide contre une fonction de hachage robuste. Un portefeuille matériel peut signer avec cette méthode en quelques secondes. Les règles d’intégration dans Zcash figurent dans [ZIP 273](https://zips.z.cash/zip-0273).

Les anciennes pièces transparentes restent utilisables et se dépensent comme aujourd’hui. Seules les pièces envoyées à ce nouveau type d’adresse bénéficient de la nouvelle protection. Il faudra donc transférer vos pièces une fois que les portefeuilles prendront cette fonctionnalité en charge.

La conception de Bonsai est toujours à l’étude et n’a pas encore fait l’objet d’un audit de sécurité indépendant.

### Sapling devient accessible uniquement pour les sorties

Après NU8, il ne sera plus possible d’ajouter quoi que ce soit au pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Vous pourrez toujours dépenser les pièces Sapling, les envoyer entre adresses Sapling et les transférer vers Ironwood ou ailleurs. Les mineurs ne pourront plus recevoir de récompenses de bloc dans Sapling.

La raison est qu’il est impossible de récupérer les notes Sapling après une rupture de sécurité due à l’informatique quantique. Fermer l’entrée empêche le pool de grossir et permet aux développeurs de se concentrer sur Ironwood. Zcash l’a déjà fait. Sprout a cessé d’accepter de nouvelles pièces à Canopy, et Orchard à NU6.3.

Vos pièces Sapling ne sont pas gelées.

### Un nouveau format de transaction, v7

Une transaction ressemble à une boîte d’expédition compartimentée. Le format v7 ([ZIP 248](https://zips.z.cash/zip-0248)) comprend une liste de compartiments convenue, et les développeurs pourront en ajouter d’autres plus tard sans repenser la boîte. Les formats v5 et v6 restent valides, et les nœuds acceptent les trois.

### Autres changements

- ZIP 280 énonce également les règles de retrait du mécanisme de durabilité du réseau ([ZIP 233](https://zips.z.cash/zip-0233)), les frais explicites ([ZIP 2002](https://zips.z.cash/zip-2002)) et un changement de financement ([ZIP 1018](https://zips.z.cash/zip-1018)) qui crée un nouveau coffre de verrouillage pour un futur fonds de développement et de défense juridique et transfère 50 000 ZEC des fonds de Zcash Community Grants vers le mécanisme de durabilité du réseau.
- Les développeurs identifient la mise à niveau à l’aide de son identifiant de branche de consensus, `0x42E13092`.

<br/>

## Ce que NU8 ne fait pas

- La mise à niveau ne rend pas les pools protégés entièrement post-quantiques. Ce pool sera introduit lors d’une étape ultérieure, et NU8 en prépare le terrain.
- Les blocs restent à 25 secondes, vitesse définie par [NU7](/zcash-tech/nu7) le 6 novembre 2026. L’idée de blocs de 20 secondes a été abandonnée.
- Aucune date n’est fixée pour Mainnet. La hauteur d’activation sera définie dans ZIP 280 une fois les spécifications finalisées.

<br/>

## Ce que vous devez faire

### Si vous détenez ZEC

Pour l’instant, rien. Lorsqu’une mise à jour de portefeuille prenant en charge NU8 sera disponible et que la hauteur d’activation sera fixée :

1. Mettez à jour votre portefeuille.
2. Transférez vos pièces transparentes vers votre nouvelle adresse post-quantique.
3. Transférez vos pièces Sapling vers Ironwood à l’aide de l’outil de migration proposé par votre portefeuille.

Vos anciennes pièces resteront dépensables, vous n’avez donc pas besoin de vous presser.

### Si vous développez un portefeuille

Première étape : ajoutez l’identifiant de branche NU8 et obtenez la hauteur d’activation auprès de plusieurs sources indépendantes, par exemple en la confirmant auprès de deux sources sur trois. Deuxième étape, après la finalisation des spécifications : prise en charge de la réception sur les nouvelles adresses, des soldes, de la signature, du micrologiciel Ledger et Keystone, des outils de migration et de la protection contre la réutilisation des clés à usage unique.

### Si vous gérez un exchange ou un pool de minage

Les récompenses de bloc ne pourront plus être versées à Sapling, et il ne sera plus possible de protéger de nouvelles pièces dans Sapling. Prévoyez d’utiliser Ironwood ou des adresses de versement transparentes, ainsi que le nouveau type d’adresse une fois les spécifications finalisées.

<br/>

## Le sondage auprès des détenteurs de pièces

Un sondage indépendant auprès des détenteurs de pièces s’est déroulé du 5 décembre jusqu’au 8 décembre 2026 à 8 h, heure de l’Est (l’[annonce](https://x.com/ZakuraZcash/status/2129364079995478024) venait de Zakura). Il posait trois questions : l’utilisation de signatures fondées sur le hachage pour les transactions transparentes, une suspension temporaire de Ironwood si une vulnérabilité est démontrée, et la désactivation des dépôts dans Sapling. Environ 1,63 million de ZEC ont participé, et chaque proposition a recueilli plus de 99,5 % de « oui » ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Ce sondage n’est pas contraignant. ZODL a soutenu les objectifs des trois mesures sans approuver le sondage lui-même, et précise que les dépôts Sapling figurent déjà dans le périmètre du brouillon de NU8 (la position de [ZODL sur le Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Les développeurs coordonnent la mise à niveau au moyen des ZIP. La suspension de Ironwood n’était qu’une question du sondage en cas d’urgence, et NU8 ne dispose d’aucun mécanisme de ce type. Consultez [Voting des détenteurs de pièces protégées](/zcash-tech/shielded-coinholder-voting).

<br/>

## Erreurs fréquentes

- **« NU8 rend tout Zcash résistant aux attaques quantiques. »** Cela concerne le côté transparent et amorce la fermeture de Sapling. La création d’un pool protégé entièrement post-quantique viendra plus tard.
- **« Mon ancienne adresse t devient sûre toute seule. »** Seules les pièces transférées vers une nouvelle adresse post-quantique bénéficient de la protection.
- **« Mes pièces Sapling seront gelées. »** Les dépenses et la migration resteront possibles après NU8.
- **« Le sondage a décidé NU8. »** Le sondage n’était pas contraignant. Les ZIP et les développeurs définissent la mise à niveau.
- **« Bonsai est ZIP 248. »** Bonsai est ZIP 274. ZIP 248 est le format de transaction.
- **« Les blocs vont encore accélérer. »** Les blocs restent à 25 secondes.

<br/>

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| NU8 | La prochaine mise à niveau du réseau Zcash, définie dans ZIP 280 |
| Post-quantum | Conçu pour résister aux attaques d’un grand ordinateur quantique |
| Bonsai | Un schéma de signature fondé sur des fonctions de hachage, pour les pièces transparentes (ZIP 274) |
| Transparent address | Une adresse publique commençant par `t` et fonctionnant comme une adresse Bitcoin |
| Sapling | L’ancien pool protégé, qui n’acceptera plus que des sorties |
| Ironwood | Le nouveau pool protégé, destiné aux transactions privées ZEC |
| v7 transaction | Le nouveau format de transaction défini dans ZIP 248 |
| Consensus branch ID | Le numéro qui identifie un ensemble de règles du réseau |

<br/>

## Ressources

- [ZIP 280 : Déploiement de la mise à niveau du réseau NU8](https://zips.z.cash/zip-0280)
- [ZIP 273 : Protocole transparent post-quantique](https://zips.z.cash/zip-0273)
- [ZIP 274 : Bonsai, un schéma de signature transparent post-quantique](https://zips.z.cash/zip-0274)
- [ZIP 219 : Désactivation de l’ajout de nouvelle valeur au pool de valeur de la chaîne Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248 : Format de transaction extensible](https://zips.z.cash/zip-0248)
- [Zcash Community Forum : position de ZODL sur le sondage indépendant auprès des détenteurs de pièces](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura : annonce du sondage auprès des détenteurs de pièces sur X (5 décembre 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block : les détenteurs de Zcash soutiennent les mises à niveau post-quantiques dans un vote quasi unanime (8 décembre 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy : les détenteurs de Zcash soutiennent trois mesures de sécurité quantique](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing : les développeurs de Zcash dévoilent Bonsai (décembre 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Pages associées

- [NU7](/zcash-tech/nu7)
- [Bonsai, expliqué simplement](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Le Zcash est-il post-quantique ?](/zcash-tech/is-zcash-post-quantum)
- [Sécurité post-quantique](/zcash-tech/post-quantum-security)
- [Vote des détenteurs de pièces protégées](/zcash-tech/shielded-coinholder-voting)
- [Zcash Mises à niveau du réseau](/start-here/network-upgrades)

_Rédigé par [Olly Okeev](https://x.com/OllyOkeev) pour ZecHub._
