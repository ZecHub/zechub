<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Guide d’utilisation de Keystone Zodl (anciennement Zashi)

> Gardez vos ZEC protégés en stockage à froid : associez un portefeuille matériel Keystone à l’application Zodl (anciennement Zashi, renommée en février 2026) et signez les transactions par code QR.

## En bref

* Keystone 3 Pro (ou Keystone 3) avec le micrologiciel Cypherpunk fonctionne comme un dispositif de signature hors ligne pour Zodl, ce qui permet de garder les ZEC protégés en stockage à froid.
* Depuis la mise à niveau NU7 (5 novembre 2026), le Keystone doit avoir le micrologiciel **3.2.2 ou une version ultérieure** pour signer les transactions Zcash. Si vous l’avez configuré avant cette date, mettez l’appareil à jour avant votre prochain envoi.
* Avant de commencer : batterie chargée à plus de 20 %, câble USB (ou carte MicroSD FAT32) pour les mises à jour du micrologiciel et application Zodl sur votre téléphone.
* Vérifiez d’abord l’appareil sur le site Web de Keystone. Cela permet de vérifier qu’il n’a pas été altéré pendant le transport.
* Créez le portefeuille sur le Keystone et notez hors ligne la phrase de récupération de 24 mots. Elle ne va jamais dans Zodl.
* Connexion : dans Keystone, appuyez sur « ... » > Connect Software Wallet > Zodl, puis dans Zodl, appuyez sur Connect Hardware Wallet et scannez le code QR.
* Zodl prépare chaque transaction ; vous l’approuvez et la signez sur l’écran du Keystone en scannant des codes QR dans les deux sens.

## Explication générale

Un portefeuille matériel conserve vos clés de dépense sur un appareil distinct qui n’est jamais connecté à Internet. Keystone fonctionne hors ligne : il communique avec votre téléphone uniquement par codes QR, et non par Bluetooth ou USB.

Dans cette configuration, Zodl sert de dispositif de consultation. Il se synchronise avec le réseau Zcash, affiche votre solde protégé et prépare les transactions. Le Keystone conserve la phrase de récupération et signe les transactions. Un téléphone compromis peut voir votre solde, mais il ne peut pas transférer vos fonds sans approbation sur le Keystone.

La mise à jour de l’application sur votre téléphone ne suffit pas après une mise à niveau du réseau : le Keystone doit également prendre en charge une mise à niveau spécifique pour signer. Après l’activation de NU7 le 5 novembre 2026, des utilisateurs ont signalé que leur Keystone ne pouvait plus signer de transactions Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Le micrologiciel [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 novembre 2026, Web3 et Cypherpunk) a résolu le problème en transférant le code Zcash de l’appareil vers les bibliothèques de version NU7. Depuis la version 3.1.4 (octobre 2026), le micrologiciel Cypherpunk prend également en charge la vérification des adresses protégées Zcash : l’appareil vérifie si une adresse unifiée appartient à son propre portefeuille.

Les étapes ci-dessous expliquent comment préparer l’appareil, le vérifier, mettre à jour son micrologiciel, créer le portefeuille et le connecter à Zodl.

## Présentation

