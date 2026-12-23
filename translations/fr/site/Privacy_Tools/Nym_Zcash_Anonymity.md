<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>


# Nym Anonymat du réseau de mélange pour Zcash

Les pools protégés de Zcash masquent les montants, les expéditeurs et les destinataires on-chain. Ils ne masquent pas le trajet réseau entre un portefeuille et le serveur de clients légers. Le réseau de mélange de Nym ajoute cette protection manquante au niveau du réseau. Selon l’annonce de Nym, l’intégration est active dans les portefeuilles en production (Zingo, Zkool).

> **Source :** [Comment Nym ajoute l’anonymat aux portefeuilles Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 octobre 2026).

## Ce qui est protégé

Nym divise les paquets de transaction (généralement 7–15 Ko de données de dépense et de preuves ZK) en paquets Sphinx, puis les achemine via le réseau de mélange. Cela permet de :

- Masquer l’adresse IP de l’expéditeur au serveur de clients légers
- Mélanger le trafic avec celui d’autres utilisateurs de Nym
- Fournir environ 17 bits d’entropie avec les paramètres par défaut, pour un ensemble d’anonymat cité de plus de 100 000 utilisateurs

Les paiements et les demandes de prix dans Zingo v7 empruntent ce chemin par défaut.

## Ce qui n’est pas protégé

La synchronisation de la chaîne, les requêtes de nullifier, la récupération de transactions et le trafic du mempool utilisent actuellement la connexion normale à l’indexeur. Les métadonnées au niveau de l’appareil ou de l’application qui se trouvent en dehors des paquets mélangés ne relèvent pas non plus du périmètre de Nym.

Si votre modèle de menace exige de masquer le trafic de synchronisation, associez un portefeuille natif du mixnet à NymVPN au niveau du système. Consultez [Nym VPN](/guides/nym-vpn).

## Portefeuilles

| Portefeuille | Statut | Remarques |
| --- | --- | --- |
| Zingo v7 | Actif, par défaut | `makers run-cli` intègre `nym-proxy`. La session démarre hors ligne ; `--online`, `--remember-online` ou `--server` accorde le consentement. |
| Zkool | Actif | Intégration native du réseau de mélange. |
| Autres | Via NymVPN | Acheminez le portefeuille en utilisant le mode réseau de mélange au niveau du système. |

Les détails de configuration pour le chemin au niveau du portefeuille sont disponibles dans [Acheminez le trafic du portefeuille via le réseau de mélange ZcashNym](/guides/nym-mixnet-wallet-setup).

## Compromis de rapidité

| Trajet | Latence relative | Mélange | Remarque |
| --- | --- | --- | --- |
| Internet classique | 1× | Aucun | Référence |
| Tor | ~3,7× | Aucun (flux FIFO) | Un adversaire global peut toujours corréler le trafic |
| Réseau de mélange Nym | ~12,5× (~3,4 s par diffusion) | Oui | Le plus lent, mais offre la protection la plus forte |

L’augmentation du nombre d’utilisateurs du réseau de mélange Nym renforce davantage l’anonymat que l’ajout d’un délai supplémentaire.

## Hygiène de la couche applicative : nym-swizzle-zcash

La protection au niveau du réseau ne suffit pas. Même avec un réseau de mélange ou un VPN parfait, un serveur de clients légers peut toujours relier les sessions en observant les schémas au niveau de la couche applicative :

- Enchaînement des points de reprise : les clients reprennent la synchronisation exactement à `previous end + 1`, ce qui permet au serveur de relier les sessions en se basant uniquement sur la hauteur de bloc.
- Synchronisation puis envoi : les portefeuilles se synchronisent juste avant la diffusion, ce qui permet au serveur d’attribuer une transaction à la session de synchronisation précédente.

La bibliothèque [`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) met en œuvre une politique d’hygiène propre à Zcash qui répond à ces deux problèmes. Elle regroupe les primitives générales de `nym-swizzle` dans une politique tenant compte de la chaîne pour les clients légers.

### Plages de synchronisation quantifiées

Les requêtes sont élargies pour suivre une grille commune à tout le réseau, composée de cellules d’une journée. Le début est arrondi à l’inférieur et la fin à l’excédent. Les plages sont déterministes, croissantes et disjointes. Les vérifications de réorganisation restent à l’intérieur de la plage élargie afin de ne pas révéler le point de reprise exact. L’anonymat repose sur les collisions (de nombreux portefeuilles émettent les mêmes limites), et non sur le bruit.

### Diffusions découplées

L’envoi des transactions est retardé selon une distribution exponentielle (moyenne de 144 blocs ≈ 3 heures, plafond de 576 blocs ≈ 12 heures), conformément à la planification des transferts ZIP 318. Les délais dépassent la durée de vie habituelle des processus, les échéances sont donc enregistrées. La transaction est créée uniquement au moment de son déclenchement, à partir d’une tête de chaîne récente. La synchronisation et la diffusion devraient utiliser des serveurs différents.

La bibliothèque expose les traits `BlockSource` et `TxBroadcaster`, se compile pour `wasm32-unknown-unknown` et ne possède pas sa propre pile réseau. Consultez la documentation [Nym](https://nym.com/docs/developers/swizzle/zcash) pour accéder à l’API complète et aux exemples.

## Sources

- [Comment Nym ajoute l’anonymat aux portefeuilles Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 octobre 2026
- [nym-swizzle-zcash : politique d’hygiène pour les clients légers Zcash](https://nym.com/docs/developers/swizzle/zcash) — Documentation Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Acheminez le trafic du portefeuille via le réseau de mélange ZcashNym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
