[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Messageries sécurisées

Une messagerie sécurisée fait en sorte que le contenu d’une conversation ne soit lisible que par les personnes qui y participent. Cette page explique ce que vous apporte le chiffrement de bout en bout (E2EE), quelles sont ses limites et présente quatre façons d’échanger des messages en toute confidentialité, notamment en envoyant des messages chiffrés avec Zcash lui-même.

## Fonctionnement du chiffrement de bout en bout

Avec le chiffrement de bout en bout, les messages sont chiffrés sur l’appareil de l’expéditeur et déchiffrés uniquement sur celui du destinataire. Le fournisseur de l’application et toute personne qui surveille le réseau peuvent transmettre le message, mais pas le lire.

- **Confidentialité.** Seul le destinataire prévu peut lire le contenu, pas même l’entreprise qui exploite le service.
- **Sécurité.** Les données interceptées restent illisibles pendant leur transmission et sur les serveurs du fournisseur, sauf si quelqu’un détient les clés.
- **Contrôle.** Vous décidez qui détient vos messages, vos fichiers et vos clés.

> **Connaissez les limites.** Le chiffrement de bout en bout protège le contenu, mais pas tout ce qui l’entoure. Selon l’application, le fournisseur peut toujours voir qui communique avec qui, quand et depuis où. Il ne protège pas non plus un téléphone déjà compromis ni les messages enregistrés dans une sauvegarde non protégée. Choisissez une application en fonction de ce qu’elle dissimule, et pas seulement parce qu’elle se dit « chiffrée ».

## Comparaison des options

| Option | Compte nécessaire | Utilité principale | À savoir |
| --- | --- | --- | --- |
| Zcash mémos chiffrés | Un portefeuille Zcash | Courtes notes privées envoyées avec un paiement protégé | 512 octets par transaction, frais minimes, livraison en au moins un bloc |
| Signal | Numéro de téléphone pour l’inscription | Conversations et appels privés au quotidien | Gratuit ; les noms d’utilisateur vous permettent d’éviter de communiquer votre numéro à vos contacts |
| Bison Relay | Aucun | Messagerie sans compte et avec un minimum de métadonnées | Chaque message envoyé et reçu est payé individuellement sur le réseau Lightning de Decred |
| Session | Aucun (ni téléphone ni courriel) | Conversations avec un minimum de métadonnées et routage en oignon | Problèmes de financement en 2026 ; consultez la note ci-dessous |

## Mémos chiffrés Zcash

Les portefeuilles Zcash pour ordinateur et mobile peuvent envoyer un message chiffré avec une transaction protégée. Le mémo peut faire jusqu’à 512 octets, et les frais sont inférieurs à un centime américain. En raison du mode de détection des transactions protégées et de la fréquence de production des blocs, la réception d’un message peut prendre une minute ou plus.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Obtenez un portefeuille sur [z.cash/wallets](https://z.cash/wallets).

## Signal

Signal est une messagerie gratuite et facile à utiliser, avec chiffrement de bout en bout. Aucune expérience préalable n’est nécessaire : c’est un bon choix par défaut pour la plupart des personnes qui souhaitent échanger des messages et passer des appels en privé.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Télécharger Signal](https://signal.org/download/)

## Bison Relay

Bison Relay a été lancé en 2022 et ne nécessite aucun compte. Chaque message envoyé ou reçu est payé individuellement sur le réseau Lightning de Decred. L’objectif est de supprimer les comptes, de réduire au minimum les métadonnées et de rendre la censure plus difficile à appliquer.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Télécharger Bison Relay](https://bisonrelay.org/download)

## Session

Session est une messagerie chiffrée de bout en bout conçue pour réduire au minimum les métadonnées sensibles. Vous créez un compte sans numéro de téléphone ni adresse courriel, et les messages transitent par un réseau à routage en oignon. Ainsi, aucun serveur central ne voit votre adresse IP associée à vos messages.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Statut.** En avril 2026, la Session Technology Foundation a annoncé que son personnel rémunéré avait cessé de travailler et que les dons ne couvriraient les services essentiels que jusqu’au 8 juillet 2026, laissant aux bénévoles le soin de maintenir l’application ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). En octobre 2026, elle a publié la spécification Protocol v2, qui ajoute la confidentialité persistante et le chiffrement post-quantique, mais la version 2 n’avait pas encore été entièrement déployée ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Vérifiez le statut actuel du projet avant de vous y fier.

[Obtenir Session](https://getsession.org)
