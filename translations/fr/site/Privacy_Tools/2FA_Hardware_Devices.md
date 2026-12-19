[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# Clés matérielles pour l’authentification à deux facteurs

La sécurité des données et la confidentialité sont des préoccupations majeures, tant pour les particuliers que pour les entreprises. Les cyberattaques et les fuites de données sont de plus en plus fréquentes, et il est essentiel de prendre des mesures proactives pour protéger les données sensibles et préserver votre confidentialité. L’utilisation de clés de sécurité matérielles est l’une de ces mesures : elles offrent une protection supplémentaire pour vos appareils et vos données.

## Qu’est-ce qu’une clé matérielle ?

Une clé de sécurité matérielle est un appareil physique utilisé pour l’authentification à deux facteurs (2FA) afin de protéger vos comptes et vos appareils. Elle fonctionne en complément de votre nom d’utilisateur et de votre mot de passe pour garantir que seuls les utilisateurs autorisés peuvent accéder à vos comptes et à vos données.

Il en existe sous différentes formes, notamment des clés USB, des cartes NFC ou des appareils Bluetooth.

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Fonctionnement

Vous devez activer l’authentification à deux facteurs par clé de sécurité matérielle sur le site web ou la plateforme qui prend en charge cette technologie, par exemple Binance et les exchanges Coinbase.

Avec une clé de sécurité matérielle comme YubiKey, il vous suffit de brancher la clé sur le port USB ou Type-C de votre ordinateur de bureau, de votre ordinateur portable ou de votre smartphone ; elle effectue alors la vérification pour vous.

## Pourquoi en utiliser une ?

Lorsqu’elle est utilisée avec FIDO U2F ou FIDO2/WebAuthn, une clé de sécurité matérielle vous authentifie en signant un nouveau défi, plutôt qu’en générant un code que vous devez saisir. Le service conserve une clé publique, tandis que la clé privée reste sur l’authentificateur. Les identifiants sont associés au service, et le navigateur vérifie l’identité du site demandeur afin de résister à l’hameçonnage. Ces avantages concernent l’authentification FIDO, et non toutes les méthodes qu’une clé multiprotocole peut prendre en charge. Vérifiez que votre service, votre navigateur, votre appareil et votre type de connexion prennent en charge la méthode que vous souhaitez utiliser. Consultez l’introduction de [Yubico sur WebAuthn](https://developers.yubico.com/WebAuthn/) et le guide pour développeurs de [FIDO2/WebAuthn](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Avant d’acheter

### Compatibilité

Non, les clés de sécurité matérielles existent sous de nombreux formats et ne sont pas nécessairement compatibles avec tous les appareils et systèmes d’exploitation. Avant d’acheter une clé, vérifiez qu’elle est compatible avec votre appareil et votre système d’exploitation.

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Une clé pour plusieurs comptes

Oui, une seule clé de sécurité matérielle peut servir à protéger plusieurs comptes sur différents sites web et services.

### Si vous perdez votre clé

Si vous perdez votre clé de sécurité matérielle, vous risquez de ne plus pouvoir accéder à vos comptes. Il est recommandé de prévoir une clé de secours ou une autre méthode d’authentification pour éviter cette situation.

## Comparaison de trois clés

Voici quelques exemples de clés matérielles 2FA disponibles sur le marché.

| Clé | Connexion | Normes | À savoir |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C avec adaptateur) ou NFC | FIDO U2F et de nombreux services | Compacte, robuste et étanche |
| Thetis Fido U2F | USB, conception pliable | FIDO U2F uniquement | Meilleur rapport qualité-prix ; pas de Bluetooth, UAF ni OTP |
| CryptoTrust OnlyKey | USB avec pavé numérique intégré | FIDO2 U2F, Yubico OTP, TOTP | Stocke 24 comptes OTP, mots de passe et noms d’utilisateur ; l’interface est peu pratique |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Fabriquée par Yubico, codéveloppeur de la norme d’authentification ouverte FIDO U2F, utilisée par de nombreuses clés de sécurité, la YubiKey 5 NFC est entre de bonnes mains pour protéger vos appareils. Comme son nom l’indique, elle fonctionne par USB-A (ou USB-C avec un adaptateur) ou par NFC.

Elle est compatible dès la sortie de l’emballage avec de nombreux services, notamment Google Chrome, Facebook, Dropbox, LastPass, 1Password et bien d’autres. La YubiKey 5 est compacte, robuste et légère, et elle est même étanche.

Vous pouvez configurer sans problème la YubiKey comme deuxième facteur U2F en suivant les instructions du service et en insérant la clé dans le port USB lorsque vous y êtes invité. Touchez ou appuyez sur le cercle doré de la clé pour l’enregistrer. La prochaine fois que vous vous connecterez, saisissez simplement votre mot de passe, insérez la clé et touchez-la.

### Clé de sécurité Thetis Fido U2F

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Si vous recherchez une clé de sécurité offrant le meilleur rapport qualité-prix, ce modèle de Thetis devrait figurer sur votre liste. Elle ne dispose pas de Bluetooth intégré (cette fonction est disponible sur un modèle plus coûteux) et ne prend en charge que la norme FIDO U2F ; elle n’est donc pas compatible avec UAF ni OTP. Elle permet toutefois d’accéder en toute sécurité aux sites web si vous utilisez Chrome ou Opera comme navigateur sur Windows, macOS ou Linux.

Cette clé de sécurité abordable est dotée d’une conception pliable compacte et d’un boîtier en aluminium rotatif qui protège le connecteur des dommages éventuels pendant le transport. Elle est proposée en trois couleurs attrayantes : noir, or et argent.

Le boîtier en plastique semble solide et relativement durable, mais évitez de la placer dans votre sac avec des objets lourds. Le trou de la clé est trop petit : les possibilités d’y attacher un porte-clés ou un cordon sont donc limitées.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Comme son nom l’indique, OnlyKey possède des fonctions pratiques dont ses concurrents sont dépourvus. Grâce à son pavé numérique intégré, qui peut contourner les enregistreurs de frappe présents sur les ordinateurs, elle peut protéger vos comptes en ligne si un ordinateur ou un site web est compromis. Elle prend en charge plusieurs méthodes d’authentification à deux facteurs, notamment FIDO 2 U2F, Yubico OTP et TOTP.

Même si ce n’est pas le meilleur gestionnaire de mots de passe pour un usage courant, OnlyKey peut stocker 24 comptes OTP, 24 mots de passe et 24 noms d’utilisateur/URL sur une seule clé. Cette fonction est très pratique si vous ne souhaitez pas mémoriser plusieurs mots de passe et préférez confier cette tâche à la clé.

Elle propose des fonctions telles que la sauvegarde chiffrée, l’autodestruction (qui efface l’appareil après un certain nombre de tentatives incorrectes) et la possibilité de mettre à jour le micrologiciel pour accéder à de nouvelles fonctions. En revanche, son interface utilisateur est loin d’être idéale.

## Ajouter une clé à votre compte Google

Maintenant que vous savez ce que sont les clés matérielles 2FA et comment elles fonctionnent, voici comment connecter votre clé à votre compte Google.

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Google Account - Manage Account](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Google Security Settings](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![2-Step Verification Screen](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Show More Options](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>
