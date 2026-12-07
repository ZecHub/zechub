# <img src="/content-images/money-business-and-finance-svgrepo-com-eac0e054bd.svg" width="24" height="24" alt="ícone de finanças"/> Aceite doações privadas em ZEC como uma organização sem fins lucrativos dos EUA

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Intermediário - 10 min
</span>

> Esta página contém informações gerais, não aconselhamento jurídico ou fiscal. As regras tributárias dos EUA mudam, então confirme cada etapa com seu contador ou consultor fiscal. Cada regra abaixo tem um link para sua IRS fonte, verificada em outubro de 2026 com base na Publicação 526 (para declarações de 2025) e no Formulário 8283 (revisão de dezembro de 2025). A IRS FAQ sobre moeda virtual foi elaborada para transações anteriores a 2025, então confira-a com as orientações atuais.

Organizações beneficentes dos EUA podem aceitar ZEC mantendo privados os doadores e os saldos. Mantenha as doações em uma carteira protegida controlada pela organização, forneça aos doadores os comprovantes e os formulários IRS de que precisam e mantenha registros que seu contador possa verificar.

Este guia é para tesoureiros, responsáveis pela contabilidade e membros do conselho de organizações beneficentes 501(c)(3), igrejas e grupos comunitários, e para doadores que querem saber o que uma organização sem fins lucrativos precisa deles. Para pessoas físicas e criadores, consulte [Receba doações com privacidade](/zcash-use-cases/receive-donations-privately).

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de aviso"/> O problema

A maioria dos serviços de doação de criptomoedas para organizações beneficentes dos EUA fornece um endereço transparente ou converte a doação para você por meio de um. Em um endereço transparente, qualquer pessoa pode ver cada doação, seu valor e seu saldo. Um doador que doa de forma privada intencionalmente perde essa privacidade no momento em que a doação chega.

Uma organização sem fins lucrativos também tem documentação que uma pessoa física não tem: comprovantes de doação, formulários IRS para doações maiores e uma declaração anual. Privacidade e essa documentação podem coexistir, desde que você se organize antes de receber a primeira doação.

<br/>

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de cadeado"/> O que permanece privado e o que não

| | Doação protegida para seu endereço protegido |
|---|---|
| O público | Não consegue ver o doador, seu endereço ou o valor |
| Sua organização | Vê o valor e qualquer memorando; só vê o doador se ele se identificar |
| Seu contador | Vê o que você compartilhar, por exemplo, com um [chave de visualização](/zcash-tech/viewing-keys) |
| Quando você vende | Se sua corretora aceitar apenas depósitos transparentes, o valor que você retirar do pool protegido se tornará público (veja [a catraca](/zcash-tech/the-turnstile)) |

<br/>
## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de caixa de ferramentas"/> O que você precisa

- Uma política de aceitação de doações, aprovada pelo seu conselho, que abranja criptomoedas
- Um [carteira](/using-zcash/wallets) com endereços protegidos, controlado pela organização
- Uma conta em uma corretora em nome da organização, se você planeja converter ZEC em dólares
- Um contador que já tenha lidado com doações não monetárias

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de etapa"/> Guia passo a passo

### Etapa 1: Defina sua política

Registre por escrito e obtenha a aprovação do seu conselho para:
- Quem pode movimentar fundos e se duas pessoas precisam aprovar cada movimentação
- Se você vende cada doação assim que a recebe ou mantém parte dos ZEC
- Se você aceita doações anônimas e até que valor

### Etapa 2: Configure uma carteira controlada pela organização

- Crie a carteira em um dispositivo da organização, não em um celular pessoal
- Armazene a frase-semente offline, com dois responsáveis que possam acessá-la
- Para controle compartilhado, consulte [Gerenciar um Tesouro Comunitário Privado](/zcash-use-cases/private-community-treasury)

### Etapa 3: Publique um endereço protegido

- Compartilhe um endereço que aceite apenas pagamentos protegidos na sua página de doações. Um [endereço unificado](/using-zcash/unified-addresses) começa com `u1`, mas também pode conter um receptor transparente; nesse caso, uma doação enviada por uma carteira que aceita apenas pagamentos transparentes será recebida publicamente. Use o endereço que aceita apenas pagamentos protegidos da sua carteira, se ela oferecer um.
- Não publique um endereço transparente (ele começa com `t1` ou `t3`)
- Peça aos doadores que queiram um recibo para informar o e-mail no [memorando](/using-zcash/memos). O memo é criptografado, então somente a sua organização pode lê-lo.

### Etapa 4: Registre cada doação

Para cada doação, registre:
- Data e hora do recebimento
- Valor em ZEC
- Valor em dólares americanos naquele momento e a fonte de preço usada
- ID da transação e memo

O IRS considera ZEC uma propriedade ([Aviso 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)), então, nos seus livros contábeis, isso é uma contribuição não monetária. Para conceder ao seu contador acesso somente para leitura, consulte [Mantendo registros com ZEC protegido](/zcash-use-cases/keeping-records-with-shielded-zec).

### Etapa 5: Confirme o recebimento de doações de $250 ou mais

