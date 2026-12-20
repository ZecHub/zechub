<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# La fongibilité, expliquée simplement

## En bref

- La monnaie est **fongible** lorsque chaque unité a exactement la même valeur que toutes les autres.
- Un billet de 10 $ vaut 10 $, quoi qu’il lui soit arrivé avant d’arriver dans votre poche.
- Sur une blockchain entièrement publique, chaque pièce porte tout son historique, et une liste noire peut suivre cette trace.
- **Protégé ZEC** conserve cet historique chiffré. Une liste noire n’a aucune trace à suivre : une note protégée ZEC vaut donc n’importe quelle autre.
- Transparent ZEC conserve une trace publique, comme Bitcoin. La fongibilité vient du pool protégé.

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](/content-images/blacklist-needs-a-trail.webp)

## À qui s’adresse cette page

- Aux personnes qui découvrent le terme « monnaie axée sur la confidentialité » et se demandent pourquoi la confidentialité compte dans les paiements du quotidien
- À toute personne qui a déjà entendu parler de « pièces contaminées »
- Aux auteurs et aux modérateurs qui ont besoin d’une page courte à partager

<br/>

## Une idée de 1758

En 1758, un aubergiste anglais nommé Miller accepta un billet de banque en paiement de la part d’un client. Le billet avait été volé dans le courrier. Lorsque Miller le présenta à la Banque d’Angleterre, un employé nommé Race refusa de le rembourser.

L’affaire fut portée devant Lord Mansfield à la Court of King's Bench, qui trancha en faveur de Miller. Une personne qui reçoit de l’argent de bonne foi, dans le cadre d’un échange équitable, en est propriétaire. Le propriétaire initial ne peut pas le lui reprendre.

La raison de Mansfield était pragmatique. Si un billet pouvait être repris à cause de son passé, personne ne pourrait en accepter un sans risque et le commerce en souffrirait. La monnaie fonctionne parce que vous n’avez jamais à rechercher où elle est passée. C’est la fongibilité, un principe qui fait partie du droit depuis plus de 260 ans.

<br/>

## Une liste noire a besoin d’une trace

Bitcoin et Ethereum consignent chaque transfert dans un registre public. N’importe qui peut suivre une pièce et retracer toutes les adresses de portefeuille par lesquelles elle est passée. Les exchanges et les sociétés d’analyse utilisent cette trace pour évaluer les pièces en fonction de leur passé. Une pièce qui est passée près d’une adresse signalée peut être gelée ou refusée, alors que son propriétaire actuel n’a peut-être rien fait de mal.

<br/>

## Des inconnus peuvent contaminer votre portefeuille

En août 2022, le Trésor américain sanctionna Tornado Cash, un outil de mixage sur Ethereum. Le lendemain, un utilisateur anonyme envoya 0,1 ETH depuis Tornado Cash vers plus de 600 portefeuilles publics, dont ceux de Jimmy Fallon, du PDG de Coinbase, Brian Armstrong, et du fondateur de TRON, Justin Sun. Personne n’avait demandé ces pièces.

L’application de prêt Aave vérifiait les portefeuilles sur son site Web, et ce contrôle signalait tous les portefeuilles ayant reçu des pièces de Tornado Cash. Justin Sun découvrit que son adresse y était bloquée. Aave corrigea les paramètres en quelques jours.

Le Trésor leva les sanctions visant Tornado Cash en mars 2025, après qu’une cour d’appel américaine eut conclu qu’elles dépassaient ses pouvoirs. La leçon demeure : sur un registre public, un inconnu peut associer un historique à votre argent sans votre permission.

<br/>

## Aucune trace à signaler

Lorsque vous payez d’une adresse protégée à une autre, l’expéditeur, le destinataire et le montant sont chiffrés sur la blockchain. Le réseau vérifie chaque paiement au moyen de [preuves à divulgation nulle de connaissance](/zcash-tech/zk-snarks). Il confirme que les calculs sont corrects et qu’aucune pièce n’est apparue de nulle part. Les personnes extérieures apprennent qu’un paiement valide a eu lieu. Elles ne voient jamais d’où viennent les pièces.

Une liste noire fonctionne en suivant le passé d’une pièce. Les notes protégées ZEC n’ont pas de passé public à suivre : personne ne peut donc déclarer une pièce « propre » ou « sale » en se fondant sur son historique. Une technique de poussiérage comme celle de 2022 perd son intérêt, puisque les personnes extérieures ne peuvent pas voir ce qui est arrivé dans votre portefeuille. Chaque note protégée ZEC ressemble à toutes les autres notes protégées ZEC. C’est la règle de 1758 de Mansfield, reconstruite grâce aux mathématiques.

Cela protège les pièces. Les règles applicables aux personnes et aux entreprises restent les mêmes, et les exchanges continuent de vérifier l’identité de leurs clients.

Vous gardez aussi la possibilité de montrer votre propre historique quand vous le souhaitez. Une [clé pour lecture seule](/zcash-tech/viewing-keys) permet à un comptable ou à un service des impôts de consulter vos paiements sans pouvoir les dépenser.

<br/>

## Ce que les débutants oublient

Zcash possède deux types d’adresses. Les adresses transparentes (`t`) fonctionnent comme celles de Bitcoin : chaque pièce qui y est envoyée conserve une trace publique. La fongibilité se trouve dans le [pool protégé](/using-zcash/shielded-pools).

ZEC acheté sur un exchange arrive souvent à une adresse transparente. Protégez-le d’abord : il circulera ensuite sans historique visible.

<br/>

## Mise en pratique

1. Choisissez un portefeuille dans la [liste des portefeuilles](/using-zcash/wallets) qui prend en charge les adresses protégées.
2. Recevez des ZEC sur une adresse protégée (`z`) ou unifiée (`u`).
3. Si des ZEC arrivent sur une adresse `t` transparente, protégez-les avant de les dépenser.
4. Payez les autres à leurs adresses protégées, afin que les deux parties préservent leur confidentialité.

<br/>

## Ressources

- [Miller v Race (1758) 1 Burr 452, jugement](https://vlex.co.uk/vid/miller-v-race-803121617)
- [CoinDesk : Quelqu’un s’en prend aux célébrités en leur envoyant des ETH depuis Tornado Cash (août 2022)](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block : Aave affirme que la censure on-chain d’adresses de portefeuille nécessiterait un consensus de la DAO (août 2022)](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [Trésor américain : Tornado Cash retiré de la liste (mars 2025)](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## Pages connexes

- [Qui peut voir votre Zcash payment ?](/start-here/who-can-see-your-zcash-payment)
- [Pools protégés](/using-zcash/shielded-pools)
- [Clés pour lecture seule](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [Portefeuilles](/using-zcash/wallets)
