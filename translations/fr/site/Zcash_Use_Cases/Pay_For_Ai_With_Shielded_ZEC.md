# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Payer des services d’IA en privé avec ZEC protégé

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Débutant - 10 min
</span>


NanoGPT accepte directement les ZEC protégés, sans compte ni adresse e-mail, et CrossPay vous permet de payer des services qui n’acceptent pas du tout ZEC. Ce guide présente ces deux méthodes et ce que chacune révèle on-chain.

Payer avec une carte chaque prompt que vous rédigez le relie à votre identité légale, et le prestataire de paiement le voit aussi. Payer depuis un ZEC protégé évite cela. Cette solution s’adresse à toute personne qui ne souhaite pas associer un abonnement d’IA à son nom, aux développeurs qui paient l’inférence sans carte d’entreprise et aux personnes vivant dans des pays où les paiements par carte auprès des services d’IA échouent.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Pourquoi Zcash ?

Un paiement protégé masque l’expéditeur, le destinataire et le montant. Le service reçoit le paiement, et personne qui observe la chaîne ne peut savoir qui a payé ni combien.

Cela n’est vrai que si vous payez **depuis** des fonds protégés. Cette page précise dans quels cas c’est vrai et dans quels cas cela ne l’est pas.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Ce dont vous avez besoin

- Des ZEC dans un solde **protégé**
- Un portefeuille capable d’envoyer des fonds à une adresse unifiée. Ce guide utilise **Noir Wallet**, une extension de navigateur, pour effectuer toutes les étapes dans une seule fenêtre. Zkool et Zodl fonctionnent de la même façon
- Environ 1 $ pour suivre les étapes

> **Vous venez d’un exchange ?** La plupart des exchanges, y compris Binance, ne permettent de retirer les ZEC que vers des adresses **transparentes**, et n’acceptent pas une adresse `u1...` comme destination. Retirez d’abord les fonds vers votre propre adresse transparente, protégez-les dans votre portefeuille, puis payez depuis le solde protégé.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Méthode 1 : payer directement NanoGPT

