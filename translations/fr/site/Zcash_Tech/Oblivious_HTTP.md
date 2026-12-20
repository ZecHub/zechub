# Oblivious HTTP (OHTTP) dans les portefeuilles Zcash

Oblivious HTTP (OHTTP) est une norme IETF ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) qui permet d’envoyer une requête par l’intermédiaire d’un relais afin qu’aucune partie ne puisse savoir à la fois qui vous êtes et ce que vous avez demandé. ZODL l’utilise pour masquer votre adresse IP aux serveurs avec lesquels votre portefeuille se synchronise. Sur Android, c’est le mode de connexion par défaut depuis ZODL 3.20.0 (novembre 2026).

## En bref

* Un serveur de portefeuille léger ne peut pas lire vos transactions protégées, mais il voit votre adresse IP et vos périodes d’activité (voir [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes)). OHTTP supprime l’adresse IP de cette équation.
* Votre portefeuille chiffre chaque requête à destination de la **passerelle** et l’envoie par l’intermédiaire d’un **relais**. Le relais voit votre IP, mais ne peut pas lire la requête. La passerelle lit la requête, mais ne voit que l’adresse du relais.
* Votre confidentialité dépend du fait que les opérateurs du relais et de la passerelle ne combinent pas leurs journaux. La conception de ZODL prévoit que les relais soient exploités par des opérateurs indépendants. Depuis la version 3.22.0, l’application n’indique le statut Privé comme actif que si chaque relais qu’elle peut utiliser figure sur sa liste de relais indépendants.
* Dans ZODL pour Android, **Privé** (OHTTP) est le mode de connexion par défaut. **Public** et **Manuel** sont les autres modes, et Tor reste disponible.
* Ce mode couvre les requêtes du portefeuille à ses propres serveurs, les taux de change, les échanges et les appels API de Flexa. Il ne couvre pas les serveurs personnalisés, les pages Web et les images de Flexa, ni les liens que vous ouvrez.

## Pourquoi un portefeuille léger en a besoin

Un portefeuille léger demande à un serveur des blocs compacts, des états de l’arbre et des informations sur les frais, puis lui transmet les transactions terminées à diffuser. Vos clés restent sur votre appareil et le serveur ne peut pas lire les montants protégés ni les mémos. En revanche, il peut facilement connaître votre adresse IP et le moment où vous êtes actif. Le modèle de menace de l’application de portefeuille [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) indique que l’adresse IP est l’identifiant qui « pourrait permettre de découvrir l’identité réelle de l’utilisateur ».

Jusqu’ici, le principal moyen de la masquer était Tor. OHTTP offre une seconde solution, intégrée à la connexion du portefeuille.

## Fonctionnement

La configuration ZODL de OHTTP comporte trois étapes :

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Depuis ZODL pour Android 3.22.0 (30 novembre), chaque requête passe par l’un des plusieurs relais indépendants, choisi en fonction de pondérations que ZODL signe. La liste des relais considérés comme indépendants provient de la configuration partagée de l’application de ZODL (app-config 1.2.0, la même liste que celle utilisée par l’application iOS) au lieu d’être intégrée à l’application. Si cette liste est absente ou mal formée, l’application ne considère aucun relais comme indépendant et ne propose pas le mode Privé.

1. Le portefeuille récupère la configuration de la clé publique de la passerelle et vérifie sa signature (une enveloppe signée avec Ed25519, intégrée à l’application). Il la récupère par l’intermédiaire du relais, avec une recherche DNS-over-HTTPS en solution de repli.
2. Il encode la requête en Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)), puis la scelle avec HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) à l’aide de la clé de la passerelle.
3. Le relais transmet la requête scellée sans la modifier et supprime les en-têtes susceptibles d’identifier le client.
4. La passerelle ouvre la requête, la compare à une liste fixe de destinations autorisées et la transmet à lightwalletd ou à une API autorisée (taux de change, échanges, Flexa). La réponse est scellée à nouveau et renvoyée en continu de la même manière, de sorte que seul le portefeuille puisse la lire.

Voici ce que chaque partie peut voir, d’après le document d’architecture de ZODL :

| Partie | Ce qu’elle voit | Ce qu’elle ne voit pas |
|:--|:--|:--|
| Relais | Votre adresse IP, le moment des échanges, la taille des requêtes et des réponses scellées | Votre demande ou le serveur qui y répond |
| Passerelle | Le contenu des requêtes et des réponses, le moment des échanges, leur taille, l’adresse du relais | Votre adresse IP |
| lightwalletd ou l’API tierce | La requête transmise par la passerelle, l’adresse de la passerelle | Votre adresse IP et le relais |

Les requêtes sont complétées jusqu’à atteindre des classes de taille fixes (par incréments de 4 Kio ; l’envoi d’une transaction utilise 16 ou 32 Kio). Les réponses sont également complétées, afin que le relais puisse tirer moins d’informations de leur taille. La passerelle ne consigne aucune adresse de client et ne consigne les identifiants de requête du relais que sous une forme impossible à faire correspondre aux journaux du relais après un redémarrage.

