# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Payez les services d’IA en privé avec des ZEC protégés

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Débutant - 10 min
</span>


NanoGPT accepte directement les ZEC protégés, sans compte ni adresse e-mail, et CrossPay vous permet de payer des services qui n’acceptent pas du tout les ZEC. Ce guide présente les deux possibilités et ce que chacune révèle on-chain.

Payer un abonnement à un service d’IA par carte associe chaque requête que vous saisissez à votre identité légale, et le prestataire de paiement la voit aussi. Payer depuis des ZEC protégés évite cela. Cette solution s’adresse à toute personne qui ne souhaite pas associer un abonnement à un service d’IA à son nom, aux développeurs qui paient des services d’inférence sans carte d’entreprise, et aux personnes vivant dans des pays où les paiements par carte aux services d’IA échouent.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Pourquoi Zcash ?

Un paiement protégé masque l’expéditeur, le destinataire et le montant. Le service reçoit le paiement, et personne qui observe la chaîne ne peut savoir qui a payé ni combien.

Cela n’est vrai que si vous payez **avec** des fonds protégés. Cette page précise dans quels cas c’est vrai et dans quels cas ça ne l’est pas.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Ce dont vous avez besoin

- Des ZEC sur un solde **protégé**
- Un portefeuille capable d’envoyer des fonds à une adresse unifiée. Ce guide pas à pas utilise **Noir Wallet**, une extension de navigateur, pour que toute la procédure se déroule dans une seule fenêtre. Zkool et Zodl fonctionnent de la même manière
- Environ 1 $ pour suivre les étapes

> **Vous partez d’un exchange ?** La plupart des exchanges, y compris Binance, ne permettent de retirer des ZEC que vers des adresses **transparentes**, et n’acceptent pas une adresse `u1...` comme destination. Retirez d’abord les fonds vers votre propre adresse transparente, protégez-les dans votre portefeuille, puis payez depuis le solde protégé.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Possibilité 1 : Payez directement avec NanoGPT