[NanoGPT](https://nano-gpt.com/) vous donne accès à plus de 200 modèles, dont GPT, Claude, Gemini et des modèles d’image, et accepte nativement ZEC.

### Étape 1 : ouvrez le service. Aucune inscription n’est nécessaire

Rendez-vous sur nano-gpt.com et commencez à l’utiliser. Chaque session est anonyme par défaut, et l’application le précise : *« Vous utilisez déjà NanoGPT en privé. »* Vous n’avez pas besoin de créer un compte ni de fournir votre adresse e-mail.

### Étape 2 : enregistrez d’abord un jeton de connexion

Avant d’ajouter des fonds, ouvrez les **Paramètres** et créez un jeton de connexion, puis conservez-le en lieu sûr.

> **Cette étape protège votre argent.** Un solde anonyme est enregistré dans les données locales de votre navigateur. Si vous effacez vos cookies sans avoir enregistré de jeton, le solde disparaît et aucun compte ne permet de le récupérer. Faites-le avant le dépôt, pas après.

### Étape 3 : ajoutez des fonds

Ouvrez **Solde**, choisissez **Personnalisé** et saisissez un montant. Le minimum est de **0,10 $** et le maximum de 5 000 $. NanoGPT vous indique ce que vous pouvez obtenir : environ 12 prompts GPT 5.5 ou 18 images pour 1 $.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Étape 4 : choisissez Zcash

Choisissez **Devises numériques**, puis **Zcash** dans la grille.

Vous obtiendrez un code QR, une adresse de paiement et un **montant minimum du transfert** en ZEC pour le montant choisi. Ce montant est calculé au moment du chargement de la page.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Étape 5 : envoyez les fonds depuis votre portefeuille

Copiez l’adresse dans votre portefeuille, saisissez le montant et envoyez les fonds. Lors des essais, les frais du réseau s’élevaient à **0,00015 ZEC** (3 actions logiques, à l’ancien tarif de 5 000 zatoshis chacune). Un portefeuille conforme à [ZIP 2009](https://zips.z.cash/zip-2009), en vigueur depuis le bloc 3 590 000, facture 0,00003 ZEC pour le même paiement.

> **Envoyez un peu plus que le minimum.** Le montant indiqué est calculé au chargement de la page, et ZEC peut varier avant la confirmation de votre transaction. Lors des essais, envoyer exactement le montant minimum a crédité **0,99 $** au lieu de 1,00 $. En envoyant un peu plus, le solde crédité était de 1,17 $ pour le même montant nominal de 1 $, car NanoGPT crédite le montant réellement envoyé.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Étape 6 : attendez environ 30 secondes

Votre portefeuille indiquera d’abord que la transaction est en attente, puis qu’elle est en cours de confirmation. NanoGPT crédite le solde dès la **première confirmation** ; vous n’avez donc pas besoin d’attendre les trois confirmations.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Le solde s’affiche et vous pouvez l’utiliser immédiatement.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Méthode 2 : les services qui n’acceptent pas ZEC

La plupart des services d’IA n’acceptent pas ZEC. **Venice.ai** et **OpenRouter** acceptent plutôt USDC, et OpenRouter vous permet de choisir la chaîne sur laquelle le paiement sera réglé.

Pour ces services, utilisez **CrossPay** dans [Zodl](/zcash-organizations/zodl). Vous dépensez des ZEC protégés, et le destinataire reçoit le paiement dans l’actif demandé, acheminé via NEAR Intents, sans exchange centralisé ni vérification d’identité.

1. Obtenez l’adresse de paiement du service, ainsi que l’actif et la chaîne qu’il attend, par exemple USDC sur Base
2. Ouvrez Zodl et choisissez **CrossPay**
3. Saisissez cette adresse, choisissez l’actif demandé par le service et indiquez le montant
4. Envoyez les fonds depuis votre solde protégé

Vos ZEC quittent le pool protégé. Le service voit arriver un paiement USDC ordinaire et ne sait pas qu’il provient de ZEC.

> L’étape d’échange est visible sur la chaîne de destination ; le paiement USDC lui-même est donc aussi public que n’importe quel autre paiement USDC. Ce qui reste privé, c’est le côté Zcash et le lien entre les deux.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Ce qui est révélé à chaque étape

C’est la partie que la plupart des guides omettent.

| Ce qui se passe | Ce que le service apprend | Ce qui apparaît sur la chaîne |
|---|---|---|
| Vous consultez le site et rédigez des prompts | Rien. Aucun compte ni adresse e-mail | Rien |
| Une adresse de dépôt est générée | Rien | Rien |
| Vous payez **depuis Sapling** | L’adresse de dépôt que vous avez utilisée | Rien. De protégé à protégé |
| Vous payez **depuis Ironwood** | La même chose | **Le montant et la hauteur du bloc** |
| Vous payez **depuis une adresse transparente** | La même chose | Le montant et votre adresse transparente |
| L’un des cas ci-dessus | Votre adresse IP, sauf si vous utilisez Tor ou un VPN | Sans objet |

### Pourquoi le pool compte

L’adresse de dépôt de NanoGPT est une adresse unifiée. Le décodage d’une adresse générée en août 2026 révèle exactement deux récepteurs : **Sapling** et **Orchard**.

Depuis l’activation de la mise à niveau [Ironwood](/zcash-tech/ironwood) le 28 juillet 2026, Orchard ne permet que de dépenser les fonds et aucune nouvelle valeur ne peut y entrer. **Sapling est donc le seul récepteur pouvant réellement recevoir un paiement.**

Ainsi, si votre ZEC se trouve déjà dans Sapling, le paiement est Sapling vers Sapling et rien à son sujet n’est public. Mais si vous avez migré vers Ironwood, le paiement transfère de la valeur d’un pool à un autre, et [le sas comptable](/zcash-tech/the-turnstile) publie le montant et la hauteur du bloc, même si l’expéditeur et le destinataire restent masqués.

Les écrans sont identiques dans les deux cas. Le plus simple est de conserver un petit solde de Sapling pour vos paiements.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Erreurs courantes à éviter

- Déposer des fonds avant d’avoir enregistré un jeton de connexion, puis effacer les cookies
- Envoyer exactement le montant minimum du transfert et recevoir un centime de moins
- Essayer de retirer directement depuis un exchange vers une adresse `u1...`
- Supposer que le paiement est privé sans vérifier depuis quel pool vous avez dépensé vos fonds
- Payer via une connexion ordinaire alors que l’objectif est de ne pas être identifié

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> À lire aussi

- [Ironwood](/zcash-tech/ironwood) - pourquoi le pool qui contient vos fonds a changé
- [Le sas comptable](/zcash-tech/the-turnstile) - ce qui devient public quand la valeur passe d’un pool à l’autre
- [Portefeuilles](/using-zcash/wallets) - les portefeuilles qui sont maintenus
- [ZODL](/zcash-organizations/zodl) - le portefeuille derrière CrossPay

<br/>

## Étape suivante

- [Envoyer de l’argent sans révéler votre identité](/zcash-use-cases/send-money-without-linking-identity)

<br/>
