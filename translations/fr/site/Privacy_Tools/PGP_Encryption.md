<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) est un logiciel cryptographique qui permet de communiquer de manière sécurisée sur des canaux non sécurisés. PGP combine chiffrement et signatures numériques pour garantir que seul le destinataire prévu peut lire un message et que l’expéditeur est bien celui qu’il prétend être.

> **Connaissez les limites.** PGP chiffre le corps d’un message et ses pièces jointes. Il ne masque ni l’identité de l’expéditeur et du destinataire, ni l’objet du message, et n’offre pas de confidentialité persistante : toute personne qui obtient plus tard votre clé privée peut lire les anciens messages enregistrés sur le disque. Pour les discussions en direct, consultez [Secure Messengers](/privacy-tools/secure-messengers).

## Outils

| Outil | Plateforme | Remarques |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | L’implémentation de référence libre et gratuite. Sur Windows, elle est fournie avec [Gpg4win](https://www.gpg4win.org/) ; sur macOS, avec [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | La prise en charge de OpenPGP est intégrée depuis la version 78 : aucun logiciel supplémentaire n’est donc nécessaire. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Extension de navigateur gratuite et libre qui ajoute PGP aux services de messagerie Web comme Gmail. |

D’autres options sont répertoriées sur [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Générez vos clés

PGP fonctionne avec une paire de clés : une **clé publique** que vous partagez et une **clé privée** que vous gardez secrète.

<PointList>

<PointItem n="1" title="Ouvrez votre logiciel PGP">

Utilisez l’un des outils ci-dessus.

</PointItem>

<PointItem n="2" title="Créez une nouvelle clé">

Cliquez sur **Générer une clé**, puis saisissez votre nom et votre adresse e-mail.

</PointItem>

<PointItem n="3" title="Choisissez le type de clé">

Acceptez le choix moderne par défaut (Curve25519) si votre logiciel le propose. Si vous choisissez RSA, utilisez au moins 3072 bits ; 4096 est courant. Une clé plus longue est plus robuste, mais seulement jusqu’à un certain point.

</PointItem>

<PointItem n="4" title="Protégez-la avec une phrase secrète">

Cliquez sur **Générer**. La phrase secrète que vous définissez chiffre votre clé privée sur le disque : choisissez-en une longue et unique.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Utilisez PGP pour vos e-mails

Pour écrire à quelqu’un, vous avez besoin de sa **clé publique**. Votre outil PGP l’utilise pour chiffrer le message, qui devient alors illisible pour toute personne ne possédant pas la **clé privée** du destinataire. Celui-ci le déchiffre à l’aide de sa propre clé privée.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Chiffrez un e-mail

1. Ouvrez votre logiciel PGP et l’e-mail que vous souhaitez chiffrer.
2. Sélectionnez la clé publique du destinataire.
3. Cliquez sur **Chiffrer**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Déchiffrez un e-mail

1. Ouvrez votre logiciel PGP et l’e-mail chiffré.
2. Cliquez sur **Déchiffrer**.
3. Saisissez votre phrase secrète. Votre clé privée reste dans votre trousseau de clés ; vous ne la collez nulle part.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Bonnes pratiques

- **Gardez votre clé privée en lieu sûr.** C’est l’élément le plus important de la paire. Toute personne qui l’obtient peut lire chaque message chiffré avec votre clé publique.
- **Protégez-la avec une phrase secrète robuste.** C’est elle qui empêche une personne ayant copié votre fichier de clé de l’utiliser.
- **Partagez votre clé publique avec des personnes de confiance**, directement ou par l’intermédiaire d’un serveur de clés PGP, et vérifiez son empreinte avec son propriétaire par un autre canal avant de vous y fier.
- **Créez un certificat de révocation** lors de la création de la clé et conservez-le hors ligne afin de pouvoir retirer la clé si elle est perdue ou volée.
- **Maintenez votre logiciel à jour.** Les mises à jour corrigent les bogues et les problèmes de sécurité.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Où PGP apparaît dans Zcash

PGP sert également à signer certaines versions logicielles de Zcash. Le [guide de vérification](/guides/verifying-zcash-releases) explique comment vérifier une signature GPG avant de lancer un téléchargement.
