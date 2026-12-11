<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash blindado, explicado de forma simples

## Em resumo

- Em uma blockchain transparente, qualquer pessoa pode consultar um endereço, ver seu saldo e acompanhar o fluxo dos fundos. Zcash blindado oculta o **remetente, o destinatário e o valor**, e a rede ainda pode verificar se cada pagamento é válido.
- Seu endereço indica de que lado você está: `t` é público, `u1` e `zs` são blindados.
- ZEC blindado fica em **pools**. Hoje, o principal é o **Ironwood**. Orchard permite apenas gastos, e os fundos estão sendo transferidos para Ironwood.
- Você não precisa escolher um pool. Compartilhe um endereço unificado (`u1...`), e sua carteira cuida do resto.
- ZEC de uma corretora costuma chegar transparente. **Blinde antes de gastar.**
- As taxas são baixas, definidas por ação e visíveis para todos, mesmo em um pagamento totalmente blindado.

---

## Para quem é este conteúdo

- Novos detentores de ZEC que querem saber se seus fundos são privados
- Qualquer pessoa que tenha sacado ZEC de uma corretora e não saiba o que aconteceu com sua privacidade
- Redatores e moderadores que precisam de uma página para indicar antes de encaminhar as pessoas a conteúdos mais aprofundados

<br/>

## O que significa "blindado"

Cada transação em uma blockchain transparente deixa um registro público. Qualquer pessoa pode consultar um endereço, ver quanto ele contém e rastrear de onde vieram os fundos e para onde vão. Esse registro continua público muito depois que o pagamento é concluído.

Zcash oferece essa opção. ZEC transparente funciona como o Bitcoin, e qualquer pessoa com um explorador de blocos pode acompanhá-lo. ZEC blindado oculta o remetente, o destinatário e o valor da consulta pública.

A rede ainda precisa saber duas coisas: que o remetente realmente tem os fundos e que eles não estão sendo gastos duas vezes. Zcash verifica isso com [provas de conhecimento zero](/zcash-tech/zk-snarks). Cada pagamento blindado inclui uma prova de que segue as regras, e a rede verifica essa prova sem ver o conteúdo do pagamento. Essa privacidade não vem de um mixer nem de um serviço de terceiros. Ela está integrada ao protocolo.

<br/>

## Seu endereço indica de que lado você está

| O endereço começa com | O que é | É privado? |
|---|---|---|
| `u1` | Endereço unificado. Um endereço que pode conter vários receivers, inclusive blindados | Sim, quando recebe de um saldo blindado |
| `zs` | Endereço blindado Sapling | Sim |
| `t` | Endereço transparente | Não. Funciona como o Bitcoin |
| `tex1` | Endereço transparente de corretora (TEX), usado por algumas corretoras para depósitos | Não. Os pagamentos para ele são públicos |

Sempre que puder, compartilhe seu endereço unificado. Uma carteira que faz um pagamento para ele escolhe o melhor receiver compatível, então você não precisa pensar nos pools.

Para saber mais, consulte [Endereços unificados](/using-zcash/unified-addresses), [endereços TEX](/using-zcash/transparent-exchange-addresses) e [Quem pode ver seu Zcash payment?](/start-here/who-can-see-your-zcash-payment).

<br/>

## Onde fica ZEC blindado: os pools

Zcash mantém os fundos em **pools de valor** separados. Cada pool tem sua própria criptografia, e a rede acompanha quanto valor há em cada um.

| Pool | Status | O que isso significa para você |
|---|---|---|
| **Ironwood** | Principal pool blindado atual, ativo desde 28 de julho de 2026 (NU6.3) | Para onde vão os novos ZEC blindados. As carteiras atuais o usam automaticamente |
| **Orchard** | Permite apenas gastos desde Ironwood | Os fundos podem sair, mas nada novo pode entrar. Transfira-os para Ironwood usando o processo de migração da sua carteira |
| **Sapling** | Ainda ativo | Os endereços `zs` ainda funcionam, e muitas carteiras ainda os aceitam |
| **Sprout** | Desativado | O pool original de 2016. Desde NU7, os fundos Sprout não podem mais ser movimentados na Mainnet |
| **Transparente** | Ativo | Público, como o Bitcoin |

Por que criar um novo pool? Em maio de 2026, um pesquisador encontrou uma falha no sistema de provas de Orchard. Não há evidências de que ela tenha sido explorada, mas a rede criou Ironwood com um circuito corrigido mesmo assim. Toda moeda que entra em Ironwood passa por um ponto de verificação público chamado catraca, para que qualquer pessoa possa confirmar que nenhuma ZEC foi forjada.

