<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/New_User_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Guide pour les nouveaux utilisateurs


Vous découvrez Zcash ? Ce guide vous accompagne de vos premiers pas jusqu’à votre premier paiement privé. Il s’adresse aux personnes qui n’ont jamais détenu de ZEC, et chaque étape renvoie vers une page plus détaillée si vous souhaitez en savoir plus.

## Le parcours en un coup d’œil

<div className="hidden md:block">

| Étape | Ce que vous faites | Pourquoi c’est important |
| --- | --- | --- |
| 1. Acheter ZEC | Obtenez ZEC auprès d’un exchange ou d’un service d’échange | Vous avez besoin de cette monnaie pour utiliser le réseau |
| 2. Configurer un portefeuille | Installez un portefeuille protégé et sauvegardez sa phrase de récupération | Vous détenez les clés, pas l’exchange |
| 3. Retirer | Envoyez vos ZEC de l’exchange vers votre portefeuille | Vos pièces sont désormais sous votre contrôle |
| 4. Envoyer un paiement | Effectuez une petite transaction protégée | Vous vérifiez que tout fonctionne |
| 5. Rejoindre la communauté | Posez vos questions sur le forum ou sur Discord | Vous obtenez de l’aide auprès d’autres utilisateurs |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**1. Acheter ZEC**

Obtenez ZEC auprès d’un exchange ou d’un service d’échange

*Pourquoi c’est important :* Vous avez besoin de cette monnaie pour utiliser le réseau

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**2. Configurer un portefeuille**

Installez un portefeuille protégé et sauvegardez sa phrase de récupération

*Pourquoi c’est important :* Vous détenez les clés, pas l’exchange

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**3. Retirer**

Envoyez vos ZEC de l’exchange vers votre portefeuille

*Pourquoi c’est important :* Vos pièces sont désormais sous votre contrôle

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**4. Envoyer un paiement**

Effectuez une petite transaction protégée

*Pourquoi c’est important :* Vous vérifiez que tout fonctionne

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**5. Rejoindre la communauté**

Posez vos questions sur le forum ou sur Discord

*Pourquoi c’est important :* Vous obtenez de l’aide auprès d’autres utilisateurs

</div>

</div>

Vous n’avez pas besoin d’acheter un ZEC entier. ZEC est divisible : vous pouvez donc commencer par une fraction.

## 1. Acheter ZEC

Pour utiliser le réseau Zcash, vous avez besoin de sa monnaie, ZEC. Choisissez un exchange dans la [liste des exchanges](/using-zcash/custodial-exchanges), ou consultez la page [Acheter ZEC](/using-zcash/buying-zec) pour découvrir les services d’échange et d’autres moyens de vous en procurer.

Les pays pris en charge, les frais et les options de retrait varient selon le service et évoluent au fil du temps. Consultez donc le site du service avant d’acheter. Commencez par un petit montant.

## 2. Configurer un portefeuille