Um doador não pode deduzir uma única doação de $250 ou mais sem uma confirmação por escrito sua ([Publicação 1771](https://www.irs.gov/pub/irs-pdf/p1771.pdf)). Para uma doação de ZEC, inclua:
- O nome da sua organização
- A data em que você a recebeu
- Uma descrição da doação, por exemplo, "1.5 ZEC". Não informe um valor em dólares: cabe ao doador avaliar a doação.
- Se você deu algo em troca, por exemplo, "Nenhum bem ou serviço foi fornecido em troca desta contribuição."

O doador precisa receber a confirmação antes de entregar a declaração de imposto de renda ([Publicação 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)). As organizações costumam enviá-la até January 31 do ano seguinte; enviá-la imediatamente é o mais simples.

### Etapa 6: Assine o Form 8283 para doações acima de $5,000

Se um doador declarar mais de $5,000, ele precisará de uma avaliação qualificada. Criptomoedas não são consideradas valores mobiliários negociados publicamente, portanto a avaliação se aplica a elas ([Publicação 526](https://www.irs.gov/pub/irs-pdf/p526.pdf), [CCA 202302012](https://www.irs.gov/pub/irs-wd/202302012.pdf)). O doador apresenta a você o [Formulário 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf), e você assina a parte do donatário da Seção B. Sua assinatura confirma que você recebeu o ZEC naquela data; ela não confirma o valor declarado pelo doador ([Perguntas frequentes do IRS, Q36](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### Etapa 7: Converta em dólares, se precisar

- Confira quais corretoras aceitam depósitos protegidos em [Exchanges custodiais](/using-zcash/custodial-exchanges). Muitas aceitam apenas depósitos transparentes.
- Se a sua aceitar apenas depósitos transparentes, transfira o ZEC da sua carteira protegida para a corretora em uma única etapa, no momento da venda. Esse valor se tornará público, mas as outras doações e o saldo permanecerão privados.
- Se você vender ZEC em até três anos após recebê-lo e tiver assinado a Seção B do Form 8283 do doador, entregue o [Formulário 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf) em até 125 dias após a venda e envie uma cópia ao doador ([Perguntas frequentes do IRS, Q37](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### Etapa 8: Informe na sua declaração anual

Informe as doações de ZEC como contribuições não monetárias na sua declaração da série Form 990, com [Anexo M](https://www.irs.gov/forms-pubs/about-schedule-m-form-990), se isso se aplicar a você. Pergunte ao seu contador como informar doações anônimas.

<br/>
## <img src="/content-images/user-svgrepo-com-21adf62b7c.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de usuário"/> Doadores anônimos: o que podem e não podem deduzir

- Ter privacidade perante o público não é o mesmo que ser anônimo para você. Um doador pode doar de forma privada e ainda compartilhar o e-mail no memorando para receber um comprovante.
- Um doador que permanece anônimo para você não pode receber uma confirmação, então não pode deduzir uma única doação de $250 ou mais.
- Acima de $5,000, o doador também precisa de uma avaliação e da sua assinatura no Formulário 8283, o que significa informar quem é.
- Para o doador, uma doação em ZEC mantida por mais de um ano geralmente pode ser deduzida pelo valor justo de mercado, sem imposto sobre ganhos de capital sobre a doação ([FAQ do IRS, Q34–Q35](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

Inclua isso na sua página de doações para que os doadores possam escolher antes de doar.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de cancelamento"/> Erros comuns a evitar

- Manter as doações na carteira pessoal de um membro da equipe
- Publicar um endereço transparente ou um endereço de depósito de uma corretora como endereço para doações
- Informar um valor em dólares no comprovante
- Vender em até três anos e esquecer o Formulário 8282
- ProPrometer aos doadores anônimos uma dedução fiscal

<br/>

## Fontes

- [IRS: Perguntas frequentes sobre transações com moeda virtual](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions) (Q34–Q37 tratam de instituições de caridade)
- [Aviso do IRS 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)
- [Publicação 1771 do IRS: contribuições beneficentes, comprovação e divulgação](https://www.irs.gov/pub/irs-pdf/p1771.pdf)
- [Publicação 526 do IRS: Contribuições beneficentes](https://www.irs.gov/pub/irs-pdf/p526.pdf)
- [Publicação 561 do IRS: Determinação do valor de bens doados](https://www.irs.gov/pub/irs-pdf/p561.pdf)
- [Parecer do Conselheiro Jurídico-Chefe do IRS 202302012: avaliações de doações de criptomoedas](https://www.irs.gov/pub/irs-wd/202302012.pdf)
- [Formulário 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) e [Formulário 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de elos de corrente"/> Relacionados

- [Receba doações com privacidade](/zcash-use-cases/receive-donations-privately) - a mesma ideia para pessoas físicas
- [Mantendo registros com ZEC protegido](/zcash-use-cases/keeping-records-with-shielded-zec) - memorandos e chaves de visualização para seus registros contábeis
- [Chaves de visualização](/zcash-tech/viewing-keys) - acesso somente para leitura para um contador ou auditor
- [A Catraca](/zcash-tech/the-turnstile) - o que se torna público quando ZEC sai de um pool protegido

<br/>

## Próxima etapa

- [Onde doar ZEC](/zcash-use-cases/where-to-donate-zec)

<br/>