<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# La voie vers des ZEC privés résistants à l’informatique quantique, expliquée simplement

*Des nouvelles serrures à une nouvelle maison*

> **Au 20 déc. :** NU8 a été activé sur Mainnet le 17 déc. 2026 (bloc 3 685 000). Ironwood est actif depuis juillet 2026. Tachyon est toujours une proposition. Les travaux se poursuivent sur la solution post-quantique.

## En bref

- Les ordinateurs quantiques pourraient un jour casser la cryptographie qui protège nos actifs numériques. Zcash se penche déjà sur cette question.
- **Terminé :** NU8 a introduit **Bonsai** (un schéma de signature résistant à l’informatique quantique) pour les ZEC transparents. Sapling est désormais en sortie uniquement. Ironwood (le nouveau pool privé) permet de récupérer les fonds en cas de rupture quantique.
- **À venir :** ajouter la confidentialité post-quantique aux paiements protégés et lancer un nouveau pool protégé post-quantique. La feuille de route de ZODL couvre ces deux étapes et [ZIP 219](https://zips.z.cash/zip-0219) fait référence au nouveau pool.
- **Tachyon** vise à rendre Zcash plus évolutif et à fournir une confidentialité post-quantique complète.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## À qui s’adresse ce guide

Ce guide s’adresse aux détenteurs de ZEC qui ont entendu parler de Ironwood, Tachyon, Bonsai et des mises à jour post-quantiques, sans savoir exactement comment tous ces éléments s’articulent.

<br/>

## Le problème en une image

Pour illustrer la situation, imaginez que vos pièces sont des objets de valeur dans une maison verrouillée (par la cryptographie à courbe elliptique). Un ordinateur quantique suffisamment puissant pourrait crocheter ces serrures : nous devons donc les mettre à niveau.

Les principaux problèmes sont le vol, la falsification et l’exposition des paiements privés. Chacun doit être traité séparément et nécessite plusieurs mises à jour.

<br/>

## Où en sommes-nous aujourd’hui

### ZEC transparent : Bonsai (actif)

NU8 a introduit un nouveau type d’adresse transparente. Les pièces envoyées à ces adresses sont protégées par **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)), un schéma de signature fondé sur le hachage. L’utilisation de Bonsai est facultative. Les adresses historiques fonctionnent toujours ; vous bénéficiez simplement d’une protection supplémentaire si vous transférez vos pièces vers une adresse Bonsai et si votre portefeuille la prend en charge. Pour en savoir plus, consultez l’annonce [Zcash Foundation](https://forum.zcashcommunity.com/t/60258).

### Sapling : en sortie uniquement (actif)

Depuis NU8, vous ne pouvez plus ajouter de nouvelles pièces au pool Sapling, mais vous pouvez toujours dépenser et retirer les pièces Sapling déjà présentes ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood : le pool récupérable (actif)

Ironwood est le 4e pool protégé de Zcash et permet de récupérer les fonds en cas de rupture quantique grâce à un protocole de récupération ([ZIP 2005](https://zips.z.cash/zip-2005)). Il s’agit essentiellement d’une sauvegarde sécurisée.

Deux remarques concernant ZIP 2005 :
- Ironwood ne rend pas à lui seul le protocole sûr face à l’informatique quantique. Ce n’est qu’une étape dans cette direction.
- Les spécifications restent très générales et plusieurs décisions de conception doivent encore être prises.

Cette méthode ne permet pas de récupérer vos fonds depuis Sprout, Sapling ou Orchard. Le plan consiste à les transférer vers Ironwood.

<br/>

## La suite

### Les trois étapes

ZODL présente la transition comme une série de mises à niveau du réseau ([Zcash : Transition vers la sécurité post-quantique](https://forum.zcashcommunity.com/t/59915)) :

1. **Renforcement.** Ajouter des signatures post-quantiques aux transactions transparentes, retirer les anciens pools protégés et préparer les mises à niveau suivantes. NU8 en fait partie ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Confidentialité.** Chiffrement post-quantique pour les nouvelles transactions protégées.
3. **Un protocole protégé post-quantique.** Lancement d’un nouveau pool protégé mettant la sécurité et la confidentialité au premier plan. [ZIP 219](https://zips.z.cash/zip-0219) mentionne Ironwood, puis Tachyon, comme étapes dans cette direction.

Les détails et le calendrier restent à définir ; aucune date n’est donc disponible pour le moment.

### La place de Tachyon

Tachyon (l’équipe de Sean Bowe) vise à rendre Zcash plus évolutif. Pour cela, le système réduit la taille des transactions d’un facteur 100 et évite aux validateurs de devoir gérer un état qui ne cesse de croître. La confidentialité post-quantique complète est un autre avantage ([Project Tachyon](https://tachyon.z.cash/)). Le système introduit également une nouvelle façon pour les portefeuilles de se synchroniser avec la blockchain (synchronisation oblivieuse ; consultez l’article de [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Vous trouverez plus d’informations sur la mise à l’échelle sur la page [Project Tachyon](/zcash-tech/project-tachyon).

<br/>

## Ce que vous devez faire

1. Si vous avez des pièces dans le pool Sapling, transférez-les vers Ironwood à l’aide de l’outil de migration du portefeuille. Il est préférable de procéder par petites quantités au fil du temps, car tout transférer d’un seul coup pourrait révéler davantage d’informations.
2. Attendez que votre portefeuille prenne en charge les fonctionnalités requises pour les pièces transparentes. Vérifiez toujours la compatibilité de votre portefeuille avant d’effectuer des changements.

<br/>

## Erreurs fréquentes

- **« NU8 a rendu tous les ZEC privés résistants à l’informatique quantique. »** NU8 ne concerne que la partie transparente. La partie protégée sera traitée plus tard.
- **« Ironwood et Tachyon, c’est la même chose. »** Ironwood fonctionne depuis juillet 2026. Tachyon est une proposition distincte portant sur la mise à l’échelle.
- **« Récupérable signifie résistant à l’informatique quantique. »** Cela signifie seulement que vous pouvez récupérer vos fonds. ZIP 2005 indique clairement que Ironwood ne suffit pas à lui seul.
- **« Je dois tout transférer maintenant. »** Vous n’avez pas besoin de vous précipiter ni de transférer tous vos fonds d’un seul coup. Vous pouvez continuer à dépenser vos pièces historiques et les transférer quand vous le souhaitez avec les outils de votre portefeuille.

<br/>

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Post-quantum | Conçu pour rester sûr même face aux ordinateurs quantiques |
| Bonsai | Une signature fondée sur le hachage qui protège les nouvelles adresses transparentes (ZIP 274) |
| Ironwood | Le pool protégé le plus récent, avec des notes récupérables après une rupture quantique (ZIP 2005) |
| Sapling | Un ancien pool protégé, désormais en sortie uniquement |
| Tachyon | Une conception de mise à l’échelle proposée pour Zcash, qui apporte également une confidentialité post-quantique |
| Oblivious synchronization | Une nouvelle façon pour les portefeuilles de se synchroniser avec la chaîne, utilisée par Tachyon |
| Recovery protocol | Un futur protocole permettant de récupérer des fonds à partir des notes Ironwood après une rupture quantique |

<br/>

## Ressources

- [ZIP 2005 : Ironwood Récupérabilité quantique](https://zips.z.cash/zip-2005)
- [ZIP 219 : Désactivation de l’ajout de nouvelles valeurs au pool de valeur de la chaîne Sapling](https://zips.z.cash/zip-0219)
- [ZIP 280 : Déploiement de la mise à niveau du réseau NU8](https://zips.z.cash/zip-0280)
- [ZIP 274 : Bonsai, un schéma de signature transparente post-quantique](https://zips.z.cash/zip-0274)
- [Zcash Forum communautaire : Transition de Zcash vers la sécurité post-quantique (ZODL, 4 déc. 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Forum communautaire : NU8 est actif (Zcash Foundation, 17 déc. 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Forum communautaire : L’ingénierie derrière Ironwood et la suite (17 déc. 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe : Tachyon, mise à l’échelle de Zcash grâce à la synchronisation oblivieuse (2 avr. 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Pages connexes

- [NU8, expliqué simplement](/zcash-tech/nu8)
- [Bonsai, expliqué simplement](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Zcash est-il post-quantique ?](/zcash-tech/is-zcash-post-quantum)
- [Sécurité post-quantique](/zcash-tech/post-quantum-security)

_Rédigé par [Olly Okeev](https://x.com/OllyOkeev) pour ZecHub._
