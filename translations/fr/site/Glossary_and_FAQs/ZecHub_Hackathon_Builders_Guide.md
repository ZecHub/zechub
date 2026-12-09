# Guide des créateurs du hackathon ZecHub

Un guide pratique pour créer quelque chose que les gens utiliseront. Il s’adresse aux personnes qui se lancent dans la création à l’occasion d’un hackathon ZecHub ou Zcash, aux développeurs issus d’autres écosystèmes qui découvrent Zcash, ainsi qu’à toute personne souhaitant faire d’un projet de hackathon quelque chose de durable.

## Avant de vous lancer

### Commencez par comprendre pourquoi

Avant d’ouvrir votre éditeur, déterminez le problème que vous cherchez à résoudre et pourquoi il pourrait intéresser quelqu’un. Pour le vérifier, posez-vous une question simple : si ce que vous créez n’existait pas, quelqu’un le regretterait-il ? Créez quelque chose que vous utiliseriez vous-même. La confidentialité est la raison d’être de Zcash. Comprenez donc pourquoi elle compte pour les personnes auxquelles vous vous adressez, puis laissez cela orienter l’ensemble de votre projet.

### Familiarisez-vous d’abord avec la pile technologique

Pour les créateurs issus d’autres chaînes, la surprise la plus fréquente est la courbe d’apprentissage de l’infrastructure Zcash, et non la programmation. Prenez le temps de comprendre comment les éléments s’articulent avant de concevoir votre application. Commencez par la pile technologique de base, souvent appelée Z puissance trois : zebrad, un serveur léger et un portefeuille. Puis familiarisez-vous avec les outils de développement :

1. Consultez la page des développeurs sur le wiki, à l’adresse [zechub.wiki/developers](https://zechub.wiki/developers) : c’est le point de départ recommandé.
2. Explorez zingolib et zingo-cli, dont les appels couvrent la plupart des besoins d’un projet, toutes catégories confondues.
3. Découvrez librustzcash et le portefeuille de référence ZODL, qui fournissent des composants de plus bas niveau.
4. Pour un projet FROST, utilisez Zcash Foundation, son frostd et frost-core sur crates.io, et appuyez-vous sur l’IA pour vous aider à définir les éléments nécessaires. Toutefois, utiliser FROST en toute sécurité demande encore de réels efforts et du temps.

### Comprenez ce que signifie le mainnet

Plusieurs catégories exigent que votre application interagisse avec le mainnet de Zcash. En pratique, cela signifie que votre projet, ou l’une des personnes qui l’utilisent — y compris un agent d’IA — envoie ou reçoit des fonds réels sur le mainnet, ou qu’il crée et améliore les outils qui rendent cela possible. Si votre application effectue des transactions, vous devez les montrer sur le mainnet dans votre rendu.

Développez sur le testnet. Les opérations sur le mainnet coûtent de vrais ZEC, et leur coût ne fera qu’augmenter avec le temps. Le testnet est donc l’environnement recommandé pour vos essais. Passez au mainnet pour la preuve finale. Gardez à l’esprit un détail lorsque vous concevez votre parcours : quand des fonds arrivent à une adresse protégée, votre portefeuille doit les analyser et les détecter avant qu’ils puissent être dépensés, et cette analyse prend un peu de temps. Prévoyez ce court délai dans votre application au lieu de supposer que les fonds reçus sont immédiatement disponibles.

## Pendant la création

### Faites simple

Une idée simple et bien exécutée l’a emporté de nombreuses fois sur une idée complexe. Les jurys ont vu un concept élémentaire prendre le dessus sur un projet plus ambitieux sur le plan technique lors d’un même événement, parce qu’il résolvait un vrai problème et était facile à comprendre. Prenez en charge moins de choses que vous ne pensez pouvoir en terminer. Négliger les détails, viser trop grand et faire l’impasse sur les recherches sont les erreurs qui coûtent des prix aux créateurs. Faites en sorte que votre projet soit facile à comprendre et à exécuter, du concept de base à la première commande.

### Choisissez une catégorie moins disputée

Si vous souhaitez participer à une compétition moins disputée, les catégories les plus difficiles attirent souvent moins de candidatures, tout simplement parce que moins de personnes s’y essaient. La catégorie Comptabilité est un bon choix pour les débutants qui souhaitent éviter les transactions on-chain. FROST est puissant et sous-utilisé, et constitue une base solide pour un projet. La communauté ne prescrit pas ce qu’il faut créer. Il est donc judicieux de s’appuyer sur un outil performant déjà présent dans l’écosystème, plutôt que de repartir de zéro.

### Marquez les esprits en 30 secondes

Les évaluateurs se forgent rapidement une opinion. La présentation, le sujet et les visuels ont donc un réel poids, tout comme la nouveauté de votre solution. La documentation et une démonstration claire ne sont pas des considérations secondaires. Présenter votre idée est parfois plus important que l’idée elle-même, car si personne ne comprend ce que vous avez créé, votre projet ne peut pas réussir. L’évaluation tend à prendre en compte la profondeur technique, l’expérience utilisateur, l’originalité et l’utilité pratique, et une documentation de qualité renforce chacun de ces aspects.

## Après le hackathon

Gagner n’est pas une fin en soi. Une victoire enrichit votre portfolio et votre réputation, vous ouvre des portes dans la communauté et peut vous permettre d’obtenir un financement grâce à des propositions.

1. Faites avancer un projet prometteur en présentant une proposition au DAO ZecHub ou à Zcash Community Grants, avec une feuille de route, des jalons et une justification du budget.
2. Restez actif au sein de la communauté sur le forum, Discord et X.
3. Participez aux réunions Arborist R and D, publiez vos idées et demandez des retours.
4. Continuez à créer même si vous ne gagnez pas, et guettez le prochain hackathon.

## Pages connexes

- [Ressources pour les développeurs](/developers) - le premier point de départ pour les créateurs Zcash
- [Zebra Nœud complet](/zcash-tech/zebra-full-node) - le nœud à la base de la pile technologique
- [FROST](/zcash-tech/frost) - les signatures à seuil pour les projets avancés


<small>Ce guide s’appuie sur les conseils des contributeurs principaux de ZecHub, squirrel, Dismad et Tron.</small>

<small>Ce guide s’appuie sur les conseils des contributeurs principaux de ZecHub, squirrel, Dismad et Tron.</small>
