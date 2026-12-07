<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>


# Navigateurs web

## En bref

* Brave, Mullvad Browser et Tor Browser sont les navigateurs axés sur la confidentialité présentés sur cette page.
* Lorsque vous choisissez un navigateur, vérifiez sa résistance à la prise d’empreinte, la prise en charge de HTTPS, la protection contre les cookies de suivi et le suivi des liens.
* Chrome, Firefox, Edge et Brave protègent par défaut les connexions HTTPS grâce à un échange de clés post-quantique hybride (ML-KEM).
* Brave Wallet prend en charge les transactions protégées ZEC sur ordinateur depuis la version 1.77 (avril 2025).

## Explication générale

### Navigateurs axés sur la confidentialité

1. **Brave :** L’un des navigateurs les plus connus et les plus sûrs du marché aujourd’hui. Il bloque les publicités et les traqueurs qui portent atteinte à la confidentialité. Il bloque le stockage de données par des tiers.

2. **Mullvad :** Un navigateur web axé sur la confidentialité, développé en collaboration par Mullvad VPN et le projet Tor. Il est conçu pour réduire au minimum le suivi et la prise d’empreinte.

3. **Tor :** Ce navigateur bloque les plugins comme Flash, RealPlayer, QuickTime et d’autres, qui peuvent être manipulés pour révéler votre adresse IP. Nous vous déconseillons d’installer des modules complémentaires ou des plugins supplémentaires dans le navigateur Tor.


### Quels sont les points de sécurité à prendre en compte lors du choix d’un navigateur web ?

