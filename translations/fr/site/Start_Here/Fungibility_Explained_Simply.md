<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# La fongibilité, expliquée simplement

## En bref

- La monnaie est **fongible** lorsque chaque unité a exactement la même valeur que toutes les autres.
- Un billet de 10 $ vaut 10 $, quoi qu’il lui soit arrivé avant d’arriver dans votre poche.
- Sur une blockchain entièrement publique, chaque pièce porte tout son historique, et une liste noire peut suivre cette trace.
- Le **protégé ZEC** conserve cet historique chiffré. Une liste noire n’a aucune trace à suivre, donc un ZEC protégé équivaut à tout autre.
- Le ZEC transparent conserve une trace publique comme Bitcoin. La fongibilité vient du pool protégé.

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](/content-images/blacklist-needs-a-trail.webp)

## À qui s’adresse cette page

- Aux personnes qui découvrent le sujet, entendent parler de « monnaie privée » et se demandent pourquoi la confidentialité compte pour l’argent du quotidien
- À toute personne qui a déjà rencontré l’expression « jetons entachés »
- Aux rédacteurs et aux modérateurs qui ont besoin d’une courte page à partager

<br/>

## Une idée qui date de 1758

En 1758, un aubergiste anglais nommé Miller accepta un billet de banque d’un client en paiement. Le billet avait été volé dans le courrier. Lorsque Miller le présenta à la Banque d’Angleterre, un employé nommé Race refusa de le rembourser.

L’affaire fut portée devant Lord Mansfield, à la Cour du Banc du Roi, qui trancha en faveur de Miller. Une personne qui reçoit de l’argent honnêtement, dans le cadre d’un échange équitable, en est propriétaire. Le propriétaire d’origine ne peut pas le lui reprendre.

La raison de Mansfield était pratique. Si l’on pouvait récupérer un billet de banque à cause de son passé, personne ne pourrait l’accepter en toute sécurité et le commerce en pâtirait. L’argent fonctionne parce que vous n’avez jamais à chercher où il est passé. C’est cela, la fongibilité, un principe inscrit dans la loi depuis plus de 260 ans.

<br/>

## Une liste noire a besoin d’une piste

Bitcoin et Ethereum enregistrent chaque transfert dans un registre public. N’importe qui peut suivre un jeton à travers tous les portefeuilles qu’il a touchés. Les exchanges et les entreprises d’analyse utilisent cette piste pour attribuer une note aux jetons en fonction de leur passé. Un jeton qui est passé près d’une adresse signalée peut être gelé ou refusé, même si son propriétaire actuel n’a rien fait de mal.

<br/>

## Des inconnus peuvent entacher votre portefeuille

En août 2022, le Trésor américain a sanctionné Tornado Cash, un outil de mixage sur Ethereum. Le lendemain, une personne anonyme a envoyé 0,1 ETH depuis Tornado Cash vers plus de 600 portefeuilles publics, dont ceux de Jimmy Fallon, du PDG de Coinbase, Brian Armstrong, et du fondateur de TRON, Justin Sun. Personne n’avait demandé ces jetons.

L’application de prêt Aave effectuait une vérification des portefeuilles sur son site Web. Cette vérification signalait tous les portefeuilles ayant reçu des jetons de Tornado Cash. Justin Sun a découvert que son adresse y était bloquée. Aave a corrigé les paramètres en quelques jours.

Le Trésor a levé les sanctions contre Tornado Cash en mars 2025, après qu’une cour d’appel américaine a estimé qu’elles outrepassaient ses pouvoirs. La leçon, elle, est restée : sur un registre public, un inconnu peut associer un historique à votre argent sans votre permission.

<br/>

## Aucune piste à signaler

Lorsque vous effectuez un paiement d’une adresse protégée vers une autre, l’expéditeur, le destinataire et le montant sont chiffrés sur la blockchain. Le réseau vérifie chaque paiement au moyen de [preuves à divulgation nulle de connaissance](/zcash-tech/zk-snarks). Il confirme que les chiffres sont cohérents et qu’aucun jeton n’est apparu de nulle part. Les personnes extérieures apprennent qu’un paiement valide a eu lieu. Elles ne voient jamais d’où viennent les jetons.

Une liste noire fonctionne en suivant le passé d’un jeton. Le ZEC protégé n’a aucun passé public à suivre : personne ne peut donc marquer un jeton comme « propre » ou « sale » selon son historique. Une tactique de dépoussiérage comme celle de 2022 perd tout son intérêt, puisque les personnes extérieures ne peuvent pas voir ce qui est arrivé dans votre portefeuille. Chaque ZEC protégé ressemble à tous les autres ZEC protégés. C’est la règle de Mansfield de 1758, reconstruite avec des mathématiques.

Cela protège les jetons. Les règles applicables aux personnes et aux entreprises restent les mêmes, et les exchanges continuent de vérifier l’identité de leurs clients.

Vous gardez aussi la possibilité de montrer votre propre historique lorsque vous le souhaitez. Une [clé pour lecture seule](/zcash-tech/viewing-keys) permet à un comptable ou à un service des impôts de lire vos paiements sans pouvoir les dépenser.

<br/>

## Ce que les débutants oublient

Zcash possède deux types d’adresses. Les adresses transparentes (`t`) fonctionnent comme celles de Bitcoin : chaque jeton qui y est envoyé conserve une piste publique. La fongibilité se trouve dans le [pool protégé](/using-zcash/shielded-pools).

Les ZEC achetés sur un exchange arrivent souvent sur une adresse transparente. Protégez-les d’abord, puis ils circuleront sans passé visible.

<br/>

## Mise en pratique

1. Choisissez un portefeuille dans la [liste des portefeuilles](/using-zcash/wallets) qui prend en charge les adresses protégées.
2. Recevez des ZEC sur une adresse protégée (`z`) ou unifiée (`u`).
3. Si des ZEC arrivent sur une adresse `t` transparente, protégez-les avant de les dépenser.
4. Effectuez vos paiements vers les adresses protégées des autres personnes afin que les deux parties préservent leur confidentialité.

(Paiements Zcash = « Zcash payment » : chaque paiement effectué depuis une adresse protégée.)

<br/>

## Ressources

- [Miller c. Race (1758), 1 Burr 452, résumé de l’affaire](https://swarb.co.uk/miller-v-race-1758/)
- [CoinDesk : Quelqu’un harcèle des célébrités en leur envoyant de l’ETH depuis Tornado Cash (août 2022)](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block : Aave affirme que censurer une adresse de portefeuille on-chain nécessiterait le consensus de la DAO (août 2022)](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [Trésor américain : Tornado Cash retiré de la liste (mars 2025)](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## Pages associées

- [Qui peut voir votre paiement en Zcash ? (Zcash payment)](/start-here/who-can-see-your-zcash-payment)
- [Pools protégés](/using-zcash/shielded-pools)
- [Clés pour lecture seule](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [Portefeuilles](/using-zcash/wallets)
