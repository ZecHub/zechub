<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Ainsi Spoke Zakura (THS) — Développement local avec Regtest

Ainsi Spoke Zakura (`ths`) est un environnement **Regtest** jetable Zcash qui exécute Zakura, lightwalletd et un tableau de bord associé à un portefeuille. C'est le moyen le plus rapide de tester des portefeuilles, des applications et le comportement du protocole (y compris NU7) sur votre propre machine.

La **v0.5.0** (25 novembre 2026) définit l'environnement d'exécution natif comme valeur par défaut et ajoute des commandes de minage flexibles, une hauteur d'activation NU7 configurable, de nouveaux outils CLI et l'intégration des tests Node.js.

> **Avertissement** : Regtest uniquement. Les pièces de test n'ont aucune valeur et les clés de développement sont publiques. N'envoyez jamais de fonds réels à une adresse générée par cet environnement.

---

## Démarrage rapide

Sur macOS 12+ ou Linux avec glibc 2.35+ (Intel ou ARM) :

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Le démarrage peut prendre quelques minutes. Lorsque `ths` indique que l'instance est prête, le tableau de bord s'ouvre. Laissez le terminal ouvert pendant que vous l'utilisez.

Le compte 1 commence avec 5 Ironwood ZEC. Utilisez le tableau de bord ou la CLI pour approvisionner les autres comptes et envoyer des paiements.

---

## Commandes de minage

La v0.5.0 ajoute plusieurs façons de contrôler la production des blocs :

| Mode | Commande | Cas d'utilisation |
|------|---------|----------|
| Manuel | Par défaut ou `--no-auto-mine` | Contrôler précisément le moment où les blocs sont produits |
| Intervalle fixe | `ths start --block-time <SECONDS>` | Simuler des intervalles réguliers entre les blocs |
| Déclenché par le mempool | `ths start --mine-on-mempool` | Miner dès qu'une transaction apparaît |
| Désactiver le minage automatique | `--no-auto-mine` | Contrôle entièrement manuel |

Exemple avec un intervalle de 10 secondes entre les blocs :

```bash
ths start --block-time 10
```

---

## Activation configurable de NU7

Vous pouvez choisir la hauteur de bloc à laquelle NU7 s'active :

```bash
ths start --nu7-height 100
```

La hauteur choisie s'affiche sur la page Réseau du tableau de bord. C'est utile pour tester le comportement des portefeuilles et du protocole avant et après l'activation de NU7 sur une chaîne privée.

---

## Requêtes RPC

Interrogez directement le nœud Zakura :

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (ou `--env`) affiche les adresses de l'API locale, du RPC Zakura et de lightwalletd pour l'instance en cours d'exécution.

---

## Autres commandes CLI utiles

- `ths completions` — générer les complétions de commandes pour le shell
- `ths wallet send --to-address <ADDRESS>` — envoyer à une adresse externe
- `ths wallet quote` — obtenir un devis de paiement
- `ths reorg --depth 3` / `ths rollback --depth 3` — tester les réorganisations de la chaîne

---

## Tests Node.js

Le paquet `@zcashlabs/thsjs` (disponible depuis les sources) vous permet de démarrer et d'arrêter des réseaux THS isolés depuis les tests Node.js. C'est utile pour les tests d'intégration automatisés qui nécessitent une chaîne Regtest propre.

Consultez le dépôt pour les détails d'utilisation : [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Alternative Docker

L'environnement d'exécution natif est la valeur par défaut dans la v0.5.0. Pour utiliser Docker à la place :

```bash
ths start --docker
```

---

## Pages associées

- [Zakura Node](/zcash-tech/zakura-node)
- [Ainsi Spoke Zakura sur Akash](/guides/thus-spoke-zakura-akash) (déploiement dans le cloud)
- [Zcash RPC et indexation de nœud](/guides/zcash-node-rpc-and-indexing)
- Livre et documentation officiels : [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Site Web : [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
