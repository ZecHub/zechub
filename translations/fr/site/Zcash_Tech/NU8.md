<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, expliqué simplement

*Nouvelles serrures pour la maison Zcash*

> **État au 19 décembre 2026 :** NU8 a été activée sur le Mainnet au bloc **3,685,000** le 17 décembre 2026 à 03:33 UTC (dans la soirée du 16 décembre aux États-Unis). [ZIP 280](https://zips.z.cash/zip-0280) a fixé cette hauteur le 13 décembre 2026 ; son statut est toujours « Draft ». NU8 a été activée sur le Testnet au bloc 4,726,000.

## En bref

- NU8 est la dernière mise à niveau du réseau Zcash [](/start-here/network-upgrades). Elle prépare Zcash aux ordinateurs quantiques.
- Le pool ZEC transparent reçoit un nouveau type d’adresse. Les pièces qui y sont envoyées ne peuvent être dépensées qu’avec **Bonsai**, une signature construite à partir de fonctions de hachage.
- Le pool **Sapling** devient réservé aux sorties. Vous pouvez toujours dépenser et transférer les pièces Sapling, mais de nouvelles pièces ne peuvent plus y entrer.
- Les transactions adoptent un nouveau format, **v7**. Les anciens formats restent pris en charge.
- Les blocs restent à 25 secondes. NU8 a été activé sur Mainnet au bloc 3 685 000, le 17 décembre 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## À qui s’adresse cette page

- Aux personnes qui débutent, qui ont vu « NU8 » ou « Zcash à l’épreuve du quantique » dans les actualités et qui veulent une explication courte
- À toute personne qui détient des ZEC sur une adresse transparente, une adresse Sapling ou un portefeuille matériel
- Aux rédacteurs et aux modérateurs qui ont besoin d’une page à partager

<br/>

## La maison Zcash

Imaginez Zcash comme une maison avec trois portes.

- **La devanture vitrée** représente le côté transparent. Les adresses transparentes `t` fonctionnent comme celles de Bitcoin : tout le monde peut voir ce qu’elles contiennent. Selon les estimations de la presse, environ 7,45 millions de ZEC s’y trouvent, avec des clés publiques déjà exposées ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **La porte latérale** est [Sapling](/zcash-tech/sapling), l’ancien pool protégé.
- **Le coffre-fort** est [Ironwood](/zcash-tech/ironwood), le nouveau pool protégé. Ses notes peuvent être transférées vers un protocole post-quantique futur.

Un grand ordinateur quantique pourrait un jour forcer les anciennes serrures, car elles reposent sur les mathématiques des courbes elliptiques. Une telle machine n’existe pas aujourd’hui. Les développeurs de Zcash préfèrent changer les serrures à l’avance, tant que personne n’essaie encore d’ouvrir la porte.

<br/>

## Ce que change NU8

### Une nouvelle serrure pour la devanture

Aujourd’hui, une pièce transparente est dépensée avec une signature ECDSA. Un ordinateur quantique pourrait la falsifier. NU8 ajoute un nouveau type d’adresse dont les pièces sont dépensées avec **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai repose uniquement sur des fonctions de hachage, et les chercheurs ne connaissent aucune attaque quantique rapide contre une bonne fonction de hachage. Un portefeuille matériel peut signer avec cette méthode en quelques secondes. Les règles permettant de l’ajouter à Zcash figurent dans [ZIP 273](https://zips.z.cash/zip-0273).

Les anciennes pièces transparentes continuent de fonctionner et sont dépensées comme aujourd’hui. Seules les pièces envoyées à ce nouveau type d’adresse bénéficient de la nouvelle protection. Il faudra donc transférer vos pièces lorsque les portefeuilles prendront en charge cette fonction.

La conception de Bonsai est toujours à l’étude et n’a pas encore fait l’objet d’un audit de sécurité indépendant.

### Sapling ne permet plus que les sorties

Après NU8, aucune nouvelle valeur ne peut entrer dans le pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Vous pouvez toujours dépenser des pièces Sapling, les envoyer entre adresses Sapling et les transférer vers Ironwood ou ailleurs. Les mineurs ne peuvent plus recevoir de récompenses de bloc en Sapling.

La raison est que les notes Sapling ne peuvent pas être récupérées après une rupture quantique. Fermer l’entrée empêche le pool de croître et permet aux développeurs de se concentrer sur Ironwood. Zcash l’a déjà fait. Sprout a cessé d’accepter de nouvelles pièces à Canopy, et Orchard à NU6.3.

Vos pièces Sapling ne sont pas gelées par NU8. Une proposition distincte suspendrait toutes les dépenses Sapling à partir du 12 janvier 2027. La décision n’a pas encore été prise. Consultez [Déplacer ZEC hors de Sapling](/using-zcash/moving-out-of-sapling) pour savoir quoi faire d’ici là.

### Un nouveau format de transaction, v7

Une transaction ressemble à une boîte d’expédition compartimentée. Le format v7 ([ZIP 248](https://zips.z.cash/zip-0248)) est doté d’une liste convenue de compartiments, auxquels les développeurs pourront en ajouter d’autres par la suite sans repenser la boîte. Les formats v5 et v6 restent valides, et les nœuds acceptent les trois formats.

### Quelques autres éléments

- ZIP 280 présente aussi les règles de suppression du mécanisme de durabilité du réseau ([ZIP 233](https://zips.z.cash/zip-0233)), les frais explicites ([ZIP 2002](https://zips.z.cash/zip-2002)) et une modification du financement ([ZIP 1018](https://zips.z.cash/zip-1018)) qui crée un nouveau coffre de dépôt pour un futur fonds de développement et de défense juridique et transfère 50 000 ZEC de fonds Zcash Community Grants vers le mécanisme de durabilité du réseau.
- Les développeurs identifient la mise à niveau à l’aide de son identifiant de branche de consensus, `0x42E13092`.

<br/>

## Ce que NU8 ne fait pas

- Elle ne rend pas les pools protégés entièrement post-quantiques. Ce pool sera introduit lors d’une étape ultérieure, et NU8 en prépare le terrain.
- Elle maintient les blocs à 25 secondes, la vitesse définie par [NU7](/zcash-tech/nu7) le 6 novembre 2026. L’idée de blocs de 20 secondes a été abandonnée.

<br/>

## Ce que vous devez faire

### Si vous détenez ZEC

Pour le moment, rien. Lorsque votre portefeuille proposera une mise à jour prenant en charge NU8 :

1. Mettez votre portefeuille à jour.
2. Transférez vos pièces transparentes vers votre nouvelle adresse post-quantique.
3. Transférez vos pièces Sapling vers Ironwood à l’aide de l’outil de migration proposé par votre portefeuille.

Les anciennes pièces transparentes restent dépensables, vous n’avez donc pas besoin de vous précipiter pour celles-ci. Sapling est différent : une pause est proposée pour le 12 janvier 2027, alors [déplacez Sapling pièces](/using-zcash/moving-out-of-sapling) avant cette date.

### Si vous développez un portefeuille

NU8 est active sur le Mainnet. L’identifiant de branche et la hauteur d’activation sont donc fixes. Ajoutez la prise en charge de la réception sur les nouvelles adresses, des soldes, de la signature, des micrologiciels Ledger et Keystone, des outils de migration et de la protection contre la réutilisation des clés à usage unique.

### Si vous exploitez un nœud

NU8 est active depuis le bloc 3,685,000. Les versions de nœud dépourvues de la prise en charge du Mainnet NU8 se sont arrêtées avant cette hauteur et sont coupées du réseau. Effectuez donc la mise à niveau si ce n’est pas déjà fait.

- **Zebra** : Privilégiez [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ou 8.0.0). Les deux suivent NU8. Prise en charge jusqu’au bloc 3,777,123 (vers le 12 janvier 2027).
- **Zakura** : Privilégiez [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ou 1.10.1 / 1.10.0). Toutes ces versions prennent en charge le Mainnet NU8. La période de prise en charge se termine vers le bloc 3,728,739 (fin décembre 2026).
- **lightwalletd** : Passez à [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). La version v0.6.3 et les précédentes ne peuvent pas analyser les transactions V7 et cessent la synchronisation au bloc 3,685,000.

### Si vous exploitez un exchange ou un pool de minage

Les récompenses de bloc ne peuvent plus être versées à Sapling, et la protection de nouvelles pièces vers Sapling ne fonctionne plus. Prévoyez d’utiliser des adresses de versement Ironwood ou transparentes, ainsi que le nouveau type d’adresse.

<br/>

## Le sondage auprès des détenteurs de pièces

Un sondage indépendant auprès des détenteurs de pièces s’est déroulé du 5 décembre jusqu’au 8 décembre 2026 à 8 h, heure de l’Est (l’[annonce](https://x.com/ZakuraZcash/status/2129364079995478024) a été publiée par Zakura). Il posait trois questions : les signatures fondées sur le hachage pour les transactions transparentes, une suspension temporaire du Ironwood en cas de vulnérabilité avérée, et la désactivation des dépôts dans Sapling. Environ 1,63 million de ZEC ont participé, et chaque réponse a recueilli plus de 99,5 % de « oui » ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Le sondage n’est pas contraignant. ZODL a soutenu les objectifs des trois mesures sans approuver le sondage lui-même, et indique que les dépôts Sapling figurent déjà dans le périmètre du projet de NU8 (la position de [ZODL sur le Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Les développeurs coordonnent la mise à niveau au moyen des ZIP. La suspension du Ironwood n’était qu’une question de sondage portant sur une situation d’urgence, et NU8 ne dispose d’aucun mécanisme de ce type. Consultez [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Erreurs fréquentes

- **« NU8 rend tout Zcash à l’épreuve du quantique. »** Elle concerne le côté transparent et amorce la fermeture de Sapling. Un pool protégé entièrement post-quantique sera introduit lors d’une étape ultérieure.
- **« Mon ancienne adresse t devient sûre automatiquement. »** Seules les pièces transférées vers une nouvelle adresse post-quantique bénéficient de la protection.
- **« NU8 a gelé mes pièces Sapling. »** Vous pourrez toujours les dépenser et les migrer après NU8. Une pause à partir du 12 janvier 2027 est proposée séparément et n’a pas encore été décidée.
- **« Le sondage a décidé NU8. »** Le sondage n’était pas contraignant. Les ZIP et les développeurs définissent la mise à niveau.
- **« Bonsai correspond à ZIP 248. »** Bonsai correspond à ZIP 274. ZIP 248 désigne le format de transaction.
- **« Les blocs vont de nouveau accélérer. »** Les blocs restent à 25 secondes.

<br/>

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| NU8 | La dernière mise à niveau du réseau Zcash (activée sur le Mainnet au bloc 3,685,000), définie dans ZIP 280 |
| Post-quantum | Conçu pour résister aux attaques d’un grand ordinateur quantique |
| Bonsai | Un schéma de signature fondé sur des fonctions de hachage, destiné aux pièces transparentes (ZIP 274) |
| Transparent address | Une adresse publique commençant par `t`, qui fonctionne comme une adresse Bitcoin |
| Sapling | L’ancien pool protégé, qui ne permet plus que les sorties |
| Ironwood | Le nouveau pool protégé, qui accueille les ZEC privées |
| v7 transaction | Le nouveau format de transaction défini dans ZIP 248 |
| Consensus branch ID | Le numéro qui identifie un ensemble de règles du réseau |

<br/>

## Ressources

- [ZIP 280 : Déploiement de la mise à niveau du réseau NU8](https://zips.z.cash/zip-0280)
- [ZIP 273 : Protocole transparent post-quantique](https://zips.z.cash/zip-0273)
- [ZIP 274 : Bonsai, un schéma de signature transparente post-quantique](https://zips.z.cash/zip-0274)
- [ZIP 219 : Désactivation de l’ajout de nouvelles valeurs au pool de valeur de chaîne Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248 : Format de transaction extensible](https://zips.z.cash/zip-0248)
- [Zcash Community Forum : Position de ZODL sur le sondage indépendant auprès des détenteurs de pièces](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura : annonce du sondage auprès des détenteurs de pièces sur X (5 décembre 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block : Les détenteurs de Zcash soutiennent les mises à niveau post-quantiques lors d’un vote quasi unanime (8 décembre 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy : Les détenteurs de Zcash soutiennent trois mesures de sécurité quantique](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing : les développeurs de Zcash dévoilent Bonsai (décembre 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Pages associées

- [NU7](/zcash-tech/nu7)
- [Bonsai, expliqué simplement](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Est-ce que Zcash est post-quantique ?](/zcash-tech/is-zcash-post-quantum)
- [Sécurité post-quantique](/zcash-tech/post-quantum-security)
- [Vote des détenteurs de jetons protégés](/zcash-tech/shielded-coinholder-voting)
- [Zcash Mises à niveau du réseau](/start-here/network-upgrades)

_Rédigé par [Olly Okeev](https://x.com/OllyOkeev) pour ZecHub._
