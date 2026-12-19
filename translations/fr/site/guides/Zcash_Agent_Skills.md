<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Compétences des agents : connaissances actuelles sur Zcash pour les agents de codage IA

[zcash-skills](https://github.com/zcashlabs/zcash-skills) est un ensemble open source de compétences d’agent publié par [Zcash Labs](/zcash-organizations/zcash-labs). Une compétence est un fichier `SKILL.md` qu’un agent de codage IA lit avant de travailler sur une tâche, accompagné de notes de référence plus détaillées. Cet ensemble existe parce que la plupart des modèles ont appris une version antérieure de Zcash : selon ses propres termes, « `zcashd` est obsolète, le pool Orchard a été figé à la version NU6.3 au profit de Ironwood, et la pile de développement est composée de Zakura + lightwalletd/Zaino + les crates `librustzcash`/`zakura-*`. »

Cette page résume le contenu des compétences, leur installation et le degré de confiance qu’elles méritent. Elle reflète l’état du dépôt à la fin du mois de novembre 2026 (dernière vérification des compétences : 26 novembre 2026). Le [README](https://github.com/zcashlabs/zcash-skills#readme) du projet fait référence.

## En bref

- **14 compétences réparties en deux groupes.** Huit compétences générales (portefeuilles, paiements, clients légers, règles du protocole, le nœud Zakura, le SDK zcash.js, la migration Sprout et un routeur qui sélectionne la compétence appropriée) et six consacrées au travail dans la pile [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura) Regtest.
- **Installez le dossier entier.** Les compétences se référencent entre elles : n’en copier que quelques-unes perturbe donc le routage.
- **Les faits sont consignés dans un seul tableau.** Les affirmations sensibles aux versions et aux dates figurent dans [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), et un vérificateur ainsi qu’une tâche nocturne signalent les textes de compétences qui les contredisent.
- **Vérifiez les dates avant de vous y fier.** Le dépôt des compétences a vérifié ses faits pour la dernière fois le 26 novembre 2026 et indique désormais correctement que NU7 est actif. NU7 a été activé sur Mainnet au bloc 3 543 405, le 6 novembre 2026 (voir [NU7](/zcash-tech/nu7)). Les étiquettes d’image et les versions de paquets peuvent tout de même changer ; revérifiez tout ce qui concerne une hauteur ou une version.
- **Licence MIT.** La branche par défaut est `add-initial-skills`, et non `main`.

## Les compétences

| Compétence | Contenu |
|:--|:--|
| `zcash` | Point de départ lorsqu’une tâche touche aux portefeuilles, aux paiements, aux clients légers, aux nœuds ou au protocole, ou lorsqu’il n’est pas clair quelle couche en est responsable |
| `zcash-wallet` | Comptes, phrases de récupération, clés, clés pour lecture seule, adresses unifiées, sélection des récepteurs et demandes de paiement ZIP 321 |
| `zcash-payments` | Création, signature, envoi, nouvelle tentative et suivi des paiements : sélection des entrées, frais ZIP 317, mémos, expiration, confirmation |
| `zcash-light-client` | Synchronisation par blocs compacts, dates de création, découverte des notes, arbres d’engagements, réorganisations et récupération de portefeuille avec lightwalletd ou Zaino |
| `zcash-protocol` | Règles de consensus, activation des mises à niveau du réseau, formats de transaction (v5/v6), vérification des preuves et validation par les nœuds |
| `zcashjs` | Le SDK [`@zcashlabs/zcash.js`](/guides/zcash-js) sur Node.js et dans les navigateurs : requêtes sur la chaîne, portefeuilles locaux, envoi, protection et signature PCZT |
| `zakura` | Exécution ou intégration du nœud complet [Zakura](/zcash-tech/zakura-node) : mode de compatibilité zcashd, élagage et instantanés, Regtest, pile P2P v2 expérimentale |
| `sprout-rescue` | Transfert d’anciens fonds Sprout avec l’outil de migration de zcashd (`z_setmigration`, `z_getmigrationstatus`) et compromis lié à l’exposition transparente (voir [Sprout](/zcash-tech/sprout)) |
| `ths` et cinq compétences `ths-*` | Modifications dans le dépôt Thus Spoke Zakura : le lanceur `ths`, le serveur de portefeuille, le tableau de bord, la vérification Docker en direct et les versions |

Les compétences `zcash-*` sont conçues pour fonctionner avec le nœud ou la bibliothèque utilisés par un projet. Les compétences `ths-*` décrivent un dépôt en particulier, et le projet demande aux agents de confirmer leur comportement à partir du `AGENTS.md` et du code source de ce dépôt.

Chaque compétence énonce les règles qu’un agent a tendance à mal appliquer. Voici quelques exemples tirés des compétences générales : conservez les montants en zatoshis entiers et formatez ZEC uniquement pour l’affichage ; considérez un envoi ayant expiré comme un résultat inconnu à rapprocher, et non comme un échec justifiant une nouvelle tentative aveugle ; une demande ZIP 321 comportant un paramètre `req-` inconnu est entièrement invalide ; les frais conventionnels de ZIP 317 relèvent de la politique du portefeuille, et non d’une règle de consensus.

## Installation

Clonez le dépôt et copiez le dossier `skills/` en entier dans le répertoire de compétences de votre agent. Le README indique deux destinations :

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Si votre agent lit plutôt une URL, dirigez-le vers [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Ce fichier racine renvoie vers les compétences individuelles ; c’est un point d’entrée, pas une compétence à part entière. Le même ensemble de compétences peut être consulté sur [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Pour essayer les compétences avec une pile réelle, exécutez [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), l’environnement Regtest jetable (nœud, serveur de portefeuille léger, tableau de bord, faucet et portefeuille de développement) autour duquel plusieurs compétences ont été conçues. Le guide ZecHub[Thus Spoke Zakura sur Akash](/guides/thus-spoke-zakura-akash) montre une manière de l’héberger.

## Comment les faits sont tenus à jour

Les affirmations susceptibles de devenir obsolètes, telles que les hauteurs de mise à niveau, les identifiants de branche, les étiquettes d’image et les versions de paquets, sont consignées dans un seul tableau, `docs/versioned-facts.md`, avec pour chacune une valeur, une date de « vérification » et une source. `python3 docs/check-facts.py` signale tout texte de compétence qui contredit le tableau, et `--upstream` compare aussi le tableau aux sources en amont qu’il cite. Une tâche nocturne de détection des écarts échoue en cas de l’un ou l’autre type de divergence. Depuis le 5 novembre 2026, le vérificateur n’accepte les sources GitHub que lorsqu’elles proviennent d’organisations officielles Zcash.

Cela permet de repérer les textes de compétences en désaccord avec le tableau, mais pas un tableau qui n’est plus à jour par rapport au réseau. Le dépôt des compétences a vérifié ses faits pour la dernière fois le 26 novembre 2026 et indique désormais que NU7 est actif sur Mainnet. Les versions antérieures du tableau décrivaient encore NU7 comme une version préliminaire et indiquaient l’image du nœud Thus Spoke Zakura comme étant à la version `zakuracore/zakura:1.7.0` (Zakura a depuis publié la version 1.8.x). Avant de vous fier à des informations relatives à une hauteur, une version ou une mise à niveau, vérifiez-les dans les pages [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) et [Network Upgrades](/start-here/network-upgrades), ou dans les ZIP.

## Évaluations

Le dépôt comprend des [évaluations d’agents](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) distinctes du vérificateur de faits. Il y a trois tâches d’investigation des sources sur Thus Spoke Zakura, chacune avec quatre critères d’évaluation, ainsi que dix-sept demandes de routage (dix qui devraient sélectionner une compétence donnée et sept cas limites qui ne devraient pas la sélectionner). Chaque tâche est exécutée deux fois sur la même source épinglée, une fois avec les compétences candidates et une fois sans, dans de nouvelles sessions `codex exec` en lecture seule, avec les mêmes paramètres de modèle. Le README décrit cela comme « une ablation explicite du chargement des compétences, et non un test d’invocation automatique native » : la mesure porte sur l’aide apportée par les compétences une fois chargées, et non sur la capacité d’un agent à les trouver de lui-même.

## Limites

- **Ce sont des guides, pas une spécification.** La [spécification du protocole](https://zips.z.cash/protocol/protocol.pdf) et les [ZIP](https://zips.z.cash) font autorité. Le `SKILL.md` racine lui-même rappelle aux agents qu’une ZIP préliminaire, une convention de portefeuille et une règle de consensus n’ont pas le même poids.
- **Un instantané à un moment donné.** Consultez les dates de « vérification » dans le tableau des faits. Une compétence adaptée à une version peut devenir incorrecte après la mise à niveau suivante du réseau.
- **Volontairement ciblées.** Six des quatorze compétences sont propres à Thus Spoke Zakura. Les projets construits sur Zebra, Zallet ou les SDK mobiles ne bénéficient que des compétences générales.

## Historique

Les compétences `zcash-*` et `ths-*` ont été initialement créées à partir de [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills), puis mises à jour en fonction du code source actuel de Thus Spoke Zakura. Zcash Labs a créé le dépôt le 30 septembre 2026, ajouté les compétences `zcashjs` et `sprout-rescue` en octobre, et a ouvert une demande de fusion pour une compétence d’explorateur ShieldedScan.

## Pages associées

- [Zcash Labs](/zcash-organizations/zcash-labs) : l’organisation à l’origine des compétences, de zcash.js et de Thus Spoke Zakura.
- [Zcash Guide du développeur JS](/guides/zcash-js) : le SDK couvert par la compétence `zcashjs`.
- [Thus Spoke Zakura sur Akash](/guides/thus-spoke-zakura-akash) : hébergement de la pile Regtest décrite par les compétences `ths-*`.
- [Zakura Node](/zcash-tech/zakura-node) : le nœud complet couvert par la compétence `zakura`.
- [Ressources pour les développeurs](/start-here/developer-resources) : aperçu plus général des outils de développement Zcash.

## Ressources

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (dépôt)
- [Site d’index des compétences](https://zcashlabs.github.io/zcash-skills/)
- [Tableau des faits versionnés](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Évaluations d’agents](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Dernière mise à jour :** novembre 2026
