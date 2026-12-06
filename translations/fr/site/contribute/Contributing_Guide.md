<a href="https://github.com/zechub/zechub/edit/main/site/contribute/Contributing_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Contribuer à ZecHub

ZecHub aide les gens à en apprendre davantage sur Zcash. Si vous lisez cette page, nous sommes très heureux que vous envisagiez de contribuer ! Toute contribution que vous apporterez sera répercutée sur [zechub.wiki](https://www.zechub.wiki/) et sur les autres réseaux sociaux de ZecHub.

### Nouveaux contributeurs

Pour obtenir une vue d'ensemble de ZecHub, consultez le [README](https://github.com/ZecHub/zechub/blob/main/README.md).


### Premiers pas

ZecHub utilise GitHub pour gérer les contributions de la communauté. Si vous découvrez GitHub, ne vous inquiétez pas ! Nous allons vous expliquer comment participer en tant que contributeur de la communauté à ZecHub. Nous versons des pourboires en ZEC protégés pour les contributions acceptées. Les montants des récompenses ne sont pas fixes en ZEC — consultez [Comment les récompenses sont déterminées](#how-rewards-are-set). Dans ce guide, vous découvrirez le flux de contribution, de l'ouverture d'une issue à la création d'une pull request (PR), à sa révision et à sa fusion.


<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/8eYDTyV39a4"
    title="How to Contribute to ZecHub!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


### Rejoignez la conversation

Commencez par rejoindre la conversation via nos [liens communautaires](https://zechub.wiki/zcash-community/community-links).

### Guides de style

Toute contribution à ZecHub doit suivre le guide de style [ZecHub](https://zechub.wiki/contribute/style-guide). Cela inclut les wikis, la documentation et les contenus des réseaux sociaux.

### Façons de contribuer

ZecHub est un projet porté par la communauté qui vise à fournir de l'aide et des ressources aux utilisateurs et développeurs de Zcash. Il existe de nombreuses façons de participer à ZecHub, notamment en écrivant pour notre newsletter hebdomadaire, en contribuant à notre base de connaissances ou en aidant sur des projets de développement.

Voici les types de contributions que ZecHub accepte actuellement :

### Comment les récompenses sont déterminées

Les pourboires sont versés en ZEC protégés. Les chiffres en ZEC qui figuraient autrefois dans les titres ci-dessous étaient des instantanés historiques d'un ancien taux ZEC/USD. Ne les considérez pas comme des taux actuels.

Comment un montant est choisi :

1. Faites correspondre le travail à une fourchette en USD dans la [politique des montants de primes](https://bounties.zechub.wiki/docs/bounty-amounts).
2. Choisissez un objectif dans cette fourchette — pas automatiquement le plus élevé.
3. Convertissez au cours spot public ZEC/USD et indiquez ZEC sur la prime :

```
zec_to_enter = usd_target / zec_usd_spot
```

Arrondissez à 4 décimales. Le fichier de politique est l'unique source de vérité. Si cette page et ce fichier ne concordent pas, la politique prévaut.

Le travail rémunéré est répertorié sur [ZEC Bounties](https://bounties.zechub.wiki/).

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Lb5Bvl1GkRQ"
    title="ZecBounties Explained | Earn ZEC by Contributing"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

Trois états qui ne sont pas identiques :

1. **Fusionnée** — la PR est acceptée dans le dépôt.
2. **Récompense approuvée** — un sponsor ou la DAO accepte qu'une récompense soit due et en détermine le montant.
3. **Payée** — ZEC atteint votre adresse unifiée protégée.

Une contribution fusionnée n'approuve pas à elle seule une récompense. Une récompense approuvée n'est pas un paiement effectué.

#### Travail de développement

Tout travail de développement approuvé qui aide à construire l'écosystème Zcash. Cela peut inclure notre wiki, de nouveaux portefeuilles ou toute application à laquelle vous pouvez penser.

#### Tutoriels Zcash (vidéo)

Voici un exemple de tutoriel ci-dessous :


<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/qz4KzDjkqu8"
    title="WSL Install + zcashd Compile/Transaction Tutorial"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

Créez et partagez des tutoriels sur les applications Zcash et recevez une récompense. Envoyez une PR à zechub/tutorials ou envoyez une vidéo au canal #video-content dans Discord. Si la vidéo répond à nos critères, nous la publierons et vous verserons un pourboire.

#### Wiki ZecHub - nouvelle page wiki publiée

Notre site wiki fournit des ressources pédagogiques sur Zcash dans un format simple et facile à comprendre. Zcash est une technologie très avancée dotée d'une communauté dynamique ; nous avons donc encore davantage de documentation à créer. Notre objectif est de créer de la documentation sur :

```
- Zcash and its related technologies
- ZEC (Zcash currency) Use cases
- New User Guides
- Zcash Community and Ecosystem
- Privacy Ecosystem & Tools
```

Ce sont des domaines assez larges, il y a donc beaucoup de travail possible. Si vous cherchez de l'inspiration, consultez notre [site wiki-docs actuel](https://zechub.wiki/) et voyez ce qui manque. Une fois que vous avez déterminé ce que vous souhaitez écrire, commencez vos modifications et apprenez à soumettre une PR au dépôt ZecHub. Toute notre documentation est créée et maintenue dans ce dépôt. Suivez le guide de style [ZecHub](https://zechub.wiki/contribute/style-guide) lorsque vous rédigez une page wiki, et utilisez une page existante de la même section comme référence structurelle. Après avoir soumis une PR, envoyez un message à @dismad, @squirrel ou @vito dans la section #zechub du discord ; ils examineront votre PR et la fusionneront si elle est prête à être ajoutée au site. Si elle est fusionnée, ils ajouteront le document au site web ZecHub. Si le document n'est pas prêt, ils vous suggéreront des modifications dans la PR.

#### Wiki ZecHub - page wiki traduite

L'objectif de ZecHub est de fournir un centre éducatif open source auquel toute personne de la communauté Zcash peut contribuer. L'une des plus grandes réussites du centre est de voir des membres de la communauté traduire les ressources ZecHub dans leur langue locale.

Note : La limite de traduction de pages Global de ZecHub est de 10 pages par semaine.

Les pages linguistiques sélectionnées sous `translations/<locale>/site/` sont suivies par rapport à leur source anglaise à l'aide d'un manifeste de hachage source. Consultez [translation/README-sync.md](https://github.com/ZecHub/zechub/blob/main/translation/README-sync.md) pour la détection de contenu obsolète, le flux de synchronisation et la validation des termes protégés.

#### Wiki ZecHub - modification d'un document existant

Il arrive que les informations de notre documentation ne soient pas tout à fait exactes. Ce n'est pas grave. C'est pourquoi nous les avons publiées en open source ! Si vous trouvez quelque chose qui nécessite une modification dans un wiki-doc, rendez-vous dans le pied de page du document (qui renvoie vers sa page GitHub) et proposez une modification via une PR.

#### Wiki ZecHub - lien brisé corrigé

Si vous trouvez un lien brisé ou une faute d'orthographe importante, rendez-vous dans le pied de page du document (qui renvoie vers sa page GitHub) et proposez la modification via une PR.

#### Newsletter - nouvelle édition

Nous produisons la newsletter hebdomadaire de l'écosystème. C'est une façon très simple de participer ! La newsletter est publiée chaque vendredi ou samedi. Si vous souhaitez rédiger une newsletter, envoyez un message à @squirrel dans la section #zecweekly de Discord pour le lui faire savoir.

Après cela, vous pouvez vous rendre dans la [section newsletter de ce dépôt](/newsletter/newsletterbasics.md) et soumettre une pull request pour créer une nouvelle édition de la newsletter. Veuillez suivre le format utilisé dans ce [modèle](/newsletter/newslettertemplate.md).

Après cela, @squirrel ou (dans Discord) verra que votre nouvelle édition de la newsletter est disponible, puis la révisera et la fusionnera dans le dépôt. Après sa fusion, le contenu sera repris et publié via Substack.

#### Newsletter - traduction

Nous avons actuellement des éditions en espagnol, portugais et russe. Les versions traduites sont publiées sur leurs réseaux sociaux, et nous faisons de notre mieux pour les amplifier via les réseaux sociaux ZecHub.

Si vous souhaitez traduire la newsletter dans votre langue locale, indiquez-nous sur quel canal vous la partageriez et dans quelle langue vous publieriez la newsletter, afin que nous puissions coordonner sa publication.

#### Podcast - épisode publié sur les réseaux sociaux ZecHub

Avez-vous une idée pour une émission d'actualités, un podcast, une discussion Twitter ou tout autre contenu vidéo/audio ? Parlez-nous-en dans #video-content sur Discord et nous en discuterons.

Les récompenses pour ce type de contenu sont un peu plus élevées ; une proposition devra donc être soumise à la DAO de ZecHub avant d'approuver la dépense.

#### Publications créatives sur les réseaux sociaux

Nous souhaitons du nouveau contenu attrayant pour nos réseaux sociaux. Les courtes vidéos, GIF, mèmes et autres publications créatives sont acceptés lorsqu'ils correspondent au guide de style [ZecHub](https://zechub.wiki/contribute/style-guide). Le montant de la récompense suit la [politique des montants de primes](https://bounties.zechub.wiki/docs/bounty-amounts).

Vous pouvez également concevoir des miniatures pour notre newsletter et notre podcast. Si vous avez un talent en conception, envoyez-nous un message dans #design sur Discord.

#### D'autres idées ? Faites-le-nous savoir !

Vous avez une autre suggestion ? Dites-le-nous dans #general sur Discord. Nous pourrons en discuter et voir si la DAO de ZecHub la soutiendra.

### Pour terminer

N'hésitez pas à commencer à contribuer à l'un des protocoles les plus respectés du secteur. C'est une excellente façon de participer à Zcash. Si vous avez des questions sur la contribution, faites-le-nous savoir sur [Discord](#join-the-conversation).

Merci !
