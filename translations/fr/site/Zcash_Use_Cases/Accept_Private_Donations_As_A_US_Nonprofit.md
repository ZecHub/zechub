# <img src="/content-images/money-business-and-finance-svgrepo-com-eac0e054bd.svg" width="24" height="24" alt="finance icon"/> Accepter des dons privés en ZEC en tant qu’organisme sans but lucratif américain

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Intermédiaire - 10 min
</span>

> Cette page fournit des informations générales, et non des conseils juridiques ou fiscaux. Les règles fiscales américaines changent : vérifiez donc chaque étape avec votre comptable ou votre conseiller fiscal. Chaque règle ci-dessous renvoie à sa IRS source, vérifiée en octobre 2026 à partir de la Publication 526 (pour les déclarations de 2025) et du formulaire 8283 (révision de décembre 2025). La FAQ IRS sur les monnaies virtuelles a été rédigée pour les transactions antérieures à 2025 : vérifiez-la donc au regard des directives en vigueur.

Les organismes de bienfaisance américains peuvent accepter des dons en ZEC tout en préservant la confidentialité des donateurs et des soldes. Conservez les dons dans un portefeuille protégé contrôlé par l’organisme, remettez aux donateurs les accusés de réception et les formulaires IRS dont ils ont besoin, et gardez des documents que votre comptable pourra vérifier.

Ce guide s’adresse aux trésoriers, aux comptables et aux membres du conseil d’administration d’organismes de bienfaisance 501(c)(3), d’églises et de groupes communautaires, ainsi qu’aux donateurs qui veulent savoir ce dont un organisme sans but lucratif a besoin. Pour les particuliers et les créateurs, consultez [Recevoir des dons en toute confidentialité](/zcash-use-cases/receive-donations-privately).

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Le problème

La plupart des services de dons en cryptomonnaies destinés aux organismes de bienfaisance américains vous attribuent une adresse transparente ou convertissent le don pour vous au moyen d’une telle adresse. Avec une adresse transparente, tout le monde peut voir chaque don, son montant et votre solde. Un donateur qui fait volontairement un don privé perd cette confidentialité dès que le don arrive.

Un organisme sans but lucratif doit aussi gérer des documents dont un particulier n’a pas besoin : des reçus pour les donateurs, des formulaires IRS pour les dons importants et une déclaration annuelle. La confidentialité et ces formalités peuvent coexister, à condition de les prévoir avant l’arrivée du premier don.

<br/>

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Ce qui reste confidentiel et ce qui ne l’est pas

| | Don protégé vers votre adresse protégée |
|---|---|
| Le public | Ne peut voir ni le donateur, ni votre adresse, ni le montant |
| Votre organisme | Voit le montant et tout mémo ; ne voit l’identité du donateur que si celui-ci la lui communique |
| Votre comptable | Voit les informations que vous partagez, par exemple au moyen d’une [clé pour lecture seule](/zcash-tech/viewing-keys) |
| Lors d’une vente | Si votre exchange n’accepte que les dépôts transparents, le montant que vous transférez hors du pool protégé devient public (voir [le sas comptable](/zcash-tech/the-turnstile)) |

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Ce dont vous avez besoin

- Une politique d’acceptation des dons, approuvée par votre conseil d’administration, qui couvre les cryptomonnaies
- Un [portefeuille](/using-zcash/wallets) doté d’adresses protégées et contrôlé par l’organisme
- Un compte exchange au nom de l’organisme, si vous prévoyez de convertir des ZEC en dollars
- Un comptable qui a déjà traité des dons en nature

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Guide étape par étape

### Étape 1 : Définissez votre politique

Notez par écrit et faites approuver par votre conseil d’administration :
- Qui peut transférer des fonds et si chaque transfert doit être approuvé par deux personnes
- Si vous vendez chaque don immédiatement ou si vous conservez une partie des ZEC
- Si vous acceptez les dons anonymes et jusqu’à quel montant

### Étape 2 : Configurez un portefeuille contrôlé par l’organisme

- Créez le portefeuille sur un appareil de l’organisme, et non sur un téléphone personnel
- Conservez la phrase de récupération hors ligne, de manière que deux responsables puissent chacun y accéder
- Pour un contrôle partagé, consultez [Gérer une trésorerie communautaire privée](/zcash-use-cases/private-community-treasury)

### Étape 3 : Publiez une adresse protégée

- Partagez une adresse réservée aux fonds protégés sur votre page de dons. Une [adresse unifiée](/using-zcash/unified-addresses) commence par `u1`, mais elle peut aussi contenir un récepteur transparent : un don provenant alors d’un portefeuille réservé aux fonds transparents sera visible publiquement. Utilisez l’adresse réservée aux fonds protégés de votre portefeuille, si celui-ci en propose une.
- Ne publiez pas d’adresse transparente (elle commence par `t1` ou `t3`)
- Demandez aux donateurs qui souhaitent recevoir un reçu d’indiquer leur adresse e-mail dans le [mémo](/using-zcash/memos). Le mémo est chiffré : seul votre organisme peut le lire.

### Étape 4 : Consignez chaque don

Pour chaque don, consignez les informations suivantes :
- La date et l’heure de réception
- Le montant en ZEC
- La valeur en dollars américains à ce moment-là et la source de prix utilisée
- L’identifiant de la transaction et le mémo

L’IRS considère les ZEC comme un bien ([Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)) : il s’agit donc d’une contribution en nature dans votre comptabilité. Pour donner à votre comptable un accès en lecture seule, consultez [Tenir les registres des ZEC protégés](/zcash-use-cases/keeping-records-with-shielded-zec).

### Étape 5 : Accusez réception des dons de 250 $ ou plus

