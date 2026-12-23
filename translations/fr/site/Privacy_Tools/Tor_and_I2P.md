<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor et I2P

Tor et I2P sont deux réseaux qui masquent l’origine de votre trafic. Cette page explique en quoi ils diffèrent, comment faire passer un portefeuille Zcash par Tor et ce qui est impossible aujourd’hui pour les nœuds Zcash.

> **En bref.** Tor est le choix le plus pratique pour anonymiser une connexion de portefeuille ou naviguer sur Internet. Aucun nœud Zcash actuel ne prend en charge I2P. L’exécution d’un nœud sur Tor n’est pas prise en charge pour le moment : zcashd est arrivé en fin de prise en charge le 18 juillet 2026, et la fonctionnalité Tor de Zebra est toujours désactivée en amont. Tor masque *où vous vous trouvez*, et non *ce que vous faites on-chain* ; les transactions transparentes restent donc publiques.

## Comparaison de Tor et d’I2P

| | Tor | I2P |
| --- | --- | --- |
| De quoi s’agit-il ? | Un réseau qui achemine votre trafic par trois relais | Un réseau superposé pair à pair entièrement chiffré |
| Accès au Web classique | Oui, ainsi qu’aux services onion | Non, il est conçu pour les services au sein d’I2P (courrier électronique, discussion, torrents) |
| Prise en charge de Zcash | Les portefeuilles peuvent s’y connecter ; voir ci-dessous | Aucun nœud Zcash actuel ne le prend en charge |
| Utilisation idéale | Anonymiser les connexions de portefeuilles et la navigation | Accéder à des sites et à des services sans révéler votre adresse |

