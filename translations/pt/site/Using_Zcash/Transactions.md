<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Transações

ZEC é um ativo digital amplamente usado para pagamentos, oferecendo recursos robustos de privacidade que o tornam adequado para várias transações, como pagar amigos, fazer compras ou doar. Para maximizar a privacidade e a segurança, é essencial entender como diferentes tipos de transação funcionam no Zcash.

## Resumo

- Zcash oferece dois tipos de transação: **blindadas**, que mantêm os detalhes privados, e **transparentes**, que os registram publicamente.
- Endereços blindados começam com `u` ou `z`. Endereços transparentes começam com `t` e funcionam de forma semelhante a um endereço de Bitcoin.
- A escolha é sua em cada pagamento. A privacidade é uma opção que Zcash oferece a você, não uma configuração decidida por outra pessoa.
- Sacar de uma corretora é o momento mais comum em que as pessoas perdem a privacidade. Se a corretora só permite saques transparentes, blinde os fundos você mesmo depois que chegarem.
- As taxas seguem [ZIP 317](https://zips.z.cash/zip-0317) e aumentam conforme o tamanho da transação. Carteiras que ainda enviam a antiga taxa fixa podem ter transações atrasadas.
- A maioria das transações de Zcash tem uma altura de expiração abaixo de [ZIP 203](https://zips.z.cash/zip-0203). Se uma transação expirar antes de ser minerada, ela não poderá ser confirmada depois dessa altura de expiração e talvez precise ser enviada novamente.

## Quatro tipos de pagamento

Toda transação de Zcash payment se enquadra em um de quatro tipos. O que qualquer pessoa que esteja observando a chain pode ver depende do tipo que você envia.

| Tipo | Rota | Visível on-chain |
| --- | --- | --- |
| Blindada | Blindada para blindada | Nada sobre remetente, destinatário ou valor |
| Blindagem | Transparente para blindada | Remetente e valor |
| Desblindagem | Blindada para transparente | Destinatário e valor |
| Transparente | Transparente para transparente | Remetente, destinatário e valor |

O valor fica visível sempre que os fundos passam entre os lados transparente e blindado, porque a rede precisa contabilizar o valor que entra ou sai do pool blindado. Memorandos só existem em pagamentos que chegam a um endereço blindado e são criptografados.

## Transações blindadas

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash explicado: transações blindadas de Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Uma transação blindada move ZEC entre endereços blindados. Endereços blindados começam com `u` (unificado) ou `z` (Sapling). Ao enviar transações blindadas, você e as pessoas com quem transaciona podem manter um nível de privacidade que não é possível em redes de pagamento que são públicas por padrão.

Enviar uma transação blindada é mais fácil quando você usa uma carteira compatível com os pools blindados que pretende usar. Antes de confiar na privacidade de uma carteira, verifique se ela permite enviar e receber fundos blindados e se é compatível com o pool que você pretende usar. Ao sacar ZEC de uma corretora, verifique se ela permite saques blindados ou transparentes. Se ela só permite saques transparentes, mova os fundos para uma carteira compatível com blindagem depois que chegarem.

Usar transações blindadas para enviar e receber fundos é a melhor maneira de preservar a privacidade e reduzir o risco de vazamento de dados de pagamento.

## Transações transparentes

As transações transparentes funcionam de forma semelhante às transações de Bitcoin. Os detalhes da transação ficam visíveis publicamente na blockchain, incluindo os endereços transparentes e os valores transparentes. Transações transparentes devem ser evitadas quando a privacidade é uma prioridade.

Endereços transparentes ainda são úteis em algumas situações, especialmente quando uma corretora ou serviço não permite usar endereços blindados. Se você receber ZEC em um endereço transparente, considere blindá-lo antes de fazer pagamentos posteriores.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Aprenda sobre carteiras blindadas de Zcash!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Uma maneira simples de imaginar

Uma transação transparente é como um cartão-postal. O carteiro o entrega, mas qualquer pessoa que o manuseie pelo caminho pode ler a mensagem, ver quem o enviou e quem o recebe.

Uma transação blindada é como um envelope lacrado. O serviço postal ainda confirma que uma carta real, com postagem válida, passou pelo sistema, e ninguém pode falsificá-la nem enviar a mesma carta duas vezes. O conteúdo do envelope fica entre o remetente e o destinatário.

O importante é que Zcash permite que você decida qual delas enviar em cada pagamento.

## Enviar um pagamento blindado

As telas exatas variam conforme a carteira, mas as etapas são as mesmas:

1. **Verifique se sua carteira está sincronizada** e atualizada.
2. **Cole ou escaneie o endereço do destinatário.** Um endereço unificado ou blindado mantém o pagamento privado. Um endereço transparente torna o pagamento uma desblindagem.
3. **Informe o valor** e, se quiser, um memorando criptografado.
4. **Confira a taxa.** A carteira escolhe o valor para você.
5. **Envie** e acompanhe o status até a transação ser confirmada.

No primeiro pagamento, envie um valor pequeno e confirme que ele chegou antes de enviar mais.

## Taxas de Zcash

Deixe sua carteira calcular a taxa da rede e confira o valor antes de enviar. As taxas são pagas em ZEC: **1 ZEC = 100.000.000 zatoshis**. O valor da taxa em dólares americanos também depende da taxa de câmbio do ZEC.

### Por que dois pagamentos podem ter taxas diferentes

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcula a taxa convencional com base em **ações lógicas**, em vez de usar uma porcentagem do valor enviado:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

As ações lógicas medem os componentes da transação. Por exemplo, uma transação que usa somente Orchard considera o número de ações de Orchard; uma transação que usa somente Sapling considera o maior entre o número de gastos e de saídas. As contribuições de pools diferentes são somadas. Os componentes transparentes usam um cálculo baseado no tamanho. Consulte ZIP 317 para ver a fórmula completa, incluindo Ironwood e o Sprout legado.

Portanto, gastar muitas notes recebidas de pequeno valor ou usar vários pools pode custar mais do que um pagamento mais simples do mesmo valor. A quantidade de destinatários, por si só, não calcula a taxa: o troco e o preenchimento também importam.

Estes exemplos começam com uma contagem de ações lógicas já calculada:

| Ações lógicas | A 5.000 zatoshis por ação | A 1.000 zatoshis por ação |
| --- | --- | --- |
| 2 | 10.000 zatoshis / 0,0001 ZEC | 2.000 zatoshis / 0,00002 ZEC |
| 3 | 15.000 zatoshis / 0,00015 ZEC | 3.000 zatoshis / 0,00003 ZEC |
| 10 | 50.000 zatoshis / 0,0005 ZEC | 10.000 zatoshis / 0,0001 ZEC |

### Qual taxa marginal se aplica

**Verificado em 11 de novembro de 2026:** ZIP 317 lista a revisão 2 e [ZIP 2009](https://zips.z.cash/zip-2009) como propostas. Antes da revisão 2, a taxa marginal é de 5.000 zatoshis. A revisão 2 especifica 1.000, resultando em um mínimo de 2.000 zatoshis, em vez de 10.000.

A proposta especifica a altura **3.590.000** para a Mainnet, esperada por volta de 19 de novembro de 2026, e a altura **4.465.026** para a Testnet. Uma estimativa de calendário não é a condição de ativação. Para as carteiras, a altura relevante é a do bloco em que se espera que a transação seja minerada; os nós usam a altura do próximo bloco. Confira novamente as especificações vinculadas e as orientações de lançamento da sua carteira à medida que a implantação avança.

Não force manualmente a taxa mais baixa só porque uma proposta ou versão de software a menciona. ZIP 2009 exige que os nós implementem a nova política de retransmissão antes de as carteiras adotarem a taxa; nós que usam os parâmetros antigos podem se recusar a retransmitir a transação com taxa mais baixa. A Testnet e a Mainnet também têm alturas de ativação diferentes.

### Se a estimativa parecer errada

Verifique se sua carteira está atualizada e sincronizada. Compare separadamente a taxa de rede da carteira com a cobrança de saque do serviço que envia os fundos: o valor informado pelo serviço não segue a fórmula de ZIP 317. Para um pagamento pendente, siga as [etapas de solução de problemas abaixo](#troubleshooting-stuck-transactions) antes de enviar novamente.

ZIP 317 é uma política para carteiras e nós, não uma regra de consenso que exige essa taxa exata. Pagar a taxa convencional melhora a compatibilidade de retransmissão, mas não garante um prazo de confirmação.

## Solucionar problemas de transações travadas

Uma transação de Zcash não é final só porque aparece na sua carteira. Para uso comum, ela se torna final depois de ser minerada em um bloco e receber confirmações suficientes para a sua situação. Corretoras e serviços podem exigir mais confirmações do que as exibidas por padrão na carteira.

A expiração é uma **altura de bloco**, não uma contagem regressiva fixa. Para um pagamento comum com altura de expiração diferente de zero, essa altura é o último bloco em que ele pode ser minerado. Por exemplo, um pagamento que expira na altura 3539 pode ser incluído no bloco 3539; o bloco 3540 já é tarde demais. Uma altura de expiração igual a 0 significa que um pagamento comum não expira. Consulte [ZIP 203](https://zips.z.cash/zip-0203).

Os valores padrão não são prazos universais. ZIP 203 especificava 40 blocos após Blossom, cerca de 50 minutos com um intervalo-alvo de 75 segundos entre blocos. Desde a ativação de NU7 em 6 de novembro de 2026 (bloco 3.543.405), o intervalo-alvo é de 25 segundos e ZIP 218 recomenda um padrão de 120 blocos, o que ainda equivale a cerca de 50 minutos ([ZIP 218](https://zips.z.cash/zip-0218)). As configurações e implementações das carteiras podem variar, e os intervalos reais entre blocos também. Confira a altura de expiração da transação específica em vez de tentar calcular quando enviá-la novamente.

A expiração não reverte um pagamento já minerado nem cria uma transação de reembolso. Se a transação original expirou sem ser minerada, ela nunca foi liquidada on-chain. Talvez sua carteira precise sincronizar para mostrar novamente os fundos associados como disponíveis para gasto.

Siga esta árvore de decisão antes de enviar novamente:

1. **Sua carteira mostra um ID de transação?**
   - Se não, talvez a carteira ainda não tenha criado ou transmitido a transação. Verifique o status da sincronização, a conexão com a internet, a versão da carteira e qualquer mensagem de erro.
   - Se sim, copie o ID da transação e continue.
2. **A transação foi confirmada em um bloco?**
   - Se sim, aguarde o número de confirmações exigido pela sua carteira, corretora, comerciante ou serviço.
   - Se não, continue.
3. **A transação não minerada passou da altura de expiração diferente de zero?**
   - Se não, ainda não envie manualmente o mesmo pagamento novamente. A transação original ainda pode ser confirmada.
   - Se sim, deixe a carteira sincronizar e verifique se a transação original não foi minerada nessa altura ou antes dela. Depois, siga as orientações da carteira para criar uma substituta, se necessário.
4. **A transação aparece em um servidor ou explorador, mas não em outro?**
   - Considere isso um problema de visibilidade na rede, não uma prova de que a transação falhou. Nós diferentes podem ter visões diferentes da mempool.
   - Aguarde, sincronize novamente sua carteira ou mude para outro servidor confiável, se sua carteira permitir.
5. **A transação desapareceu depois de aparecer como confirmada?**
   - Uma reorganização curta da chain pode remover temporariamente uma transação da melhor chain.
   - Aguarde mais blocos. Se a transação voltar, continue aguardando as confirmações. Se não voltar e expirar depois, crie uma nova transação.
6. **A carteira está pedindo que você envie novamente?**
   - Siga as orientações atuais da carteira somente depois de verificar se a transação anterior expirou, falhou ou deixou de ser válida.
   - Se não tiver certeza, fale com o suporte antes de enviar novamente.

## Pendente, expirada, descartada e reorganizada

- **Pendente** significa que a transação foi criada ou transmitida, mas ainda não foi minerada em um bloco.
- **Expirada** significa que a altura de expiração da transação passou. De acordo com ZIP 203, uma transação com altura de expiração não pode ser minerada depois dessa altura.
- **Descartada** significa que um ou mais nós deixaram de manter a transação na mempool. Isso pode acontecer por expiração, taxas baixas, política da mempool, comportamento após reinicialização ou diferenças de retransmissão.
- **Reorganizada** significa que um bloco que continha a transação deixou de fazer parte da melhor chain. A transação pode ser minerada novamente mais tarde ou voltar a ficar pendente se ainda for válida.

## Quando não enviar novamente

Não envie novamente de imediato só porque uma transação está pendente, lenta ou ausente em um explorador. Enviar novamente cedo demais pode causar confusão e, dependendo de como a carteira cria o novo pagamento, pode haver o risco de pagar duas vezes.

Aguarde ou peça ajuda primeiro quando:

- A transação tem um ID e não expirou.
- Um servidor mostra a transação e outro não.
- A transação foi minerada recentemente, mas perdeu confirmações após uma possível reorganização.
- O serviço que recebe o pagamento ainda não terminou de contar as confirmações.
- Sua carteira ainda está sincronizando.

Em geral, é mais seguro enviar novamente apenas depois que a carteira marcar claramente a transação como expirada ou falha, ou depois que o suporte confirmar que a transação original não pode ser confirmada.

## Verificações que preservam a privacidade

Você pode verificar o status básico da transação sem expor mais informações do que o necessário:

- Verifique se sua carteira está totalmente sincronizada.
- Verifique se o aplicativo da carteira está atualizado.
- Verifique se a transação tem um ID.
- Verifique se a transação está confirmada, pendente, expirada ou falhou.
- Verifique a altura atual do bloco e compare com a altura de expiração da transação, se sua carteira a mostrar.
- Para transações transparentes, um explorador de blocos pode mostrar a transação pública, os endereços, os valores e as confirmações.
- Para transações blindadas, um explorador de blocos pode mostrar que existe uma transação, mas não pode mostrar detalhes sobre o remetente, o destinatário, o valor ou o memorando blindados.

## O que não compartilhar publicamente

Nunca publique estes dados em um chat público, nas redes sociais ou em um rastreador de problemas:

- Frase semente ou frase de recuperação
- Chave de gastos, chave privada ou backup da carteira
- Full Viewing Key
- Capturas de tela que mostrem saldos, endereços completos, memorandos, códigos QR ou detalhes de contas de corretoras
- Documentos de identidade pessoal ou registros de recuperação de conta

Um ID de transação é público na chain, mas ainda pode vincular sua pergunta de suporte à sua identidade. Se a privacidade for importante, compartilhe-o apenas com um canal de suporte confiável.

## Informações necessárias para as equipes de suporte

Ao pedir ajuda ao suporte de uma carteira, corretora ou serviço, compartilhe apenas as informações úteis mínimas:

- Nome da carteira ou do serviço
- Versão do aplicativo e sistema operacional
- Se a transação é blindada, transparente ou entre endereços blindados e transparentes
- ID da transação, se você se sentir à vontade para compartilhá-lo
- Horário aproximado do envio
- Se a carteira está totalmente sincronizada
- Status atual exibido pela carteira
- Mensagem de erro exata, sem dados privados
- Captura de tela com saldos, endereços, memorandos e detalhes da conta ocultos

As equipes de suporte não precisam da sua frase semente, chave de gastos, chave privada ou chave de visualização completa.

## Erros comuns

- **Presumir que qualquer carteira que liste ZEC possa enviá-lo de forma privada.** Algumas carteiras multimoeda só oferecem suporte ao lado transparente de Zcash. Confira os pools compatíveis com a carteira antes de confiar nela para proteger sua privacidade. A página [Carteiras](https://zechub.wiki/using-zcash/wallets) lista essa informação para cada opção.
- **Sacar para um endereço transparente e deixar os fundos nele.** O saque em si é público, e todas as movimentações posteriores desse endereço também ficam públicas. Blinde os fundos assim que chegarem.
- **Tratar a privacidade como algo que você ativa uma única vez.** Cada transação é uma escolha separada. Enviar fundos de forma blindada hoje não desfaz um pagamento transparente que você fez na semana passada.
- **Reutilizar um endereço transparente para tudo.** Como a atividade transparente fica visível permanentemente, um único endereço reutilizado acaba vinculando pagamentos que não precisavam estar relacionados.
- **Enviar com uma taxa padrão desatualizada.** Carteiras que ainda não adotaram ZIP 317 podem continuar enviando a antiga taxa fixa, deixando a transação sem confirmação.
- **Enviar novamente antes da expiração.** Uma transação pendente ainda pode ser confirmada até expirar. Verifique o status da expiração antes de criar outro pagamento.

## Observação

Observe que a maneira mais segura de usar ZEC é usar transações blindadas sempre que o remetente, o destinatário, a carteira e o serviço forem compatíveis. Algumas carteiras e corretoras aceitam [endereços unificados](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), que podem combinar vários tipos de receptor de Zcash em um único endereço.

## Recursos

- [ZIP 203: expiração de transações](https://zips.z.cash/zip-0203)
- [ZIP 317: mecanismo de taxa de transferência proporcional](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets) - quais carteiras permitem o envio de fundos blindados e quais só oferecem suporte a transações transparentes
- [Divulgações de pagamentos](/zcash-tech/payment-disclosures) - como um remetente pode provar detalhes selecionados de um pagamento blindado
- [Pools blindados](/using-zcash/shielded-pools) - Sapling e Orchard, os pools onde ficam seus fundos blindados
- [Memorandos](/using-zcash/memos) - mensagens criptografadas que podem acompanhar uma transação blindada
- [Endereços transparentes de corretoras](/using-zcash/transparent-exchange-addresses) - endereços TEX e por que as corretoras os usam
- [Corretoras custodiante](/using-zcash/custodial-exchanges) - quais corretoras permitem saques blindados

## Conversor de ZEC para ZAT
