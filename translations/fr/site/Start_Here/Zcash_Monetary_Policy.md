<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Politique monétaire

## En bref

* Zcash a une offre fixe de 21 millions de ZEC, comme Bitcoin.
* Depuis l’activation de NU7 le 6 novembre 2026, un nouveau bloc est créé environ toutes les 25 secondes et génère 0,52083333 ZEC.
* Cela représente environ 1 800 nouveaux ZEC par jour, comme avant NU7.
* Depuis NU8 (bloc 3 685 000, le 17 décembre 2026), la récompense de chaque bloc est répartie ainsi : 80 % au mineur, 8 % au coffre-fort du Fonds pour le développement futur et la défense juridique, et 12 % au coffre-fort du Fonds différé pour le développement.
* La récompense de bloc est divisée par deux environ tous les quatre ans. Le prochain halving est prévu vers la fin novembre 2028.

## Explication principale

### Quels sont les principes économiques de Zcash ?

La base monétaire de Zcash est identique à celle de Bitcoin : une offre fixe de 21 millions d’unités monétaires ZEC. En moyenne, toutes les 25 secondes (contre 75 secondes avant l’activation de NU7 le 6 novembre 2026), un nouveau [bloc](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) est miné sur la blockchain Zcash, et une récompense de bloc de 0,52083333 ZEC entre en circulation. Avant NU7, la récompense était de 1,5625 ZEC par bloc ; [ZIP 218](https://zips.z.cash/zip-0218) a divisé par trois la récompense et le temps entre les blocs, de sorte que la quantité de nouveaux ZEC émis par jour n’a pas changé.

Depuis l’activation de NU8 au bloc 3 685 000, le 17 décembre 2026, les 0,52083333 ZEC sont répartis ainsi : 80 % au mineur (0,41666668 ZEC, auxquels s’ajoutent les frais de transaction), 8 % au coffre-fort du Fonds pour le développement futur et la défense juridique (0,04166666 ZEC) et 12 % au coffre-fort du Fonds différé pour le développement (0,06249999 ZEC). Le flux de 8 % de Zcash Community Grants a pris fin avec NU8 ([ZIP 1018](https://zips.z.cash/zip-1018)). Le coffre-fort différé de 12 % reste inchangé.

La récompense de bloc est réduite de moitié environ tous les quatre ans, jusqu’à ce que les 21 millions de ZEC soient en circulation. L’inflation de Zcash suit presque exactement celle de Bitcoin. Il est important de noter qu’à mesure que de nouvelles pièces sont créées, l’inflation diminue et, à chaque halving, son taux baisse considérablement.

## Illustration / Analogie

Imaginez un distributeur de pièces devant un coffre-fort scellé. Le coffre contient 21 millions de ZEC au total, et personne ne peut y ajouter la moindre pièce.

Toutes les 25 secondes, le distributeur libère une petite poignée de nouvelles pièces, soit 0,52083333 ZEC. Le mineur qui a trouvé le bloc prend 80 % de la poignée. 8 % vont dans le coffre-fort du Fonds pour le développement futur et la défense juridique. Les 12 % restants vont dans le coffre-fort du Fonds différé pour le développement.

Environ tous les quatre ans, la poignée est réduite de moitié. C’est le halving.

NU7 a multiplié par trois la fréquence de distribution des poignées et divisé leur taille par trois. Le nombre de nouvelles pièces émises par jour est resté le même.

## Analyse détaillée

### Nouveaux ZEC par jour, selon les périodes

Les halvings réduisent la récompense par bloc. L’accélération de la création des blocs (Blossom en 2019, NU7 en 2026) réduit également la récompense par bloc, en même temps que le temps entre les blocs, de sorte que la quantité émise par jour reste identique.

| Période | Temps entre les blocs | Récompense par bloc | Nouveaux ZEC par jour |
|:--|:--|:--|:--|
| Période de lancement, de 2016 à 2019 | 150 secondes | 12,5 ZEC | 7 200 |
| [Blossom](/zcash-tech/blossom), de décembre 2019 à novembre 2020 | 75 secondes | 6,25 ZEC | 7 200 |
| Premier halving ([Canopy](/zcash-tech/canopy)), de novembre 2020 à novembre 2024 | 75 secondes | 3,125 ZEC | 3 600 |
| Deuxième halving ([NU6](/zcash-tech/nu6)), de novembre 2024 à novembre 2026 | 75 secondes | 1,5625 ZEC | 1 800 |
| [NU7](/zcash-tech/nu7), de novembre 2026 à la fin de 2028 | 25 secondes | 0,52083333 ZEC | 1 800 |
| Troisième halving, prévu fin novembre 2028 | 25 secondes | La moitié de la récompense actuelle | Environ 900 |

Chaque valeur quotidienne correspond à la récompense par bloc multipliée par le nombre de blocs dans une journée (86 400 secondes divisées par le temps entre les blocs). Les temps réels entre les blocs varient légèrement ; l’émission quotidienne réelle fluctue donc légèrement autour de ces valeurs.

À partir de NU8, la part de 8 % n’est plus versée à Zcash Community Grants. Elle s’accumule dans le coffre-fort du Fonds pour le développement futur et la défense juridique jusqu’au troisième halving. Le coffre-fort différé de 12 % reste inchangé.

### Date du prochain halving

NU7 a multiplié par trois la fréquence de création des blocs, ce qui a déplacé le numéro de bloc du prochain halving. Celui-ci est prévu au bloc 6 132 390, vers la fin novembre 2028 ([ZIP 259](https://zips.z.cash/zip-0259)). Les articles plus anciens indiquent le bloc 4 406 400. Ce numéro était correct avant NU7.

### Frais et mécanisme de durabilité du réseau

Depuis NU7, 60 % des frais de transaction de chaque bloc sont retirés de la circulation et conservés dans une réserve publique. À partir du bloc 8 939 664, prévu vers février 2031, une part fixe de cette réserve sera versée aux mineurs à chaque bloc, en plus de la récompense de bloc habituelle. Le plafond de 21 millions ne change pas. La page [Mécanisme de durabilité du réseau](/zcash-tech/network-sustainability-mechanism) explique son fonctionnement.

## Pages associées

- [NU7](/zcash-tech/nu7) : la mise à niveau qui a introduit les blocs de 25 secondes et la récompense de bloc actuelle.
- [NU8](/zcash-tech/nu8) : la mise à niveau qui a redirigé l’ancien flux de 8 % de ZCG vers le coffre-fort du Fonds pour le développement futur et la défense juridique.
- [Mécanisme de durabilité du réseau](/zcash-tech/network-sustainability-mechanism) : où vont les 60 % des frais de chaque bloc et quand ils sont remis en circulation.
- [Fonds de développement](/start-here/development-fund) : l’historique de la part de la récompense de bloc consacrée au développement.
- [Mises à niveau du réseau](/start-here/network-upgrades) : toutes les mises à niveau de Zcash, avec leurs dates et hauteurs de bloc.
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants) : l’organisation qui a reçu la part de 8 % jusqu’à NU8.
- [Zcash Pools de minage](/using-zcash/zcash-mining-pools) : où la plupart des mineurs gagnent leur part de la récompense de bloc.

### Ressources

[Quels sont les principes économiques de Zcash ?](https://z.cash/support/faq/#:~:text=Zcash's%20monetary%20base%20is%20the,3.125%20ZEC%20comes%20into%20circulation.)

[ZIP 218 : intervalle cible de 25 secondes entre les blocs](https://zips.z.cash/zip-0218)

[ZIP 259 : déploiement de la mise à niveau du réseau NU7](https://zips.z.cash/zip-0259)

[ZIP 1015](https://zips.z.cash/zip-1015)

[ZIP 1018 : coffre-fort du Fonds pour le développement futur et la défense juridique](https://zips.z.cash/zip-1018)

**Dernière mise à jour :** décembre 2026