Twitter Guide :  => [Zodl (anciennement Zashi) x Keystone Intégration des portefeuilles matériels Twitter Guide](https://x.com/zashi_app/status/1869793574880973144)

Cette intégration marque une évolution importante de la facilité d’utilisation de Zcash, puisqu’elle permet de conserver les ZEC protégés en stockage à froid. La communauté Zcash a connu des revers avec d’autres plateformes de portefeuilles matériels par le passé, mais Keystone s’est révélé être un partenaire collaboratif prêt à repousser les limites et à innover aux côtés de Electric Coin Company. L’équipe Keystone a reçu une subvention ZCG pour financer sa part du travail.

## Tutoriel Keystone X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Tutoriel Keystone X Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Préparation
[Commander et recevoir votre Keystone 3 Pro ou Keystone 3](https://keyst.one) 

Niveau de batterie : Assurez-vous que la batterie de votre appareil Keystone est chargée à plus de 20 %.

Câble USB ou carte SD :

- Câble USB pour la mise à jour du micrologiciel (fourni).
- Carte Micro SD (moins de 1 To) pour les mises à niveau (à acheter séparément).

Accès au site Web officiel de Keystone pour la vérification et la mise à jour du micrologiciel.

Configuration de l’application Zodl sur votre appareil mobile.

## [Guide étape par étape (appareil Keystone)](https://keyst.one/get-started) 


**Choisissez votre langue**

- **Vérification de l’appareil (par code QR) :** La vérification de l’appareil est essentielle pour détecter toute altération potentielle pendant le transport, empêcher les attaques de la chaîne d’approvisionnement et garantir la sécurité du micrologiciel installé.
  - Rendez-vous sur la page de vérification de l’appareil du site Web Keystone.
  - Cliquez sur Scan QR Code sur le site Web officiel.
  - Utilisez l’appareil photo de votre Keystone pour scanner le code QR affiché sur le site Web.
  - Un code de vérification s’affichera sur l’écran de votre Keystone.
  - Saisissez ce code sur le site Web pour terminer la vérification.

- **Mise à jour du micrologiciel :**
  - Pour Zcash, installez la version 3.2.2 ou une version ultérieure. Les versions plus anciennes du micrologiciel ne peuvent pas signer de transactions depuis NU7 (voir ci-dessus).
  - Mise à jour par carte MicroSD
    - Assurez-vous que la batterie de votre portefeuille Keystone est chargée à au moins 20 %.
    - Insérez la carte SD dans votre ordinateur et formatez-la en FAT32.
    - Téléchargez la dernière version du micrologiciel Cypherpunk depuis la page de mise à jour du micrologiciel de [Keystone](https://keyst.one/firmware) et enregistrez le fichier keystone3.bin à la racine de votre carte MicroSD.
    - Insérez la carte SD contenant le micrologiciel dans votre portefeuille Keystone.
    - Ouvrez l’option « Upgrade » sur votre portefeuille Keystone, puis suivez les instructions à l’écran pour lancer la mise à jour.
  - **Mise à jour par câble USB**
    - Si votre version du micrologiciel est antérieure à la version 1.0.4, vous devez effectuer la mise à jour initiale avec une carte MicroSD avant de pouvoir procéder aux mises à jour par USB.
    - Assurez-vous que la batterie de votre portefeuille Keystone est chargée à au moins 20 %.
    - Appuyez sur via USB et utilisez le câble USB pour connecter votre portefeuille Keystone à votre ordinateur. Appuyez sur [Approve] pour autoriser l’accès USB à votre portefeuille Keystone, car il pourrait sinon ne permettre que la recharge.
    - Ouvrez le navigateur Web de votre ordinateur et accédez à la page de mise à jour du micrologiciel de [Keystone](https://keyst.one/firmware)
    - Sur la page de mise à jour, cliquez sur le bouton Install Update et suivez les instructions pour installer le dernier micrologiciel.
- **Créer un portefeuille :**
    - Mot de passe sécurisé : Choisissez un code PIN ou un mot de passe robuste pour protéger votre portefeuille.
    - Nommer votre portefeuille (facultatif) : Vous pouvez donner un nom à votre portefeuille pour l’identifier facilement, ou ignorer cette étape.
    - Sélectionnez Create New Wallet si vous configurez un portefeuille pour la première fois.
    - Votre appareil générera une phrase de récupération de 24 mots.
    - Notez cette phrase de récupération et conservez-la en lieu sûr.
    - Confirmez la phrase de récupération en vérifiant que les mots sont dans le bon ordre, comme indiqué à l’écran.
- **Connecter le portefeuille Zodl + Keystone :**
    - Sur l’appareil Keystone : Appuyez sur … sur la page principale
    - Appuyez sur Connect Software Wallet et choisissez Zodl. Le code QR permettant de vous connecter à Zodl s’affichera.
    - Dans l’application Zodl : Appuyez sur le menu déroulant Zodl (en haut à gauche de l’écran)
    - Appuyez sur Connect Hardware Wallet
    - Appuyez sur Ready to Scan
    - Scannez le code QR affiché sur l’appareil Keystone
    - Dans l’application Zodl : Confirmez le compte du portefeuille Keystone en appuyant sur le compte affiché
    - Appuyez sur Connect en bas de l’écran


## Aide supplémentaire

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Connecter le portefeuille matériel Keystone à Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Signer une transaction sortante avec Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
