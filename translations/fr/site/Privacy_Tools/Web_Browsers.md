<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Navigateurs web

Votre navigateur voit tout ce que vous faites en ligne, et c’est aussi le moyen le plus simple pour les sites de vous suivre. Cette page compare trois navigateurs axés sur la confidentialité, répertorie les éléments à vérifier pour en choisir un et explique la place de Zcash.

## Comparaison de trois options

| Navigateur | Idéal pour | Fonctionnalités |
| --- | --- | --- |
| [Brave](https://brave.com/) | Usage quotidien | Bloque les publicités et les outils de suivi qui portent atteinte à la confidentialité, ainsi que le stockage de données par des tiers. Inclut un portefeuille crypto intégré compatible avec Zcash. |
| [Mullvad Browser](https://mullvad.net/en/browser) | Réduire le suivi et l’empreinte numérique | Développé par Mullvad VPN avec le projet Tor. Il reprend la conception anti-empreinte numérique du navigateur Tor Browser, mais n’utilise pas le réseau Tor : il est donc conçu pour être associé à un VPN. |
| [Tor Browser](https://www.torproject.org/download/) | Anonymat | Achemine votre trafic via le réseau Tor, qui dissimule votre adresse IP aux sites que vous consultez. |

Dans le navigateur Tor Browser, n’installez pas d’extensions ni de plug-ins supplémentaires. Ils peuvent modifier l’apparence de votre navigateur pour un site, ce qui permet de vous distinguer plus facilement, et certains peuvent révéler votre véritable adresse IP. Pour en savoir plus sur Tor, consultez [Tor et I2P](/privacy-tools/tor-and-i2p). Sur un téléphone, le navigateur est fourni avec le système d’exploitation ; consultez [GrapheneOS](/privacy-tools/grapheneos).

## Éléments à rechercher dans un navigateur

- **Résistance à l’empreinte numérique.** Les sites peuvent vous identifier à partir de vos logiciels, de votre matériel et de vos paramètres. Privilégiez un navigateur qui rend ses utilisateurs difficiles à distinguer ou limite les informations que les sites peuvent lire.
- **HTTPS partout.** HTTPS chiffre la connexion : les personnes présentes sur le réseau ne peuvent donc pas lire le contenu ni voir les pages ou les cookies que vous utilisez. Choisissez un navigateur qui peut imposer HTTPS et vous avertir lorsqu’un site ne le prend pas en charge.
- **Blocage des outils de suivi et des cookies.** De nombreuses pages intègrent des outils de suivi tiers invisibles qui lisent et écrivent des cookies pour vous suivre d’un site à l’autre. Choisissez un navigateur qui les bloque.
- **Protection contre le suivi intersites.** Lorsque vous cliquez sur un lien, certaines fonctionnalités du navigateur peuvent indiquer au site suivant d’où vous venez. Choisissez un navigateur qui empêche les sites de partager ainsi des données de suivi.
- **Extensions à choisir avec soin.** Les extensions peuvent créer des failles de sécurité. Installez-les uniquement à partir d’une source fiable et limitez-en le nombre.
- **Mises à jour.** Des vulnérabilités sont régulièrement découvertes dans les navigateurs ; veillez donc à maintenir le vôtre à jour.

## Brave et Zcash

Brave Wallet est le portefeuille intégré au navigateur Brave et prend en charge les Zcash protégés. Selon l’[annonce](https://brave.com/blog/shielded-zcash/) de Brave, les transactions protégées sont arrivées sur ordinateur en avril 2025 avec la version 1.77, et une arrivée sur Android et iOS était annoncée pour plus tard. Brave Wallet prend également en charge les échanges inter-chaînes incluant Zcash via NEAR Intents.

En août 2025, des utilisateurs ont signalé certaines limites sur le forum communautaire Zcash, qui ont pu évoluer depuis : la restauration d’un portefeuille à partir de sa phrase de récupération ne récupérait que les fonds transparents, un seul compte protégé était autorisé et il n’était pas possible d’envoyer des fonds depuis une adresse protégée vers une adresse transparente ([publication du forum](https://forum.zcashcommunity.com/t/current-limitations-of-zcash-support-in-brave-wallet/51908)). Consultez le guide [Brave Wallet](/guides/brave-wallet-guide) et vérifiez la situation actuelle avant d’y détenir des fonds.

## Pages connexes

- [Tor et I2P](/privacy-tools/tor-and-i2p)
- [VPN et dVPN](/privacy-tools/vpn-and-dvpn)
- [GrapheneOS](/privacy-tools/grapheneos)
- [Messageries sécurisées](/privacy-tools/secure-messengers)