Un exchange détient vos pièces pour vous. Un portefeuille que vous contrôlez les détient vous-même, d’où l’expression « pas vos clés, pas vos pièces ». Cet [article de Ledger](https://www.ledger.com/academy/not-your-keys-not-your-coins-why-it-matters) explique ce principe.

Choisissez un **portefeuille protégé**, car les portefeuilles protégés vous offrent la confidentialité qui distingue ZEC. La page [Portefeuilles](/using-zcash/wallets) les compare tous en fonction de l’appareil, des fonctionnalités et du statut. Voici quelques options pour commencer :

![mobile](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

Cette vidéo présente les portefeuilles protégés :

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Zcash Shielded Wallets Explained"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

### Sauvegarder votre phrase de récupération

Lorsque le portefeuille vous demande de sauvegarder une **phrase de récupération**, écrivez-la sur papier et conservez-la hors ligne.

- Toute personne qui possède la phrase peut prendre vos fonds, et personne ne peut la récupérer à votre place.
- Ne la communiquez jamais et ne la conservez jamais sous forme de capture d’écran ou dans une note sur le cloud.
- Vérifiez que la phrase que vous avez écrite est correcte avant de déposer de l’argent dans le portefeuille.

## 3. Retirer ZEC vers votre portefeuille

Ouvrez votre portefeuille, copiez son adresse de réception et collez-la dans le formulaire de retrait de l’exchange. Vérifiez les premiers et les derniers caractères de l’adresse avant de confirmer.

L’adresse que vous utilisez détermine le degré de confidentialité du retrait :

<div className="hidden md:block">

| Adresse | Description | Que faire |
| --- | --- | --- |
| Protégée ou unifiée | Masque le destinataire et le montant on-chain | Utilisez-la chaque fois que l’exchange l’accepte |
| Transparente | Publique, comme une adresse Bitcoin | Utilisez-la uniquement si l’exchange l’exige, puis protégez les fonds depuis votre portefeuille après leur réception |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Protégée ou unifiée**

Masque le destinataire et le montant on-chain

*Que faire :* Utilisez-la chaque fois que l’exchange l’accepte

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparente**

Publique, comme une adresse Bitcoin

*Que faire :* Utilisez-la uniquement si l’exchange l’exige, puis protégez les fonds depuis votre portefeuille après leur réception

</div>

</div>

Commencez par un petit retrait, attendez qu’il arrive, puis envoyez le reste.

Cette vidéo présente les étapes à suivre. Elle utilise l’ancien nom du portefeuille, Zashi, qui s’appelle maintenant ZODL.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zashi: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 4. Envoyer une transaction protégée

Une fois que ZEC se trouve dans votre portefeuille, vous pouvez envoyer un paiement protégé. Une transaction protégée masque l’expéditeur, le destinataire et le montant. Commencez par un petit montant test, vérifiez qu’il est arrivé, puis envoyez des montants plus importants. La page [Transactions](/using-zcash/transactions) explique comment envoyer et recevoir.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/tEfQaYPV0UE"
    title="Useful Tips when using Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 5. Rejoindre la communauté

Le [ZcashForum communautaire](https://forum.zcashcommunity.com/) est l’endroit où la communauté discute de tout ce qui concerne Zcash. Il existe également un serveur [Discord](https://discord.gg/zcash). Les conversations peuvent devenir techniques, mais les nouveaux venus sont les bienvenus et vous pouvez poser vos questions.

## Erreurs fréquentes

- **Laisser ZEC sur l’exchange.** L’exchange détient les clés. Retirez vos fonds vers votre propre portefeuille.
- **Perdre la phrase de récupération.** Sans elle, il est impossible de récupérer vos fonds. Ne la communiquez jamais et ne la conservez pas sous forme de capture d’écran.
- **Envoyer un montant important pour le premier paiement.** Envoyez d’abord un petit montant et vérifiez qu’il est arrivé.
- **Envoyer par erreur des fonds vers une adresse transparente.** Les paiements transparents sont publics. Utilisez une adresse protégée ou unifiée si vous souhaitez préserver votre confidentialité.
- **Laisser des fonds sur une adresse transparente.** Protégez-les dès leur arrivée.

## Pour aller plus loin

- [ZcashNotions de base](/start-here/what-is-zec-and-zcash) : ce que sont ZEC et Zcash avant de commencer
- [Pools protégés](/using-zcash/shielded-pools) : pourquoi les transactions protégées sont importantes
- [Adresses unifiées](/zcash-tech/unified-addresses) : une adresse pour plusieurs types de destinataires
- [Clés pour lecture seule](/zcash-tech/viewing-keys) : partager l’historique des transactions sans renoncer au contrôle des dépenses

## Pages connexes

- [Acheter ZEC](/using-zcash/buying-zec) : moyens d’acquérir ZEC
- [Portefeuilles](/using-zcash/wallets) : comparer tous les portefeuilles Zcash selon leurs fonctionnalités et leur plateforme
- [Transactions](/using-zcash/transactions) : comment envoyer et recevoir ZEC en toute confidentialité