Lors du choix d’un navigateur web, vous devez garder quelques éléments à l’esprit : des vulnérabilités et des failles de sécurité sont régulièrement découvertes. Certains navigateurs permettent de vous retrouver d’une manière ou d’une autre, mais d’autres vous permettent de naviguer de façon anonyme, comme le navigateur [Tor](https://download.torproject.org/).

**Prise d’empreinte :** Si vous souhaitez préserver la confidentialité de certaines informations, comme les logiciels installés sur votre appareil, sa configuration matérielle et bien d’autres, envisagez un navigateur web doté d’une fonction de résistance à la prise d’empreinte.

**Test HTTPS :** Un autre aspect de la sécurité à vérifier lors du choix d’un navigateur web est le protocole de test HTTPS, qui contribue à chiffrer les connexions aux sites web et à masquer les cookies, les URL et d’autres types de métadonnées sensibles. Avec HTTPS, la connexion est chiffrée et aucun tiers présent sur le réseau ne peut lire le contenu transféré entre le serveur et votre navigateur.

**Protection contre les cookies de suivi :** De plus, une grande partie des pages web du World Wide Web contient des traqueurs tiers dissimulés. Ces traqueurs lisent et écrivent des cookies dans votre navigateur. Ces cookies peuvent présenter des risques malveillants, car ils peuvent servir à suivre votre navigation sur plusieurs sites web. Pour empêcher ce suivi, choisissez un navigateur web qui bloque les cookies de suivi inconnus.

**Suivi de la navigation :** Lorsque vous passez d’une page web à une autre, vous rencontrez de nombreux liens. Certains sont internes, tandis que d’autres renvoient vers un autre site web. Lorsque vous cliquez sur ces liens, certaines API de navigateur permettent au premier site de communiquer avec le second. Pour éviter cela, choisissez un navigateur web qui empêche les sites web de partager des données de suivi lorsque vous cliquez sur un lien. Lorsque vous choisissez le navigateur qui vous convient, vérifiez qu’il offre des fonctions de confidentialité robustes et des fonctions essentielles, comme un bloqueur de publicités intégré. De plus, nombre de ces navigateurs web prennent en charge les extensions et les modules complémentaires, qui peuvent parfois présenter des risques de sécurité. Veillez à toujours les installer depuis un écosystème sécurisé ou des sources fiables.

### Chiffrement post-quantique dans les navigateurs

Chaque connexion HTTPS commence par un échange de clés. Un ordinateur quantique suffisamment puissant pourrait casser l’échange de clés classique, et le trafic enregistré aujourd’hui pourrait être déchiffré plus tard.

Les principaux navigateurs ajoutent désormais à cette étape un algorithme post-quantique appelé ML-KEM. Ils le combinent à l’échange classique X25519, de sorte qu’un attaquant doit casser les deux. Chrome a activé par défaut ML-KEM hybride dans la version 131 en 2024. Firefox, Edge et Brave l’utilisent également par défaut dans leurs versions actuelles.

Vous pouvez vérifier votre navigateur sur [Cloudflare Radar](https://radar.cloudflare.com/post-quantum). La page indique quel échange de clés votre connexion a utilisé.

Cette protection couvre la connexion entre votre navigateur et le site web. Aujourd’hui, les certificats des sites web utilisent des signatures classiques. Les certificats post-quantiques sont en phase de test, et Chrome ainsi que Cloudflare travaillent sur les certificats Merkle Tree.

### Intégration du portefeuille Brave Browser Zcash

> **Mise à jour :** Brave Wallet a ajouté les transactions protégées ZEC sur ordinateur dans la version 1.77, publiée le 2 avril 2025 (annonce [Brave](https://brave.com/blog/shielded-zcash/)). Consultez [Portefeuilles](/using-zcash/wallets) pour connaître la liste actuelle des fonctionnalités.

Le navigateur Brave ouvre la voie à l’écosystème Web3. Comment ? Plus de 2 millions de domaines Unstoppable peuvent désormais servir à afficher des sites web décentralisés. Grâce aux fonctions de sécurité robustes de Brave Browser, vous pouvez explorer Internet sans être suivi. Brave et Zcash unissent leurs forces pour proposer de nouveaux outils de confidentialité à l’écosystème Web3. Pour en tirer davantage parti, Brave s’intégrerait rapidement au protocole Zcash grâce au portefeuille crypto intégré de Brave, afin de révolutionner les transactions crypto. Cette intégration permettrait aux utilisateurs de stocker, d’envoyer et de recevoir très facilement ZEC, ainsi que d’autres cryptomonnaies. La collaboration entre le navigateur web Brave et Zcash changerait véritablement la donne : vous auriez davantage de contrôle sur votre activité Web3.

Un autre aspect intéressant de l’intégration entre le navigateur Brave et Zcash est la fonction de messagerie privée et décentralisée. Brave, ECC et l’équipe de la Fondation Filecoin ouvrent la voie à une fonction axée sur la confidentialité dans le navigateur Brave. Cette collaboration vise à proposer des messages privés et la transmission de médias via le protocole Zcash. Le système de fichiers InterPlanetary (IPFS) jouera ici un rôle essentiel pour fournir une capacité de stockage sécurisée au contenu chiffré.

## Aspect visuel / Analogie

Naviguer sur le web, c’est comme se promener dans un centre commercial. Les traqueurs sont des employés de magasin qui vous suivent d’une boutique à l’autre et notent tout ce que vous regardez. Un navigateur axé sur la confidentialité vous place sous une capuche au milieu d’une foule. Le personnel voit que quelqu’un est entré, sans pouvoir savoir que c’était vous.

HTTPS est un tube scellé entre vous et chaque boutique. HTTPS post-quantique ajoute un second sceau d’un nouveau type, de sorte qu’un futur ordinateur quantique devra casser les deux.

## Erreurs courantes

- **Prendre la navigation privée ou incognito pour de l’anonymat.** Le mode privé efface l’historique local. Votre adresse IP reste visible par les sites web et votre réseau. Le navigateur Tor la masque.
- **Ajouter des extensions au navigateur Tor.** Des modules complémentaires et plugins supplémentaires peuvent révéler votre adresse IP et faciliter la prise d’empreinte de votre navigateur.
- **Installer des extensions depuis des sources inconnues.** Utilisez les boutiques officielles et les développeurs de confiance.
- **Penser que HTTPS masque tout.** HTTPS chiffre le contenu d’une page. Les cookies et la prise d’empreinte fonctionnent aussi avec HTTPS.
- **S’attendre à ce que HTTPS post-quantique protège vos ZEC.** Il protège la connexion du navigateur. Les transactions Zcash reposent sur la cryptographie propre à Zcash. Consultez [Le post-quantique protège-t-il Zcash ?](/zcash-tech/is-zcash-post-quantum).
- **Lire la section Brave et Zcash comme un projet pour l’avenir.** Les ZEC protégés dans Brave Wallet ont été déployés dans 2025. Consultez [Portefeuilles](/using-zcash/wallets) pour connaître les fonctionnalités actuelles.

## Pages associées

- [Tor et I2P](/privacy-tools/tor-and-i2p) : masquent votre adresse IP et les métadonnées réseau.
- [VPN et dVPN](/privacy-tools/vpn-and-dvpn) : chiffrent le trafic entre votre appareil et le réseau.
- [Messageries sécurisées](/privacy-tools/secure-messengers) : conversations chiffrées de bout en bout et mémos Zcash.
- [Portefeuilles](/using-zcash/wallets) : Brave Wallet et d’autres portefeuilles compatibles avec ZEC.
- [Le post-quantique protège-t-il Zcash ?](/zcash-tech/is-zcash-post-quantum) : ce contre quoi Zcash protège aujourd’hui face aux attaques quantiques.