La passerelle, la bibliothèque cliente et un relais de test sont en open source dans [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Utilisation dans ZODL

ZODL pour Android 3.20.0 a modifié l’écran des serveurs (roue dentée des paramètres, puis **Paramètres avancés**, puis l’option du serveur) pour proposer trois modes de connexion :

| Mode | Fonctionnement |
|:--|:--|
| **Privé** | Les serveurs de ZODL par l’intermédiaire de OHTTP. Mode par défaut pour les nouveaux portefeuilles et pour ceux qui utilisaient la sélection automatique du serveur |
| **Public** | Le serveur public le plus rapide, sélectionné automatiquement. Les serveurs publics peuvent voir votre adresse IP, sauf si vous activez Tor ou utilisez un VPN |
| **Manuel** | Un serveur que vous choisissez, y compris un serveur personnalisé. Un serveur personnalisé que vous aviez configuré avant la mise à jour reste inchangé |

Si le relais privé est inaccessible, ZODL ne bascule pas automatiquement vers un autre mode. Une fenêtre vous propose d’attendre ou de passer aux serveurs publics, avec une option Tor pour y masquer votre adresse IP. Les échanges et les cours des devises restent en pause jusqu’au rétablissement de la connexion privée. Si vous avez changé de mode depuis cette fenêtre, le portefeuille repasse automatiquement en mode Privé dès que le relais fonctionne à nouveau. Un choix délibéré du mode Public ou Manuel n’est jamais modifié automatiquement.

Les portefeuilles en mode Public ou Manuel affichent sur l’écran d’accueil un message proposant la connexion privée, avec une option « Pas maintenant » qui le masque définitivement.

À la date de publication de la version 3.17.1 (octobre 2026), l’application iOS de ZODL ne proposait pas encore la connexion privée, bien que le SDK de portefeuille iOS de ZODL contienne déjà un client OHTTP. Consultez les notes de version de l’application pour savoir quand cette fonctionnalité sera disponible.

## OHTTP ou Tor ?

Les deux masquent votre adresse IP au serveur du portefeuille, mais présentent des compromis différents :

| | OHTTP (mode Privé de ZODL) | Tor |
|:--|:--|:--|
| Étapes entre vous et le serveur | Un relais et la passerelle | Un circuit de trois relais Tor exploités par des bénévoles |
| Qui ne doit pas s’entendre | L’opérateur du relais et ZODL, qui exploite la passerelle | Les relais d’entrée et de sortie de votre circuit |
| Vitesse | Une étape supplémentaire sur le trajet | Plus lent : le routage en oignon ajoute de la latence et ralentit la synchronisation |
| Serveurs accessibles | Uniquement les serveurs de ZODL | N’importe quel serveur, y compris le vôtre ou un serveur personnalisé |
| Ce que l’opérateur du serveur apprend quand même | Vos requêtes (par l’intermédiaire de la passerelle), mais pas votre IP | Vos requêtes, mais pas votre IP |

Aucun des deux ne masque le contenu de votre demande à la personne ou au service qui y répond. C’est le problème auquel s’attaque la recherche sur la [récupération privée d’informations](/zcash-tech/private-information-retrieval). Si vous ne souhaitez pas faire confiance à la passerelle de ZODL pour vos requêtes, utilisez le mode Manuel avec Tor ou [exploitez votre propre serveur](/zcash-tech/lightwallet-nodes).

## Erreurs fréquentes

**Penser que OHTTP masque tout.** Ce mode masque votre adresse IP aux serveurs. La passerelle de ZODL voit toujours quels blocs compacts et quelles transactions votre portefeuille demande ; le relais voit toujours que votre adresse IP s’y connecte, à quel moment et avec quel volume de données.

**Supposer que ce mode couvre les serveurs personnalisés.** Un serveur personnalisé en mode Manuel est contacté directement, sauf si vous activez Tor. L’écran des serveurs le marque « Personnalisé · non privé ».

**Supposer que ce mode couvre tout dans l’application.** Les pages Web et les images de Flexa, ainsi que les liens que vous ouvrez, sont chargés directement. ZODL vous demande confirmation avant d’ouvrir les pages de Flexa par la connexion privée et ne télécharge pas les images de Flexa par ce biais.

**Supposer que le relais et la passerelle ne peuvent pas être associés.** La garantie de OHTTP ne tient que tant que les deux opérateurs ne combinent pas leurs journaux. Le document d’architecture de ZODL précise que OHTTP ne protège pas contre la corrélation des horaires et des tailles par des opérateurs qui s’entendraient.

## Pages connexes

* [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) : rôle d’un serveur de portefeuille léger, informations auxquelles il a accès et modification des serveurs
* [Qui peut voir vos Zcash Payment](/start-here/who-can-see-your-zcash-payment) : aperçu de la confidentialité réseau destiné aux débutants
* [Récupération privée d’informations](/zcash-tech/private-information-retrieval) : recherches sur la façon de masquer les données demandées par un portefeuille
* [ZODL](/zcash-organizations/zodl) : l’organisation à l’origine du portefeuille

## Où en savoir plus ?

* [RFC 9458 : Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* Dépôt [zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) et son [document d’architecture](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL pour le Androidjournal des modifications](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Dernière mise à jour :** novembre 2026
