# Le sas comptable

## En bref

- Le sas comptable est une règle publique de comptabilité qui suit la valeur qui entre dans chaque pool protégé et qui en sort
- Il permet à chacun de vérifier qu’un pool ne verse jamais plus que ce qu’il a reçu, même si les transactions qui s’y déroulent sont privées
- Cela protège l’offre de ZEC contre un bug caché, car des pièces contrefaites ne peuvent pas sortir d’un pool sans fausser le compte
- Les paiements au sein d’un pool restent privés. Une transaction qui déplace ZEC d’un pool à un autre indique le montant déplacé
- La migration de Orchard vers Ironwood passe par le sas comptable : les soldes publics des pools indiquent donc la valeur déplacée

## Le défi

Les Zcash protégés masquent les montants, les expéditeurs et les destinataires. C’est là tout l’intérêt de la confidentialité. Mais cela soulève une question épineuse : si personne ne peut voir à l’intérieur du pool protégé, comment savoir si le montant total de ZEC est correct ? Comment vérifier des fonds que vous ne pouvez pas voir ?

Si un bug permettait un jour à quelqu’un de fabriquer des pièces dans un pool protégé, cette contrefaçon serait masquée par la même confidentialité qui protège les utilisateurs honnêtes. Sans mécanisme de protection, cette incertitude ébranlerait la confiance dans l’ensemble de l’offre. Le sas comptable est le mécanisme de protection qui résout ce problème.

## Qu’est-ce que le sas comptable ?

Imaginez chaque pool protégé comme une pièce dotée d’une seule porte, dont les passages sont comptabilisés. Chaque fois que de la valeur entre dans le pool depuis l’extérieur ou en sort pour aller ailleurs, elle franchit cette porte et est comptabilisée publiquement. Les transactions qui se déroulent dans la pièce restent privées, mais le total cumulé à la porte est visible de tous.

La règle est simple : un pool ne peut jamais laisser sortir plus de valeur qu’il n’en a reçu. Les nœuds rejettent tout bloc qui ferait passer le solde d’un pool sous zéro. On connaît à tout moment le montant supposé se trouver dans un pool, car il correspond simplement au total des entrées moins celui des sorties. Ce décompte public constitue le sas comptable.

## Comment ça fonctionne

Zcash a connu plusieurs pools protégés au fil de son histoire, notamment Sprout, Sapling et Orchard. La valeur circule entre la chaîne transparente et ces pools, et parfois entre les pools eux-mêmes. Le sas comptable surveille ces mouvements :

1. Lorsque ZEC entre dans un pool protégé, le montant est ajouté au solde public de ce pool
2. Lorsque ZEC sort d’un pool, le montant en est soustrait
3. Le réseau rejette tout bloc qui ferait passer le solde d’un pool sous zéro, ce qui signifie qu’il en serait sorti plus de valeur qu’il n’en est jamais entré
4. Chaque transaction n’indique que son flux net vers un pool ou depuis celui-ci, c’est-à-dire son solde de valeur. Pour un paiement au sein d’un même pool, cela correspond simplement aux frais

Le réseau suit ainsi le solde de chaque pool de valeur, notamment Sprout, Sapling, Orchard, le nouveau pool Ironwood, ainsi que les soldes transparents et du coffre-fort. Ainsi, même si le contenu exact d’un pool est masqué, la valeur maximale qui peut en sortir est plafonnée par celle qui y est entrée. Aucune inflation cachée ne peut se retrouver en circulation.

## Comment le solde de valeur est vérifié

Le décompte à la porte n’est fiable que parce que chaque transaction doit prouver qu’elle a déplacé un montant exact, même si ce montant reste masqué. Chaque transaction protégée publie un seul nombre véridique : la valeur nette qu’elle déplace vers le pool ou depuis celui-ci, appelée son solde de valeur. Un solde de valeur positif signifie que des fonds ont quitté le pool vers le côté transparent ; un solde négatif signifie que des fonds y sont entrés. Les détails privés restent scellés, mais ce chiffre net unique est public, et c’est lui que le sas comptable additionne.

L’astuce consiste à prouver que ce nombre public est exact sans révéler les montants privés qui le sous-tendent. Le mécanisme varie selon le pool, et c’est là que se trouve le véritable mécanisme du sas comptable.

Dans le pool Sprout d’origine, chaque transaction utilise un JoinSplit. Un JoinSplit dépense deux notes masquées et en crée deux nouvelles, et comporte deux champs publics : vpub_old, la valeur qui entre dans le pool protégé depuis le côté transparent, et vpub_new, la valeur qui quitte le pool pour retourner du côté transparent. Chaque JoinSplit doit être équilibré individuellement, et sa preuve à divulgation nulle de connaissance garantit que les entrées et sorties masquées donnent le bon résultat. Le solde du pool de Sprout correspond simplement au total cumulé de tous les vpub_old moins tous les vpub_new sur l’ensemble de la chaîne. C’est pourquoi Sprout est un exemple utile plus loin : comme vpub_old est le seul moyen de faire entrer de la valeur dans le pool, une simple règle qui le désactive peut sceller définitivement le pool.

