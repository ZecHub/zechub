<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# MetaMask Zcash Snap : guide d’intégration

> Détenez et envoyez des ZEC protégés depuis l’extension de navigateur MetaMask, à l’aide des Zcash Snap de ChainSafe et du portefeuille web WebZjs.

## En bref

* ChainSafe Zcash Snap ajoute des ZEC protégés à MetaMask sur ordinateur (Chrome, Edge, Firefox). Aucun logiciel Zcash séparé n’est nécessaire.
* Vos clés Zcash sont dérivées de votre phrase de récupération MetaMask. Cette phrase protège désormais à la fois votre ETH et votre ZEC.
* Vous gérez ZEC avec le portefeuille WebZjs sur webzjs.red.dev, et non dans la liste d’actifs de MetaMask.
* Votre compte dispose d’une adresse unifiée, afin que les expéditeurs vous paient dans le pool le plus privé qu’ils prennent en charge.
* Approvisionnez-le en effectuant un échange (par exemple, d’ETH contre ZEC) ou en retirant ZEC depuis un exchange vers votre adresse protégée.
* Récupération : réinstallez MetaMask et le Snap, puis importez votre phrase de récupération existante.

## Explication de base

Un MetaMask Snap est un petit module complémentaire isolé qui apprend à MetaMask à utiliser une nouvelle blockchain. Le Zcash Snap, développé par ChainSafe et audité par Hacken, permet à MetaMask de dériver des clés Zcash à partir de votre phrase de récupération existante et de signer des transactions Zcash.

MetaMask n’affiche pas lui-même de solde ZEC. À la place, le portefeuille web WebZjs se connecte à Snap, se synchronise avec le réseau Zcash par l’intermédiaire d’un serveur lightwalletd, puis affiche vos adresses et votre solde. Les preuves protégées sont calculées dans votre navigateur avec WebAssembly, ce qui explique pourquoi l’envoi peut prendre un moment.

Les étapes ci-dessous expliquent comment installer le Snap, connecter WebZjs, approvisionner le portefeuille, envoyer et recevoir, puis vérifier les différentes parties de votre adresse unifiée.

## Guide complet

Pour un tutoriel complet accompagné d’explications visuelles, regardez ce [guide YouTube](https://www.youtube.com/watch?v=UJh9Ilkohdw) :

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Comment utiliser ZEC sur MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask prend désormais en charge les **Zcash protégés (ZEC)** grâce au **Zcash Snap développé par ChainSafe**, ce qui vous permet d’envoyer, de recevoir et de gérer des ZEC privées directement dans votre portefeuille de navigateur. Audité par **Hacken** et répertorié dans le **répertoire officiel des Snaps MetaMask**, il ne nécessite **aucun logiciel Zcash séparé** : seulement MetaMask et le Snap.

---

## **Prérequis**


> [**Extension MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (ordinateur uniquement) : Chrome, Edge ou Firefox.
> Compte MetaMask : phrase de récupération mise en sécurité ; Snap en dérive les clés Zcash.  
> Connexion Internet stable : pour la synchronisation avec le réseau Zcash.  
> Fonds : de l’ETH à échanger contre ZEC, ou des ZEC provenant d’un exchange.

> **Conseil :** Protégez votre phrase de récupération MetaMask : elle contrôle à la fois vos ETH et votre ZEC.

---

## **1. Installer le Zcash Snap**

1. Rendez-vous dans le MetaMask répertoire des Snaps [](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Recherchez [**« Zcash WebZjs Wallet »**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) ou [**« WebZjs Zcash Snap »**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Cliquez sur **Installer/Ajouter à MetaMask**.
4. Approuvez les autorisations, notamment :
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Aucun réseau à ajouter**

Vous n’avez pas besoin d’ajouter un réseau Zcash dans MetaMask. Le formulaire **Ajouter un réseau** de MetaMask accepte uniquement les points de terminaison RPC de type Ethereum (EVM) et vérifie leur identifiant de chaîne. Zcash n’a ni l’un ni l’autre ; un serveur Zcash est donc refusé avec le message « Impossible de récupérer l’identifiant de chaîne. L’URL RPC est-elle correcte ? ». Snap et le portefeuille WebZjs se connectent automatiquement à Zcash.

Le portefeuille WebZjs accède à Zcash par `https://zjs.zec.rocks/mainnet`, un serveur lightwalletd WebZjs compatible (gRPC-web) exploité par [zec.rocks](https://zec.rocks) (@emersonian). Pour le testnet, utilisez `https://zjs.zec.rocks/testnet`. Si vous exploitez vous-même le portefeuille web WebZjs, définissez cette valeur pour `LIGHTWALLETD_PROXY`.

---

## **3. Se connecter au portefeuille WebZjs**

1. Rendez-vous sur [webzjs.red.dev](https://webzjs.red.dev), le site du portefeuille indiqué pour ce Snap dans le répertoire des Snaps MetaMask. L’ancien site webzjs.chainsafe.dev demande un autre Snap que MetaMask refuse d’installer (« Le snap ne figure pas sur la liste d’autorisation »).  
2. Cliquez sur **Connecter MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Approuvez la connexion.  
4. Consultez le récapitulatif de votre compte Zcash, qui comprend :
   - Les adresses unifiées et l’adresse transparente

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Attendez la fin de la synchronisation.




---

## **4. Approvisionner votre portefeuille**

> **Échanger des ETH contre ZEC** : utilisez des services comme **LeoDex** et envoyez les fonds vers votre adresse protégée.  
> **Retrait depuis un exchange** : retirez les ZEC achetés vers votre adresse protégée WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Utilisez des adresses protégées (z) pour une **confidentialité totale**.

---

## **5. Envoyer/recevoir des ZEC**

1. Dans **WebZjs**, accédez à **Transférer le solde**.  
2. Saisissez :
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Confirmez la transaction dans MetaMask (signez la transaction).  
5. Les fonds reçus apparaîtront dans WebZjs après confirmation.

---

## **6. Vérifier/résoudre les problèmes**

> Consultez **WebZjs** pour voir les soldes à jour (**MetaMask ne répertorie pas directement ZEC**) .  
> En cas de problème :
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Conseil de sécurité :** Installez uniquement le **portefeuille WebZjs Snap Zcash audité** depuis le répertoire des Snaps MetaMask ; vérifiez les autorisations avant de les approuver.

---

## **7. Vérifier les éléments de l’adresse**

1. Accédez à la section **Recevoir** : votre adresse unifiée s’affichera par défaut.  
2. Copiez l’adresse unifiée et consultez l’Zcashexplorateur de blocs [](https://mainnet.zcashexplorer.app/).  
3. Collez votre adresse unifiée dans la barre de recherche.  
4. Vous verrez alors tous les éléments qui composent l’adresse unifiée, notamment :
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Notes supplémentaires**

> Utilisez la MetaMaskdernière version [](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) : la version publique prend en charge les Snaps.  
> Le calcul des preuves protégées peut prendre du temps ; WebAssembly s’en charge dans le navigateur.  
> La récupération est simple : installez MetaMask et le Snap, puis importez votre phrase de récupération existante.  
> Le Snap utilise par défaut les **ZEC protégés** ; les adresses transparentes ne sont **pas privilégiées**.  
> Utilisez [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) pour confirmer les transactions.
