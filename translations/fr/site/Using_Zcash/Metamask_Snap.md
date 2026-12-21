# MetaMask Zcash Snap Guide d’intégration

Utilisez des ZEC privés et protégés depuis MetaMask. Le Zcash Snap, développé par ChainSafe, audité par Hacken et répertorié dans l’annuaire officiel des Snaps MetaMask, ajoute des comptes Zcash à votre portefeuille existant. Vous n’avez pas besoin d’installer de logiciel Zcash séparé.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Comment utiliser ZEC sur MetaMask"></iframe>
</div>

## Avant de commencer

- **MetaMask sur ordinateur.** L’extension pour Chrome, Edge ou Firefox, avec la [dernière version](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) afin de prendre en charge les Snaps.
- **Une phrase de récupération sauvegardée.** Le Snap dérive vos clés Zcash de votre compte MetaMask.
- **Une connexion stable.** Le portefeuille doit se synchroniser avec le réseau Zcash.
- **Des fonds.** De l’ETH à échanger contre des ZEC, ou des ZEC retirés d’un exchange.

> **Protégez votre phrase de récupération.** Elle contrôle à la fois votre ETH et vos ZEC.

## 1. Installer le Zcash Snap

1. Ouvrez l’annuaire des Snaps [MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Recherchez **Zcash Shielded Wallet** (également répertorié sous le nom **WebZjs Zcash Snap**), publié par ChainSafe.
3. Cliquez sur **Ajouter à MetaMask**.
4. Examinez et approuvez les autorisations : **Gérer les comptes Zcash** et **Stocker des données sur votre appareil**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Ajouter le réseau (facultatif)

L’ajout d’un réseau est facultatif. Il fournit à MetaMask les détails du réseau et des liens vers des explorateurs. Dans MetaMask, choisissez **Ajouter un réseau** et saisissez les valeurs ci-dessous.

**BNB Smart Chain**

| Champ | Valeur |
| --- | --- |
| Nom | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| ID de chaîne | 56 |
| Symbole | BNB |
| Explorateur de blocs | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Champ | Valeur |
| --- | --- |
| Nom | Zcash Mainnet |
| URL RPC | `https://zjs.zec.rocks` |
| Symbole | ZEC |

`https://zjs.zec.rocks` est un serveur lightwalletd compatible avec WebZjs (gRPC-web), exploité par zec.rocks (@emersonian). Pour le testnet, utilisez `https://zjs.zec.rocks/testnet`. Si vous hébergez vous-même le portefeuille Web WebZjs, définissez cette valeur sur `LIGHTWALLETD_PROXY`.

## 3. Se connecter au portefeuille WebZjs

1. Accédez à [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Cliquez sur **Connecter MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Approuvez la connexion dans MetaMask.
4. Consultez le résumé de votre compte, qui affiche votre adresse unifiée et votre adresse transparente.
5. Attendez la fin de la synchronisation avant d’utiliser le portefeuille.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Alimenter votre portefeuille

- **Échanger de l’ETH contre des ZEC.** Utilisez un service tel que LeoDex et envoyez les ZEC à votre adresse protégée.
- **Retirer des fonds d’un exchange.** Envoyez les ZEC que vous avez achetés à votre adresse protégée WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Préservez la confidentialité.** Utilisez votre adresse protégée pour bénéficier d’une confidentialité totale.

## 5. Envoyer et recevoir des ZEC

1. Dans WebZjs, ouvrez **Transférer le solde**.
2. Saisissez l’**adresse protégée du destinataire** et le **montant**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Confirmez la transaction en la signant dans MetaMask.

Les fonds reçus apparaissent dans WebZjs une fois la transaction confirmée.

## 6. Vérifier et résoudre les problèmes

MetaMask ne répertorie pas directement les ZEC ; consultez donc **WebZjs** pour voir votre solde mis à jour. En cas de problème :

- Vérifiez que vous avez installé le ChainSafe Snap officiel.
- Vérifiez que les paramètres réseau sont corrects.
- Vérifiez que le format de l’adresse est correct.
- Reconnectez-vous avec **Connecter Snap** si nécessaire.

> **Conseil de sécurité.** Installez uniquement le ChainSafe Snap audité et examinez ses autorisations avant de les approuver.

## 7. Vérifier les composants de votre adresse

1. Ouvrez la section **Recevoir**. Votre adresse unifiée s’affiche par défaut.
2. Copiez-la et collez-la dans la barre de recherche de [ZecBlock](https://zecblock.com).
3. L’explorateur répertorie chaque composant de l’adresse unifiée : les adresses **Orchard**, **Sapling** et **transparentes**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Bon à savoir

- Les preuves protégées peuvent prendre un peu de temps. WebAssembly effectue le calcul dans votre navigateur.
- La récupération est simple : installez MetaMask et le Snap, puis importez votre phrase de récupération existante.
- Le Snap utilise par défaut des ZEC protégés. Les adresses transparentes ne sont pas au cœur de son fonctionnement.
- Utilisez [zecblock.com](https://zecblock.com) pour confirmer les transactions.
