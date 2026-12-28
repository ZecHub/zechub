<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Creators_and_Tips.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Outils pour les créateurs

Deux outils communautaires permettent aux créateurs d’être rémunérés en ZEC sans dévoiler leurs revenus. Zcash.me publie un profil avec votre adresse, et TIPZ permet à vos fans de vous envoyer des pourboires dans d’autres cryptomonnaies tandis que vous recevez des ZEC protégés. Ces deux projets sont gérés par des tiers : vérifiez donc les sites vous-même avant d’envoyer des fonds.

## En bref

| | Zcash.me | TIPZ |
|---|---|---|
| **Description** | Annuaire de profils Zcash vérifiés | Lien privé pour recevoir des pourboires |
| **Site web** | [zcash.me](https://zcash.me/) | [tipz.cash](https://tipz.cash/) |
| **Compte X** | [@zcashme](https://x.com/zcashme) | [@tipz_cash](https://x.com/tipz_cash) |
| **Votre lien** | `zcash.me/[username]` | `tipz.cash/@[username]` |
| **Qui paie** | L’expéditeur utilise son propre portefeuille et envoie ZEC | Votre fan paie en ETH, USDC, USDT ou SOL, convertis en ZEC |
| **Frais de la plateforme** | Aucun indiqué | 0 % de frais de plateforme |

## Zcash.me

Zcash.me est un annuaire de profils, un « Linktree pour Zcash ». Chaque profil affiche un nom, une courte biographie, des liens vers les réseaux sociaux et une adresse unifiée à copier, ainsi qu’un badge de vérification pour les comptes confirmés.

### Créer un profil

1. Ouvrez [zcash.me](https://zcash.me/) et choisissez **Rejoindre**.
2. Choisissez un nom d’utilisateur, puis ajoutez une biographie et une photo de profil.
3. Collez votre adresse unifiée (`u1...`). Utilisez un destinataire protégé pour préserver la confidentialité des paiements.
4. Associez votre compte X et vos autres profils pour obtenir le badge de vérification.
5. Partagez votre lien, `zcash.me/[yourusername]`.

## TIPZ

TIPZ est un protocole privé de pourboires destiné aux créateurs. Vos fans ouvrent votre lien, choisissent un montant et peuvent ajouter un mémo chiffré. Ils peuvent payer en ETH, USDC, USDT ou SOL, et le paiement est acheminé et converti afin que vous receviez des ZEC protégés.

| Moyen de paiement du fan | Réseau |
|---|---|
| ETH | Ethereum |
| USDC, USDT | Plusieurs chaînes |
| SOL | Solana |
| ZEC | Zcash directement |

Voici ce que le projet annonce :

- **Aucuns frais de plateforme**, et les pourboires ne sont pas dépositaires : les fonds sont envoyés vers votre propre portefeuille.
- **Versement protégé**, pour que votre solde et vos revenus ne soient pas visibles on-chain.
- **Mémos privés** qui accompagnent le pourboire.
- **Aucune vérification KYC** et aucun compte susceptible d’être suspendu.

Selon le site, la conversion s’effectue aux taux du marché et le règlement prend quelques minutes. Des frais de réseau et de pont peuvent néanmoins s’appliquer au fan.

## Comment les pourboires sont acheminés

Un pot à pourboires posé sur le comptoir d’un café est en verre : tout le monde voit qui y a glissé une pièce et à quel point il est rempli. Une adresse protégée est une boîte aux lettres verrouillée avec une fente. Les fans y glissent une pièce et un message, et seul son propriétaire peut ouvrir la boîte. TIPZ ajoute un bureau de change à l’entrée : un fan peut donc arriver avec des ETH ou des SOL, et ce qui atterrit dans la boîte aux lettres, ce sont des ZEC.

```
Fan (ETH / USDC / USDT / SOL)  ->  TIPZ routing and conversion  ->  Your shielded ZEC address
```

## Pages connexes

- [Adresses unifiées](/using-zcash/unified-addresses) : l’adresse `u1...` demandée par les deux outils.
- [Portefeuilles](/using-zcash/wallets) : choisissez un portefeuille pour recevoir des pourboires protégés.
- [Mémos](/using-zcash/memos) : comment un mémo privé accompagne un paiement protégé.
- [URI de demande de paiement](/using-zcash/payment-request-uris) : un lien `zcash:` ou un code QR qui demande un montant précis.
- [Processeurs de paiement](/using-zcash/payment-processors) : des outils pour vendre des biens et des services contre des ZEC.
