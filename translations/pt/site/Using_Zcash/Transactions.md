<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Transações

ZEC é um ativo digital amplamente utilizado para pagamentos, oferecendo fortes recursos de privacidade que o tornam adequado para várias transações, como pagar amigos, fazer compras ou doar. Para maximizar a privacidade e a segurança, é essencial entender como os diferentes tipos de transação funcionam no Zcash.

## Resumo

- Zcash oferece dois tipos de transação: **blindadas**, que mantêm os detalhes privados, e **transparentes**, que os registram publicamente.
- Endereços blindados começam com `u` ou `z`. Endereços transparentes começam com `t` e funcionam de maneira muito semelhante a um endereço Bitcoin.
- A escolha é sua em cada pagamento. A privacidade é uma opção que Zcash oferece a você, não uma configuração decidida por outra pessoa.
- Sacar de uma corretora é o ponto mais comum em que as pessoas perdem a privacidade. Se a corretora só oferecer suporte a saques transparentes, blinde os fundos por conta própria assim que eles chegarem.
- As taxas seguem [ZIP 317](https://zips.z.cash/zip-0317) e aumentam conforme o tamanho da transação. As carteiras que ainda enviam a antiga taxa fixa podem ter suas transações atrasadas.
- A maioria das transações de Zcash tem uma altura de expiração inferior a [ZIP 203](https://zips.z.cash/zip-0203). Se uma transação expirar antes de ser minerada, ela não poderá ser confirmada após essa altura de expiração e talvez precise ser enviada novamente.

## Quatro tipos de pagamento

Toda Zcash payment se enquadra em um dos quatro tipos. O que qualquer pessoa que observe a blockchain pode ver depende de qual tipo você envia.

| Tipo | Rota | Visível na blockchain |
| --- | --- | --- |
| Blindada | Blindada para blindada | Nada sobre o remetente, o destinatário ou o valor |
| Blindagem | Transparente para blindada | Remetente e valor |
| Desblindagem | Blindada para transparente | Destinatário e valor |
| Transparente | Transparente para transparente | Remetente, destinatário e valor |

O valor fica visível sempre que os fundos passam entre os lados transparente e blindado, pois a rede precisa contabilizar o valor que entra ou sai do conjunto blindado. Os memos só existem em pagamentos que chegam a um endereço blindado e são criptografados.

## Transações blindadas

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Uma transação blindada transfere ZEC entre endereços blindados. Endereços blindados começam com `u` (unificado) ou `z` (Sapling). Ao enviar transações blindadas, você e as pessoas com quem realiza transações podem manter um nível de privacidade que não é possível em redes de pagamento públicas por padrão.

Enviar uma transação blindada é mais fácil quando você usa uma carteira compatível com os conjuntos blindados que pretende usar. Antes de confiar na privacidade de uma carteira, verifique se ela oferece suporte ao envio blindado, ao recebimento blindado e ao conjunto que você pretende usar. Ao sacar ZEC de uma corretora, verifique se ela oferece suporte a saques blindados ou transparentes. Se só oferecer suporte a saques transparentes, transfira os fundos para uma carteira compatível com blindagem depois que eles chegarem.

Usar transações blindadas para enviar e receber fundos é a melhor maneira de preservar a privacidade e reduzir o risco de expor dados de pagamento.
## Transações transparentes

As transações transparentes funcionam de maneira semelhante às transações do Bitcoin. Os detalhes da transação são visíveis publicamente na blockchain, incluindo endereços transparentes e valores transparentes. Transações transparentes devem ser evitadas quando a privacidade é uma prioridade.

Endereços transparentes ainda são úteis em algumas situações, especialmente quando uma corretora ou serviço não oferece suporte a endereços blindados. Se você receber ZEC em um endereço transparente, considere blindá-lo antes de fazer pagamentos posteriormente.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Uma maneira simples de visualizar

Uma transação transparente é como um cartão-postal. O carteiro o entrega, mas qualquer pessoa que o manuseie pelo caminho pode ler a mensagem, ver quem o enviou e ver quem o recebe.

Uma transação blindada é como um envelope lacrado. O serviço postal ainda confirma que uma carta de verdade, com postagem válida, passou pelo sistema, e ninguém pode falsificar uma ou enviar a mesma carta duas vezes. O conteúdo do envelope fica entre o remetente e o destinatário.

O importante é que Zcash permite que você decida qual delas enviar, pagamento por pagamento.

## Enviar um pagamento blindado

As telas exatas variam de acordo com a carteira, mas as etapas são as mesmas:

1. **Verifique se sua carteira está sincronizada** e atualizada.
2. **Cole ou escaneie o endereço do destinatário.** Um endereço unificado ou blindado mantém o pagamento privado. Um endereço transparente torna o pagamento um pagamento de desblindagem.
3. **Insira o valor** e, se quiser, um memo criptografado.
4. **Confira a taxa.** A carteira a escolhe para você.
5. **Envie** e acompanhe o status até a confirmação da transação.

Para o primeiro pagamento, envie um valor pequeno e confirme que ele chegou antes de enviar mais.

## Taxas de Zcash

Deixe sua carteira calcular a taxa de rede e confira-a antes de enviar. As taxas são pagas em ZEC: **1 ZEC = 100,000,000 zatoshis**. Uma taxa em dólares americanos também depende da taxa de câmbio de ZEC.

### Por que dois pagamentos podem ter taxas diferentes

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcula a taxa convencional com base em **ações lógicas**, em vez de uma porcentagem do valor enviado:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

As ações lógicas medem os componentes da transação. Por exemplo, uma transação somente com Orchard usa a quantidade de ações de Orchard; uma transação somente com Sapling usa o maior valor entre as contagens de gastos e saídas. As contribuições de pools diferentes são somadas. Os componentes transparentes usam um cálculo baseado no tamanho. Consulte ZIP 317 para ver a fórmula completa, incluindo Ironwood e o Sprout legado.

Portanto, gastar muitas notas pequenas recebidas ou usar vários pools pode custar mais do que um pagamento mais simples do mesmo valor. A quantidade de destinatários, por si só, não calcula a taxa: o troco e o preenchimento também importam.

Estes exemplos partem de uma contagem de ações lógicas já calculada:

| Ações lógicas | A 5,000 zatoshis por ação | A 1,000 zatoshis por ação |
| --- | --- | --- |
| 2 | 10,000 zatoshis / 0.0001 ZEC | 2,000 zatoshis / 0.00002 ZEC |
| 3 | 15,000 zatoshis / 0.00015 ZEC | 3,000 zatoshis / 0.00003 ZEC |
| 10 | 50,000 zatoshis / 0.0005 ZEC | 10,000 zatoshis / 0.0001 ZEC |

### Qual taxa marginal se aplica

**Verificado em 11 de novembro de 2026:** ZIP 317 lista a revisão 2 e [ZIP 2009](https://zips.z.cash/zip-2009) como propostas. Antes da revisão 2, a taxa marginal é de 5,000 zatoshis. A revisão 2 especifica 1,000, resultando em um mínimo de 2,000 zatoshis, em vez de 10,000.

A proposta especifica a altura **3,590,000** da Mainnet, prevista para cerca de 19 de novembro de 2026, e a altura **4,465,026** da Testnet. Uma estimativa de calendário não é a condição de ativação. Para as carteiras, a altura relevante é a do bloco em que se espera que a transação seja minerada; os nós usam a altura do próximo bloco. Verifique novamente as especificações vinculadas e as orientações de lançamento da sua carteira à medida que a implantação avança.

Não force manualmente a taxa mais baixa só porque uma proposta ou versão de software a menciona. ZIP 2009 exige que os nós distribuam a nova política de retransmissão antes que as carteiras adotem a taxa; nós que usam os parâmetros antigos podem se recusar a retransmitir a transação com taxa mais baixa. A Testnet e a Mainnet também têm alturas de ativação diferentes.

### Se a estimativa parecer incorreta

Verifique se sua carteira está atualizada e sincronizada. Compare separadamente a taxa de rede da carteira com a tarifa de saque do serviço de envio: a cotação do serviço não segue a fórmula de ZIP 317. Para um pagamento pendente, use o [etapas de solução de problemas abaixo](#troubleshooting-stuck-transactions) antes de enviar novamente.

ZIP 317 é uma política para carteiras e nós, não uma regra de consenso que exija exatamente essa taxa. Pagar a taxa convencional melhora a compatibilidade de retransmissão; isso não garante um prazo de confirmação.
## Solução de problemas com transações travadas

Uma transação Zcash não é final só porque aparece na sua carteira. Ela se torna final para uso comum depois que é minerada em um bloco e recebe confirmações suficientes para a sua situação. Exchanges e serviços podem exigir mais confirmações do que uma carteira mostra por padrão.

A expiração é uma **altura de bloco**, não uma contagem regressiva fixa. Para um pagamento comum com uma altura de expiração diferente de zero, essa altura é o último bloco em que ele pode ser minerado. Por exemplo, um pagamento que expira na altura 3539 pode ser incluído no bloco 3539; o bloco 3540 chega tarde demais. Uma altura de expiração de 0 significa que não há expiração para um pagamento comum. Consulte [ZIP 203](https://zips.z.cash/zip-0203).

Os padrões não são prazos universais. ZIP 203 especificou 40 blocos após Blossom, aproximadamente 50 minutos com um intervalo-alvo de 75 segundos. Desde que NU7 foi ativado em November 6, 2026 (bloco 3,543,405), o intervalo-alvo é de 25 segundos e ZIP 218 recomenda um padrão de 120 blocos, o que ainda corresponde a aproximadamente 50 minutos ([ZIP 218](https://zips.z.cash/zip-0218)). As configurações e implementações das carteiras podem variar, e os intervalos reais entre blocos também variam. Verifique a altura de expiração da transação específica em vez de decidir quando reenviá-la com base no tempo.

A expiração não reverte um pagamento já minerado nem cria uma transação de reembolso. Se a transação original expirou sem ser minerada, ela nunca foi liquidada na cadeia. Talvez sua carteira precise sincronizar antes de mostrar novamente os fundos associados como disponíveis para gastar.

Use esta árvore de decisão antes de reenviar:

1. **Sua carteira mostra um ID de transação?**
   - Se não, talvez a carteira ainda não tenha criado ou transmitido a transação. Verifique o status de sincronização, a conexão com a internet, a versão da carteira e qualquer mensagem de erro da carteira.
   - Se sim, copie o ID da transação e continue.
2. **A transação foi confirmada em um bloco?**
   - Se sim, aguarde o número de confirmações exigido pela sua carteira, exchange, comerciante ou serviço.
   - Se não, continue.
3. **A transação não minerada já passou da sua altura de expiração diferente de zero?**
   - Se não, ainda não reenvie manualmente o mesmo pagamento. A transação original ainda pode ser confirmada.
   - Se sim, deixe a carteira sincronizar e verifique se a transação original não foi minerada nessa altura ou antes dela. Em seguida, siga as orientações da carteira para criar uma substituta, se necessário.
4. **A transação aparece em um servidor ou explorador, mas não em outro?**
   - Trate isso como um problema de visibilidade na rede, não como prova de que a transação falhou. Nós diferentes podem ter visualizações diferentes do mempool.
   - Aguarde, sincronize novamente sua carteira ou mude para outro servidor confiável, se sua carteira oferecer suporte a isso.
5. **A transação desapareceu depois de aparecer como confirmada?**
   - Uma reorganização curta da cadeia pode remover temporariamente uma transação da melhor cadeia.
   - Aguarde mais blocos. Se a transação voltar, continue aguardando as confirmações. Se não voltar e expirar depois, crie uma nova transação.
6. **A carteira está pedindo para você reenviar?**
   - Siga as orientações atuais da carteira somente depois de verificar se a transação anterior expirou, falhou ou deixou de ser válida.
   - Se não tiver certeza, peça ajuda ao suporte antes de enviar novamente.
## Pendente, expirada, descartada e removida por reorganização

- **Pendente** significa que a transação foi criada ou transmitida, mas ainda não foi minerada em um bloco.
- **Expirada** significa que a altura de expiração da transação já foi atingida. De acordo com ZIP 203, uma transação com altura de expiração não pode ser minerada após essa altura.
- **Descartada** significa que um ou mais nós já não mantêm a transação em sua mempool. Isso pode acontecer por causa da expiração, de taxas baixas, da política da mempool, do comportamento após a reinicialização ou de diferenças na retransmissão.
- **Removida por reorganização** significa que um bloco que continha a transação anteriormente já não faz parte da melhor cadeia. A transação pode ser minerada novamente mais tarde ou voltar a ficar pendente, caso ainda seja válida.

## Quando Não Reenviar

Não reenvie imediatamente só porque uma transação está pendente, lenta ou ausente de um explorador. Reenviar cedo demais pode causar confusão e, dependendo de como a carteira cria o novo pagamento, pode haver o risco de pagar duas vezes.

Aguarde ou peça suporte primeiro quando:

- A transação tem um ID de transação e não expirou.
- Um servidor a mostra, mas outro não.
- Ela foi minerada recentemente, mas perdeu confirmações após uma possível reorganização.
- O serviço destinatário ainda não terminou de contabilizar as confirmações.
- Sua carteira ainda está sincronizando.

Em geral, é mais seguro reenviar somente depois que a carteira marcar claramente a transação como expirada ou com falha, ou depois que o suporte confirmar que a transação original não pode ser confirmada.

## Verificações que Preservam a Privacidade

Você pode verificar o status básico da transação sem expor mais informações do que o necessário:

- Verifique se sua carteira está totalmente sincronizada.
- Verifique se o aplicativo da carteira está atualizado.
- Verifique se a transação tem um ID de transação.
- Verifique se a transação está confirmada, pendente, expirada ou com falha.
- Verifique a altura do bloco atual e compare-a com a altura de expiração da transação, caso sua carteira a mostre.
- Para transações transparentes, um explorador de blocos pode mostrar a transação pública, os endereços, os valores e as confirmações.
- Para transações blindadas, um explorador de blocos pode mostrar que existe uma transação, mas não pode mostrar o remetente, o destinatário, o valor ou os detalhes do memo blindados.
## O Que Não Compartilhar Publicamente

Nunca publique estes dados em chats públicos, redes sociais ou rastreadores de problemas:

- Frase-semente ou frase de recuperação
- Chave de gasto, chave privada ou backup da carteira
- Full Viewing Key
- Capturas de tela que mostrem saldos, endereços completos, memorandos, códigos QR ou detalhes da conta em uma corretora
- Documentos de identidade pessoal ou registros de recuperação de conta

Um ID de transação é público na blockchain, mas ainda pode vincular sua pergunta de suporte à sua identidade. Se a privacidade for importante, compartilhe-o apenas com um canal de suporte confiável.

## Do Que as Equipes de Suporte Precisam

Ao pedir ajuda ao suporte de uma carteira, corretora ou serviço, compartilhe apenas as informações úteis mínimas:

- Nome da carteira ou do serviço
- Versão do aplicativo e sistema operacional
- Se a transação é blindada, transparente ou entre endereços blindados e transparentes
- ID da transação, se você se sentir confortável em compartilhá-lo
- Horário aproximado do envio
- Se a carteira está totalmente sincronizada
- Status atual mostrado pela carteira
- Mensagem de erro exata, com os dados privados removidos
- Captura de tela com saldos, endereços, memorandos e detalhes da conta ocultos

As equipes de suporte não precisam da sua frase-semente, chave de gasto, chave privada ou chave de visualização completa.

## Erros Comuns

- **Presumir que qualquer carteira que liste ZEC pode enviá-lo de forma privada.** Várias carteiras multimoedas oferecem suporte apenas ao lado transparente de Zcash. Confira os pools compatíveis com a carteira antes de confiar nela para preservar sua privacidade. A página [Carteiras](https://zechub.wiki/using-zcash/wallets) lista isso para cada opção.
- **Sacar para um endereço transparente e deixar os fundos lá.** O saque em si é público, e toda movimentação posterior desse endereço também permanece pública. Proteja os fundos assim que chegarem.
- **Tratar a privacidade como algo que você ativa uma única vez.** Cada transação é uma escolha separada. Enviar de forma blindada hoje não desfaz um pagamento transparente que você fez na semana passada.
- **Reutilizar um endereço transparente para tudo.** Como a atividade transparente fica visível permanentemente, um único endereço reutilizado vincula gradualmente pagamentos que não tinham motivo para estar relacionados.
- **Enviar com uma taxa padrão desatualizada.** Carteiras que ainda não adotaram ZIP 317 podem continuar enviando a antiga taxa fixa, o que pode deixar uma transação sem confirmação.
- **Enviar novamente antes do vencimento.** Uma transação pendente ainda pode ser confirmada até expirar. Verifique o status de expiração antes de criar outro pagamento.
## Observação

Observe que a maneira mais segura de usar ZEC é usar transações protegidas sempre que o remetente, o destinatário, a carteira e o serviço oferecerem suporte a elas. Algumas carteiras e corretoras oferecem suporte a [endereços unificados](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), que podem combinar vários tipos de destinatário Zcash em um único endereço.

## Recursos

- [ZIP 203: Expiração de transação](https://zips.z.cash/zip-0203)
- [ZIP 317: Mecanismo de Taxa de Transferência Proporcional](https://zips.z.cash/zip-0317)
- [ZIPs do Zcash](https://zips.z.cash/)

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets) - quais carteiras oferecem suporte ao envio protegido e quais permitem apenas transações transparentes
- [Divulgações de pagamento](/zcash-tech/payment-disclosures) - como um remetente pode comprovar detalhes selecionados de um pagamento protegido
- [Pools protegidos](/using-zcash/shielded-pools) - Sapling e Orchard, os pools onde seus fundos protegidos ficam
- [Memorandos](/using-zcash/memos) - mensagens criptografadas que podem acompanhar uma transação protegida
- [Endereços transparentes de exchanges](/using-zcash/transparent-exchange-addresses) - endereços TEX e por que as corretoras os usam
- [Corretoras custodiais](/using-zcash/custodial-exchanges) - quais corretoras oferecem suporte a saques protegidos

## Conversor de ZEC para ZAT