Para saber tudo, consulte [Zcash pools de valor](/using-zcash/shielded-pools) e [Ironwood](/zcash-tech/ironwood).

<br/>

## Como blindar seu ZEC

**Se sua corretora aceita saques blindados:** saque diretamente para o endereço `u1` da sua carteira. Seu ZEC chega blindado.

**Se sua corretora só envia para endereços transparentes:** saque para o endereço transparente da sua carteira e depois blinde os fundos. Carteiras como [ZODL](https://zodl.com) e [Zingo!](https://www.zingolabs.org/) podem blindar fundos transparentes recebidos, algumas automaticamente. Faça isso antes de gastar qualquer quantia.

**Se ainda tiver fundos em Orchard:** use a migração integrada da sua carteira para transferi-los para Ironwood.

Para verificar quais tipos de endereço cada corretora aceita, consulte [Corretoras custodiante](/using-zcash/custodial-exchanges). Para ver vídeos com instruções passo a passo, consulte [Usar ZEC com privacidade](/guides/using-zec-privately). Se estiver restaurando uma carteira antiga, consulte [Recuperação de fundos](/using-zcash/recovering-funds).

<br/>

## Taxas, de forma simples

As taxas do Zcash não dependem do valor enviado. Elas dependem da quantidade de partes, chamadas **ações lógicas**, que uma transação contém. A regra vem de [ZIP 317](https://zips.z.cash/zip-0317).

Desde o bloco 3.590.000 (19 de novembro de 2026), a taxa é de **1.000 zatoshis por ação**, conforme [ZIP 2009](https://zips.z.cash/zip-2009). Um pagamento simples custa 2.000 zatoshis, ou 0,00002 ZEC. Uma transação com mais partes custa mais. Por exemplo, uma carteira que combina muitos pagamentos pequenos recebidos paga por cada um.

Deixe sua carteira definir a taxa e mantenha-a atualizada. Uma taxa definida manualmente pode indicar qual software de carteira você usa. Para ver os detalhes, consulte [Zcash taxas](/using-zcash/transactions#zcash-fees).

<br/>

## Erros comuns que comprometem a privacidade

- **Gastar diretamente de um saldo transparente.** Saques de corretoras costumam chegar a um endereço `t`. Tudo o que você gastar a partir dele será público. Blinde os fundos primeiro.
- **Esperar que todos os pagamentos para seu endereço unificado sejam privados.** Se o remetente só puder enviar ZEC transparentes, o valor chegará ao seu receiver transparente, e esse pagamento será público. Blinde os fundos depois.
- **Blindar e depois desblindar o mesmo valor.** Quando ZEC entra em um pool blindado ou sai dele, o valor fica visível. Se 3,17 ZEC entrarem e 3,17 ZEC saírem uma hora depois, alguém pode vincular as duas movimentações.
- **Mover fundos Orchard em uma única quantia fácil de identificar.** Cada saída de Orchard mostra o valor. Deixe sua carteira dividir a migração e espaçar as movimentações.
- **Dar o mesmo endereço para todo mundo.** Duas pessoas que pagaram você podem comparar informações. Dê a cada remetente um novo endereço unificado gerado pela sua carteira.
- **Compartilhar uma chave de visualização sem pensar.** Não é possível revogar uma chave de visualização. Qualquer pessoa que a tenha poderá ler aquele endereço enquanto ele existir.
- **Publicar capturas de tela.** Saldos, endereços completos, memorandos e códigos QR em uma captura de tela anulam a proteção do blindamento.
- **Esquecer que o que é público é permanente.** Não é possível tornar privado um pagamento depois que ele foi enviado.

<br/>

## Coloque em prática

1. Escolha uma carteira na [lista de carteiras](/using-zcash/wallets) que aceite Ironwood e blinde por padrão.
2. Receba ZEC em um endereço unificado (`u1`).
3. Se ZEC chegar a um endereço transparente, blinde-o antes de gastar.
4. Sempre que possível, pague outras pessoas nos endereços blindados ou unificados delas.
5. Transfira qualquer saldo Orchard para Ironwood usando o processo de migração da sua carteira.

<br/>

## Páginas relacionadas

- [Quem pode ver seu Zcash payment?](/start-here/who-can-see-your-zcash-payment)
- [Zcash pools de valor](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [Endereços unificados](/using-zcash/unified-addresses)
- [Transações e taxas](/using-zcash/transactions)
- [Usar ZEC com privacidade](/guides/using-zec-privately)
- [Fungibilidade, explicada de forma simples](/start-here/fungibility-explained-simply)
- [Carteiras](/using-zcash/wallets)
