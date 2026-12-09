<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Qui peut voir votre Zcash Payment ?

## La première chose à comprendre

Sur la plupart des blockchains, vous n’avez pas le choix. Tout ce que vous envoyez est public, pour toujours, et visible par tous.

Zcash vous laisse choisir. Et ce choix se fait deux fois : **une fois lorsque vous choisissez l’adresse à laquelle envoyer vos fonds, et une fois lorsque vous décidez qui reçoit une clé pour lire votre historique.**

L’image ci-dessous illustre ces deux choix.

![Zcash key types and what a block explorer can see for each of the four transaction paths](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## Premier choix : quelle adresse

Chaque Zcash payment passe d’une adresse à une autre, et chacune peut être transparente ou protégée. Cela donne quatre possibilités, qui ne révèlent pas toutes la même quantité d’informations.

<div className="hidden md:block">

| De | Vers | Expéditeur | Destinataire | Montant |
| --- | --- | --- | --- | --- |
| Transparente | Transparente | Public | Public | Public |
| Transparente | Protégée | Public | Caché | Public |
| Protégée | Transparente | Caché | Public | Public |
| Protégée | Protégée | Caché | Caché | Caché |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**De transparente à transparente**

Expéditeur : Public

Destinataire : Public

Montant : Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**De transparente à protégée**

Expéditeur : Public

Destinataire : Caché

Montant : Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**De protégée à transparente**

Expéditeur : Caché

Destinataire : Public

Montant : Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**De protégée à protégée**

Expéditeur : Caché

Destinataire : Caché

Montant : Caché

</div>

</div>

Les frais sont publics dans tous les cas.

Le principe est plus simple qu’il n’y paraît : **tout ce qui touche une adresse transparente devient public.** Un paiement qui reste dans le pool protégé du début à la fin ne révèle rien d’autre que les frais.

C’est particulièrement important lorsque vous retirez des fonds d’un exchange. De nombreux exchanges n’envoient des fonds qu’à des adresses transparentes : le retrait est donc public. Protégez vous-même les fonds dès leur arrivée, avant de les dépenser.

Pour en savoir plus sur ce qu’un explorateur peut lire exactement, consultez [Ce qu’un explorateur de blocs peut voir](/zcash-tech/what-a-block-explorer-can-see).

---

## Deuxième choix : qui reçoit une clé

Une confidentialité que vous ne pouvez jamais lever n’est pas utile. Vous devrez parfois prouver quelque chose à un comptable, à un auditeur ou à l’administration fiscale. Zcash vous permet de le faire sans vous demander de renoncer au contrôle de vos fonds.

<div className="hidden md:block">

| Clé | Ce qu’elle permet de faire | Qui la reçoit |
| --- | --- | --- |
| **Clé de dépense** | Permet de tout voir et de déplacer les fonds. C’est l’argent. | Personne. Elle reste avec vous et n’est jamais partagée, quelle qu’en soit la raison. |
| **Full Viewing Key** | Lecture seule. Affiche les activités entrantes et sortantes ainsi que les soldes, mais ne permet pas de dépenser le moindre zatoshi. | Un auditeur ou un comptable. |
| **Incoming Viewing Key** | Plus limitée encore : affiche uniquement les paiements reçus. | Un exchange ou un commerçant qui doit confirmer la réception d’un dépôt, tandis que la clé de dépense reste sur un appareil matériel qui n’est jamais connecté à Internet. |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Clé de dépense**

Permet de tout voir et de déplacer les fonds. C’est l’argent.

*Qui la reçoit :* Personne. Elle reste avec vous et n’est jamais partagée, quelle qu’en soit la raison.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

Lecture seule. Affiche les activités entrantes et sortantes ainsi que les soldes, mais ne permet pas de dépenser le moindre zatoshi.

*Qui la reçoit :* Un auditeur ou un comptable.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

Plus limitée encore : affiche uniquement les paiements reçus.

*Qui la reçoit :* Un exchange ou un commerçant qui doit confirmer la réception d’un dépôt, tandis que la clé de dépense reste sur un appareil matériel qui n’est jamais connecté à Internet.

</div>

</div>

L’ordre compte. Donnez la clé la plus limitée qui permet d’accomplir la tâche, et non la clé la plus large dont vous disposez.

---

## Ce que les débutants ne remarquent pas

**Une clé pour lecture seule ne peut pas être révoquée.** Il n’existe pas de bouton « Annuler le partage ». Une fois qu’une personne possède cette clé, elle peut lire cette adresse aussi longtemps qu’elle existe. Si vous devez lui couper l’accès, transférez vos fonds vers une nouvelle adresse.

**Les frais sont publics, même pour un paiement entièrement protégé.** Le montant est caché, mais pas les frais.

**Une information publique le reste pour toujours.** Tout ce que la chaîne affiche aujourd’hui sera encore visible dans 20 ans. Vous ne pouvez pas décider de protéger un paiement *après* l’avoir envoyé.

---

## Passez à la pratique

- Utilisez un portefeuille qui protège les fonds par défaut, comme [ZODL](https://zodl.com) ou [Zingo!](https://www.zingolabs.org/).
- Protégez les fonds dès leur arrivée depuis un exchange, avant de les dépenser.
- Envoyez vos paiements vers des adresses protégées chaque fois que le destinataire en accepte une.
- Avant de partager une clé pour lecture seule, demandez-vous quelle est la clé la plus limitée qui répond à la question posée.

---

## Ressources

- [Explication des clés pour lecture seule (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [Divulgation sélective et clés pour lecture seule (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310 : Clés pour lecture seule](https://zips.z.cash/zip-0310)
- [Fonctionnement de la technologie Zcash](https://z.cash/technology/)

## Pages connexes

- [Zcash : les bases](/start-here/what-is-zec-and-zcash)
- [Zcash : guide pour les nouveaux utilisateurs](/start-here/new-user-guide)
- [Ce qu’un explorateur de blocs peut voir](/zcash-tech/what-a-block-explorer-can-see)
- [Clés pour lecture seule](/zcash-tech/viewing-keys)
- [Transactions](/using-zcash/transactions)

---

*Si vous souhaitez ajouter des modifications à cette page wiki ou en suggérer, rendez-vous sur le dépôt [ZecHub GitHub](https://github.com/ZecHub/zechub) et soumettez une pull request.*