Dans Sapling, Orchard et Ironwood, le solde est vérifié de manière plus ingénieuse, au moyen d’une signature de liaison. Au lieu que chaque transfert soit équilibré individuellement, la transaction entière s’engage sur chaque montant masqué à l’aide d’un engagement de valeur. Un engagement de valeur est une enveloppe scellée contenant un nombre, construite au moyen d’un engagement Pedersen homomorphe, qui possède une propriété particulière : les enveloppes peuvent être additionnées et soustraites sans être ouvertes. Le réseau additionne tous les engagements des entrées, soustrait tous les engagements des sorties, puis compare le résultat au chiffre net unique déclaré par la transaction, son champ valueBalance. Seule une transaction dont les montants masqués correspondent réellement à ce valueBalance public peut produire une signature de liaison valide sur les engagements combinés. Si quelqu’un tentait de déplacer plus de valeur que le montant déclaré, les engagements ne correspondraient pas, la signature de liaison ne serait pas vérifiée et la transaction serait rejetée. Ironwood utilise le même protocole Orchard et fonctionne donc de la même manière.

C’est également ce qui permet de vérifier en toute sécurité un transfert entre pools. Lorsque des fonds passent d’un pool protégé à un autre, par exemple de Orchard à Ironwood, la transaction ne peut pas masquer les montants au système comptable. Chaque pool a son propre solde de valeur, qui doit être validé par ses propres preuves : le côté Orchard doit présenter une sortie correspondante au moyen de sa signature de liaison, et le côté Ironwood doit présenter l’entrée correspondante au moyen de sa propre signature. La valeur qui quitte un pool et celle qui entre dans l’autre sont prouvées indépendamment. Un transfert entre pools correspond donc en réalité à deux passages par le sas comptable dans une même transaction, l’un en sortie, l’autre en entrée, tous deux comptabilisés publiquement même si les montants sous-jacents restent privés.

Le sas comptable ne repose donc pas sur la confiance. Chaque transaction prouve mathématiquement son propre effet net, le réseau additionne ces effets nets prouvés pour chaque pool, et une règle de consensus (ZIP 209) rejette tout bloc qui ferait passer le solde d’un pool sous zéro. La preuve s’effectue au niveau de la transaction, l’application de la règle au niveau de la chaîne.

## Pourquoi c’est important

Le sas comptable apporte trois avantages à Zcash.

Premièrement, il compartimente les risques. Un bug cryptographique dans un pool reste limité à celui-ci, car le sas comptable empêche la valeur contrefaite de se répandre dans l’ensemble de l’offre.

Deuxièmement, il permet à la communauté de vérifier l’offre a posteriori. Si un bug est découvert ultérieurement, le registre du sas comptable indique si une valeur supérieure à celle qui était entrée dans un pool en est sortie. Un registre sans anomalie constitue un indice solide qu’aucune contrefaçon n’a été exploitée.

Troisièmement, il préserve la confidentialité des paiements effectués au sein d’un pool. Chaque transaction ne publie que son flux net vers un pool ou depuis celui-ci ; pour un paiement au sein d’un même pool, cela correspond simplement aux frais. Un transfert entre pools, par exemple de Orchard à Ironwood, indique le montant qui passe d’un pool à l’autre. La vérifiabilité et la confidentialité coexistent, ce qui est inhabituel et constitue l’une des qualités discrètes de Zcash.

## Le sas comptable en action

Le sas comptable n’est pas nouveau : il a été utilisé à des moments clés de l’histoire de Zcash.

Lorsque Zcash est passé du pool Sprout d’origine au pool Sapling plus récent, le sas comptable a encadré la transition. Le pool Sprout a ensuite été restreint afin qu’il ne puisse plus recevoir de nouvelles entrées, ce qui a encouragé les utilisateurs à migrer tandis que le sas comptable assurait la fiabilité des comptes. NU7, activé le 6 novembre 2026, est allé plus loin : les ZEC qui se trouvent encore dans Sprout ne peuvent plus être dépensés. Consultez [Sprout](/zcash-tech/sprout).

La même conception encadre désormais le passage de Orchard à Ironwood. En 2026, un bug de solidité a été découvert et corrigé dans le système de preuve Orchard. Rien n’indique qu’il ait jamais été exploité, mais comme l’activité protégée est privée, il était impossible d’en être certain. La réponse consiste à fermer l’ancien pool Orchard aux nouveaux dépôts et à permettre à chacun de faire passer ses fonds par le sas comptable vers Ironwood, un nouveau pool utilisant le protocole corrigé. Les fonds qui restent dans Orchard peuvent toujours être dépensés, et aucune date limite n’est fixée pour les déplacer. Tout ce qui franchit le sas comptable est comptabilisé : d’éventuelles pièces contrefaites laissées sur place ne peuvent donc pas suivre les fonds honnêtes sans fausser le compte.

## Mise hors service d’un pool à sens unique

