<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Politique monétaire

## En bref

- L’offre est plafonnée à **21 millions de ZEC**, comme celle du Bitcoin.
- La récompense de bloc est divisée par deux environ tous les 4 ans. Les halvings ont eu lieu en 2020 et en 2024, et le prochain est prévu en 2028.
- **La mise à niveau du réseau 7 (NU7)** a modifié le calendrier au bloc 3 543 405 : les blocs sont désormais produits toutes les **25 secondes** au lieu de 75, et chacun distribue un tiers de la récompense précédente. La quantité émise chaque jour reste à peu près la même.
- Depuis NU7, **60 % des frais de transaction** sont retirés de la circulation au lieu d’être versés aux mineurs. Ils ne sont pas détruits définitivement : le protocole est conçu pour les réémettre dans le cadre de récompenses de bloc ultérieures.
- **20 % de chaque récompense de bloc** finance le développement de l’écosystème, et les 80 % restants sont versés aux mineurs.

---

## Quels sont les aspects économiques de Zcash ?

Zcash a une offre maximale fixe de 21 millions de ZEC. Les nouvelles unités entrent en circulation uniquement sous forme de récompenses de bloc, et la récompense est divisée par deux selon un calendrier fixe jusqu’à épuisement de l’offre. L’inflation diminue à chaque halving, comme pour le Bitcoin.

Un [bloc](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) est un lot de transactions ajouté à la chaîne par un mineur, qui reçoit la récompense de bloc ainsi qu’une part des frais de transaction.

## Ce qui a changé avec NU7

| | Avant NU7 | Depuis NU7 |
|--|--|--|
| Temps entre les blocs | 75 secondes | 25 secondes |
| Blocs par jour | 1 152 | 3 456 |
| Récompense par bloc | 1.5625 ZEC | 0.52083333 ZEC |
| Nouveaux ZEC par jour | Environ 1 800 | Environ 1 800 |
| Frais de transaction | Tous versés au mineur | 40 % versés au mineur, 60 % retirés de la circulation |

Les blocs sont produits trois fois plus souvent, et chacun distribue donc un tiers de l’ancienne récompense. Les halvings ont toujours lieu environ tous les 4 ans en temps réel, car le nombre de blocs entre deux halvings a été multiplié par trois, passant à 5 040 000 ([ZIP 218](https://zips.z.cash/zip-0218)). L’arrondi à l’inférieur rend le total légèrement inférieur à ce qu’il était auparavant : le plafond effectif est inférieur d’environ 0.68 ZEC aux 21 millions.

### Frais et mécanisme de durabilité du réseau

[ZIP 235](https://zips.z.cash/zip-0235) retire de la circulation 60 % des frais de chaque bloc. Le mécanisme de durabilité du réseau ([ZIP 237](https://zips.z.cash/zip-0237)) tient à jour le solde cumulé de la valeur retirée et en ajoute une petite fraction à chaque récompense de bloc dès le début de la réémission. Celle-ci ne débutera qu’à un bloc très éloigné dans le temps, le bloc 8 939 664, et n’a donc aucune incidence sur l’émission actuelle. L’objectif est de maintenir un lien entre l’émission à long terme et le calendrier des halvings, plutôt que de laisser disparaître les frais retirés.

## Répartition de la récompense de bloc

| Part | Destinataire |
|--|--|
| 80 % | Mineurs |
| 8 % | Zcash Community Grants (ZCG) |
| 12 % | Fonds contrôlé par les détenteurs de jetons |

Les deux flux de financement se poursuivent jusqu’au troisième halving ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Avant novembre 2024, le fonds de développement initial recevait 20 % selon [ZIP 1014](https://zips.z.cash/zip-1014), répartis entre trois organisations. Consultez [Zcash Fonds de développement](/start-here/development-fund) pour savoir comment les fonds sont utilisés.

## Ressources

[ZIP 259 : Mise à niveau du réseau 7](https://zips.z.cash/zip-0259)

[ZIP 218 : Intervalle cible de 25 secondes entre les blocs](https://zips.z.cash/zip-0218)

[ZIP 237 : Mécanisme de durabilité du réseau](https://zips.z.cash/zip-0237)

[Quels sont les aspects économiques de Zcash ?](https://z.cash/support/faq/)