Pour une comparaison détaillée, consultez le [comparatif du projet I2P avec Tor](https://geti2p.net/en/comparison/tor), ainsi que la page [Privacy Guides sur Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) est un réseau mandataire. Les applications s’y connectent et leur trafic est acheminé par le réseau Tor, qui masque l’adresse IP de l’utilisateur aux sites et aux serveurs avec lesquels il communique.

### Faire passer un portefeuille mobile par Tor avec Orbot

Orbot est un réseau privé virtuel (VPN) gratuit conçu pour les smartphones, qui achemine le trafic de toutes les applications de votre appareil par le réseau Tor.

Suivez ces instructions pour faire passer un portefeuille Zcash par Tor. Notez que YWallet, utilisé dans les versions précédentes de ce guide, n’est plus maintenu et ne suivra plus le réseau après Ironwood ; choisissez donc un portefeuille maintenu sur la page [Portefeuilles](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Install Orbot">

Téléchargez et installez*Orbot* depuis la boutique d’applications.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Après l’installation, un message de bienvenue s’affichera. Accédez à la page d’accueil *Orbot*, puis cliquez sur *« Tor Enabled Apps »*.

</PointItem>

<PointItem n="3" title="Select your wallet">

Une page affichant les applications compatibles avec Tor apparaîtra à l’écran. Repérez votre portefeuille Zcash dans la liste et vérifiez qu’il est sélectionné.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Une demande de connexion pour configurer un VPN apparaîtra, permettant à *Orbot* de surveiller le trafic réseau. *Orbot* s’initialisera une fois cette autorisation accordée.

</PointItem>

<PointItem n="5" title="Check the connection">

Vérifiez dans la barre des tâches ou sur la page d’accueil de Orbot que Tor est en cours d’exécution. La connexion est établie lorsque le message « Connected to the Tor network » s’affiche.

</PointItem>

</PointList>

*Remarque : Si Tor est bloqué par votre réseau mobile, vous pouvez utiliser un serveur relais comme autre moyen de vous connecter.*

### Installer Tor sur un ordinateur

* Le navigateur Tor peut être téléchargé depuis le site officiel. Vous pouvez accéder au lien [ici](https://download.torproject.org/).

 La façon la plus simple d’installer Tor est d’utiliser le lot de logiciels Tor Browser Bundle. Si vous préférez une installation sans interface graphique, vous pouvez installer séparément le démon Tor. 

*Remarque : Par défaut, le lot de logiciels Tor Browser expose un écouteur SOCKS sur tcp/9150, et le démon Tor expose l’écouteur SOCKS sur tcp/9050.*

* Consultez les [instructions](https://support.torproject.org/little-t-tor/getting-started/installing/) d’installation correspondant à votre système d’exploitation, fournies par le projet Tor.

## I2P

Le [projet Internet invisible](https://geti2p.net/en/about/intro) masque le contenu, la source et la destination des messages aux observateurs.

### Installer I2P

Il existe deux implémentations. L’originale, [Java I2P](https://geti2p.net/en/download), fonctionne sur Windows, macOS, Linux et Android. [i2pd](https://i2pd.website/), écrit en C++, est plus léger et constitue le choix habituel sur un serveur ou une machine peu puissante.

Une fois lancé, I2P expose une console locale sur `127.0.0.1:7657` ainsi que des mandataires sur `127.0.0.1:4444` (HTTP) et `127.0.0.1:4447` (SOCKS). Au premier démarrage, attendez-vous à patienter plusieurs minutes : I2P doit établir des tunnels à travers le réseau avant que quoi que ce soit fonctionne, et il devient plus rapide à mesure qu’il reste en ligne.

### I2P et Zcash

Sachez qu’**aucun nœud Zcash actuel ne prend en charge I2P de manière native.** Zebra ne prend pas en charge I2P, pas plus que zcashd. Si vous trouvez un guide qui prétend expliquer comment exécuter un nœud Zcash sur I2P, il décrit une fonctionnalité que le logiciel ne possède pas.

I2P est réellement utile ici pour tout ce qui concerne l’accès à des sites, des forums ou des services sans révéler votre adresse. Pour anonymiser la connexion du portefeuille elle-même, Tor est le choix le plus pratique aujourd’hui ; les sections ci-dessous le présentent.

## Exécuter un nœud sur Tor

C’est l’aspect qui a le plus changé, et la réponse honnête est que c’est actuellement plus difficile qu’avant.

**zcashd n’existe plus.** Sa prise en charge a pris fin et il s’est arrêté le 18 juillet 2026 au bloc 3 417 100. Il ne redémarrera pas, sa page de téléchargement renvoie une erreur 404 et le dépôt apt n’est plus disponible. Toute instruction vous indiquant d’exécuter `zcashd -proxy=127.0.0.1:9050` ne s’applique plus à rien.

**Zebra ne peut pas encore le faire non plus.** Zebra est le nœud maintenu, et sa bibliothèque réseau contient bien du code pour les connexions isolées à Tor, mais la fonctionnalité est désactivée par un commentaire dans `zebra-network/Cargo.toml` :

```
# tor = ["arti-client", "tor-rtcompat"]
```

La documentation de la bibliothèque l’indique clairement : *« Les connexions Tor sont actuellement désactivées, en attendant la mise à jour de la dépendance `x25519-dalek v1.2.0` de `arti-client`. »* La fonction `connect_isolated_tor` est également désactivée par un commentaire. Il n’existe donc actuellement aucun moyen pris en charge d’exécuter un nœud Zcash sur Tor.

Si vous avez besoin d’anonymat au niveau du nœud dès maintenant, la solution pratique consiste à faire passer l’ensemble de la machine par Tor ou par un VPN configuré au niveau du système d’exploitation, plutôt qu’à configurer le nœud lui-même. Cela protège l’emplacement de votre réseau sans dépendre de fonctionnalités qui ne sont pas intégrées au nœud.

## Ce que vous pouvez encore faire aujourd’hui

- **Faites passer votre portefeuille par Tor** avec Orbot sur mobile, comme décrit ci-dessus. C’est la solution la plus pratique pour la plupart des personnes, et elle masque votre adresse IP au serveur lightwalletd auquel votre portefeuille se connecte.
- **Utilisez le navigateur Tor** pour consulter des explorateurs de blocs, des forums et tout autre site où vous préférez ne pas être identifié par votre adresse.
- **N’oubliez pas ce que Tor ne masque pas.** Il anonymise l’emplacement de votre réseau, pas votre activité on-chain. Les envois depuis une adresse transparente restent publics, et le montant des fonds qui passent d’un pool protégé à un autre reste publié. Consultez la page [Pools protégés](/using-zcash/shielded-pools) pour savoir quelles informations restent visibles.

## Pages connexes

- [VPN et DVPN](/privacy-tools/vpn-and-dvpn): Alternatives aux VPN et comparaison
- [Navigateurs web](/privacy-tools/web-browsers): Renforcer la sécurité des navigateurs pour protéger la confidentialité au quotidien
- [Arti](/privacy-tools/arti-tor): Le client Rust du projet Tor
- [Messageries sécurisées](/privacy-tools/secure-messengers): Outils de communication privée
- [Ce qu’un explorateur de blocs peut voir](/zcash-tech/what-a-block-explorer-can-see): Ce que la confidentialité au niveau du réseau protège ou non
- [Pools protégés](/using-zcash/shielded-pools): Ce qui reste visible on-chain même avec l’anonymat au niveau du réseau
