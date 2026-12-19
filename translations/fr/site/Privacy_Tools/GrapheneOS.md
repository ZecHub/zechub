<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS est un système d’exploitation mobile open source à but non lucratif, axé sur la confidentialité et la sécurité. Il exécute les applications Android du quotidien, tout en renforçant les points que ciblent les attaquants : le bac à sable des applications, les mesures d’atténuation des exploits et le modèle d’autorisations, sans rendre le téléphone plus difficile à utiliser. Pour un utilisateur de Zcash, il constitue une base solide pour gérer vos actifs mobiles en toute autonomie : associez-le à un portefeuille protégé maintenu à jour et adoptez de bonnes pratiques opérationnelles.

> **Appareils compatibles.** GrapheneOS s’installe uniquement sur les téléphones Google Pixel pris en charge. Motorola a annoncé un partenariat avec la fondation GrapheneOS à MWC 2026 ([Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), mais aucun téléphone n’a encore été nommé. Consultez la [page officielle d’installation](https://grapheneos.org/install/web) pour connaître la liste actuelle avant d’acheter un appareil.

## Ce que vous obtenez

- **Bac à sable renforcé pour les applications.** Les applications sont isolées les unes des autres plus strictement que sur Android d’origine, ce qui limite ce à quoi une application compromise peut accéder.
- **Mesures d’atténuation des exploits.** Le renforcement de la sécurité mémoire et les protections basées sur le compilateur réduisent les catégories courantes de vulnérabilités.
- **Démarrage vérifié.** Les clés adossées au matériel permettent au téléphone de vérifier que le système d’exploitation n’a pas été altéré.
- **Autorisations détaillées.** Vous contrôlez ce à quoi chaque application peut accéder, notamment les autorisations Réseau et Capteurs propres à chaque application, et un tableau de bord de confidentialité indique les accès utilisés par les applications.
- **Protection du port USB.** Le port USB est restreint lorsque le téléphone est verrouillé, ce qui bloque une voie courante d’attaque par câble ou à des fins d’analyse forensique.
- **Chiffrement par défaut.** Le stockage de l’appareil est chiffré dès sa sortie de l’emballage.
- **Mises à jour de sécurité rapides.** Les correctifs sont publiés régulièrement, ce qui vous permet de bénéficier des protections les plus récentes.
- **Navigateur renforcé et peu d’applications préinstallées.** Le navigateur par défaut, Vanadium, est conçu pour la sécurité et la lutte contre le suivi, et le système est livré avec un minimum de logiciels afin de réduire la surface d’attaque.

## Installer GrapheneOS

Utilisez uniquement les guides d’installation officiels. Deux méthodes sont prises en charge :

| Méthode | Idéale pour | Guide |
| --- | --- | --- |
| Programme d’installation WebUSB | La plupart des utilisateurs ; fonctionne dans un navigateur pris en charge | [Guide d’installation Web](https://grapheneos.org/install/web) |
| Ligne de commande | Les utilisateurs techniques qui souhaitent un contrôle total | [Guide d’installation en ligne de commande](https://grapheneos.org/install/cli) |

Les deux méthodes nécessitent un téléphone Pixel pris en charge, un câble USB (A ou C) et suffisamment d’espace libre sur l’ordinateur. La liste des systèmes d’exploitation et des navigateurs pris en charge change à chaque version. Consultez donc les prérequis sur la page officielle ([Web](https://grapheneos.org/install/web#prerequisites), [ligne de commande](https://grapheneos.org/install/cli#prerequisites)) plutôt que de vous fier à une copie de cette page. La méthode en ligne de commande n’est pas recommandée, sauf si vous êtes à l’aise avec son utilisation.

## Bonnes pratiques

**L’appareil**

- Maintenez le système d’exploitation à jour et choisissez un code PIN ou un mot de passe fort et unique.
- Utilisez un écran de verrouillage sécurisé plutôt que de laisser le téléphone déverrouillé.
- Effectuez régulièrement des sauvegardes au cas où le téléphone serait perdu ou endommagé.
- Ne rootez pas le téléphone et ne déverrouillez pas le chargeur d’amorçage au-delà de ce qu’exige le programme d’installation ; cela affaiblirait les protections mentionnées ci-dessus.

**Applications et comptes**

- N’accordez à chaque application que les autorisations dont elle a besoin et vérifiez-les de temps à autre.
- Installez des applications provenant de sources que vous pouvez vérifier, et désinstallez celles que vous n’utilisez plus ou auxquelles vous ne faites plus confiance.
- Activez l’authentification à deux facteurs sur vos comptes en ligne ; une [clé de sécurité matérielle](/privacy-tools/2fa-hardware-devices) est l’option la plus sûre.
- Vérifiez les paramètres par défaut et ajustez-les selon vos préférences en matière de confidentialité.

**Réseau et localisation**

- Soyez prudent sur les réseaux Wi-Fi publics et utilisez un VPN si nécessaire.
- Limitez l’accès à la localisation pour chaque application.
- Considérez les liens et les pièces jointes inattendus comme des tentatives d’hameçonnage possibles.

**Communauté**

- L’équipe et le forum de GrapheneOS sont les meilleures sources d’actualités et de conseils en matière de sécurité : [contacter l’équipe](https://grapheneos.org/contact).

## Pages associées

- [Messageries sécurisées](/privacy-tools/secure-messengers) : communiquer en privé sur un appareil renforcé
- [Chiffrement PGP](/privacy-tools/pgp-encryption) : échanger des courriels et des fichiers chiffrés
- [VPN et DVPN](/privacy-tools/vpn-and-dvpn) : protéger la confidentialité au niveau du réseau sur mobile
- [Navigateurs Web](/privacy-tools/web-browsers) : choisir et renforcer un navigateur mobile
