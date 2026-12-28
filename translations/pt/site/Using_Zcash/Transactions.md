<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Transações

ZEC é um ativo digital amplamente usado para pagamentos, com recursos robustos de privacidade que o tornam adequado para várias transações, como pagar amigos, fazer compras ou doar. Para maximizar a privacidade e a segurança, é essencial entender como os diferentes tipos de transação funcionam no Zcash.

## Em resumo

- Zcash oferece dois tipos de transação: **blindadas**, que mantêm os detalhes privados, e **transparentes**, que os registram publicamente.
- Endereços blindados começam com `u` ou `z`. Endereços transparentes começam com `t` e funcionam de forma muito parecida com um endereço de Bitcoin.
- A escolha é sua em cada pagamento. A privacidade é uma opção que Zcash oferece a você, não uma configuração decidida por outra pessoa.
- Sacar de uma corretora é a situação mais comum em que as pessoas perdem privacidade. Se a corretora só permitir saques transparentes, blinde os fundos você mesmo depois que chegarem.
- As taxas seguem [ZIP 317](https://zips.z.cash/zip-0317) e aumentam conforme o tamanho da transação. Carteiras que ainda enviam a antiga taxa fixa podem ter transações atrasadas.
- A maioria das transações de Zcash tem uma altura de expiração inferior a [ZIP 203](https://zips.z.cash/zip-0203). Se uma transação expirar antes de ser minerada, ela não poderá ser confirmada depois dessa altura e talvez precise ser enviada novamente.

## Quatro tipos de pagamento

Cada Zcash payment se enquadra em um de quatro tipos. O que qualquer pessoa que observa a chain consegue ver depende de qual tipo você envia.

| Tipo | Rota | Visível on-chain |
| --- | --- | --- |
| Blindada | De blindado para blindado | Nada sobre remetente, destinatário ou valor |
| Blindagem | De transparente para blindado | Remetente e valor |
| Desblindagem | De blindado para transparente | Destinatário e valor |
| Transparente | De transparente para transparente | Remetente, destinatário e valor |

O valor fica visível sempre que os fundos passam entre os lados transparente e blindado, pois a rede precisa contabilizar o valor que entra ou sai do pool blindado. Memorandos existem apenas em pagamentos que chegam a um endereço blindado e são criptografados.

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

Uma transação blindada movimenta ZEC entre endereços blindados. Endereços blindados começam com `u` (unificado) ou `z` (Sapling). Ao enviar transações blindadas, você e as pessoas com quem transaciona podem manter um nível de privacidade que não é possível em redes de pagamento públicas por padrão.

Enviar uma transação blindada é mais fácil quando você usa uma carteira compatível com os pools blindados que pretende usar. Antes de confiar na privacidade de uma carteira, confira se ela permite enviar e receber fundos blindados e se é compatível com o pool que você pretende usar. Ao sacar ZEC de uma corretora, confira se ela permite saques blindados ou transparentes. Se ela só permitir saques transparentes, transfira os fundos para uma carteira compatível com transações blindadas depois que chegarem.

Usar transações blindadas para enviar e receber fundos é a melhor forma de preservar a privacidade e reduzir o risco de vazar dados de pagamento.

## Transações transparentes

Transações transparentes funcionam de forma semelhante às transações de Bitcoin. Os detalhes da transação ficam visíveis publicamente na blockchain, incluindo endereços e valores transparentes. Você deve evitar transações transparentes quando a privacidade for uma prioridade.

Endereços transparentes ainda são úteis em algumas situações, especialmente quando uma corretora ou serviço não oferece suporte a endereços blindados. Se você receber ZEC em um endereço transparente, considere blindá-los antes de fazer pagamentos posteriores.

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

## Uma forma simples de imaginar

Uma transação transparente é como um cartão-postal. O carteiro o entrega, mas qualquer pessoa que o manuseie pelo caminho pode ler a mensagem, ver quem enviou e quem vai receber.

Uma transação blindada é como um envelope lacrado. O serviço postal ainda confirma que uma carta de verdade, com postagem paga, passou pelo sistema, e ninguém pode falsificá-la nem enviar a mesma carta duas vezes. O conteúdo do envelope fica entre o remetente e o destinatário.

O importante é que Zcash deixa você decidir qual tipo enviar em cada pagamento.

## Como enviar um pagamento blindado

As telas exatas variam conforme a carteira, mas as etapas são as mesmas:

1. **Confira se sua carteira está sincronizada** e atualizada.
2. **Cole ou escaneie o endereço do destinatário.** Um endereço unificado ou blindado mantém o pagamento privado. Um endereço transparente faz com que o pagamento seja uma desblindagem.
3. **Informe o valor** e, se quiser, um memorando criptografado.
4. **Confira a taxa.** A carteira a escolhe para você.
5. **Envie** e acompanhe o status até a transação ser confirmada.

No primeiro pagamento, envie um valor pequeno e confirme que ele chegou antes de enviar mais.

## Taxas de Zcash

Deixe sua carteira calcular a taxa da rede e confira-a antes de enviar. As taxas são pagas em ZEC: **1 ZEC = 100.000.000 zatoshis**. O valor da taxa em dólares americanos também depende da cotação do ZEC.

### Por que dois pagamentos podem ter taxas diferentes

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcula a taxa convencional com base em **ações lógicas**, em vez de usar uma porcentagem do valor enviado:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

As ações lógicas medem os componentes da transação. Por exemplo, uma transação que usa apenas Orchard considera o número de ações de Orchard; uma transação que usa apenas Sapling considera o maior entre as contagens de gastos e saídas. As contribuições de pools diferentes são somadas. Os componentes transparentes usam um cálculo baseado no tamanho. Consulte ZIP 317 para ver a fórmula completa, incluindo Ironwood e o Sprout legado.

Portanto, gastar várias notes pequenas recebidas ou usar vários pools pode custar mais do que um pagamento mais simples do mesmo valor. A quantidade de destinatários, por si só, não calcula a taxa: o troco e o preenchimento também influenciam.

Estes exemplos começam com uma contagem de ações lógicas já calculada:

| Ações lógicas | A 5.000 zatoshis por ação | A 1.000 zatoshis por ação |
| --- | --- | --- |
| 2 | 10.000 zatoshis / 0,0001 ZEC | 2.000 zatoshis / 0,00002 ZEC |
| 3 | 15.000 zatoshis / 0,00015 ZEC | 3.000 zatoshis / 0,00003 ZEC |
| 10 | 50.000 zatoshis / 0,0005 ZEC | 10.000 zatoshis / 0,0001 ZEC |

### Qual taxa marginal se aplica

**Verificado em 19 de novembro de 2026:** na Mainnet, a revisão 2 de ZIP 317 ([ZIP 2009](https://zips.z.cash/zip-2009)) se aplica a partir do bloco **3.590.000**, minerado em 19 de novembro de 2026. A taxa marginal agora é de **1.000 zatoshis** por ação lógica, então uma transação mínima paga 2.000 zatoshis (0,00002 ZEC) em vez de 10.000 (0,0001 ZEC). Na Testnet, ela se aplica desde o bloco 4.465.026, a altura de ativação da NU7 na Testnet.

Para as carteiras, conta a altura do bloco em que se espera que a transação seja minerada; os nós usam a altura do próximo bloco. Os nós receberam primeiro a nova política de retransmissão, conforme exige ZIP 2009: a mempool de Zebra aceita 1.000 zatoshis por ação a partir de [v6.4.0](https://github.com/ZcashFoundation/zebra/releases/tag/v6.4.0) e, a partir de [v7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0), sua RPC `getstandardfee` informa 1.000 quando o próximo bloco estiver na altura 3.590.000. [v7.2.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.2.0) (1º de dezembro de 2026) reduz ainda mais o limite mínimo da mempool de Zebra, para 400 zatoshis por ação lógica, com pelo menos 800 por transação, mas seu `getstandardfee` ainda recomenda 1.000, então as carteiras devem continuar pagando 1.000. O `getstandardfee` de Zakura recomenda pelo menos 1.000 a partir de [v1.8.4](https://github.com/zakura-core/zakura/releases/tag/v1.8.4). lightwalletd [v0.6.1](https://github.com/zcash/lightwalletd/releases/tag/v0.6.1) repassa o valor do backend para carteiras leves por meio de uma nova chamada `GetStandardFee`.

As carteiras adotam a mudança conforme seus próprios cronogramas de lançamento. [Zkool 6.37.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.37.0) segue ZIP 2009, com uma opção de substituição nas configurações. Uma carteira que ainda paga 5.000 zatoshis por ação paga a mais, mas suas transações ainda são retransmitidas. Até que todas as carteiras adotem a mudança, a taxa pode indicar qual software de carteira criou uma transação, então atualize sua carteira em vez de definir a taxa manualmente.

### Se a estimativa parecer errada

Confira se sua carteira está atualizada e sincronizada. Compare separadamente a taxa de rede com a cobrança de saque do serviço de envio: a cotação do serviço não é a fórmula de ZIP 317. Para um pagamento pendente, siga [as etapas de solução de problemas abaixo](#troubleshooting-stuck-transactions) antes de enviar novamente.

ZIP 317 é uma política de carteira e de nós, não uma regra de consenso que exige exatamente essa taxa. Pagar a taxa convencional melhora a compatibilidade de retransmissão, mas não garante um prazo de confirmação.

## Solução de problemas com transações travadas

Uma transação de Zcash não é definitiva só porque aparece na sua carteira. Ela se torna definitiva para uso comum depois de ser minerada em um bloco e receber confirmações suficientes para a sua situação. Corretoras e serviços podem exigir mais confirmações do que as exibidas por padrão na carteira.

A expiração é uma **altura de bloco**, não uma contagem regressiva fixa. Para um pagamento comum com uma altura de expiração diferente de zero, essa altura é o último bloco em que ele pode ser minerado. Por exemplo, um pagamento que expira na altura 3539 pode ser incluído no bloco 3539; o bloco 3540 já é tarde demais. Uma altura de expiração igual a 0 significa que um pagamento comum não expira. Consulte [ZIP 203](https://zips.z.cash/zip-0203).

Os valores padrão não são prazos universais. ZIP 203 especificou 40 blocos após Blossom, cerca de 50 minutos com um intervalo alvo de 75 segundos. Desde a ativação de NU7 em 6 de novembro de 2026 (bloco 3.543.405), o intervalo alvo é de 25 segundos e ZIP 218 recomenda um padrão de 120 blocos, que ainda corresponde a cerca de 50 minutos ([ZIP 218](https://zips.z.cash/zip-0218)). As configurações e implementações das carteiras podem variar, e os intervalos reais entre blocos também. Confira a altura de expiração da transação específica em vez de usar o tempo para decidir quando reenviar.

A expiração não reverte um pagamento já minerado nem cria uma transação de reembolso. Se a transação original expirou sem ser minerada, ela nunca foi liquidada on-chain. Talvez sua carteira precise sincronizar antes de mostrar novamente os fundos associados como disponíveis para gasto.

Use esta árvore de decisão antes de reenviar:

1. **Sua carteira mostra um ID de transação?**
   - Se não, talvez a carteira ainda não tenha criado ou transmitido a transação. Confira o status de sincronização, a conexão com a internet, a versão da carteira e qualquer mensagem de erro.
   - Se sim, copie o ID da transação e continue.
2. **A transação foi confirmada em um bloco?**
   - Se sim, aguarde a quantidade de confirmações exigida pela sua carteira, corretora, comerciante ou serviço.
   - Se não, continue.
3. **A transação não minerada passou da sua altura de expiração diferente de zero?**
   - Se não, ainda não reenvie manualmente o mesmo pagamento. A transação original ainda pode ser confirmada.
   - Se sim, deixe a carteira sincronizar e verifique se a transação original não foi minerada nessa altura ou antes dela. Depois, siga as orientações da carteira para criar uma substituta, se necessário.
4. **A transação aparece em um servidor ou explorador, mas não em outro?**
   - Considere isso um problema de visibilidade da rede, não uma prova de que a transação falhou. Nós diferentes podem ter visões diferentes da mempool.
   - Aguarde, sincronize novamente sua carteira ou mude para outro servidor confiável se sua carteira permitir.
5. **A transação desapareceu depois de aparecer como confirmada?**
   - Uma reorganização curta da chain pode remover temporariamente uma transação da melhor chain.
   - Aguarde mais blocos. Se a transação voltar, continue aguardando as confirmações. Se não voltar e expirar depois, crie uma nova transação.
6. **A carteira está pedindo que você reenvie?**
   - Siga as orientações atuais da carteira somente depois de conferir se a transação anterior expirou, falhou ou deixou de ser válida.
   - Se tiver dúvidas, peça ajuda ao suporte antes de enviar novamente.

## Pendente, expirada, descartada e reorganizada

- **Pendente** significa que a transação foi criada ou transmitida, mas ainda não foi minerada em um bloco.
- **Expirada** significa que a altura de expiração da transação passou. De acordo com ZIP 203, uma transação com altura de expiração não pode ser minerada depois dessa altura.
- **Descartada** significa que um ou mais nós deixaram de manter a transação na mempool. Isso pode acontecer por causa de expiração, taxas baixas, política da mempool, comportamento após reinicialização ou diferenças de retransmissão.
- **Reorganizada** significa que um bloco que antes continha a transação deixou de fazer parte da melhor chain. A transação pode ser minerada novamente mais tarde ou voltar a ficar pendente, caso ainda seja válida.

## Quando não reenviar

Não reenvie imediatamente só porque uma transação está pendente, lenta ou ausente em um explorador. Reenviar cedo demais pode causar confusão e, dependendo de como a carteira cria o novo pagamento, pode haver o risco de pagar duas vezes.

Aguarde ou peça ajuda primeiro quando:

- A transação tem um ID e ainda não expirou.
- Um servidor mostra a transação e outro não.
- Ela foi minerada recentemente, mas perdeu confirmações após uma possível reorganização.
- O serviço destinatário ainda não terminou de contar as confirmações.
- Sua carteira ainda está sincronizando.

Em geral, é mais seguro reenviar somente depois que a carteira marcar claramente a transação como expirada ou com falha, ou depois que o suporte confirmar que a transação original não pode ser confirmada.

## Verificações que preservam a privacidade

Você pode conferir o status básico de uma transação sem expor mais informações do que o necessário:

- Confira se sua carteira está totalmente sincronizada.
- Confira se o app da carteira está atualizado.
- Confira se a transação tem um ID.
- Confira se a transação está confirmada, pendente, expirada ou com falha.
- Confira a altura atual do bloco e compare-a com a altura de expiração da transação, se sua carteira a mostrar.
- Para transações transparentes, um explorador de blocos pode mostrar a transação pública, os endereços, os valores e as confirmações.
- Para transações blindadas, um explorador de blocos pode mostrar que existe uma transação, mas não pode exibir os detalhes do remetente, destinatário, valor ou memorando blindados.

## O que não compartilhar publicamente

Nunca publique estas informações em chats públicos, redes sociais ou rastreadores de problemas:

- Frase semente ou frase de recuperação
- Chave de gastos, chave privada ou backup da carteira
- Full Viewing Key
- Capturas de tela que mostrem saldos, endereços completos, memorandos, códigos QR ou detalhes de contas em corretoras
- Documentos de identidade pessoal ou registros de recuperação de conta

Um ID de transação é público na chain, mas ainda pode vincular sua pergunta de suporte à sua identidade. Se a privacidade for importante, compartilhe-o somente com um canal de suporte confiável.

## Informações necessárias para as equipes de suporte

Ao pedir ajuda ao suporte da carteira, corretora ou serviço, compartilhe apenas as informações úteis mínimas:

- Nome da carteira ou do serviço
- Versão do app e sistema operacional
- Se a transação é blindada, transparente ou entre endereços blindados e transparentes
- ID da transação, se você se sentir confortável em compartilhá-lo
- Horário aproximado do envio
- Se a carteira está totalmente sincronizada
- Status atual exibido pela carteira
- Mensagem de erro exata, sem dados privados
- Captura de tela com saldos, endereços, memorandos e detalhes da conta ocultos

As equipes de suporte não precisam da sua frase semente, chave de gastos, chave privada ou Full Viewing Key.

## Erros comuns

- **Presumir que qualquer carteira que lista ZEC consegue enviar fundos de forma privada.** Várias carteiras multimoeda permitem apenas o lado transparente de Zcash. Confira os pools compatíveis com a carteira antes de confiar nela para manter a privacidade. A página [Carteiras](https://zechub.wiki/using-zcash/wallets) lista isso para cada opção.
- **Sacar para um endereço transparente e deixar os fundos lá.** O saque em si é público, e toda movimentação posterior a partir desse endereço também fica pública. Blinde os fundos assim que chegarem.
- **Tratar a privacidade como algo que você ativa uma única vez.** Cada transação é uma escolha separada. Enviar uma transação blindada hoje não desfaz um pagamento transparente feito na semana passada.
- **Reutilizar um endereço transparente para tudo.** Como a atividade transparente fica visível permanentemente, um único endereço reutilizado acaba vinculando pagamentos que não tinham motivo para estar relacionados.
- **Enviar com uma taxa padrão desatualizada.** Carteiras que ainda não adotaram ZIP 317 podem continuar enviando a antiga taxa fixa, deixando uma transação sem confirmação.
- **Reenviar antes da expiração.** Uma transação pendente ainda pode ser confirmada até expirar. Confira o status da expiração antes de criar outro pagamento.

## Observação

A forma mais segura de usar ZEC é usar transações blindadas sempre que o remetente, o destinatário, a carteira e o serviço forem compatíveis com elas. Algumas carteiras e corretoras aceitam [endereços unificados](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), que podem combinar vários tipos de destinatário de Zcash em um único endereço.

## Recursos

- [ZIP 203: expiração de transações](https://zips.z.cash/zip-0203)
- [ZIP 317: mecanismo de taxa proporcional de transferência](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets) - quais carteiras permitem envio blindado e quais são apenas transparentes
- [Divulgações de pagamento](/zcash-tech/payment-disclosures) - como um remetente pode provar detalhes selecionados de um pagamento blindado
- [Pools blindados](/using-zcash/shielded-pools) - Sapling e Orchard, os pools onde ficam seus fundos blindados
- [Memorandos](/using-zcash/memos) - mensagens criptografadas que podem acompanhar uma transação blindada
- [Endereços transparentes de corretoras](/using-zcash/transparent-exchange-addresses) - endereços TEX e por que as corretoras os usam
- [Corretoras custodiante](/using-zcash/custodial-exchanges) - quais corretoras permitem saques blindados

## Conversor de ZEC para ZAT
