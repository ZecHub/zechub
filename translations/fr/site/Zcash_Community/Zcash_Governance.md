# Zcash Financement et gouvernance : aperçu

Le modèle de financement on-chain de Zcash, le mécanisme de récompense des blocs et le rôle des principales organisations

## 1. Fonctionnement des récompenses de bloc de Zcash

Zcash est une cryptomonnaie fondée sur la preuve de travail. Chaque bloc miné distribue sa **subvention de bloc** (les nouveaux ZEC créés), ainsi que les frais de transaction, selon un ensemble fixe de règles du protocole défini par les mises à niveau du réseau.

### Modèle actuel (depuis NU8, le 17 décembre 2026, au bloc 3 685 000)

Les nouveaux ZEC de chaque bloc sont répartis comme suit :

| Destinataire | Part | Financement |
|--|--|--|
| Mineurs | 80 % | Récompense directe du bloc versée aux mineurs |
| Fonds de réserve pour le développement futur et la défense juridique | 8 % | S’accumule pour financer le développement futur et la défense juridique. Aucun mécanisme de versement n’est encore défini ([ZIP 1018](https://zips.z.cash/zip-1018)). |
| Fonds contrôlé par les détenteurs de jetons | 12 % | Subventions à l’écosystème selon les règles de ZIP 1016. Se poursuit jusqu’au troisième halving. |

**Avant NU6 (de 2020 à novembre 2024) :** 20 % de chaque subvention de bloc était versée aux organisations de développement.

- 7 % → Electric Coin Company (ECC) / projet Bootstrap
- 5 % → Zcash Foundation (ZF)
- 8 % → Subventions majeures (maintenant Zcash Community Grants)

### Évolution du modèle de financement

- **NU6 (novembre 2024, [ZIP 1015](https://zips.z.cash/zip-1015)) :** a mis fin au fonds initial et créé le flux de 8 % ZCG ainsi que le flux différé de 12 % vers le fonds de réserve.
- **NU6.1 (novembre 2025, [ZIP 1016](https://zips.z.cash/zip-1016)) :** a transformé le flux de 12 % en fonds contrôlé par les détenteurs de jetons, alimenté par le contenu du fonds de réserve.
- **NU7 (novembre 2026, [ZIP 214](https://zips.z.cash/zip-0214) rév. 3) :** a déplacé les deux hauteurs de fin au bloc 6 132 390 pour tenir compte des blocs de 25 secondes et mis à jour la liste d’adresses ZCG ([ZIP 2008](https://zips.z.cash/zip-2008)).
- **NU8 (17 décembre 2026, bloc 3 685 000, [ZIP 1018](https://zips.z.cash/zip-1018)) :** a mis fin au flux de 8 % ZCG. À partir de cette hauteur et jusqu’au troisième halving, les mêmes 8 % s’accumulent dans le fonds de réserve pour le développement futur et la défense juridique. Ordonne également le retrait unique de 50 000 ZEC de ZCG vers le mécanisme de durabilité du réseau.

Le fonds contrôlé par les détenteurs de jetons, à hauteur de 12 %, se poursuit en vertu de ZIP 1016 jusqu’au bloc 6 132 390. Les modalités de versement du nouveau fonds de réserve ne sont pas encore précisées ; consultez [zips.z.cash](https://zips.z.cash) pour connaître l’état actuel de ZIP 1018.

## 2. Les principales organisations et leurs sources de financement

**Electric Coin Company (ECC) / projet Bootstrap**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Créateurs initiaux de Zcash (2016).
- Recevait historiquement environ 7 % du fonds de développement jusqu’en novembre 2024.
- En janvier 2026, l’équipe principale a démissionné et formé ZODL. ECC/Bootstrap ne reçoit plus de financement du protocole et n’emploie plus l’équipe principale de développement.  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Laboratoire de développement ouvert Zcash (ZODL)**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- Fondé en janvier 2026 par l’ancienne équipe d’ingénierie et de produit de ECC.
- A levé plus de 25 millions de dollars auprès d’investisseurs, dont a16z Crypto et Coinbase Ventures.
- Poursuit le développement du protocole principal et maintient le portefeuille Zodl (anciennement Zashi). Ne reçoit aucun financement direct du protocole on-chain.  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation (ZF)**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- Organisme indépendant sans but lucratif au statut 501(c)(3). Maintient Zebra et gère ZCAP.
- Recevait historiquement 5 % du fonds de développement. Ne reçoit plus de financement direct du protocole depuis NU6.
- Agit en tant qu’organisation détentrice de clés en vertu de ZIP 1016.  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants (ZCG)**  
- Comité élu par la communauté qui finance des équipes et des projets indépendants.
- Recevait le flux de 8 % de la subvention de bloc jusqu’à NU8 (17 décembre 2026). Après NU8, ce flux prend fin ; les mêmes 8 % s’accumulent dans le fonds de réserve pour le développement futur et la défense juridique en vertu de ZIP 1018.  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

**Fondation pour la confidentialité financière (FPF)**  
- Organisme à but non lucratif des îles Caïmans qui administrait le flux de 8 % ZCG.
- Après NU8, elle ne reçoit plus cette allocation du protocole.  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- Organisation indépendante en Suisse, financée par des dons. N’a jamais reçu de financement du fonds de développement ni des récompenses de bloc.
- Agit en tant qu’organisation détentrice de clés en vertu de ZIP 1016.  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Groupe d’ingénierie indépendant dirigé par Dev Ojha.
- Axes de travail : gouvernance privée des détenteurs de jetons (Shielded Vote), logiciels de nœud complet (Zakura, codirigé avec le projet Tachyon), PIR et mise à l’échelle du protocole.
- Contributeur majeur à l’architecture de Ironwood et à sa vérification formelle. Ne reçoit aucun financement direct du fonds de développement.  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

**Projet Tachyon**  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Projet de mise à l’échelle et de cryptographie dirigé par Sean Bowe.
- Propose une synchronisation sans divulgation et un protocole protégé remanié pour un débit élevé, ainsi qu’une voie vers la confidentialité post-quantique. Codirige Zakura avec Valar Group.
- Il ne s’agit pas d’une fonctionnalité livrée ; elle ne fait pas partie de NU7. Aucun financement direct du fonds de développement.  
-> [Projet Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. Gouvernance : comment les décisions sont prises

La gouvernance de Zcash combine des « règles du protocole on-chain » et un « consensus social off-chain » :

1. **Processus ZIP (propositions d’amélioration Zcash)**  
   - Toute personne peut soumettre une ZIP.
   - Débats publics sur les forums, Discord, GitHub.
   - Les éditeurs actuels de ZIP sont Jack Grigg, Daira-Emma Hopwood et Kris Nuttycombe (à titre individuel) ; Arya et Marek (Zcash Foundation) ; Mark Henderson et Sam H. Smith (Shielded Labs) ; Sean Bowe et Tal Derei (projet Tachyon) ; et Dev Ojha (Valar Group).
   - L’approbation de ZIP ne programme pas automatiquement son inclusion dans la prochaine mise à niveau du réseau. Les ZIP de consensus nécessitent un plan de déploiement et une implémentation ; leurs règles s’activent à la hauteur spécifiée pour la mise à niveau du réseau.

2. **Accord sur la marque (2019-2024)**  
   - ECC a fait don de la marque Zcash à ZF en 2019.
   - L’accord exigeait à l’origine le consentement mutuel de ECC et de ZF pour toute mise à niveau du réseau créant un nouveau protocole de consensus.
   - En avril 2024, ECC a annoncé son intention de résilier l’accord ; un avis officiel de résiliation a été émis en août 2024.
   - En 2025, ZF est l’unique responsable de la marque Zcash et a adopté une nouvelle politique permissive en matière de marques, qui reflète la décentralisation de l’écosystème. La marque ne constitue plus un mécanisme de veto en matière de gouvernance.

3. **Panel consultatif communautaire Zcash (ZCAP)**  
   - Groupe bénévole d’experts de l’écosystème.
   - Sert à organiser des consultations communautaires non contraignantes sur les décisions majeures.

4. **Ratification on-chain**  
   - Les mises à niveau du réseau s’activent à une hauteur de bloc prédéterminée. Les nœuds exécutant un logiciel compatible appliquent les nouvelles règles de consensus à partir de cette hauteur. Les nœuds qui ne font pas la mise à niveau peuvent continuer à suivre une branche de consensus antérieure à la mise à niveau, ce qui peut entraîner une scission de la chaîne.

### Le fonds contrôlé par les détenteurs de jetons et le nouveau fonds de réserve

- 12 % des nouveaux ZEC de chaque bloc continuent d’être versés au fonds contrôlé par les détenteurs de jetons en vertu de [ZIP 1016](https://zips.z.cash/zip-1016). Ce fonds a été alimenté par l’ancien fonds de réserve différé et fonctionne jusqu’au troisième halving (bloc 6 132 390).
- À partir de NU8 (bloc 3 685 000), l’ancien flux de 8 % ZCG s’accumule dans le fonds de réserve pour le développement futur et la défense juridique ([ZIP 1018](https://zips.z.cash/zip-1018)). Aucun mécanisme de versement n’est encore défini pour ce fonds de réserve.
- Le texte de ZIP sur zips.z.cash fait autorité concernant les règles actuelles.

### Tableau de référence rapide : évolution du financement

| Période | Mineurs | ECC/Bootstrap | ZF | ZCG / fonds de réserve | Fonds des détenteurs de jetons | Remarques |
|--|--|--|--|--|--|--|
| 2020 – nov. 2024 | 80 % | 7 % | 5 % | 8 % (subventions majeures) | - | Fonds de développement initial (ZIP 1014) |
| Nov. 2024 – nov. 2025 | 80 % | 0 % | 0 % | 8 % (ZCG) | 12 % (fonds de réserve différé) | NU6, ZIP 1015 |
| Nov. 2025 – 17 déc. 2026 | 80 % | 0 % | 0 % | 8 % (ZCG) | 12 % (fonds contrôlé par les détenteurs de jetons) | NU6.1, ZIP 1016. La hauteur de fin a été déplacée au bloc 6 132 390 par NU7. |
| 17 déc. 2026 – troisième halving | 80 % | 0 % | 0 % | 8 % (fonds de réserve pour le développement futur et la défense juridique) | 12 % (fonds contrôlé par les détenteurs de jetons) | NU8, ZIP 1018. Le flux ZCG prend fin ; les 8 % sont versés dans le nouveau fonds de réserve. |

## 5. Ressources connexes

- Explication officielle du financement -> [Zcash modèle de financement NU6.1](https://z.cash/upgrade/nu6-1/)
- ZIP 1015 (modification du financement NU6) -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016 (modèle des détenteurs de jetons, en vigueur depuis NU6.1) -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018 (modification du financement NU8) -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Propositions d’amélioration Zcash -> [zips.z.cash](https://zips.z.cash)
- Portail Zcash Community Grants -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. Tableau de bord du fonds de réserve

Le tableau de bord ZecHub indique le montant actuel de ZEC dans le fonds de réserve et le fonds des détenteurs de jetons [ici](https://zechub.wiki/dashboard?tab=lockbox).