[NanoGPT](https://nano-gpt.com/) propose plus de 200 modèles, dont GPT, Claude, Gemini et des modèles d’image, et accepte nativement les ZEC.

### Étape 1 : Ouvrez le service. Aucune inscription n’est nécessaire

Rendez-vous sur nano-gpt.com et commencez à l’utiliser. Chaque session est anonyme par défaut, et l’application le dit elle-même : *« Vous utilisez déjà NanoGPT en privé. »* Vous n’avez pas besoin de créer un compte ni de fournir une adresse e-mail.

### Étape 2 : Enregistrez d’abord un jeton de connexion

Avant d’ajouter de l’argent, ouvrez **Paramètres**, créez un jeton de connexion, puis rangez-le en lieu sûr.

> **Cette étape protège votre argent.** Un solde anonyme est stocké dans les données locales de votre navigateur. Si vous effacez vos cookies sans avoir enregistré de jeton, votre solde disparaît et aucun compte ne permet de le récupérer. Faites-le avant votre dépôt, et non après.

### Étape 3 : Ajoutez du solde

Ouvrez **Solde**, choisissez **Personnalisé**, puis saisissez un montant. Le minimum est de **0,10 $** et le maximum de 5 000 $. NanoGPT vous indique ce que cela permet d’acheter : environ 12 requêtes GPT 5.5 ou 18 images pour 1 $.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Étape 4 : Choisissez Zcash

Sélectionnez **Monnaies numériques**, puis **Zcash** dans la grille.

Un code QR, une adresse de paiement et un **montant minimum de transfert** en ZEC correspondant au montant choisi s’afficheront. Ce montant est calculé au moment du chargement de la page.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Étape 5 : Envoyez les fonds depuis votre portefeuille

Copiez l’adresse dans votre portefeuille, saisissez le montant et envoyez les fonds. Les frais de réseau s’élèvent à environ **0,00015 ZEC**.

> **Envoyez un peu plus que le minimum.** Le montant indiqué est calculé au chargement de la page, et ZEC peut varier avant la confirmation de votre transaction. Lors des tests, un envoi correspondant exactement au minimum a crédité **0,99 $** au lieu de 1,00 $. Un envoi légèrement supérieur a crédité 1,17 $ pour le même montant nominal de 1 $, car NanoGPT crédite le montant réellement envoyé.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Étape 6 : Attendez environ 30 secondes

Votre portefeuille indiquera d’abord que la transaction est en attente, puis qu’elle est en cours de confirmation. NanoGPT crédite le solde dès la **première confirmation** : vous n’avez donc pas besoin d’attendre les trois confirmations.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Le solde s’affiche et vous pouvez l’utiliser immédiatement.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Possibilité 2 : Les services qui n’acceptent pas les ZEC

La plupart des services d’IA n’acceptent pas les ZEC. **Venice.ai** et **OpenRouter** acceptent tous deux les USDC à la place, et OpenRouter vous permet de choisir la chaîne utilisée pour le règlement au moment du paiement.

Pour ces services, utilisez **CrossPay** dans [Zodl](/zcash-organizations/zodl). Vous dépensez des ZEC protégés et le destinataire est payé dans l’actif demandé, en passant par NEAR Intents, sans exchange centralisé ni vérification d’identité.

1. Obtenez l’adresse de paiement du service, ainsi que l’actif et la chaîne qu’il attend, par exemple USDC sur Base
2. Ouvrez Zodl et choisissez **CrossPay**
3. Saisissez cette adresse, sélectionnez l’actif demandé par le service et indiquez le montant
4. Envoyez les fonds depuis votre solde protégé

Vos ZEC quittent le pool protégé. Le service voit arriver un paiement ordinaire en USDC et ne sait jamais qu’il provenait de ZEC.

> L’étape d’échange est visible sur la chaîne de destination : le paiement en USDC lui-même est donc aussi public que n’importe quel autre paiement en USDC. Ce qui reste privé, c’est le côté Zcash et le lien entre les deux.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Ce qui est révélé à chaque étape

C’est la partie que la plupart des guides omettent.

| Ce qui se passe | Ce que le service apprend | Ce qui apparaît sur la chaîne |
|---|---|---|
| Navigation et requêtes | Rien. Aucun compte, aucune adresse e-mail | Rien |
| Une adresse de dépôt est attribuée | Rien | Rien |
| Vous payez **depuis Sapling** | L’adresse de dépôt que vous avez utilisée | Rien. D’un pool protégé à un autre |
| Vous payez **depuis Ironwood** | La même chose | **Le montant et la hauteur du bloc** |
| Vous payez **depuis une adresse transparente** | La même chose | Le montant et votre adresse t |
| L’un des cas ci-dessus | Votre adresse IP, sauf si vous utilisez Tor ou un VPN | Sans objet |

### Pourquoi le pool est important

L’adresse de dépôt de NanoGPT est une adresse unifiée. Le décodage d’une adresse attribuée en août 2026 montre exactement deux récepteurs : **Sapling** et **Orchard**.

Depuis l’activation de la mise à niveau [Ironwood](/zcash-tech/ironwood) le 28 juillet 2026, Orchard ne permet que de dépenser des fonds et aucune nouvelle valeur ne peut y entrer. Il ne reste donc que **Sapling comme seul récepteur où un paiement peut réellement arriver**.

Ainsi, si vos ZEC se trouvent déjà dans Sapling, le paiement reste Sapling dans Sapling et rien n’est public à son sujet. Mais si vous êtes passé à Ironwood, le paiement fait passer de la valeur d’un pool à un autre, et [le sas comptable](/zcash-tech/the-turnstile) publie le montant et la hauteur du bloc, même si l’expéditeur et le destinataire restent cachés.

Les écrans sont identiques dans les deux cas. Conserver un petit solde de Sapling pour les paiements est la solution la plus simple.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Erreurs courantes à éviter

- Déposer des fonds avant d’avoir enregistré un jeton de connexion, puis effacer les cookies
- Envoyer exactement le montant minimum de transfert et recevoir un centime de moins
- Essayer de retirer directement depuis un exchange vers une adresse `u1...`
- Supposer que le paiement est privé sans vérifier depuis quel pool vous avez dépensé les fonds
- Payer via une connexion ordinaire alors que l’objectif est précisément de ne pas être identifié

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> À lire aussi

- [Ironwood](/zcash-tech/ironwood) - pourquoi le pool où se trouvent vos fonds a changé
- [Le sas comptable](/zcash-tech/the-turnstile) - ce qui devient public lorsque la valeur passe d’un pool à un autre
- [Portefeuilles](/using-zcash/wallets) - quels portefeuilles sont maintenus
- [ZODL](/zcash-organizations/zodl) - le portefeuille derrière CrossPay

<br/>

## Étape suivante

- [Envoyer de l’argent sans révéler votre identité](/zcash-use-cases/send-money-without-linking-identity)

<br/>