Un donateur ne peut pas déduire un don unique de 250 $ ou plus sans accusé de réception écrit de votre part ([Publication 1771](https://www.irs.gov/pub/irs-pdf/p1771.pdf)). Pour un don en ZEC, indiquez :
- Le nom de votre organisme
- La date de réception du don
- Une description du don, par exemple « 1,5 ZEC ». N’indiquez pas sa valeur en dollars : c’est au donateur d’évaluer le don.
- Si vous avez remis quelque chose en échange, par exemple « Aucun bien ni service n’a été fourni en échange de cette contribution. »

Le donateur doit l’avoir reçu avant de produire sa déclaration fiscale ([Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)). Les organismes l’envoient généralement au plus tard le 31 janvier de l’année suivante ; l’envoyer immédiatement est la solution la plus simple.

### Étape 6 : Signez le formulaire 8283 pour les dons de plus de 5 000 $

Si un donateur demande une déduction de plus de 5 000 $, il doit obtenir une évaluation qualifiée. Les cryptomonnaies n’étant pas considérées comme des valeurs mobilières cotées en bourse, cette règle d’évaluation s’applique aussi à elles ([Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf), [CCA 202302012](https://www.irs.gov/pub/irs-wd/202302012.pdf)). Le donateur vous remet le [formulaire 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) et vous signez la partie destinée au bénéficiaire de la section B. Votre signature confirme que vous avez reçu les ZEC à cette date ; elle ne confirme pas la valeur déclarée par le donateur (FAQ [IRS, Q36](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### Étape 7 : Convertissez en dollars si nécessaire

- Vérifiez quels exchanges acceptent les dépôts protégés dans la page [Exchanges dépositaires](/using-zcash/custodial-exchanges). Beaucoup n’acceptent que les dépôts transparents.
- Si votre exchange n’accepte que les dépôts transparents, transférez les ZEC de votre portefeuille protégé vers l’exchange en une seule opération, au moment de la vente. Ce montant devient public, mais vos autres dons et votre solde restent confidentiels.
- Si vous vendez les ZEC dans les trois ans suivant leur réception et que vous avez signé la section B du formulaire 8283 du donateur, déposez le [formulaire 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf) dans les 125 jours suivant la vente et envoyez-en une copie au donateur (FAQ [IRS, Q37](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### Étape 8 : Déclarez les dons dans votre déclaration annuelle

Déclarez les dons en ZEC comme des contributions en nature dans votre déclaration de la série Form 990, en joignant l’[annexe M](https://www.irs.gov/forms-pubs/about-schedule-m-form-990) si elle s’applique à votre situation. Demandez à votre comptable comment déclarer les dons anonymes.

<br/>

## <img src="/content-images/user-svgrepo-com-21adf62b7c.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="user icon"/> Donateurs anonymes : ce qu’ils peuvent et ne peuvent pas déduire

- La confidentialité vis-à-vis du public n’équivaut pas à l’anonymat vis-à-vis de vous. Un donateur peut faire un don en privé et indiquer son adresse e-mail dans le mémo pour recevoir un reçu.
- Un donateur qui reste anonyme à vos yeux ne peut pas recevoir d’accusé de réception et ne peut donc pas déduire un don unique de 250 $ ou plus.
- Pour les dons de plus de 5 000 $, le donateur doit également obtenir une évaluation et votre signature sur le formulaire 8283, ce qui signifie qu’il doit vous révéler son identité.
- Pour le donateur, un don en ZEC conservé plus d’un an est généralement déductible à sa juste valeur marchande, sans impôt sur les gains en capital pour le don (FAQ [IRS, Q34–Q35](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

Indiquez-le sur votre page de dons afin que les donateurs puissent choisir avant de faire leur don.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Erreurs courantes à éviter

- Conserver les dons dans le portefeuille personnel d’un membre du personnel
- Publier une adresse transparente ou une adresse de dépôt d’exchange comme adresse de don
- Indiquer une valeur en dollars dans l’accusé de réception
- Vendre dans les trois ans et oublier le formulaire 8282
- Promettre une déduction fiscale aux donateurs anonymes

<br/>

## Sources

- [IRS : Foire aux questions sur les transactions en monnaies virtuelles](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions) (les questions Q34 à Q37 concernent les organismes de bienfaisance)
- [IRS Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)
- [IRS Publication 1771 : Contributions de bienfaisance, justificatifs et informations à communiquer](https://www.irs.gov/pub/irs-pdf/p1771.pdf)
- [IRS Publication 526 : Contributions de bienfaisance](https://www.irs.gov/pub/irs-pdf/p526.pdf)
- [IRS Publication 561 : Déterminer la valeur des biens donnés](https://www.irs.gov/pub/irs-pdf/p561.pdf)
- [IRS Avis du conseiller juridique principal 202302012 : évaluations des dons en cryptomonnaies](https://www.irs.gov/pub/irs-wd/202302012.pdf)
- [Formulaire 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) et [formulaire 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Liens associés

- [Recevoir des dons en toute confidentialité](/zcash-use-cases/receive-donations-privately) - le même principe pour les particuliers
- [Tenir les registres des ZEC protégés](/zcash-use-cases/keeping-records-with-shielded-zec) - mémos et clés pour lecture seule pour votre comptabilité
- [Clés pour lecture seule](/zcash-tech/viewing-keys) - accès en lecture seule pour un comptable ou un auditeur
- [Le sas comptable](/zcash-tech/the-turnstile) - ce qui devient public lorsque des ZEC sortent d’un pool protégé

<br/>

## Étape suivante

- [Où faire un don ZEC](/zcash-use-cases/where-to-donate-zec)

<br/>