Le sas comptable permet de retirer un ancien pool du service en toute sécurité, dans un seul sens, sans jamais compromettre la garantie relative à l’offre. L’astuce consiste à fermer l’entrée tout en laissant la sortie ouverte.

Sprout en est l’exemple le plus clair. Pour le mettre hors service, ZIP 211 a ajouté une seule règle de consensus : à partir de sa hauteur d’activation, le champ vpub_old de chaque JoinSplit doit être égal à zéro. Comme vpub_old est le seul moyen de faire entrer de la valeur dans Sprout, l’obligation de le mettre à zéro signifie qu’aucune nouvelle valeur ne peut y entrer, tandis que de la valeur peut toujours en sortir vers le côté transparent ou continuer vers Sapling. Le pool est ainsi devenu unidirectionnel. Il ne peut que se vider, jamais se remplir. Le sas comptable continue de compter pendant toute cette période : le solde peut diminuer à mesure que les fonds sortent, mais il ne peut jamais augmenter ni passer sous zéro.

La migration de Orchard vers Ironwood repose sur la même idée. Lors de la mise à niveau du réseau NU6.3 (bloc 3 428 143, le 28 juillet 2026), le pool Orchard a été fermé aux nouvelles entrées, et les portefeuilles peuvent faire passer les fonds Orchard par le sas comptable vers le nouveau pool Ironwood. Orchard devient ainsi un pool unidirectionnel qui ne peut que se vider. Comme chaque sortie passe par le sas comptable et doit être prouvée, d’éventuelles valeurs contrefaites laissées dans Orchard ne peuvent pas suivre discrètement les fonds honnêtes qui sortent. Elles restent bloquées dans un pool qui ne fait que se vider et dont l’entrée est surveillée. Au fil du temps, l’ancien pool se vide, et chacun peut confirmer que la valeur qui en est sortie n’a jamais dépassé celle qui y était honnêtement entrée.

C’est la raison plus profonde pour laquelle le sas comptable est important, au-delà de la simple comptabilité. C’est le mécanisme qui permet à Zcash de mettre hors service un pool protégé, que ce soit pour réduire la complexité, comme avec Sprout, ou pour réagir à la découverte d’un bug, comme avec Orchard, tout en maintenant une garantie continue, publique et vérifiable concernant l’offre.

## Idées reçues

- Le sas comptable ne révèle pas qui a envoyé quoi à qui. Il indique toutefois le montant de toute transaction qui déplace ZEC entre des pools
- Il ne permet pas d’identifier un contrefacteur. Il plafonne le montant qui peut sortir d’un pool, ce qui protège l’offre
- Ce n’est pas une nouveauté pour Ironwood. Le sas comptable encadrait déjà la mise hors service de Sprout avant Ironwood
- Le total public d’un pool ne réduit pas la confidentialité des paiements effectués en son sein. Le déplacement de ZEC entre des pools indique le montant déplacé ; c’est pourquoi ZIP 318, un projet de proposition, recommande aux portefeuilles de migrer au fil du temps par montants standardisés

## Ressources

1. [ZIP 209 : Interdire les soldes de pools de valeur de la chaîne hors limites](https://zips.z.cash/zip-0209) - la règle de consensus qui sous-tend le sas comptable
2. [ZIP 211 : Désactiver l’ajout de nouvelles valeurs au pool de valeur de la chaîne Sprout](https://zips.z.cash/zip-0211) - comment le pool Sprout a été fermé aux nouveaux dépôts
3. [ZIP 258 : NU6.3](https://zips.z.cash/zip-0258) - la mise à niveau qui introduit le pool Ironwood et fait passer la valeur par le sas comptable
3. [ZIP 318 : Migration de Orchard vers Ironwood](https://zips.z.cash/zip-0318) - des recommandations préliminaires pour que les portefeuilles migrent par montants standardisés
4. [Application du sas comptable contre la contrefaçon](https://electriccoin.co/blog/turnstile-enforcement-against-counterfeiting/) - l’explication d’origine de Electric Coin Company
5. [Zcash Spécification du protocole](https://zips.z.cash/protocol/protocol.pdf) - consultez les sections sur le solde et la signature de liaison pour tous les détails
6. [Pools de valeur, le livre Zebra](https://zebra.zfnd.org/dev/rfcs/0012-value-pools.html) - comment un nœud suit le solde de valeur de chaque pool

## Pages connexes

- [Pools protégés](/using-zcash/shielded-pools) - comment les transactions protégées de Zcash préservent la confidentialité des détails
- [Halo](/zcash-tech/halo) - le système de preuve qui sous-tend le pool Orchard
- [Ironwood](/zcash-tech/ironwood) - le pool qui remplace Orchard
- [Ce qu’un explorateur de blocs peut voir sur Zcash](/zcash-tech/what-a-block-explorer-can-see) - à quoi ressemble le décompte public vu de l’extérieur
- [Mises à niveau du réseau](/start-here/network-upgrades) - comment Zcash active des changements tels que de nouveaux pools protégés
